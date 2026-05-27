import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchStorePagePayload() {
  const api = getServerPublicClient();
  return api.getStore();
}
