/** Mall floor plan coordinate space — wide canvas for realistic layouts */

export const MALL_VIEWBOX = { w: 200, h: 110 };

export function centerOf(block) {
  return { cx: block.x + block.w / 2, cy: block.y + block.h / 2 };
}
