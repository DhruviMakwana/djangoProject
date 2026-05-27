"use client";

import { useId } from "react";
import { LABEL_TIER } from "@/components/mallMapLayouts";
import { MALL_MAP_INFRA, MALL_VIEWBOX } from "@/components/mallMapStores";

const VB = `0 0 ${MALL_VIEWBOX.w} ${MALL_VIEWBOX.h}`;

function wrapWords(name, maxChars) {
  const words = name.split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length <= maxChars) cur = next;
    else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

export default function MallMapFloorPlan({
  floorId,
  pathD,
  variant = "full",
  stores = [],
  selectedId = null,
  activeCategory = null,
  onSelectStore,
}) {
  const mini = variant === "mini";
  const infra = MALL_MAP_INFRA[floorId];
  const reactId = useId().replace(/:/g, "");
  const gid = `mall-map-floor-${floorId}-${reactId}`;
  if (!infra) return null;

  return (
    <svg
      viewBox={VB}
      className={`mall-map-svg${mini ? " mall-map-svg--mini" : ""}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden={mini}
      textRendering="geometricPrecision"
      shapeRendering="geometricPrecision"
    >
      <defs>
        <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e1e24" />
          <stop offset="100%" stopColor="#121215" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={MALL_VIEWBOX.w} height={MALL_VIEWBOX.h} className="mall-map-svg__bg" />

      <rect
        x="2"
        y="2"
        width={MALL_VIEWBOX.w - 4}
        height={MALL_VIEWBOX.h - 4}
        rx="3"
        fill={`url(#${gid})`}
        className="mall-map-svg__rim"
        vectorEffect="non-scaling-stroke"
      />

      <rect x="2" y="2" width={MALL_VIEWBOX.w - 4} height="11" rx="3" className="mall-map-svg__top-bar" />

      {/* Walking routes — under retail */}
      {!mini &&
        infra.pathways?.map((p, i) => (
          <path
            key={`walk-${i}`}
            d={p.d}
            className="mall-map__walk"
            fill="none"
            strokeWidth={p.w ?? 5}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}

      {infra.plazas?.map((p, i) => (
        <ellipse
          key={`plaza-${i}`}
          cx={p.cx}
          cy={p.cy}
          rx={p.r}
          ry={p.r * 0.9}
          className="mall-map__plaza"
          strokeWidth="0.3"
          strokeDasharray="1.5 1.5"
        />
      ))}

      {infra.parking?.map((p, i) => (
        <g key={`pk-${i}`} className="mall-map__parking">
          <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="0.8" strokeWidth="0.2" />
          {!mini && (
            <text
              x={p.x + p.w / 2}
              y={p.y + p.h / 2 + 1.2}
              textAnchor="middle"
              className="mall-map__parking-txt"
              fontSize={3.8}
            >
              {p.label}
            </text>
          )}
        </g>
      ))}

      {!mini &&
        infra.washrooms?.map((w, i) => (
          <g key={`wc-${i}`} className="mall-map__wc">
            <circle cx={w.x + w.w / 2} cy={w.y + w.h / 2} r="4.5" className="mall-map__ping mall-map__ping--wc" />
            <rect x={w.x} y={w.y} width={w.w} height={w.h} rx="1" strokeWidth="0.25" />
            <text
              x={w.x + w.w / 2}
              y={w.y + w.h / 2 + 1.4}
              textAnchor="middle"
              className="mall-map__wc-txt"
              fontSize={4.2}
            >
              {w.label}
            </text>
          </g>
        ))}

      {/* Shops on top of circulation */}
      {!mini &&
        stores.map((store) => {
          const b = store.block;
          if (!b) return null;
          const sel = selectedId === store.id;
          
          // Determine if this store is dimmed by active category filter
          const matchesCategory = !activeCategory || 
            store.category.toLowerCase() === activeCategory.toLowerCase() ||
            store.zone.toLowerCase() === activeCategory.toLowerCase();
          const isDimmed = !matchesCategory && !sel;

          const categoryLower = store.category.toLowerCase();
          const iconLower = store.icon.toLowerCase();
          const zoneLower = store.zone.toLowerCase();
          
          const isBeauty = categoryLower === "beauty" || iconLower === "spa" || zoneLower === "beauty";
          const isJewellery = categoryLower === "jewellery";
          const isDining = categoryLower === "dining" || categoryLower === "café" || categoryLower === "cafe" || categoryLower === "confectionery" || iconLower === "coffee" || iconLower === "utensils" || zoneLower === "food";
          const isService = categoryLower === "services" || categoryLower === "banking" || categoryLower === "courier" || iconLower === "bank" || zoneLower === "services" || categoryLower === "offices";
          const isEntertainment = categoryLower === "entertainment" || categoryLower === "games" || iconLower === "game" || iconLower === "screen" || zoneLower === "gaming";
          const isKids = categoryLower === "kids" || categoryLower === "books" || iconLower === "kids" || iconLower === "book";
          const isFashion = categoryLower === "fashion" || categoryLower === "womenswear" || categoryLower === "menswear" || categoryLower === "denim" || categoryLower === "department";
          const isSportswear = categoryLower === "sportswear" || zoneLower === "sports";
          const isElectronics = categoryLower === "electronics";
          const isAccessory = categoryLower === "optical" || categoryLower === "accessories" || categoryLower === "footwear" || categoryLower === "lifestyle" || iconLower === "watch" || iconLower === "shoe" || iconLower === "bag";

          let safetyFactor = 0.85;
          if (isBeauty) safetyFactor = 0.70;
          else if (isJewellery) safetyFactor = 0.72;
          else if (isDining) safetyFactor = 0.80;
          else if (isService) safetyFactor = 0.75;
          else if (isEntertainment) safetyFactor = 0.75;
          else if (isKids) safetyFactor = 0.65;
          else if (isFashion) safetyFactor = 0.78;
          else if (isSportswear) safetyFactor = 0.72;
          else if (isElectronics) safetyFactor = 0.75;
          else if (isAccessory) safetyFactor = 0.62;

          const tier = store.labelTier || "md";
          const cfg = LABEL_TIER[tier] || LABEL_TIER.md;
          const initialFs = cfg.fs;
          const lines = wrapWords(store.name, cfg.maxChars);
          const longestLine = Math.max(...lines.map(line => line.length), 1);
          
          const maxFsHeight = (b.h * safetyFactor) / (lines.length * 1.12);
          const maxFsWidth = (b.w * safetyFactor) / (longestLine * 0.55);
          
          let fs = Math.min(initialFs, maxFsHeight, maxFsWidth);
          fs = Math.max(fs, 1.5);

          const { cx, cy } = { cx: store.cx, cy: store.cy };
          const lh = fs * 1.12;
          const startDy = -((lines.length - 1) / 2) * lh;
          const tw = Math.min(b.w - 1.2, store.name.length * (fs * 0.52) + 4);

          let shopFaceElement = null;

          if (isBeauty) {
            // 1. Elegant Oval / Ellipse shape for Beauty & Cosmetics
            shopFaceElement = (
              <ellipse
                cx={cx}
                cy={cy}
                rx={b.w / 2}
                ry={b.h / 2}
                className="mall-map-shop__face mall-map-shop__face--beauty"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isJewellery) {
            // 2. Dome shape (curved arch top, flat base) for Jewellery
            const r = Math.min(b.h / 2, b.w / 2);
            const pathData = `M ${b.x} ${b.y + b.h} L ${b.x + b.w} ${b.y + b.h} L ${b.x + b.w} ${b.y + r} A ${b.w / 2} ${r} 0 0 0 ${b.x} ${b.y + r} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--jewellery"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isDining) {
            // 3. Capsule / Pill shape for Food & Restaurants
            const rxVal = Math.min(b.w, b.h) / 2.2;
            shopFaceElement = (
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx={rxVal}
                ry={rxVal}
                className="mall-map-shop__face mall-map-shop__face--dining"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isService) {
            // 4. Chamfered Octagon Path for Services / Financials
            const c = Math.min(1.8, b.w / 3, b.h / 3);
            const pathData = `M ${b.x + c} ${b.y} L ${b.x + b.w - c} ${b.y} L ${b.x + b.w} ${b.y + c} L ${b.x + b.w} ${b.y + b.h - c} L ${b.x + b.w - c} ${b.y + b.h} L ${b.x + c} ${b.y + b.h} L ${b.x} ${b.y + b.h - c} L ${b.x} ${b.y + c} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--service"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isEntertainment) {
            // 5. pointed Hexagonal Path for Gaming, Cinema & VR Sports
            const cX = Math.min(2.5, b.w / 4);
            const pathData = `M ${b.x + cX} ${b.y} L ${b.x + b.w - cX} ${b.y} L ${b.x + b.w} ${b.y + b.h / 2} L ${b.x + b.w - cX} ${b.y + b.h} L ${b.x + cX} ${b.y + b.h} L ${b.x} ${b.y + b.h / 2} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--entertainment"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isKids) {
            // 6. Hourglass / Bowtie shape for Kids & Books
            const pathData = `M ${b.x} ${b.y} Q ${cx} ${b.y + b.h * 0.18} ${b.x + b.w} ${b.y} L ${b.x + b.w} ${b.y + b.h} Q ${cx} ${b.y + b.h * 0.82} ${b.x} ${b.y + b.h} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--kids"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isFashion) {
            // 7. Slanted boutique storefront arch shape (slanted top corners, straight base)
            const c = Math.min(2.5, b.w / 4, b.h / 3);
            const pathData = `M ${b.x + c} ${b.y} L ${b.x + b.w - c} ${b.y} L ${b.x + b.w} ${b.y + c} L ${b.x + b.w} ${b.y + b.h} L ${b.x} ${b.y + b.h} L ${b.x} ${b.y + c} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--fashion"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isSportswear) {
            // 8. Trapezoid shape (narrow top, wide base) for Sportswear
            const slant = Math.min(b.w * 0.15, 3.5);
            const pathData = `M ${b.x + slant} ${b.y} L ${b.x + b.w - slant} ${b.y} L ${b.x + b.w} ${b.y + b.h} L ${b.x} ${b.y + b.h} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--sportswear"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isElectronics) {
            // 9. Cyber Cut shape (diagonal chamfers only on top-left & bottom-right corners)
            const cut = Math.min(2.5, b.w / 3, b.h / 3);
            const pathData = `M ${b.x + cut} ${b.y} L ${b.x + b.w} ${b.y} L ${b.x + b.w} ${b.y + b.h - cut} L ${b.x + b.w - cut} ${b.y + b.h} L ${b.x} ${b.y + b.h} L ${b.x} ${b.y + cut} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--electronics"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else if (isAccessory) {
            // 10. Diamond / Rhombus shape for Accessories, Optical & Shoes
            const pathData = `M ${cx} ${b.y} L ${b.x + b.w} ${cy} L ${cx} ${b.y + b.h} L ${b.x} ${cy} Z`;
            shopFaceElement = (
              <path
                d={pathData}
                className="mall-map-shop__face mall-map-shop__face--accessory"
                vectorEffect="non-scaling-stroke"
              />
            );
          } else {
            // Default elegant rounded card
            const rxVal = tier === "xl" || tier === "lg" ? 2.2 : 1.5;
            shopFaceElement = (
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx={rxVal}
                ry={rxVal}
                className="mall-map-shop__face mall-map-shop__face--default"
                vectorEffect="non-scaling-stroke"
              />
            );
          }

          return (
            <g
              key={store.id}
              id={`mall-map-anchor-${store.id}`}
              className={`mall-map-shop${sel ? " is-selected" : ""}${isDimmed ? " is-dimmed" : ""}`}
              role="button"
              tabIndex={0}
              style={{ cursor: "pointer", transition: "opacity 0.35s ease" }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectStore?.(store);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectStore?.(store);
                }
              }}
            >
              {shopFaceElement}
              <text x={cx} y={cy} textAnchor="middle" className="mall-map-shop__label" fontSize={fs}>
                {lines.map((line, li) => (
                  <tspan x={cx} dy={li === 0 ? startDy : lh} key={li}>
                    {line}
                  </tspan>
                ))}
              </text>

              {sel && (
                <g className="mall-map-shop__bubble" pointerEvents="none">
                  <rect x={cx - tw / 2} y={b.y - 9.5} width={tw} height={7.5} rx={1.2} />
                  <polygon points={`${cx - 1.2},${b.y - 2.2} ${cx + 1.2},${b.y - 2.2} ${cx},${b.y}`} />
                  <text
                    x={cx}
                    y={b.y - 4.2}
                    textAnchor="middle"
                    className="mall-map-shop__bubble-txt"
                    fontSize={Math.min(Math.max(fs * 0.88, 3.4), 6)}
                  >
                    {store.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}

      {pathD && !mini && (
        <>
          <path d={pathD} className="mall-map__path-hint" fill="none" vectorEffect="non-scaling-stroke" />
          <path d={pathD} className="mall-map__path-pulse" fill="none" vectorEffect="non-scaling-stroke" />
        </>
      )}

      {infra.entryPoints?.map((e, i) => (
        <g key={`en-${i}`} className="mall-map__entry">
          <circle cx={e.x} cy={e.y - 2.75} r="4.5" className="mall-map__ping" />
          <polygon points={`${e.x - 3},${e.y} ${e.x + 3},${e.y} ${e.x},${e.y - 5.5}`} />
          {!mini && (
            <text x={e.x} y={e.y + 6} textAnchor="middle" className="mall-map__infra-txt" fontSize={4.2}>
              {e.label}
            </text>
          )}
        </g>
      ))}

      {infra.exits?.map((e, i) => (
        <g key={`ex-${i}`} className="mall-map__exit">
          <rect x={e.x - 2.5} y={e.y - 2} width="5" height="4" rx="0.5" />
          {!mini && (
            <text x={e.x} y={e.y + 6} textAnchor="middle" className="mall-map__infra-sm" fontSize={3.4}>
              {e.label}
            </text>
          )}
        </g>
      ))}

      {infra.fireExits?.map((f, i) => (
        <g key={`fe-${i}`} className="mall-map__fire">
          <rect x={f.x - 2} y={f.y - 2} width="4" height="4" rx="0.45" />
          {!mini && (
            <text x={f.x} y={f.y - 3.5} textAnchor="middle" className="mall-map__infra-fe" fontSize={3.2}>
              {f.label}
            </text>
          )}
        </g>
      ))}

      {infra.vertical?.map((v, i) => (
        <g key={`v-${i}`} className={`mall-map__vert mall-map__vert--${v.kind}`}>
          {!mini ? (
            <>
              <circle cx={v.x} cy={v.y + 0.25} r="5" className="mall-map__ping" />
              {v.kind === "escalator" ? (
                <g className="mall-map__escalator-icon" style={{ color: "var(--map-color-gold)" }}>
                  <path d={`M ${v.x - 2.5} ${v.y + 2} L ${v.x - 1} ${v.y + 2} L ${v.x + 1} ${v.y - 2} L ${v.x + 2.5} ${v.y - 2}`} fill="none" stroke="currentColor" strokeWidth="0.45" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M ${v.x - 2.5} ${v.y + 0.5} L ${v.x - 1} ${v.y + 0.5} L ${v.x + 1} ${v.y - 3.5} L ${v.x + 2.5} ${v.y - 3.5}`} fill="none" stroke="currentColor" strokeWidth="0.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
                  <path d={`M ${v.x + 1.5} ${v.y} L ${v.x + 2.2} ${v.y - 0.7} L ${v.x + 1.5} ${v.y - 1.4}`} fill="none" stroke="currentColor" strokeWidth="0.3" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : v.kind === "lift" ? (
                <g className="mall-map__lift-icon" style={{ color: "var(--map-color-gold)" }}>
                  <rect x={v.x - 2.5} y={v.y - 3} width="5" height="6" rx="0.5" fill="none" stroke="currentColor" strokeWidth="0.45" />
                  <line x1={v.x} y1={v.y - 3} x2={v.x} y2={v.y + 3} stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.4 0.4" />
                  <path d={`M ${v.x - 1.3} ${v.y - 1} L ${v.x - 1.3} ${v.y + 1} M ${v.x - 1.3} ${v.y - 1} L ${v.x - 1.8} ${v.y - 0.5} M ${v.x - 1.3} ${v.y - 1} L ${v.x - 0.8} ${v.y - 0.5}`} fill="none" stroke="currentColor" strokeWidth="0.3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M ${v.x + 1.3} ${v.y + 1} L ${v.x + 1.3} ${v.y - 1} M ${v.x + 1.3} ${v.y + 1} L ${v.x + 0.8} ${v.y + 0.5} M ${v.x + 1.3} ${v.y + 1} L ${v.x + 1.8} ${v.y + 0.5}`} fill="none" stroke="currentColor" strokeWidth="0.3" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : (
                <rect x={v.x - 3.5} y={v.y - 4} width="7" height="8.5" rx="1" strokeWidth="0.15" />
              )}
              <text x={v.x} y={v.y + 5.0} textAnchor="middle" className="mall-map__infra-sm" fontSize={2.6} opacity="0.8">
                {v.label}
              </text>
            </>
          ) : (
            <circle cx={v.x} cy={v.y} r="2.2" />
          )}
        </g>
      ))}

      {!mini && (
        <g className="mall-map__dots" opacity="0.4">
          {[24, 44, 64, 100, 136, 156, 176].map((x) => (
            <circle key={`d1-${x}`} cx={x} cy={28} r="0.85" />
          ))}
          {[32, 72, 128, 168].map((x) => (
            <circle key={`d2-${x}`} cx={x} cy={72} r="0.85" />
          ))}
        </g>
      )}
    </svg>
  );
}
