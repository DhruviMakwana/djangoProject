import EventsPage from "@/features/events/ui/EventsPage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("events");
}

export default function Page() {
  return <EventsPage />;
}
