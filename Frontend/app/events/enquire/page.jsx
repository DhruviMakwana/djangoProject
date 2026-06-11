import EventEnquirePage from "@/features/events/ui/EventEnquirePage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Event Booking & Enquiry",
  description:
    "Enquire about exhibitions, brand activations, and celebrations at Magneto The Mall, Raipur. Submit your event details and our team will respond.",
  keywords: ["Magneto Mall event booking", "mall event enquiry Raipur", "brand activation Magneto"],
  path: "/events/enquire",
});

export default function Page() {
  return <EventEnquirePage />;
}
