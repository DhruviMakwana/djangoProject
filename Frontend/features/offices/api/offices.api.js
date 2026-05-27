import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchOfficesPagePayload() {
  const api = getServerPublicClient();
  return api.getOffices();
}
