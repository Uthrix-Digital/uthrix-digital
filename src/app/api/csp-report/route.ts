import { NextResponse } from "next/server"
import { z } from "zod"

import { rateLimit } from "@/lib/rateLimit"

/**
 * POST /api/csp-report
 *
 * Browsers send Content-Security-Policy violations here (see
 * src/config/securityHeaders.ts). Each one is logged as a single line, so
 * the Vercel logs show which hosts the report-only policy would block
 * before it is enforced. Nothing is stored.
 */

const MAX_BODY_BYTES = 10_000

const reportSchema = z
  .object({
    "csp-report": z
      .object({
        "document-uri": z.string().optional(),
        "violated-directive": z.string().optional(),
        "effective-directive": z.string().optional(),
        "blocked-uri": z.string().optional(),
        disposition: z.string().optional(),
      })
      .passthrough(),
  })
  .passthrough()

export async function POST(request: Request) {
  const limited = await rateLimit(request, { name: "csp-report", limit: 30, windowSeconds: 600, memoryOnly: true })
  if (!limited.ok) return new NextResponse(null, { status: 204 })

  const raw = await request.text().catch(() => "")
  if (!raw || raw.length > MAX_BODY_BYTES) return new NextResponse(null, { status: 204 })

  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return new NextResponse(null, { status: 204 })
  }

  const parsed = reportSchema.safeParse(json)
  if (parsed.success) {
    const r = parsed.data["csp-report"]
    console.warn(
      `[csp] ${r.disposition ?? "report"} ${r["effective-directive"] ?? r["violated-directive"] ?? "?"} blocked ${r["blocked-uri"] ?? "?"} on ${r["document-uri"] ?? "?"}`
    )
  }
  return new NextResponse(null, { status: 204 })
}
