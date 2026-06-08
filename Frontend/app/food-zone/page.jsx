import FoodZonePage from "@/features/food-zone/ui/FoodZonePage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Food Court & Dining",
  description:
    "Savour 20+ cuisines at Magneto Mall's 30,000 sq ft food court — Barbeque Nation, McDonald's, KFC, Domino's, Subway, Pizza Hut, CCD, Haldiram's, and more in Raipur.",
  keywords: ["Magneto Mall food court", "restaurants Raipur", "Barbeque Nation Raipur"],
  path: "/food-zone",
});

export default function Page() {
  return <FoodZonePage />;
}
