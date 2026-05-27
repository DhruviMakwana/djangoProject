import { fetchEventsPagePayload } from "../api/events.api";

export function loadEventsPage() {
  return fetchEventsPagePayload();
}
