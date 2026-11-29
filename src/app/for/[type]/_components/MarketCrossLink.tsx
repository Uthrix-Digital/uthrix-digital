import Link from "next/link";
import { AUDIENCES, audienceHref, type AudienceId } from "@/config/audiences";
import type { Market } from "@/config/markets";

/**
 * The line under a "Who we help" hero that points to the same page for the
 * other market: global readers in Sri Lanka, and Sri Lankan readers abroad.
 */
export function MarketCrossLink({ id, market }: { id: AudienceId; market: Market }) {
  const label = AUDIENCES[id].label.toLowerCase();
  const [text, linkText, href] =
    market === "sri-lanka"
      ? ["Outside Sri Lanka?", `See our global ${label} page`, audienceHref(id)]
      : ["Based in Sri Lanka?", `See ${label} in Sri Lanka`, audienceHref(id, undefined, "sri-lanka")];

  return (
    <p className="mt-6 text-sm text-muted-foreground">
      {text}{" "}
      <Link
        href={href}
        className="font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
      >
        {linkText}
      </Link>
    </p>
  );
}
