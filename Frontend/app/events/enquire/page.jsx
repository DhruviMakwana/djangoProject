import EventEnquirePage from "@/features/events/ui/EventEnquirePage";
import { buildPageMetadata } from "@/shared/seo/buildPageMetadata";

export async function generateMetadata() {
  return buildPageMetadata("events_enquire");
}

export default function Page() {
  return <EventEnquirePage />;
}
