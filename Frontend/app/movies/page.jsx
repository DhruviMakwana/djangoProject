import MoviesPage from "@/features/movies/ui/MoviesPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "PVR Cinemas & Movies",
  description:
    "Catch the latest blockbusters at PVR Cinemas inside Magneto The Mall, Raipur — premium screens, Dolby sound, and a complete movie-day experience on G.E. Road.",
  keywords: ["PVR Magneto Mall", "movies Raipur", "cinema G.E. Road"],
  path: "/movies",
});

export default function Page() {
  return <MoviesPage />;
}
