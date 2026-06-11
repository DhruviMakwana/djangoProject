"use client";

import { motion } from "framer-motion";
import { MALL_VIEWBOX } from "@/shared/utils/mallMapBlocks";
import { LABEL_TIER } from "@/shared/utils/mallMapLayouts";
import { MALL_MAP_INFRA } from "@/shared/utils/mallMapStores";
import { shopFaceClass, wrapShopLabel } from "@/shared/utils/mallMapShopUi";
import { storeMatchesMapFilters } from "@/shared/utils/mallMapFilters";

export default function MallMapSvgFloor({
  floorId,
  floorLabel,
  stores = [],
  selectedId,
  activeCategory,
  query = "",
  pathD,
  onSelectStore,
  backgroundImage,
}) {
  const infra = MALL_MAP_INFRA[floorId] || MALL_MAP_INFRA.ground;
  const filtering = !!(activeCategory || query.trim());

  return (
    <div className={`mall-map-floor-stack mall-map-floor-stack--svg${filtering ? " is-filtering" : ""}`}>
      {backgroundImage ? (
        <img
          src={backgroundImage}
          alt=""
          className="mall-map-floor-photo mall-map-floor-photo--watermark"
          draggable={false}
          aria-hidden
        />
      ) : null}
      <svg
        viewBox={`0 0 ${MALL_VIEWBOX.w} ${MALL_VIEWBOX.h}`}
        className="mall-map-svg"
        role="img"
        aria-label={`${floorLabel} directory map`}
      >
        <rect className="mall-map-svg__bg" width={MALL_VIEWBOX.w} height={MALL_VIEWBOX.h} rx="2" />
        <rect
          className="mall-map-svg__rim"
          width={MALL_VIEWBOX.w - 1}
          height={MALL_VIEWBOX.h - 1}
          x="0.5"
          y="0.5"
          fill="none"
        />
        <rect className="mall-map-svg__top-bar" x="4" y="2" width="192" height="5" rx="1" />
        <text x="100" y="5.8" textAnchor="middle" fontSize="2.4" fontWeight="800" fill="var(--map-color-title-text)">
          {floorLabel}
        </text>

        {infra.pathways?.map((p, i) => (
          <path key={`path-${i}`} d={p.d} className="mall-map__walk" strokeWidth={p.w / 10} />
        ))}

        {infra.plazas?.map((pl, i) => (
          <circle key={`plaza-${i}`} cx={pl.cx} cy={pl.cy} r={pl.r} className="mall-map__plaza" />
        ))}

        {infra.parking?.map((pk, i) => (
          <g key={`park-${i}`} className="mall-map__parking">
            <rect x={pk.x} y={pk.y} width={pk.w} height={pk.h} rx="0.5" />
            {pk.label ? (
              <text x={pk.x + pk.w / 2} y={pk.y + pk.h / 2 + 0.6} textAnchor="middle" fontSize="2" className="mall-map__parking-txt">
                {pk.label}
              </text>
            ) : null}
          </g>
        ))}

        {infra.washrooms?.map((wc, i) => (
          <g key={`wc-${i}`} className="mall-map__wc">
            <rect x={wc.x} y={wc.y} width={wc.w} height={wc.h} rx="0.4" />
            <text x={wc.x + wc.w / 2} y={wc.y + wc.h / 2 + 0.5} textAnchor="middle" fontSize="2.2" className="mall-map__wc-txt">
              {wc.label}
            </text>
          </g>
        ))}

        {infra.exits?.map((ex, i) => (
          <g key={`exit-${i}`} className="mall-map__exit">
            <rect x={ex.x - 3} y={ex.y - 2} width="6" height="4" rx="0.3" />
            <text x={ex.x} y={ex.y + 5} textAnchor="middle" fontSize="1.8">
              {ex.label}
            </text>
          </g>
        ))}

        {infra.fireExits?.map((fe, i) => (
          <g key={`fe-${i}`} className="mall-map__fire">
            <rect x={fe.x - 2.5} y={fe.y - 2} width="5" height="4" rx="0.3" />
            <text x={fe.x} y={fe.y + 0.8} textAnchor="middle" fontSize="1.6">
              {fe.label}
            </text>
          </g>
        ))}

        {infra.vertical?.map((v, i) => (
          <g key={`vert-${i}`} className="mall-map__vert">
            <rect x={v.x - 4} y={v.y - 3} width="8" height="6" rx="0.5" />
            <circle cx={v.x} cy={v.y - 1} r="0.6" />
            <text x={v.x} y={v.y + 2.2} textAnchor="middle" fontSize="1.7">
              {v.label}
            </text>
          </g>
        ))}

        {infra.entryPoints?.map((en, i) => (
          <g key={`entry-${i}`} className="mall-map__entry">
            <polygon points={`${en.x},${en.y - 3} ${en.x - 2.5},${en.y + 1} ${en.x + 2.5},${en.y + 1}`} />
            <text x={en.x} y={en.y + 4.5} textAnchor="middle" fontSize="1.9">
              {en.label}
            </text>
          </g>
        ))}

        {stores.map((s) => {
          const isMatch = storeMatchesMapFilters(s, activeCategory, query);
          const isDimmed = filtering && !isMatch;
          const isSelected = selectedId === s.id;
          const faceClass = shopFaceClass(s.category, s.zone);
          const tier = s.labelTier || s.block?.tier || "md";
          const labelLines = wrapShopLabel(s.name, tier);
          const { fs } = LABEL_TIER[tier] || LABEL_TIER.md;
          const lineHeight = fs * 1.15;
          const cx = s.block.x + s.block.w / 2;
          const cy = s.block.y + s.block.h / 2;

          return (
            <g
              key={s.id}
              className={`mall-map-shop${isDimmed ? " is-dimmed" : ""}${isSelected ? " is-selected" : ""}`}
              onClick={() => isMatch && onSelectStore(s)}
              style={{ cursor: isMatch ? "pointer" : "default" }}
            >
              <rect
                className={`mall-map-shop__face mall-map-shop__face--${faceClass}`}
                x={s.block.x}
                y={s.block.y}
                width={s.block.w}
                height={s.block.h}
                rx="0.8"
              />
              {labelLines.map((line, li) => (
                <text
                  key={li}
                  className="mall-map-shop__label"
                  x={cx}
                  y={cy + (li - (labelLines.length - 1) / 2) * lineHeight}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={fs}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}

        {pathD ? (
          <motion.path
            d={pathD}
            className="mall-map__path-pulse"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
          />
        ) : null}
      </svg>
    </div>
  );
}
