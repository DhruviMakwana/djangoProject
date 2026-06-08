/** Real Magneto Mall photos — synced from client magneto_photos folder */

export const MALL = "/images/mall";

export const MALL_PHOTOS = {
  exterior: `${MALL}/exterior-dusk.jpg`,
  exteriorHero: `${MALL}/exterior-dusk-hero.jpg`,
  atriumMulti: `${MALL}/atrium-multilevel.jpg`,
  atriumMultiHero: `${MALL}/atrium-multilevel-hero.jpg`,
  atriumPvr: `${MALL}/atrium-pvr-wings.jpg`,
  atriumPvrHero: `${MALL}/atrium-pvr-wings-hero.jpg`,
  atriumSnitch: `${MALL}/atrium-snitch-escalator.jpg`,
  corridorCrossword: `${MALL}/corridor-crossword.jpg`,
  foodCourt: `${MALL}/food-court-wide.jpg`,
  foodShakesMomos: `${MALL}/food-london-shakes-momos.jpg`,
  foodKfc: `${MALL}/food-kfc-pantaloons.jpg`,
  funTimezone: `${MALL}/fun-timezone.jpg`,
  funKidsCar: `${MALL}/fun-kids-car.jpg`,
  storesLifestyle: `${MALL}/stores-lifestyle-homecentre.jpg`,
  storesNykaa: `${MALL}/stores-nykaa-blackberrys.jpg`,
  storesSunglass: `${MALL}/stores-sunglass-stevemadden.jpg`,
};

/** Outlet-specific photos live in /images/dining — only map names with no dining asset */
export const MALL_DINING_BY_TITLE = {};

export const MALL_FOOD_PHOTO_POOL = [
  MALL_PHOTOS.foodCourt,
  MALL_PHOTOS.foodShakesMomos,
  MALL_PHOTOS.foodKfc,
  MALL_PHOTOS.atriumMulti,
];

export const BRAND_LOGO = "/brand/avinash-magneto-logo.png";

export const HOME_HERO_SLIDES = [
  MALL_PHOTOS.exteriorHero,
  MALL_PHOTOS.atriumMultiHero,
  MALL_PHOTOS.atriumPvrHero,
];

/** One unique photo per Fun & Games attraction */
export const FUN_FEATURE_IMAGES = {
  TIMEZONE: MALL_PHOTOS.funTimezone,
  JUMPY: MALL_PHOTOS.atriumPvr,
  "KOOL KIDZ": MALL_PHOTOS.funKidsCar,
  "KIDS CAR": MALL_PHOTOS.atriumSnitch,
  "Doodle & Dandy": MALL_PHOTOS.atriumMulti,
  "Doodle Dandy": MALL_PHOTOS.atriumMulti,
};

export function funImageForTitle(title) {
  if (!title) return null;
  const exact = FUN_FEATURE_IMAGES[title];
  if (exact) return exact;
  const key = Object.keys(FUN_FEATURE_IMAGES).find(
    (k) => k.toLowerCase() === String(title).trim().toLowerCase()
  );
  return key ? FUN_FEATURE_IMAGES[key] : null;
}
