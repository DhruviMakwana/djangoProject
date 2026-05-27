import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchAboutPagePayload() {
  const api = getServerPublicClient();
  return api.getAbout();
}
