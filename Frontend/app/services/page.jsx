import ServicesPage from "@/features/services/ui/ServicesPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("services");
}

export default function Page() {
  return <ServicesPage />;
}
