import PrivacyPage from "@/features/privacy/ui/PrivacyPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("privacy");
}

export default function Page() {
  return <PrivacyPage />;
}
