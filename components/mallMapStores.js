/** Mall directory: irregular layouts (viewBox 200×110), infrastructure — no imagery */

import { centerOf, MALL_VIEWBOX } from "./mallMapBlocks";
import { LAYOUTS_BY_FLOOR } from "./mallMapLayouts";

export { MALL_VIEWBOX };

const TIERS = ["sm", "md", "lg", "xl"];

function bumpTier(tier, popular) {
  if (!popular) return tier;
  const i = TIERS.indexOf(tier);
  if (i === -1) return tier;
  return TIERS[Math.min(i + 1, 3)];
}

export const MALL_MAP_FLOORS = [
  {
    id: "ground",
    label: "Ground Floor",
    shortLabel: "GF",
    subtitle: "Main entry · anchors · food court",
    accent: "#9d7c2a",
    isPrimary: true,
  },
  {
    id: "first",
    label: "First Floor",
    shortLabel: "1F",
    subtitle: "Fashion · lifestyle · sportswear",
    accent: "#7a6230",
    isPrimary: false,
  },
  {
    id: "second",
    label: "Second Floor",
    shortLabel: "2F",
    subtitle: "Jewellery · premium fashion",
    accent: "#8b6914",
    isPrimary: false,
  },
  {
    id: "third",
    label: "Third Floor",
    shortLabel: "3F",
    subtitle: "Cinema · games · electronics",
    accent: "#6d1528",
    isPrimary: false,
  },
  {
    id: "fourth",
    label: "Fourth Floor",
    shortLabel: "4F",
    subtitle: "Business · banking · services",
    accent: "#4a2e1b",
    isPrimary: false,
  },
  {
    id: "terrace",
    label: "Terrace",
    shortLabel: "T",
    subtitle: "Sports · turf · open-air gaming",
    accent: "#2d6a4f",
    isTerrace: true,
    isPrimary: false,
  },
];

function buildFloorStores(floorId, rows, blocks) {
  return rows.map((row, i) => {
    const [name, category, icon, description, extra = {}] = row;
    const raw = blocks[i] ?? blocks[blocks.length - 1];
    const labelTier = bumpTier(raw.tier || "md", !!extra.popular);
    const block = {
      x: raw.x,
      y: raw.y,
      w: raw.w,
      h: raw.h,
      tier: labelTier,
    };
    const { cx, cy } = centerOf(block);
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `${floorId}-${num}`,
      name,
      category,
      icon,
      description,
      cx,
      cy,
      block,
      labelTier,
      anchor: labelTier === "xl" || labelTier === "lg",
      zone: extra.zone ?? "shopping",
      popular: !!extra.popular,
    };
  });
}

