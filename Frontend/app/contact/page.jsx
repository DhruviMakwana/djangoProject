import ContactPage from "@/features/contact/ui/ContactPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("contact");
}

export default function Page() {
  return <ContactPage />;
}
