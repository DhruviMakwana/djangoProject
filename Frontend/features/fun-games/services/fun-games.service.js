import { fetchFunGamesPagePayload } from "../api/fun-games.api";

export function loadFunGamesPage() {
  return fetchFunGamesPagePayload();
}
