import { MALL_PHOTOS } from "./mallPhotos";

/** Venue-specific clubroom card images (avoid guest-room photos on pub / cinema cards) */
const CLUBROOM_VENUE_IMAGES = {
  "10 downing street pub": MALL_PHOTOS.foodCourt,
  "10 downing street": MALL_PHOTOS.foodCourt,
  "pvr cinemas": MALL_PHOTOS.atriumPvr,
  pvr: MALL_PHOTOS.atriumPvr,
  "guest room": "/images/official/guestrooms-gallery-07.jpg",
  "deluxe room": "/images/official/guestrooms-gallery-08.jpg",
  "executive suite": "/images/official/guestrooms-gallery-09.jpg",
  "hotel hyatt": "/images/official/clubroom-banner.jpg",
};

export function clubroomImageForVenue(name) {
  const key = String(name || "")
    .trim()
    .toLowerCase();
  return CLUBROOM_VENUE_IMAGES[key] || null;
}
