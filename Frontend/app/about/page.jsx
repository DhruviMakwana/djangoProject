import AboutPage from "@/features/about/ui/AboutPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("about");
}

export default function Page() {
  return <AboutPage />;
}
