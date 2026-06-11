import PrMediaPage from "@/features/pr-media/ui/PrMediaPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "PR & Media",
  description:
    "Press coverage, campaigns, social highlights, and media gallery for Magneto The Mall, Raipur.",
  keywords: ["Magneto Mall press", "Magneto media", "mall campaigns Raipur"],
  path: "/pr-media",
});

export default function Page() {
  return <PrMediaPage />;
}
