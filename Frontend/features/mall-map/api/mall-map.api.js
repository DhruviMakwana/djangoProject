import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchMallMapPayload() {
  const api = getServerPublicClient();
  return api.getMallMap();
}
