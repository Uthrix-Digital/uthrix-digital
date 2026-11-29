import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceMarketPage } from "@/app/for/[type]/_components/AudienceMarketPage";
import { audienceMarketMetadata } from "@/app/for/[type]/_components/marketMeta";
import { JsonLd } from "@/components/shared/JsonLd";
import { AUDIENCES, AUDIENCE_ORDER, audienceHref, isAudienceId } from "@/config/audiences";
import { breadcrumbSchema } from "@/lib/schema";

export const instant = false;

/**
 * /for/<type>: the global page for a business type. Its Sri Lanka version
 * is /for/<type>/sri-lanka (./sri-lanka/page.tsx).
 */

interface AudienceRouteProps {
  params: Promise<{ type: string }>;
}

export function generateStaticParams() {
  return AUDIENCE_ORDER.map((type) => ({ type }));
}

export async function generateMetadata({ params }: AudienceRouteProps): Promise<Metadata> {
  const { type } = await params;
  if (!isAudienceId(type)) return {};
  return audienceMarketMetadata(type, "global");
}

export default async function AudienceRoute({ params }: AudienceRouteProps) {
  const { type } = await params;
  if (!isAudienceId(type)) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: AUDIENCES[type].label, path: audienceHref(type) }])}
      />
      <AudienceMarketPage id={type} market="global" />
    </>
  );
}
