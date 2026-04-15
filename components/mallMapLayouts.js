/**
 * Irregular mall footprints — viewBox 200×110 (wide plan).
 * tier: xl (anchor / department) → sm (kiosk / small unit)
 */

/** Font sizes are SVG user units (scale with viewBox & zoom — use numeric fontSize, not px) */
export const LABEL_TIER = {
  xl: { fs: 7.2, maxChars: 22, wrap: 3 },
  lg: { fs: 5.6, maxChars: 18, wrap: 3 },
  md: { fs: 4.2, maxChars: 14, wrap: 3 },
  sm: { fs: 3.2, maxChars: 11, wrap: 2 },
};

/** Ground — L-wing + spine gap + R-wing + food / services strip */
export const LAYOUT_GROUND = [
  { x: 4, y: 6, w: 92, h: 26, tier: "xl" },
  { x: 4, y: 36, w: 44, h: 15, tier: "lg" },
  { x: 52, y: 36, w: 44, h: 15, tier: "md" },
  { x: 4, y: 55, w: 28, h: 14, tier: "md" },
  { x: 36, y: 55, w: 28, h: 14, tier: "md" },
  { x: 68, y: 55, w: 28, h: 14, tier: "md" },
  { x: 4, y: 73, w: 28, h: 12, tier: "sm" },
  { x: 36, y: 73, w: 28, h: 12, tier: "sm" },
  { x: 68, y: 73, w: 28, h: 12, tier: "sm" },
  { x: 4, y: 89, w: 28, h: 12, tier: "sm" },
  { x: 36, y: 89, w: 28, h: 12, tier: "sm" },
  { x: 68, y: 89, w: 28, h: 12, tier: "sm" },
  { x: 108, y: 6, w: 48, h: 18, tier: "lg" },
  { x: 160, y: 6, w: 36, h: 18, tier: "md" },
  { x: 108, y: 28, w: 34, h: 18, tier: "md" },
  { x: 146, y: 28, w: 50, h: 18, tier: "md" },
  { x: 108, y: 50, w: 36, h: 14, tier: "sm" },
  { x: 148, y: 50, w: 48, h: 14, tier: "sm" },
  { x: 108, y: 68, w: 40, h: 16, tier: "md" },
  { x: 152, y: 68, w: 44, h: 16, tier: "md" },
  { x: 108, y: 88, w: 38, h: 12, tier: "sm" },
  { x: 150, y: 88, w: 46, h: 12, tier: "sm" },
  { x: 108, y: 102, w: 44, h: 6, tier: "sm" },
  { x: 156, y: 102, w: 40, h: 6, tier: "sm" },
];

/** First — curved wing feel: offset bays, wider fashion spine */
export const LAYOUT_FIRST = [
  { x: 3, y: 5, w: 56, h: 22, tier: "xl" },
  { x: 63, y: 5, w: 38, h: 22, tier: "xl" },
  { x: 105, y: 5, w: 42, h: 22, tier: "lg" },
  { x: 151, y: 5, w: 46, h: 22, tier: "lg" },
  { x: 3, y: 31, w: 34, h: 15, tier: "md" },
  { x: 41, y: 31, w: 34, h: 15, tier: "md" },
  { x: 79, y: 31, w: 34, h: 15, tier: "md" },
  { x: 117, y: 31, w: 38, h: 15, tier: "md" },
  { x: 159, y: 31, w: 38, h: 15, tier: "md" },
  { x: 3, y: 50, w: 30, h: 14, tier: "sm" },
  { x: 37, y: 50, w: 30, h: 14, tier: "sm" },
  { x: 71, y: 50, w: 30, h: 14, tier: "sm" },
  { x: 105, y: 50, w: 46, h: 14, tier: "md" },
  { x: 155, y: 50, w: 42, h: 14, tier: "md" },
  { x: 3, y: 68, w: 44, h: 14, tier: "sm" },
  { x: 51, y: 68, w: 44, h: 14, tier: "sm" },
  { x: 99, y: 68, w: 48, h: 14, tier: "md" },
  { x: 151, y: 68, w: 46, h: 14, tier: "md" },
  { x: 3, y: 86, w: 38, h: 12, tier: "sm" },
  { x: 45, y: 86, w: 38, h: 12, tier: "sm" },
  { x: 87, y: 86, w: 52, h: 12, tier: "sm" },
  { x: 143, y: 86, w: 54, h: 12, tier: "sm" },
  { x: 3, y: 102, w: 96, h: 6, tier: "sm" },
  { x: 103, y: 102, w: 94, h: 6, tier: "sm" },
];

