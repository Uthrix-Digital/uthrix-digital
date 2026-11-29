import type { AudienceId } from "@/config/audiences";
import type { Market } from "@/config/markets";
import { HospitalityPage } from "./hospitality/HospitalityPage";
import { ProductSellersPage } from "./product-sellers/ProductSellersPage";
import { ServiceBusinessesPage } from "./service-businesses/ServiceBusinessesPage";

/** The landing page for a business type, in the given market. */
export function AudienceMarketPage({ id, market }: { id: AudienceId; market: Market }) {
  switch (id) {
    case "hospitality":
      return <HospitalityPage market={market} />;
    case "product-sellers":
      return <ProductSellersPage market={market} />;
    case "service-businesses":
      return <ServiceBusinessesPage market={market} />;
  }
}
