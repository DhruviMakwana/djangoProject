import ClubroomEnquirePage from "@/features/clubroom/ui/ClubroomEnquirePage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Club Room Enquiry",
  description:
    "Enquire about guest rooms, stays, and Club Room experiences at Magneto The Mall, Raipur.",
  keywords: ["Magneto Club Room", "club room enquiry Raipur", "private events Magneto Mall"],
  path: "/clubroom/enquire",
});

export default function Page() {
  return <ClubroomEnquirePage />;
}
