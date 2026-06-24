import OfficeEnquirePage from "@/features/offices/ui/OfficeEnquirePage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("clubroom_offices_enquire");
}

export default function Page() {
  return <OfficeEnquirePage />;
}
