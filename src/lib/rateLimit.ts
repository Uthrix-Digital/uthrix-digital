/**
 * Per-visitor rate limiting for the form endpoints.
 *
 * Server-only. Counts hits in fixed windows, keyed by a hash of the
 * visitor's IP address and the endpoint name (raw IPs are never stored).
 *
 * With a database (UTHRIX_DATABASE_URL / DATABASE_URL, the same Neon database
 * as bookings), counts live in the `rate_limits` table and hold across every
 * serverless instance. The table is created on first use if
 * `npm run db:setup` hasn't been run.
 *
 * Without a database, or if the database errors, it falls back to an
 * in-memory counter. That only covers one instance, but still stops a
 * single script hammering the form — and a database hiccup never blocks a
 * real visitor.
 */

import { createHash } from "node:crypto"
import { neon, type NeonQueryFunction } from "@neondatabase/serverless"
import { after } from "next/server"

export interface RateLimitRule {
  /** Short name of the endpoint, e.g. "inquiry". Part of the key. */
  name: string
  /** Hits allowed per window. */
  limit: number
  /** Window length in seconds. */
  windowSeconds: number
  /** Skip the database and count per instance only (for cheap, noisy endpoints). */
  memoryOnly?: boolean
}

export interface RateLimitResult {
  ok: boolean
  /** Seconds until the current window ends. */
  retryAfter: number
}

/** Ten minutes, five sends: plenty for a person, a wall for a script. */
export const FORM_RATE_LIMITS = {
  inquiry: { name: "inquiry", limit: 5, windowSeconds: 600 },
  apply: { name: "apply", limit: 5, windowSeconds: 600 },
  bookCall: { name: "book-call", limit: 5, windowSeconds: 600 },
} satisfies Record<string, RateLimitRule>

/**
 * The visitor's IP, read only from the header the hosting platform itself
 * sets, so a visitor can't pick their own bucket by sending a fake header.
 */
export function clientIp(request: Request): string {
  const h = request.headers
  const first = (value: string | null) => value?.split(",")[0]?.trim() || ""
  if (process.env.VERCEL) {
    // Vercel overwrites both with the real client IP.
    return first(h.get("x-real-ip")) || first(h.get("x-forwarded-for")) || "unknown"
  }
  // Cloudflare (OpenNext) sets cf-connecting-ip; local dev has x-forwarded-for.
  return first(h.get("cf-connecting-ip")) || first(h.get("x-forwarded-for")) || "unknown"
}

function bucketKey(rule: RateLimitRule, ip: string) {
  return createHash("sha256").update(`${rule.name}:${ip}`).digest("hex").slice(0, 32)
}

// ── Database store ──────────────────────────────────────────────────────

function connectionString() {
  return process.env.UTHRIX_DATABASE_URL?.trim() || process.env.DATABASE_URL?.trim() || ""
}

let db: NeonQueryFunction<false, false> | null = null
let tableReady = false

/** Postgres "undefined table" error code. */
const UNDEFINED_TABLE = "42P01"

async function ensureTable(sql: NeonQueryFunction<false, false>) {
  await sql`
    create table if not exists rate_limits (
      key          text not null,
      window_start timestamptz not null,
      hits         integer not null default 1,
      primary key (key, window_start)
    )
  `
  tableReady = true
}

async function hitDatabase(key: string, windowStart: Date): Promise<number> {
  db ??= neon(connectionString())
  const sql = db
  const upsert = async () =>
    (await sql`
      insert into rate_limits (key, window_start, hits)
      values (${key}, ${windowStart.toISOString()}, 1)
      on conflict (key, window_start) do update set hits = rate_limits.hits + 1
      returning hits
    `) as { hits: number }[]

  let rows: { hits: number }[]
  try {
    rows = await upsert()
  } catch (error) {
    if (tableReady || (error as { code?: string } | null)?.code !== UNDEFINED_TABLE) throw error
    await ensureTable(sql)
    rows = await upsert()
  }

  const hits = rows[0]?.hits ?? 1
  // First hit of a new window: tidy up windows older than a day.
  if (hits === 1) {
    after(() =>
      sql`delete from rate_limits where window_start < now() - interval '1 day'`.catch(
        (error: unknown) => console.error("[rate-limit] cleanup failed:", error)
      )
    )
  }
  return hits
}

// ── In-memory fallback ──────────────────────────────────────────────────

const memory = new Map<string, { windowStart: number; hits: number }>()
const MEMORY_MAX_KEYS = 5000

function hitMemory(key: string, windowStart: number): number {
  const entry = memory.get(key)
  if (entry && entry.windowStart === windowStart) {
    entry.hits += 1
    return entry.hits
  }
  if (memory.size >= MEMORY_MAX_KEYS) {
    for (const [k, v] of memory) if (v.windowStart < windowStart) memory.delete(k)
    if (memory.size >= MEMORY_MAX_KEYS) memory.clear()
  }
  memory.set(key, { windowStart, hits: 1 })
  return 1
}

// ── Public API ──────────────────────────────────────────────────────────

/** Counts one hit for this visitor and says whether it is within the limit. */
export async function rateLimit(request: Request, rule: RateLimitRule): Promise<RateLimitResult> {
  const windowMs = rule.windowSeconds * 1000
  const now = Date.now()
  const windowStart = Math.floor(now / windowMs) * windowMs
  const retryAfter = Math.max(1, Math.ceil((windowStart + windowMs - now) / 1000))
  const key = bucketKey(rule, clientIp(request))

  let hits: number
  if (!rule.memoryOnly && connectionString()) {
    try {
      hits = await hitDatabase(key, new Date(windowStart))
    } catch (error) {
      console.error(`[rate-limit] database unavailable, using in-memory limit:`, error)
      hits = hitMemory(key, windowStart)
    }
  } else {
    hits = hitMemory(key, windowStart)
  }

  return { ok: hits <= rule.limit, retryAfter }
}

/** The 429 response the form endpoints send. The forms show `error` as is. */
export function tooManyRequests(result: RateLimitResult) {
  const minutes = Math.ceil(result.retryAfter / 60)
  return Response.json(
    {
      ok: false,
      error: `Too many submissions from your connection. Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`,
    },
    { status: 429, headers: { "Retry-After": String(result.retryAfter) } }
  )
}