const GROUND = [
  ["Reliance Smart", "Hypermarket", "bag", "Everyday essentials, groceries, and home picks under one roof.", { x: 20, y: 16, zone: "retail", popular: true }],
  ["Starbucks Reserve", "Café", "coffee", "Signature roasts, reserve brew bar, and a calm lounge setting.", { x: 50, y: 40, zone: "atrium", popular: true }],
  ["Zudio", "Fashion", "bag", "Trend-led apparel and accessories at sharp prices for the whole family.", { x: 12, y: 36, zone: "retail" }],
  ["MAC Cosmetics", "Beauty", "sparkle", "Pro makeup artistry, cult classics, and limited-edition drops.", { x: 78, y: 22, zone: "beauty" }],
  ["The Body Shop", "Beauty", "spa", "Ethically inspired skincare, body care, and gifting rituals.", { x: 72, y: 30, zone: "beauty" }],
  ["Clinique", "Beauty", "sparkle", "Dermatologist-guided skincare and soft, confident colour.", { x: 86, y: 30, zone: "beauty" }],
  ["Forest Essentials", "Beauty", "spa", "Ayurvedic rituals, artisanal textures, and sensorial wellness.", { x: 78, y: 40, zone: "beauty" }],
  ["Nykaa On Trend", "Beauty", "sparkle", "Discovery edits of viral beauty, fragrance, and self-care.", { x: 88, y: 40, zone: "beauty" }],
  ["Kiko Milano", "Beauty", "sparkle", "Italian colour artistry with runway energy and playful textures.", { x: 72, y: 48, zone: "beauty" }],
  ["Lenskart", "Optical", "watch", "Eyewear styling, blue-light solutions, and express fittings.", { x: 14, y: 52, zone: "retail" }],
  ["Titan Eye+", "Optical", "watch", "Precision optics, sunwear, and trusted aftercare services.", { x: 26, y: 52, zone: "retail" }],
  ["Sunglass Hut", "Accessories", "watch", "Curated designer sunwear with polarised and sport-ready options.", { x: 36, y: 52, zone: "retail" }],
  ["Crocs", "Footwear", "shoe", "Iconic comfort clogs, Jibbitz personalisation, and seasonal colour.", { x: 14, y: 62, zone: "retail" }],
  ["FabIndia", "Lifestyle", "bag", "Heritage textiles, organic wellness, and timeless home accents.", { x: 28, y: 62, zone: "retail" }],
  ["Mothercare", "Kids", "kids", "Newborn essentials, nursery solutions, and trusted parenting brands.", { x: 40, y: 62, zone: "retail" }],
  ["Crossword", "Books", "book", "Bestsellers, stationery, and quiet reads for every age.", { x: 42, y: 44, zone: "retail" }],
  ["Bath & Body Works", "Beauty", "spa", "Fragrance rituals, body care, and seasonal collections.", { x: 58, y: 58, zone: "atrium" }],
  ["Subway", "Dining", "utensils", "Build-your-own subs, fresh salads, and quick, balanced meals.", { x: 58, y: 80, zone: "food" }],
  ["KFC", "Dining", "utensils", "Signature fried chicken, buckets, and bold flavour combos.", { x: 70, y: 80, zone: "food", popular: true }],
  ["McDonald's", "Dining", "utensils", "World-famous burgers, fries, and family favourites.", { x: 82, y: 80, zone: "food", popular: true }],
  ["Chaayos", "Dining", "coffee", "Kettle-brewed chai and quick bites in a bright kiosk.", { x: 58, y: 90, zone: "food" }],
  ["Wow! Momo", "Dining", "utensils", "Momos, bowls, and street-style plates for a quick stop.", { x: 70, y: 90, zone: "food" }],
  ["Guest Services Desk", "Services", "bank", "Concierge, gift wrap, mobility support, and mall information.", { x: 50, y: 54, zone: "atrium" }],
  ["Miniso", "Lifestyle", "bag", "Design-led gadgets, plush, and everyday joy at friendly prices.", { x: 32, y: 38, zone: "retail" }],
];

const FIRST = [
  ["H&M", "Fashion", "bag", "High-turnover fashion drops with conscious materials and crisp styling.", { popular: true }],
  ["ZARA", "Fashion", "bag", "European runway pace with sharp tailoring and statement outerwear.", { popular: true }],
  ["Nike Unite", "Sportswear", "shoe", "Performance footwear, training apparel, and member experiences.", { popular: true }],
  ["Adidas", "Sportswear", "shoe", "Three-stripe sport style, originals, and sustainable innovations."],
  ["Lifestyle", "Department", "bag", "Multi-brand fashion floor with premium denim, workwear, and casual."],
  ["Mango", "Fashion", "bag", "Mediterranean silhouettes with polished day-to-night dressing."],
  ["Uniqlo", "Fashion", "bag", "LifeWear essentials, heat-tech layers, and refined basics."],
  ["Vero Moda", "Fashion", "bag", "Contemporary womenswear with Nordic minimal lines."],
  ["Levi's", "Denim", "bag", "Iconic denim fits, trucker jackets, and custom hemming."],
  ["Puma", "Sportswear", "shoe", "Track-inspired streetwear and collaborative capsules."],
  ["Skechers", "Footwear", "shoe", "Comfort walking shoes, sport slides, and performance trainers."],
  ["Marks & Spencer", "Fashion", "bag", "British quality across lingerie, workwear, and food hall picks."],
  ["AND", "Womenswear", "bag", "Occasion dressing, modern work sets, and elevated casual."],
  ["U.S. Polo Assn.", "Menswear", "bag", "Preppy classics, polos, and weekend sport silhouettes."],
  ["Forever New", "Womenswear", "bag", "Feminine occasionwear, soft prints, and polished accessories."],
  ["Accessorize", "Accessories", "sparkle", "Jewellery, hair accents, and travel-ready accessories."],
  ["Aldo", "Footwear", "shoe", "Statement heels, dress shoes, and polished everyday pairs."],
  ["Charles & Keith", "Accessories", "bag", "Structured bags, minimalist heels, and refined small leather."],
  ["Westside", "Fashion", "bag", "Contemporary Indian wear, fusion edits, and accessories."],
  ["Celio", "Menswear", "bag", "Parisian casual tailoring with sharp shirting and knits."],
  ["John Players", "Menswear", "bag", "Sharp formals, slim fits, and boardroom-ready layering."],
  ["Bata", "Footwear", "shoe", "School-to-work classics, comfort soles, and seasonal collections."],
  ["Woodland", "Footwear", "shoe", "Outdoor-ready boots, trekking shoes, and rugged casuals."],
  ["Shoppers Stop", "Department", "bag", "Multi-brand fashion, beauty counters, and personal shopping."],
];

