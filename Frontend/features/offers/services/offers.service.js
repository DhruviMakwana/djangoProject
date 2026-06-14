import { fetchOffersPagePayload } from "../api/offers.api";

export function loadOffersPage() {
  return fetchOffersPagePayload();
}
