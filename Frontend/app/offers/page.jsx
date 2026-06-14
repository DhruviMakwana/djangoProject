import OffersPage from "@/features/offers/ui/OffersPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Offers",
  description: "Current offers and promotions at Magneto The Mall, Raipur.",
  keywords: ["Magneto Mall offers", "mall deals Raipur", "shopping offers"],
  path: "/offers",
});

export default function Page() {
  return <OffersPage />;
}
