"use client";

import { useId } from "react";
import { LABEL_TIER } from "./mallMapLayouts";
import { MALL_MAP_INFRA, MALL_VIEWBOX } from "./mallMapStores";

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
  onSelectStore,
}) {
  const mini = variant === "mini";
  const infra = MALL_MAP_INFRA[floorId];
  const reactId = useId().replace(/:/g, "");
  const gid = `dm-floor-${floorId}-${reactId}`;
  if (!infra) return null;

  return (
    <svg
      viewBox={VB}
      className={`dm-map${mini ? " dm-map--mini" : ""}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden={mini}
      textRendering="geometricPrecision"
      shapeRendering="geometricPrecision"
    >
      <defs>
        <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f7f8fa" />
          <stop offset="100%" stopColor="#e8ecf1" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={MALL_VIEWBOX.w} height={MALL_VIEWBOX.h} fill="#cbd2dc" />

      <rect
        x="2"
        y="2"
        width={MALL_VIEWBOX.w - 4}
        height={MALL_VIEWBOX.h - 4}
        rx="3"
        fill={`url(#${gid})`}
        stroke="#b8c0cc"
        strokeWidth="0.35"
      />

      <rect x="2" y="2" width={MALL_VIEWBOX.w - 4} height="11" rx="3" fill="rgba(195, 215, 235, 0.45)" />

      {/* Walking routes — under retail */}
      {!mini &&
        infra.pathways?.map((p, i) => (
          <path
            key={`walk-${i}`}
            d={p.d}
            className="dm-map__walk"
            fill="none"
            stroke="#f1f5f9"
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
          fill="#fcfcfd"
          stroke="#d8dee9"
          strokeWidth="0.28"
          strokeDasharray="1.5 1.2"
        />
      ))}

      {infra.parking?.map((p, i) => (
        <g key={`pk-${i}`} className="dm-map__parking">
          <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="0.8" fill="rgba(170, 182, 198, 0.4)" stroke="#9ca8b8" strokeWidth="0.2" />
          {!mini && (
            <text
              x={p.x + p.w / 2}
              y={p.y + p.h / 2 + 1.2}
              textAnchor="middle"
              className="dm-map__parking-txt"
              fontSize={3.8}
            >
              {p.label}
            </text>
          )}
        </g>
      ))}

      {!mini &&
        infra.washrooms?.map((w, i) => (
          <g key={`wc-${i}`} className="dm-map__wc">
            <rect x={w.x} y={w.y} width={w.w} height={w.h} rx="1" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.2" />
            <text
              x={w.x + w.w / 2}
              y={w.y + w.h / 2 + 1.4}
              textAnchor="middle"
              className="dm-map__wc-txt"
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
          const tier = store.labelTier || "md";
          const cfg = LABEL_TIER[tier] || LABEL_TIER.md;
          const fs = cfg.fs;
          const lines = wrapWords(store.name, cfg.maxChars);
          const { cx, cy } = { cx: store.cx, cy: store.cy };
          const lh = fs * 1.12;
          const startDy = -((lines.length - 1) / 2) * lh;
          const tw = Math.min(b.w - 1.2, store.name.length * (fs * 0.52) + 4);

          return (
            <g
              key={store.id}
              id={`mall-map-anchor-${store.id}`}
              className={`dm-shop${sel ? " is-selected" : ""}`}
              role="button"
              tabIndex={0}
              style={{ cursor: "pointer" }}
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
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx={tier === "xl" || tier === "lg" ? 1.1 : 0.75}
                className="dm-shop__face"
                vectorEffect="non-scaling-stroke"
              />
              <text x={cx} y={cy} textAnchor="middle" className="dm-shop__label" fontSize={fs}>
                {lines.map((line, li) => (
                  <tspan x={cx} dy={li === 0 ? startDy : lh} key={li}>
                    {line}
                  </tspan>
                ))}
              </text>

              {sel && (
                <g className="dm-shop__bubble" pointerEvents="none">
                  <rect x={cx - tw / 2} y={b.y - 9.5} width={tw} height={7.5} rx={1.2} fill="#111318" />
                  <polygon points={`${cx - 1.2},${b.y - 2.2} ${cx + 1.2},${b.y - 2.2} ${cx},${b.y}`} fill="#111318" />
                  <text
                    x={cx}
                    y={b.y - 4.2}
                    textAnchor="middle"
                    fill="#fff"
                    className="dm-shop__bubble-txt"
                    fontSize={Math.min(Math.max(fs * 0.88, 3.4), 6)}
                  >
                    {store.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}

      {pathD && !mini && <path d={pathD} className="dm-map__path-hint" fill="none" vectorEffect="non-scaling-stroke" />}

      {infra.entryPoints?.map((e, i) => (
        <g key={`en-${i}`} className="dm-map__entry">
          <polygon points={`${e.x - 3},${e.y} ${e.x + 3},${e.y} ${e.x},${e.y - 5.5}`} fill="#1e3a5f" />
          {!mini && (
            <text x={e.x} y={e.y + 6} textAnchor="middle" className="dm-map__infra-txt" fontSize={4.2}>
              {e.label}
            </text>
          )}
        </g>
      ))}

      {infra.exits?.map((e, i) => (
        <g key={`ex-${i}`}>
          <rect x={e.x - 2.5} y={e.y - 2} width="5" height="4" rx="0.5" fill="#64748b" />
          {!mini && (
            <text x={e.x} y={e.y + 6} textAnchor="middle" className="dm-map__infra-sm" fontSize={3.4}>
              {e.label}
            </text>
          )}
        </g>
      ))}

      {infra.fireExits?.map((f, i) => (
        <g key={`fe-${i}`}>
          <rect x={f.x - 2} y={f.y - 2} width="4" height="4" rx="0.45" fill="#dc2626" />
          {!mini && (
            <text x={f.x} y={f.y - 3.5} textAnchor="middle" className="dm-map__infra-fe" fontSize={3.2}>
              {f.label}
            </text>
          )}
        </g>
      ))}

      {infra.vertical?.map((v, i) => (
        <g key={`v-${i}`} className={`dm-map__vert dm-map__vert--${v.kind}`}>
          {!mini ? (
            <>
              <rect x={v.x - 3.5} y={v.y - 4} width="7" height="8.5" rx="1" fill="#94a3b8" stroke="#64748b" strokeWidth="0.15" />
              <text x={v.x} y={v.y + 6.2} textAnchor="middle" className="dm-map__infra-sm" fontSize={3.4}>
                {v.label}
              </text>
            </>
          ) : (
            <circle cx={v.x} cy={v.y} r="2.2" fill="#94a3b8" />
          )}
        </g>
      ))}

      {!mini && (
        <g className="dm-map__dots" fill="#94a3b8" opacity="0.75">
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
