import StorePage from "@/features/store/ui/StorePage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("store");
}

export default function Page() {
  return <StorePage />;
}
