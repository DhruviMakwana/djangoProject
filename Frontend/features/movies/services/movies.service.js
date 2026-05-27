import { fetchMoviesPagePayload } from "../api/movies.api";

export function loadMoviesPage() {
  return fetchMoviesPagePayload();
}
