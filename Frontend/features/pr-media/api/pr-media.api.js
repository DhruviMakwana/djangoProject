import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchPrMediaPagePayload() {
  const api = getServerPublicClient();
  return api.getPrMedia();
}