const SECOND = [
  ["Tanishq", "Jewellery", "sparkle", "Heritage gold, bridal couture, and trusted certification.", { popular: true }],
  ["CaratLane", "Jewellery", "sparkle", "Contemporary fine jewellery with try-at-home confidence."],
  ["Swarovski", "Jewellery", "sparkle", "Crystal brilliance, gifting suites, and custom engraving."],
  ["Malabar Gold & Diamonds", "Jewellery", "sparkle", "Wedding vaults, diamond suites, and transparent pricing."],
  ["PC Jeweller", "Jewellery", "sparkle", "Bridal sets, solitaires, and festive gold collections."],
  ["Voylla", "Accessories", "sparkle", "Artisan jewellery stories with enamel and tribal accents."],
  ["Giva", "Jewellery", "sparkle", "Silver everyday wear, gifting, and stackable layers."],
  ["Melorra", "Jewellery", "sparkle", "Lightweight gold for workweek and festive moments."],
  ["PNG Jewellers", "Jewellery", "sparkle", "Trusted gold and diamond suites with transparent pricing."],
  ["Tommy Hilfiger", "Menswear", "bag", "Americana prep, tailored chinos, and signature stripes."],
  ["Louis Philippe", "Menswear", "bag", "Boardroom formals, luxe fabrics, and precise tailoring."],
  ["Van Heusen", "Menswear", "bag", "Power dressing, anti-crease shirts, and modern suits."],
  ["Allen Solly", "Menswear", "bag", "Friday dressing, colour-forward shirts, and relaxed tailoring."],
  ["Blackberrys", "Menswear", "bag", "Sharp occasionwear, tuxedo hire, and slim silhouettes."],
  ["Arrow", "Menswear", "bag", "Classic American workwear with wrinkle-free technology."],
  ["Park Avenue", "Menswear", "bag", "Grooming-led menswear with refined fragrance counters."],
  ["ColorPlus", "Menswear", "bag", "Vibrant shirting, chinos, and weekend polos."],
  ["W", "Womenswear", "bag", "Contemporary Indian fusion with artisan prints."],
  ["Biba", "Womenswear", "bag", "Festive kurtas, mix-and-match sets, and heritage palettes."],
  ["W for Woman", "Womenswear", "bag", "Workleisure kurtas, dresses, and soft layering."],
  ["Aurelia", "Womenswear", "bag", "Accessible ethnic wear with modern cuts."],
  ["Mebaz", "Womenswear", "bag", "Occasion sarees, lehengas, and curated bridal edits."],
  ["Soch", "Womenswear", "bag", "Embroidered kurtis, dupattas, and festive coordinates."],
  ["Manyavar", "Menswear", "bag", "Celebration wear, sherwanis, and coordinated family looks."],
];

