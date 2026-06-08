/** Local movie poster assets — always preferred over CMS/PPT paths */
export const MOVIE_POSTER_BY_TITLE = {
  Chhaava: "/images/movies/chhaava.jpg",
  "Sky Force": "/images/movies/skyforce.jpg",
  Deva: "/images/movies/deva.jpg",
  "Mufasa: The Lion King": "/images/movies/mufasa.jpg",
  "Pushpa 2: The Rule": "/images/movies/pushpa2.jpg",
  "Sonic the Hedgehog 3": "/images/movies/sonic3.jpg",
};

const BAD_POSTER_HINTS = [
  "food",
  "culinary",
  "slide07",
  "slide13",
  "slide16",
  "slide06",
  "ppt/",
  "mv-poster",
  "movie-poster-",
];

export function resolveMoviePoster(title, posterFromApi) {
  if (MOVIE_POSTER_BY_TITLE[title]) return MOVIE_POSTER_BY_TITLE[title];
  if (!posterFromApi) return null;
  const low = String(posterFromApi).toLowerCase();
  if (BAD_POSTER_HINTS.some((hint) => low.includes(hint))) return null;
  return posterFromApi;
}
