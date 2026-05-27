import { fetchStorePagePayload } from "../api/store.api";

export function loadStorePage() {
  return fetchStorePagePayload();
}
