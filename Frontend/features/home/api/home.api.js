import { createPublicApiClient, getServerPublicClient } from "@/core/api/publicClient";

export async function fetchHomePagePayload() {
  const api = getServerPublicClient();
  return api.getHome();
}

export async function postNewsletterSubscription(payload) {
  const api = createPublicApiClient();
  return api.subscribeNewsletter(payload);
}
