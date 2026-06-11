import { fetchPrMediaPagePayload } from "../api/pr-media.api";

export function loadPrMediaPage() {
  return fetchPrMediaPagePayload();
}