/** Second — jewellery band (north) + fashion (south) */
export const LAYOUT_SECOND = [
  { x: 6, y: 4, w: 44, h: 18, tier: "lg" },
  { x: 54, y: 4, w: 44, h: 18, tier: "lg" },
  { x: 102, y: 4, w: 44, h: 18, tier: "lg" },
  { x: 150, y: 4, w: 44, h: 18, tier: "lg" },
  { x: 6, y: 26, w: 36, h: 14, tier: "md" },
  { x: 46, y: 26, w: 36, h: 14, tier: "md" },
  { x: 86, y: 26, w: 36, h: 14, tier: "md" },
  { x: 126, y: 26, w: 36, h: 14, tier: "md" },
  { x: 166, y: 26, w: 28, h: 14, tier: "md" },
  { x: 6, y: 44, w: 32, h: 14, tier: "sm" },
  { x: 42, y: 44, w: 32, h: 14, tier: "sm" },
  { x: 78, y: 44, w: 32, h: 14, tier: "sm" },
  { x: 114, y: 44, w: 38, h: 14, tier: "sm" },
  { x: 156, y: 44, w: 38, h: 14, tier: "sm" },
  { x: 6, y: 62, w: 58, h: 16, tier: "lg" },
  { x: 68, y: 62, w: 58, h: 16, tier: "md" },
  { x: 130, y: 62, w: 64, h: 16, tier: "md" },
  { x: 6, y: 82, w: 44, h: 12, tier: "sm" },
  { x: 54, y: 82, w: 44, h: 12, tier: "sm" },
  { x: 102, y: 82, w: 44, h: 12, tier: "sm" },
  { x: 150, y: 82, w: 44, h: 12, tier: "sm" },
  { x: 6, y: 98, w: 60, h: 8, tier: "sm" },
  { x: 70, y: 98, w: 60, h: 8, tier: "sm" },
  { x: 134, y: 98, w: 60, h: 8, tier: "sm" },
];

/** Third — cinema block + tech zone (24 units) */
export const LAYOUT_THIRD = [
  { x: 4, y: 4, w: 72, h: 24, tier: "xl" },
  { x: 80, y: 4, w: 58, h: 24, tier: "xl" },
  { x: 142, y: 4, w: 54, h: 24, tier: "lg" },
  { x: 4, y: 32, w: 46, h: 16, tier: "md" },
  { x: 54, y: 32, w: 46, h: 16, tier: "md" },
  { x: 104, y: 32, w: 46, h: 16, tier: "md" },
  { x: 154, y: 32, w: 42, h: 16, tier: "md" },
  { x: 4, y: 52, w: 38, h: 15, tier: "md" },
  { x: 46, y: 52, w: 38, h: 15, tier: "md" },
  { x: 88, y: 52, w: 38, h: 15, tier: "md" },
  { x: 130, y: 52, w: 66, h: 15, tier: "md" },
  { x: 4, y: 71, w: 34, h: 14, tier: "sm" },
  { x: 42, y: 71, w: 34, h: 14, tier: "sm" },
  { x: 80, y: 71, w: 34, h: 14, tier: "sm" },
  { x: 118, y: 71, w: 38, h: 14, tier: "sm" },
  { x: 160, y: 71, w: 36, h: 14, tier: "sm" },
  { x: 4, y: 89, w: 48, h: 10, tier: "sm" },
  { x: 56, y: 89, w: 48, h: 10, tier: "sm" },
  { x: 108, y: 89, w: 44, h: 10, tier: "sm" },
  { x: 156, y: 89, w: 40, h: 10, tier: "sm" },
  { x: 4, y: 102, w: 44, h: 6, tier: "sm" },
  { x: 52, y: 102, w: 44, h: 6, tier: "sm" },
  { x: 100, y: 102, w: 48, h: 6, tier: "sm" },
  { x: 152, y: 102, w: 44, h: 6, tier: "sm" },
];

/** Terrace — organic mix: turf + courts + kiosks */
export const LAYOUT_TERRACE = [
  { x: 8, y: 8, w: 52, h: 22, tier: "xl" },
  { x: 64, y: 8, w: 36, h: 18, tier: "lg" },
  { x: 104, y: 8, w: 42, h: 18, tier: "lg" },
  { x: 150, y: 8, w: 42, h: 18, tier: "lg" },
  { x: 8, y: 34, w: 34, h: 16, tier: "md" },
  { x: 46, y: 34, w: 34, h: 16, tier: "md" },
  { x: 84, y: 34, w: 34, h: 16, tier: "md" },
  { x: 122, y: 34, w: 34, h: 16, tier: "md" },
  { x: 160, y: 34, w: 32, h: 16, tier: "md" },
  { x: 8, y: 54, w: 28, h: 14, tier: "sm" },
  { x: 40, y: 54, w: 28, h: 14, tier: "sm" },
  { x: 72, y: 54, w: 28, h: 14, tier: "sm" },
  { x: 104, y: 54, w: 44, h: 14, tier: "md" },
  { x: 152, y: 54, w: 40, h: 14, tier: "md" },
  { x: 8, y: 72, w: 36, h: 14, tier: "sm" },
  { x: 48, y: 72, w: 36, h: 14, tier: "sm" },
  { x: 88, y: 72, w: 36, h: 14, tier: "sm" },
  { x: 128, y: 72, w: 32, h: 14, tier: "sm" },
  { x: 164, y: 72, w: 28, h: 14, tier: "sm" },
  { x: 8, y: 90, w: 52, h: 10, tier: "sm" },
  { x: 64, y: 90, w: 66, h: 10, tier: "sm" },
  { x: 134, y: 90, w: 58, h: 10, tier: "sm" },
];

/** Fourth — services / banking (same footprint variety as third, shifted) */
export const LAYOUT_FOURTH = LAYOUT_THIRD.map((b, i) => ({
  ...b,
  x: b.x + (i % 2 === 0 ? 0.5 : -0.3),
  y: b.y + (i % 3 === 0 ? 0.4 : 0),
}));

export const LAYOUTS_BY_FLOOR = {
  ground: LAYOUT_GROUND,
  first: LAYOUT_FIRST,
  second: LAYOUT_SECOND,
  third: LAYOUT_THIRD,
  fourth: LAYOUT_FOURTH,
  terrace: LAYOUT_TERRACE,
};
