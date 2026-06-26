import ClubroomPage from "@/features/clubroom/ui/ClubroomPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("clubroom");
}

export default function Page() {
  return <ClubroomPage />;
}
