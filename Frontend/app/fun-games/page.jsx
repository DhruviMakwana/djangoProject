import FunGamesPage from "@/features/fun-games/ui/FunGamesPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Fun & Games Zone",
  description:
    "Timezone arcade, Jumpy, Kool Kidz, and family entertainment at Magneto The Mall — affordable adventure and gaming for every age group in Raipur.",
  keywords: ["Timezone Raipur", "arcade Magneto Mall", "kids games Raipur"],
  path: "/fun-games",
});

export default function Page() {
  return <FunGamesPage />;
}
