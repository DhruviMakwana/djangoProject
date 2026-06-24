import FunGamesPage from "@/features/fun-games/ui/FunGamesPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("fun_games");
}

export default function Page() {
  return <FunGamesPage />;
}
