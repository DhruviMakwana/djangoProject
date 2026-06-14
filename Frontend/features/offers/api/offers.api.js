import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchOffersPagePayload() {
  const api = getServerPublicClient();
  return api.getOffers();
}
