import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchEventsPagePayload() {
  const api = getServerPublicClient();
  return api.getEvents();
}
