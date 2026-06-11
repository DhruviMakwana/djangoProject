import OfficeEnquirePage from "@/features/offices/ui/OfficeEnquirePage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Office & Workspace Enquiry",
  description:
    "Enquire about Magneto Offizo workspaces, floor plans, and leasing at Magneto The Mall, Raipur.",
  keywords: ["Magneto Offizo", "office space Raipur", "mall office leasing", "G.E. Road workspace"],
  path: "/clubroom/offices/enquire",
});

export default function Page() {
  return <OfficeEnquirePage />;
}
