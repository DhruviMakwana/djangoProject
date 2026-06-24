import OffersPage from "@/features/offers/ui/OffersPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("offers");
}

export default function Page() {
  return <OffersPage />;
}
