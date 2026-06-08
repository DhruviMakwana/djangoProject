import MallMapPage from "@/features/mall-map/ui/MallMapPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Interactive Mall Map",
  description:
    "Navigate Magneto The Mall with our interactive floor map — find stores, restaurants, PVR, and amenities across Upper Basement, Ground, First, Second, and Third floors.",
  keywords: ["Magneto Mall map", "store locator Raipur", "mall floor plan"],
  path: "/mall-map",
});

export default function Page() {
  return <MallMapPage />;
}
