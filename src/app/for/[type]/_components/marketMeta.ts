import type { Metadata } from "next";
import {
  AUDIENCES,
  AUDIENCE_ORDER,
  audienceHref,
  audienceLanguages,
  type AudienceId,
} from "@/config/audiences";
import type { ByMarket, Market } from "@/config/markets";
import { HOSPITALITY_MARKETS } from "./hospitality/markets";
import { SELLERS_MARKETS } from "./product-sellers/markets";
import { SERVICES_MARKETS } from "./service-businesses/markets";

interface MarketMeta {
  metaTitle: string;
  metaDescription: string;
}

/**
 * Title and description of every "Who we help" page in every market.
 * Read by the /for/<type> and /for/<type>/sri-lanka routes, the sitemap and
 * llms.txt, so a page's listing always matches the page.
 */
export const AUDIENCE_MARKET_META: Record<AudienceId, ByMarket<MarketMeta>> = {
  hospitality: HOSPITALITY_MARKETS,
  "product-sellers": SELLERS_MARKETS,
  "service-businesses": SERVICES_MARKETS,
};

/** Every Sri Lanka page, for the sitemap and llms.txt. */
export const SRI_LANKA_PAGES = AUDIENCE_ORDER.map((id) => ({
  id,
  title: `${AUDIENCES[id].label} in Sri Lanka`,
  path: audienceHref(id, undefined, "sri-lanka"),
  description: AUDIENCE_MARKET_META[id]["sri-lanka"].metaDescription,
}));

export function audienceMarketMetadata(id: AudienceId, market: Market): Metadata {
  const { metaTitle, metaDescription } = AUDIENCE_MARKET_META[id][market];
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: audienceHref(id, undefined, market),
      languages: audienceLanguages(id),
    },
  };
}
