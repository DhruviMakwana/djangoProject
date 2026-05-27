import { getServerPublicClient } from "@/core/api/publicClient";

export async function fetchMoviesPagePayload() {
  const api = getServerPublicClient();
  return api.getMovies();
}
