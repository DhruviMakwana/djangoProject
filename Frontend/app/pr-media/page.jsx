import PrMediaPage from "@/features/pr-media/ui/PrMediaPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("pr_media");
}

export default function Page() {
  return <PrMediaPage />;
}
