import { fetchOfficesPagePayload } from "../api/offices.api";

export function loadOfficesPage() {
  return fetchOfficesPagePayload();
}
