import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchClubroomPagePayload() {
  const api = getServerPublicClient();
  return api.getClubroom();
}
