import ClubroomEnquirePage from "@/features/clubroom/ui/ClubroomEnquirePage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("clubroom_enquire");
}

export default function Page() {
  return <ClubroomEnquirePage />;
}
