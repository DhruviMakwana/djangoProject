import { createMagnetoApiClient } from "./createMagnetoApiClient";
import { getPublicApiBaseUrl } from "@/core/config/env";

/**
 * Shared read-only client for public routes (server or browser).
 */
export function createPublicApiClient() {
  return createMagnetoApiClient({
    baseUrl: getPublicApiBaseUrl(),
  });
}

/** Preferred in Server Components and route handlers. */
export function getServerPublicClient() {
  return createPublicApiClient();
}
