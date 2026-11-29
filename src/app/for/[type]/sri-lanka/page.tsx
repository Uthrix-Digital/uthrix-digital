import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceMarketPage } from "@/app/for/[type]/_components/AudienceMarketPage";
import { audienceMarketMetadata } from "@/app/for/[type]/_components/marketMeta";
import { JsonLd } from "@/components/shared/JsonLd";
import { AUDIENCES, AUDIENCE_ORDER, audienceHref, isAudienceId } from "@/config/audiences";
import { breadcrumbSchema } from "@/lib/schema";

export const instant = false;

/**
 * /for/<type>/sri-lanka: a business type's page with Sri Lankan wording,
 * prices and examples. Same design as /for/<type>; the copy that differs
 * comes from each type's `markets` file and the `lk` overrides in its data.
 */

interface SriLankaRouteProps {
  params: Promise<{ type: string }>;
}

export function generateStaticParams() {
  return AUDIENCE_ORDER.map((type) => ({ type }));
}

export async function generateMetadata({ params }: SriLankaRouteProps): Promise<Metadata> {
  const { type } = await params;
  if (!isAudienceId(type)) return {};
  return audienceMarketMetadata(type, "sri-lanka");
}

export default async function SriLankaRoute({ params }: SriLankaRouteProps) {
  const { type } = await params;
  if (!isAudienceId(type)) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: AUDIENCES[type].label, path: audienceHref(type) },
          { name: "Sri Lanka", path: audienceHref(type, undefined, "sri-lanka") },
        ])}
      />
      <AudienceMarketPage id={type} market="sri-lanka" />
    </>
  );
}
