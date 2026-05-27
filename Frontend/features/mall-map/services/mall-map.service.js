import { fetchMallMapPayload } from "../api/mall-map.api";

export function loadMallMapPage() {
  return fetchMallMapPayload();
}
