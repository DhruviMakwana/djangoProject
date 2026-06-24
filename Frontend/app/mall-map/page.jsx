import MallMapPage from "@/features/mall-map/ui/MallMapPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("mall_map");
}

export default function Page() {
  return <MallMapPage />;
}
