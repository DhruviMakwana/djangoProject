/** Local movie poster assets — PVR Magneto Mall / BookMyShow now showing */
export const MOVIE_POSTER_BY_TITLE = {
  "Hai Jawani Toh Ishq Hona Hai": "/images/movies/hai-jawani.jpg",
  Peddi: "/images/movies/peddi.jpg",
  "He-Man and The Masters of The Universe": "/images/movies/heman.jpg",
  Bandar: "/images/movies/bandar.jpg",
  "Pati Patni Aur Woh": "/images/movies/pati-patni-aur-woh.jpg",
  Krishnavataram: "/images/movies/krishnavataram.jpg",
  "Chand Mera Dil": "/images/movies/chand-mera-dil.jpg",
  "Bhoot Bangla": "/images/movies/bhoot-bangla.jpg",
  Obsession: "/images/movies/obsession.jpg",
  "BTS World Tour 'Arirang' in Busan: Live Viewing": "/images/movies/bts-arirang.jpg",
  "Mayaru Bhauji 2": "/images/movies/mayaru-bhauji-2.jpg",
  Dilwala: "/images/movies/dilwala.jpg",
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
