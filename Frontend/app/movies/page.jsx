import MoviesPage from "@/features/movies/ui/MoviesPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("movies");
}

export default function Page() {
  return <MoviesPage />;
}
