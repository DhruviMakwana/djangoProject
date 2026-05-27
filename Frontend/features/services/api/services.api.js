import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchServicesPagePayload() {
  const api = getServerPublicClient();
  return api.getServices();
}
