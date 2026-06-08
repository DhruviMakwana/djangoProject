import EventsPage from "@/features/events/ui/EventsPage";
import { pageMetadata } from "@/shared/seo/siteMetadata";

export const metadata = pageMetadata({
  title: "Events & Celebrations",
  description:
    "Festivals, fashion previews, live performances, and exclusive evenings at Magneto The Mall — Raipur's premier venue for memorable celebrations and brand activations.",
  keywords: ["Magneto Mall events", "Raipur mall events", "fashion shows Raipur"],
  path: "/events",
});

export default function Page() {
  return <EventsPage />;
}
