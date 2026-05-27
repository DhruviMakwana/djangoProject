import { fetchAboutPagePayload } from "../api/about.api";

export function loadAboutPage() {
  return fetchAboutPagePayload();
}
