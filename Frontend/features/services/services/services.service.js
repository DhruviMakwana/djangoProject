import { fetchServicesPagePayload } from "../api/services.api";

export function loadServicesPage() {
  return fetchServicesPagePayload();
}