const THIRD = [
  ["PVR Cinemas", "Entertainment", "screen", "Lux recliners, Dolby screens, and gourmet concessions.", { popular: true }],
  ["INOX", "Entertainment", "screen", "Immersive formats, couples' sofas, and blockbuster premieres."],
  ["Hamleys", "Kids", "kids", "World of toys, demos, and character meet-and-greets."],
  ["First Cry", "Kids", "kids", "Parenting superstore with strollers, feeding, and nursery."],
  ["Timezone", "Games", "game", "Arcade classics, redemption games, and party lanes.", { popular: true }],
  ["Funcity", "Games", "game", "Family rides, soft play, and weekend tournaments."],
  ["VR Arena", "Entertainment", "game", "Hyper-immersive VR battles and cooperative missions."],
  ["Samsung Experience", "Electronics", "screen", "Galaxy ecosystem, foldables, and smart home demos."],
  ["Croma", "Electronics", "screen", "Appliances, laptops, and installation services."],
  ["Imagine Apple", "Electronics", "screen", "Authorised Apple products, Today-at-style workshops."],
  ["Vijay Sales", "Electronics", "screen", "Value electronics, audio, and kitchen upgrades."],
  ["Reliance Digital", "Electronics", "screen", "Multi-brand tech floor with exchange programs."],
  ["Hamleys Candy", "Confectionery", "kids", "Artisan sweets, pick-n-mix, and gifting jars."],
  ["HDFC Bank", "Banking", "bank", "Retail banking, forex, and priority lounge access."],
  ["Specsmakers", "Optical", "watch", "Digital eye tests, blue-light lenses, and sunwear."],
  ["Kidzania Pop-Up", "Kids", "kids", "Role-play adventures and weekend skill workshops."],
  ["Skechers Kids", "Footwear", "shoe", "Light-up trainers, school shoes, and playground grip."],
  ["Crossword Junior", "Books", "book", "Picture books, STEM kits, and story hours."],
  ["Magneto Box Office", "Services", "bank", "Show tickets, refunds, and loyalty support."],
  ["Customer Care Hub", "Services", "bank", "Feedback, lost & found, and accessibility support."],
  ["FedEx", "Courier", "bag", "Express shipping, packaging, and import support."],
  ["Playstation Zone", "Games", "game", "Console trials, new releases, and accessory bar."],
  ["Flying Machine", "Fashion", "bag", "Denim, streetwear, and youth casual edits."],
  ["Celio Jeans", "Menswear", "bag", "European fits, stretch denim, and weekend shirts."],
];

const FOURTH = [
  ["Regus Business Lounge", "Offices", "bank", "Private suites, meeting rooms, and day-pass workspaces.", { popular: true }],
  ["HDFC Bank Branch", "Banking", "bank", "Retail banking, lockers, and priority service desks.", { popular: true }],
  ["ICICI Corporate Desk", "Banking", "bank", "Business accounts, trade finance, and forex counters."],
  ["Axis Priority", "Banking", "bank", "Wealth advisory, loans, and relationship management."],
  ["Kotak Business Banking", "Banking", "bank", "SME lending, current accounts, and cash management."],
  ["SBI Yono Lounge", "Banking", "bank", "Digital onboarding, investments, and government schemes."],
  ["FedEx Business Centre", "Courier", "bag", "Bulk shipping, customs paperwork, and packaging."],
  ["DHL Express", "Courier", "bag", "International express, tracking, and import support."],
  ["Blue Dart Plus", "Courier", "bag", "Domestic express, COD, and reverse logistics."],
  ["Notary & Attestation", "Services", "bank", "Document attestation, affidavits, and certified copies."],
  ["Visa Assistance Desk", "Services", "bank", "Forms, biometrics slots, and travel insurance tie-ups."],
  ["Travel Concierge", "Services", "watch", "Corporate fares, group bookings, and airport transfers."],
  ["Insurance Hub", "Services", "bank", "Health, motor, and travel policies with instant quotes."],
  ["CA & Tax Clinic", "Services", "bank", "GST filing, audits, and startup compliance packs."],
  ["Legal Desk", "Services", "bank", "Contracts, trademarks, and dispute advisory referrals."],
  ["HR & Payroll Suite", "Services", "bank", "Payroll outsourcing, PF, and compliance dashboards."],
  ["Co-working Pods", "Offices", "bank", "Hot desks, fibre Wi‑Fi, and pantry access by the hour."],
  ["Print & Bind Studio", "Services", "bag", "Large-format prints, spiral binding, and scanning."],
  ["IT Help Desk", "Services", "screen", "Laptop repair, data recovery, and accessory bar."],
  ["Magneto Concierge", "Services", "bank", "Mall-wide bookings, VIP routing, and event coordination."],
  ["Lost & Found Office", "Services", "bank", "Secure storage, CCTV lookup, and claim forms."],
  ["ATM Lobby", "Banking", "bank", "Multi-bank ATMs, cash deposit machines, and passbook update."],
  ["Business Centre Café", "Dining", "coffee", "Espresso bar, working lunch, and meeting snacks."],
  ["Executive Wash & Press", "Services", "bag", "Same-day laundry, tailoring, and shoe shine."],
];

