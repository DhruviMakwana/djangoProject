import OfficesPage from "@/features/offices/ui/OfficesPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Magneto Offices & Workspaces",
  description:
    "Premium commercial spaces at Magneto Offizo and Magneto Conclave — world-class offices, coworking, and business amenities on G.E. Road, Raipur.",
  keywords: ["Magneto Offizo", "office space Raipur", "Magneto Conclave"],
  path: "/offices",
});

export default function Page() {
  return <OfficesPage />;
}
