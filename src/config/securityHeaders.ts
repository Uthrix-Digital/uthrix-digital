/**
 * Security headers for every response (wired up in next.config.ts).
 *
 * The Content-Security-Policy is split in two on purpose:
 *
 * 1. An ENFORCED baseline that cannot break the site's scripts: it blocks
 *    clickjacking (frame-ancestors), plugin content (object-src), <base> tag
 *    hijacking (base-uri) and forms posting to other sites (form-action).
 *
 * 2. A REPORT-ONLY full allowlist (scripts, styles, images, connections).
 *    Google Tag Manager can load new third-party tags whenever the container
 *    is edited, so enforcing a host allowlist today could silently switch off
 *    marketing tags. Browsers report violations to /api/csp-report instead of
 *    blocking. Once the logs stay quiet for a few weeks, move these
 *    directives into the enforced policy.
 *
 * Inline scripts (theme, intro, consent mode, GTM loader, JSON-LD, Meta
 * Pixel) need 'unsafe-inline': nonces would force every page to render per
 * request and turn off static prerendering.
 */

const isDev = process.env.NODE_ENV !== "production";

type Directives = Record<string, string[]>;

function serialize(directives: Directives) {
  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" ").trim())
    .join("; ");
}

const GOOGLE_TAGS = [
  "https://www.googletagmanager.com",
  "https://tagmanager.google.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://www.googleadservices.com",
  "https://googleads.g.doubleclick.net",
  "https://*.doubleclick.net",
  "https://www.google.com",
];

const META_PIXEL = ["https://connect.facebook.net", "https://www.facebook.com"];

/** Always enforced. Safe with every script the site loads. */
const enforced: Directives = {
  "base-uri": ["'self'"],
  "object-src": ["'none'"],
  "frame-ancestors": ["'none'"],
  "form-action": ["'self'"],
  ...(isDev ? {} : { "upgrade-insecure-requests": [] }),
};

/** Reported, not enforced (see the note above). */
const reportOnly: Directives = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://va.vercel-scripts.com",
    ...GOOGLE_TAGS,
    ...META_PIXEL,
  ],
  "style-src": ["'self'", "'unsafe-inline'", "https://tagmanager.google.com", "https://fonts.googleapis.com"],
  "img-src": ["'self'", "data:", "blob:", "https://cdn.sanity.io", "https://images.unsplash.com", ...GOOGLE_TAGS, ...META_PIXEL],
  "font-src": ["'self'", "data:", "https://fonts.gstatic.com"],
  "connect-src": [
    "'self'",
    "https://va.vercel-scripts.com",
    ...GOOGLE_TAGS,
    ...META_PIXEL,
    ...(isDev ? ["ws:"] : []),
  ],
  "frame-src": ["'self'", "https://td.doubleclick.net", "https://www.googletagmanager.com", "https://www.facebook.com"],
  "worker-src": ["'self'", "blob:"],
  "manifest-src": ["'self'"],
  "base-uri": enforced["base-uri"],
  "object-src": enforced["object-src"],
  "frame-ancestors": enforced["frame-ancestors"],
  "form-action": enforced["form-action"],
  "report-uri": ["/api/csp-report"],
};

export const securityHeaders = [
  { key: "Content-Security-Policy", value: serialize(enforced) },
  { key: "Content-Security-Policy-Report-Only", value: serialize(reportOnly) },
  // Two years. No includeSubDomains/preload: other subdomains may not be HTTPS-only yet.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // Keeps window.opener from leaking into pages we open, while still allowing popups.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];
