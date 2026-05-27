import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchFoodZonePagePayload() {
  const api = getServerPublicClient();
  return api.getFoodZone();
}