const TERRACE = [
  ["Box Cricket Turf", "Sports", "sport", "Six-a-side turf with floodlights and gear hire.", { zone: "sports", popular: true }],
  ["Futsal Arena", "Sports", "sport", "Five-a-side court, rubber flooring, and league slots.", { zone: "sports" }],
  ["VR Battle Zone", "Gaming", "game", "Team VR arenas and scoreboard tournaments.", { zone: "gaming", popular: true }],
  ["Esports Lounge", "Gaming", "screen", "PC rigs, console bays, and weekend ladders.", { zone: "gaming" }],
  ["Rooftop Arcade", "Gaming", "game", "Classic cabinets, air hockey, and prize counters.", { zone: "gaming" }],
  ["Mini Golf Course", "Sports", "sport", "Nine-hole landscaped loop with night lighting.", { zone: "sports" }],
  ["Skating Rink", "Sports", "sport", "Roller zone with guardrails and skate rental.", { zone: "sports" }],
  ["Open Gym Deck", "Wellness", "spa", "Functional rigs, kettlebells, and skyline cardio.", { zone: "wellness" }],
  ["Yoga & Stretch Lawn", "Wellness", "spa", "Morning mats, guided flows, and breathwork.", { zone: "wellness" }],
  ["Jogging Track", "Sports", "sport", "Rubberised loop with distance markers.", { zone: "sports" }],
  ["Amphitheatre", "Events", "screen", "Open-air screenings, launches, and weekend gigs.", { zone: "events" }],
  ["Observation Deck", "Experiences", "watch", "Panoramic guardrails and photo points.", { zone: "experiences" }],
  ["Kids Adventure Rope", "Kids", "kids", "Low ropes, harness trails, and trained staff.", { zone: "kids" }],
  ["Basketball Half-Court", "Sports", "sport", "Hoops, night lights, and pick-up slots.", { zone: "sports" }],
  ["Badminton Courts", "Sports", "sport", "Synthetic courts with booking and feather hire.", { zone: "sports" }],
  ["Table Tennis Pavilion", "Sports", "sport", "Indoor tables, bats, and hourly bookings.", { zone: "sports" }],
  ["Snooker Lounge", "Sports", "sport", "Full-size tables, cues, and quiet lounge seating.", { zone: "sports" }],
  ["Laser Tag Arena", "Gaming", "game", "Fog, bases, and team matchmaking.", { zone: "gaming" }],
  ["Multi-Sport Turf", "Sports", "sport", "Cricket nets, football drills, and coaching clinics.", { zone: "sports", popular: true }],
  ["Climbing Wall", "Sports", "sport", "Auto-belay routes and beginner lanes.", { zone: "sports" }],
  ["Splash Pad", "Kids", "kids", "Seasonal water jets and soft-fall surfacing.", { zone: "kids" }],
  ["Sunset Stretch Deck", "Wellness", "spa", "Cool-down zone, foam rollers, and hydration bar.", { zone: "wellness" }],
];

export const MALL_MAP_STORES_BY_FLOOR = {
  ground: buildFloorStores("ground", GROUND, LAYOUTS_BY_FLOOR.ground),
  first: buildFloorStores("first", FIRST, LAYOUTS_BY_FLOOR.first),
  second: buildFloorStores("second", SECOND, LAYOUTS_BY_FLOOR.second),
  third: buildFloorStores("third", THIRD, LAYOUTS_BY_FLOOR.third),
  fourth: buildFloorStores("fourth", FOURTH, LAYOUTS_BY_FLOOR.fourth),
  terrace: buildFloorStores("terrace", TERRACE, LAYOUTS_BY_FLOOR.terrace),
};

