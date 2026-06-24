import FoodZonePage from "@/features/food-zone/ui/FoodZonePage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("food_zone");
}

export default function Page() {
  return <FoodZonePage />;
}
