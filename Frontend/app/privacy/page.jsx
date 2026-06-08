import PrivacyPage from "@/features/privacy/ui/PrivacyPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Magneto The Mall collects, uses, and protects your personal information when you visit our website or mall in Raipur.",
  keywords: ["Magneto Mall privacy policy"],
  path: "/privacy",
});

export default function Page() {
  return <PrivacyPage />;
}
