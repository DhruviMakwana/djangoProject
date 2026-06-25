/** Canonical mall floor labels for store / food-zone filters */

export const MALL_FLOOR_ORDER = [
  "Ground Floor",
  "First Floor",
  "Second Floor",
  "Third Floor",
  "Fourth Floor",
  "Fifth Floor",
  "Sixth Floor",
];

const FLOOR_ALIASES = {
  ground: "Ground Floor",
  gf: "Ground Floor",
  "ground floor": "Ground Floor",
  first: "First Floor",
  "1st floor": "First Floor",
  "first floor": "First Floor",
  second: "Second Floor",
  "2nd floor": "Second Floor",
  "second floor": "Second Floor",
  third: "Third Floor",
  "3rd floor": "Third Floor",
  "third floor": "Third Floor",
  fourth: "Fourth Floor",
  "4th floor": "Fourth Floor",
  "fourth floor": "Fourth Floor",
  fifth: "Fifth Floor",
  "5th floor": "Fifth Floor",
  "fifth floor": "Fifth Floor",
  sixth: "Sixth Floor",
  "6th floor": "Sixth Floor",
  "sixth floor": "Sixth Floor",
  "food court": "Second Floor",
  foodcourt: "Second Floor",
};

/** Normalize CMS floor strings; food court tenants map to the food-court level. */
export function normalizeFloorLabel(floor) {
  if (!floor || typeof floor !== "string") return "";
  const trimmed = floor.trim();
  if (!trimmed) return "";
  const key = trimmed.toLowerCase();
  if (FLOOR_ALIASES[key]) return FLOOR_ALIASES[key];
  if (MALL_FLOOR_ORDER.includes(trimmed)) return trimmed;
  return trimmed;
}

/** Floor filter chips: All Floors + known floors that appear in data (sorted). */
export function buildFloorFilterOptions(floorValues = []) {
  const normalized = new Set(
    floorValues.map(normalizeFloorLabel).filter(Boolean)
  );
  const ordered = MALL_FLOOR_ORDER.filter((f) => normalized.has(f));
  const extras = [...normalized]
    .filter((f) => !MALL_FLOOR_ORDER.includes(f))
    .sort((a, b) => a.localeCompare(b));
  return ["All Floors", ...ordered, ...extras];
}
