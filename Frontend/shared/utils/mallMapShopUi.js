import { LABEL_TIER } from "./mallMapLayouts";

/** CSS modifier for mall-map-shop__face--* */
export function shopFaceClass(category = "", zone = "") {
  const c = category.toLowerCase();
  const z = zone.toLowerCase();

  if (c.includes("jewellery")) return "jewellery";
  if (c.includes("beauty") || c.includes("spa") || z === "beauty") return "beauty";
  if (c.includes("dining") || c.includes("café") || c.includes("cafe") || z === "food") return "dining";
  if (c.includes("entertainment") || c.includes("cinema") || c.includes("games") || z === "gaming") {
    return "entertainment";
  }
  if (c.includes("kids")) return "kids";
  if (c.includes("sport")) return "sportswear";
  if (c.includes("electronic")) return "electronics";
  if (c.includes("service") || c.includes("bank") || z === "services") return "service";
  if (c.includes("accessor") || c.includes("optical")) return "accessory";
  return "fashion";
}

export function wrapShopLabel(name, tier = "md") {
  const { maxChars, wrap } = LABEL_TIER[tier] || LABEL_TIER.md;
  const words = String(name || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
    if (lines.length >= wrap) break;
  }

  if (line && lines.length < wrap) {
    lines.push(line);
  }

  return lines.slice(0, wrap);
}