/** Wayfinding: entry spine → unit (viewBox 200×110) */
export function getMallPathHintD(store, floorId) {
  if (!store || store.cx == null) return null;
  const sx = store.cx;
  const sy = store.cy;
  const ex = 100;
  if (floorId === "terrace") {
    const ey = 100;
    const midY = 52;
    return `M ${ex} ${ey} L ${ex} ${midY} L ${sx} ${midY} L ${sx} ${sy}`;
  }
  const ey = 104;
  const midY = 58;
  return `M ${ex} ${ey} L ${ex} ${midY} L ${sx} ${midY} L ${sx} ${sy}`;
}

/** Coordinates in viewBox 200×110 */
const PATH_COMMON = [
  { d: "M 100 10 L 100 104", w: 7 },
  { d: "M 12 54 L 188 54", w: 6.5 },
  { d: "M 52 18 L 52 90", w: 4 },
  { d: "M 148 18 L 148 90", w: 4 },
  { d: "M 100 54 Q 126 42 154 28", w: 3 },
  { d: "M 100 54 Q 74 42 46 28", w: 3 },
];

export const MALL_MAP_INFRA = {
  ground: {
    entryPoints: [{ x: 100, y: 104, label: "Main entry" }],
    exits: [
      { x: 4, y: 54, label: "Exit" },
      { x: 196, y: 54, label: "Exit" },
    ],
    parking: [
      { type: "car", x: 14, y: 100, w: 72, h: 6, label: "P · Basement" },
      { type: "bike", x: 150, y: 100, w: 36, h: 6, label: "Bike" },
    ],
    pathways: PATH_COMMON,
    washrooms: [
      { x: 94, y: 48, w: 12, h: 12, label: "WC" },
      { x: 8, y: 70, w: 10, h: 10, label: "WC" },
      { x: 182, y: 70, w: 10, h: 10, label: "WC" },
    ],
    fireExits: [
      { x: 3, y: 14, label: "FE" },
      { x: 197, y: 14, label: "FE" },
      { x: 3, y: 86, label: "FE" },
      { x: 197, y: 86, label: "FE" },
    ],
    vertical: [
      { kind: "escalator", x: 72, y: 50, label: "Esc" },
      { kind: "escalator", x: 128, y: 50, label: "Esc" },
      { kind: "lift", x: 100, y: 40, label: "Lifts" },
    ],
    plazas: [{ cx: 100, cy: 54, r: 11 }],
  },
  first: {
    entryPoints: [],
    exits: [
      { x: 4, y: 54, label: "Exit" },
      { x: 196, y: 54, label: "Exit" },
    ],
    parking: [],
    pathways: PATH_COMMON,
    washrooms: [
      { x: 96, y: 50, w: 10, h: 10, label: "WC" },
      { x: 10, y: 76, w: 9, h: 9, label: "WC" },
      { x: 181, y: 76, w: 9, h: 9, label: "WC" },
    ],
    fireExits: [
      { x: 3, y: 12, label: "FE" },
      { x: 197, y: 12, label: "FE" },
      { x: 3, y: 88, label: "FE" },
      { x: 197, y: 88, label: "FE" },
    ],
    vertical: [
      { kind: "escalator", x: 44, y: 52, label: "Esc" },
      { kind: "escalator", x: 156, y: 52, label: "Esc" },
      { kind: "lift", x: 100, y: 40, label: "Lifts" },
    ],
    plazas: [{ cx: 100, cy: 52, r: 12 }],
  },
  second: {
    entryPoints: [],
    exits: [
      { x: 4, y: 54, label: "Exit" },
      { x: 196, y: 54, label: "Exit" },
    ],
    parking: [],
    pathways: PATH_COMMON,
    washrooms: [
      { x: 96, y: 50, w: 10, h: 10, label: "WC" },
      { x: 10, y: 72, w: 9, h: 9, label: "WC" },
      { x: 181, y: 72, w: 9, h: 9, label: "WC" },
    ],
    fireExits: [
      { x: 3, y: 12, label: "FE" },
      { x: 197, y: 12, label: "FE" },
      { x: 3, y: 88, label: "FE" },
      { x: 197, y: 88, label: "FE" },
    ],
    vertical: [
      { kind: "escalator", x: 48, y: 52, label: "Esc" },
      { kind: "escalator", x: 152, y: 52, label: "Esc" },
      { kind: "lift", x: 100, y: 38, label: "Lifts" },
    ],
    plazas: [{ cx: 100, cy: 50, r: 10 }],
  },
  third: {
    entryPoints: [],
    exits: [
      { x: 4, y: 54, label: "Exit" },
      { x: 196, y: 54, label: "Exit" },
    ],
    parking: [],
    pathways: PATH_COMMON,
    washrooms: [
      { x: 96, y: 52, w: 10, h: 10, label: "WC" },
      { x: 8, y: 78, w: 9, h: 9, label: "WC" },
      { x: 183, y: 78, w: 9, h: 9, label: "WC" },
    ],
    fireExits: [
      { x: 3, y: 12, label: "FE" },
      { x: 197, y: 12, label: "FE" },
      { x: 3, y: 88, label: "FE" },
      { x: 197, y: 88, label: "FE" },
    ],
    vertical: [
      { kind: "escalator", x: 44, y: 54, label: "Esc" },
      { kind: "escalator", x: 156, y: 54, label: "Esc" },
      { kind: "lift", x: 100, y: 42, label: "Lifts" },
    ],
    plazas: [{ cx: 100, cy: 54, r: 11 }],
  },
  fourth: {
    entryPoints: [],
    exits: [
      { x: 4, y: 54, label: "Exit" },
      { x: 196, y: 54, label: "Exit" },
    ],
    parking: [],
    pathways: PATH_COMMON,
    washrooms: [
      { x: 96, y: 52, w: 10, h: 10, label: "WC" },
      { x: 8, y: 78, w: 9, h: 9, label: "WC" },
      { x: 183, y: 78, w: 9, h: 9, label: "WC" },
    ],
    fireExits: [
      { x: 3, y: 12, label: "FE" },
      { x: 197, y: 12, label: "FE" },
      { x: 3, y: 88, label: "FE" },
      { x: 197, y: 88, label: "FE" },
    ],
    vertical: [
      { kind: "escalator", x: 44, y: 54, label: "Esc" },
      { kind: "escalator", x: 156, y: 54, label: "Esc" },
      { kind: "lift", x: 100, y: 42, label: "Lifts" },
    ],
    plazas: [{ cx: 100, cy: 54, r: 11 }],
  },
  terrace: {
    entryPoints: [{ x: 100, y: 100, label: "Entry" }],
    exits: [
      { x: 8, y: 52, label: "Exit" },
      { x: 192, y: 52, label: "Exit" },
    ],
    parking: [{ type: "car", x: 12, y: 98, w: 36, h: 8, label: "Drop-off" }],
    pathways: [
      { d: "M 100 14 L 100 96", w: 5 },
      { d: "M 20 52 L 180 52", w: 5 },
      { d: "M 52 30 L 52 78", w: 3.5 },
      { d: "M 148 30 L 148 78", w: 3.5 },
    ],
    washrooms: [
      { x: 94, y: 48, w: 12, h: 12, label: "WC" },
      { x: 172, y: 88, w: 10, h: 10, label: "WC" },
    ],
    fireExits: [
      { x: 5, y: 18, label: "FE" },
      { x: 195, y: 18, label: "FE" },
    ],
    vertical: [{ kind: "lift", x: 100, y: 92, label: "Lifts" }],
    plazas: [{ cx: 100, cy: 48, r: 14 }],
  },
};

export function getMallMapFlatIndex() {
  const list = [];
  for (const f of MALL_MAP_FLOORS) {
    const stores = MALL_MAP_STORES_BY_FLOOR[f.id] || [];
    for (const s of stores) {
      list.push({
        ...s,
        floorId: f.id,
        floorLabel: f.label,
        searchBlob: `${s.name} ${s.category} ${f.label}`.toLowerCase(),
      });
    }
  }
  return list;
}

export function findMallMapStoreById(id) {
  const flat = getMallMapFlatIndex();
  return flat.find((s) => s.id === id) ?? null;
}
