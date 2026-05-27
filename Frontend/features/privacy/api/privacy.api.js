import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchPrivacyPagePayload() {
  const api = getServerPublicClient();
  return api.getPrivacy();
}
