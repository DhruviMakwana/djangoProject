import { fetchHomePagePayload, postNewsletterSubscription } from "../api/home.api";

export function loadHomePage() {
  return fetchHomePagePayload();
}

export function subscribeNewsletter(email) {
  return postNewsletterSubscription({ email });
}
