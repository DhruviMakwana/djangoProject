import { fetchContactPagePayload, postContactInquiry } from "../api/contact.api";

export function loadContactPage() {
  return fetchContactPagePayload();
}

export function submitContactInquiry(payload) {
  return postContactInquiry(payload);
}
