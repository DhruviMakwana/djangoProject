/** Gallery fallbacks — real Magneto Mall photos where available */

import { DINING_FOOD_PHOTO_POOL, diningImageForTitle } from "./diningSpotImages";
import { MALL_PHOTOS } from "./mallPhotos";

const JPG_ONLY = (arr) => arr.filter((p) => /\.(jpe?g)$/i.test(p));

export const OFFICIAL_GALLERY = {
  food: [
    MALL_PHOTOS.foodCourt,
    MALL_PHOTOS.foodShakesMomos,
    MALL_PHOTOS.foodKfc,
    MALL_PHOTOS.atriumMulti,
    ...DINING_FOOD_PHOTO_POOL,
  ],
  store: JPG_ONLY([
    MALL_PHOTOS.storesNykaa,
    MALL_PHOTOS.storesLifestyle,
    MALL_PHOTOS.storesSunglass,
    MALL_PHOTOS.atriumSnitch,
    MALL_PHOTOS.corridorCrossword,
  ]),
  offices: JPG_ONLY([
    "/images/official/offices-gallery-07.jpg",
    "/images/official/offices-gallery-08.jpg",
    "/images/official/offices-gallery-09.jpg",
    "/images/official/offices-gallery-10.jpg",
  ]),
  clubroom: JPG_ONLY([
    "/images/official/clubroom-banner.jpg",
    "/images/official/guestrooms-gallery-07.jpg",
    "/images/official/guestrooms-gallery-08.jpg",
    "/images/official/guestrooms-gallery-09.jpg",
    "/images/official/guestrooms-gallery-10.jpg",
  ]),
  fun: JPG_ONLY([
    MALL_PHOTOS.funTimezone,
    MALL_PHOTOS.atriumPvr,
    MALL_PHOTOS.funKidsCar,
    MALL_PHOTOS.atriumMulti,
  ]),
  about: JPG_ONLY([
    MALL_PHOTOS.exterior,
    MALL_PHOTOS.atriumMulti,
    MALL_PHOTOS.foodCourt,
    MALL_PHOTOS.funTimezone,
    MALL_PHOTOS.storesLifestyle,
    MALL_PHOTOS.storesNykaa,
    MALL_PHOTOS.atriumSnitch,
    MALL_PHOTOS.storesSunglass,
  ]),
  movies: [MALL_PHOTOS.atriumPvr, "/images/official/movies-banner.png"],
};

export function pickGalleryImage(pool, index = 0) {
  const images = OFFICIAL_GALLERY[pool] || [];
  if (!images.length) return null;
  return images[Math.abs(index) % images.length];
}

export function foodImageForName(name, fallbackIndex = 0) {
  return diningImageForTitle(name, fallbackIndex) || pickGalleryImage("food", fallbackIndex);
}

export function storeImageForCategory(category, index = 0) {
  const cat = (category || "").toLowerCase();
  const offset = {
    sportswear: 0,
    footwear: 1,
    fashion: 2,
    beauty: 3,
    kids: 4,
    wellness: 1,
    entertainment: 0,
    supermarket: 2,
    hypermarket: 2,
  };
  for (const [key, val] of Object.entries(offset)) {
    if (cat.includes(key)) return pickGalleryImage("store", val);
  }
  return pickGalleryImage("store", index);
}
