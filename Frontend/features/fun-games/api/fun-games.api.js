import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchFunGamesPagePayload() {
  const api = getServerPublicClient();
  return api.getFunGames();
}
