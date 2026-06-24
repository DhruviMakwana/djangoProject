import HomePage from "@/features/home/ui/HomePage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("home");
}

export default function Page() {
  return <HomePage />;
}
