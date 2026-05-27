import { createPublicApiClient, getServerPublicClient } from "@/core/api/publicClient";

export async function fetchContactPagePayload() {
  const api = getServerPublicClient();
  return api.getContact();
}

export async function postContactInquiry(payload) {
  const api = createPublicApiClient();
  return api.submitContactInquiry(payload);
}
