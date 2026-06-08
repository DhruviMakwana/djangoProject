/** One unique food photo per outlet — never logos, never shared by index position */

import { MALL_DINING_BY_TITLE, MALL_FOOD_PHOTO_POOL } from "./mallPhotos";

export const DINING_SPOT_IMAGE_BY_TITLE = {
  "Barbeque Nation": "/images/dining/barbeque-nation.jpg",
  "Baskin Robbins": "/images/dining/baskin-robbins.jpg",
  CCD: "/images/dining/cafe-coffee-day.jpg",
  Ccd: "/images/dining/cafe-coffee-day.jpg",
  "Corn & Corn": "/images/dining/corn-street-food.jpg",
  "Corn & Cream": "/images/dining/corn-cream.jpg",
  "DOMINO'S": "/images/dining/dominos.jpg",
  "Domino'S": "/images/dining/dominos.jpg",
  "Domino's": "/images/dining/dominos.jpg",
  "Dosa Plaza": "/images/dining/dosa-plaza.jpg",
  Haldiram: "/images/dining/haldirams.jpg",
  "Haldiram's": "/images/dining/haldirams.jpg",
  keventer: "/images/dining/keventer.jpg",
  KFC: "/images/dining/kfc.jpg",
  Kfc: "/images/dining/kfc.jpg",
  "McDONALD'S": "/images/dining/mcdonalds.jpg",
  "McDonald's": "/images/dining/mcdonalds.jpg",
  "Momos Adda": "/images/dining/momos-adda.jpg",
  "Moti Mahal Delux": "/images/dining/moti-mahal.jpg",
  "Pizza Hut": "/images/dining/pizza-hut.jpg",
  "Sandwich Junction": "/images/dining/sandwich-junction.jpg",
  "Shree G Mukhwas": "/images/dining/mukhwas.jpg",
  "SIP N SNACKS": "/images/dining/sip-n-snacks.jpg",
  "Sip N Snacks": "/images/dining/sip-n-snacks.jpg",
  TDS: "/images/dining/tds.jpg",
  Tds: "/images/dining/tds.jpg",
  "The London Shakes": "/images/dining/london-shakes.jpg",
  "Wow Chicken": "/images/dining/wow-chicken.jpg",
  "Cafe Coffee Day": "/images/dining/cafe-coffee-day.jpg",
  Subway: "/images/dining/subway.jpg",
};

export const DINING_FOOD_PHOTO_POOL = [...new Set(Object.values(DINING_SPOT_IMAGE_BY_TITLE))];

function normalizeFoodName(name) {
  return String(name)
    .toLowerCase()
    .replace(/[''`´]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const DINING_SPOT_IMAGE_BY_NORMALIZED = Object.fromEntries(
  Object.entries(DINING_SPOT_IMAGE_BY_TITLE).map(([title, path]) => [normalizeFoodName(title), path])
);

const DINING_KEYWORD_RULES = [
  ["barbeque", "Barbeque Nation"],
  ["baskin", "Baskin Robbins"],
  ["ccd", "CCD"],
  ["coffee", "Cafe Coffee Day"],
  ["corn and corn", "Corn & Corn"],
  ["corn and cream", "Corn & Cream"],
  ["domino", "Domino's"],
  ["dosa", "Dosa Plaza"],
  ["haldiram", "Haldiram's"],
  ["keventer", "keventer"],
  ["kfc", "KFC"],
  ["mcdonald", "McDonald's"],
  ["momos", "Momos Adda"],
  ["moti mahal", "Moti Mahal Delux"],
  ["mukhwas", "Shree G Mukhwas"],
  ["pizza hut", "Pizza Hut"],
  ["sandwich", "Sandwich Junction"],
  ["sip n snack", "SIP N SNACKS"],
  ["london shakes", "The London Shakes"],
  ["wow chicken", "Wow Chicken"],
  ["subway", "Subway"],
];

function hashPick(str, pool) {
  if (!pool.length) return null;
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash + str.charCodeAt(i) * (i + 1)) % 2147483647;
  }
  return pool[hash % pool.length];
}

export function diningImageForTitle(title, fallbackIndex = 0) {
  if (!title) return null;

  const mallExact = MALL_DINING_BY_TITLE[title];
  if (mallExact) return mallExact;

  const exact = DINING_SPOT_IMAGE_BY_TITLE[title];
  if (exact) return exact;

  const normalized = normalizeFoodName(title);
  const byNorm = DINING_SPOT_IMAGE_BY_NORMALIZED[normalized];
  if (byNorm) return byNorm;

  for (const [keyword, mappedTitle] of DINING_KEYWORD_RULES) {
    if (normalized.includes(keyword)) {
      const mallMapped = MALL_DINING_BY_TITLE[mappedTitle];
      if (mallMapped) return mallMapped;
      return DINING_SPOT_IMAGE_BY_TITLE[mappedTitle];
    }
  }

  const mallPool = [...MALL_FOOD_PHOTO_POOL, ...DINING_FOOD_PHOTO_POOL];

  // Stable per-name fallback (not carousel index — that caused duplicate pizza images)
  return (
    hashPick(normalized, mallPool) ||
    mallPool[Math.abs(fallbackIndex) % mallPool.length]
  );
}
