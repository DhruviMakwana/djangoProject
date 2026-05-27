import { fetchPrivacyPagePayload } from "../api/privacy.api";

export function loadPrivacyPage() {
  return fetchPrivacyPagePayload();
}
