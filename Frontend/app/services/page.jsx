import ServicesPage from "@/features/services/ui/ServicesPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Guest Services & Amenities",
  description:
    "Concierge, valet, wheelchair access, customer care, and premium guest services at Magneto The Mall — everything you need for a seamless visit in Raipur.",
  keywords: ["mall amenities Raipur", "customer services Magneto"],
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
