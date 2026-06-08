import ContactPage from "@/features/contact/ui/ContactPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Contact & Visit Us",
  description:
    "Reach Magneto The Mall guest services, leasing, and office teams. Visit us at G.E. Road, Raipur — open 11 AM to 10 PM daily. Enquiries welcome via our contact form.",
  keywords: ["Magneto Mall contact", "G.E. Road Raipur mall address", "mall leasing Raipur"],
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
