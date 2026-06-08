const SVG_WRAP = (inner) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${inner}</svg>`;

const EXPERIENCE_MARKS = [
  { match: (t) => t.includes("pvr"), className: "movies-exp-mark movies-exp-mark--pvr", label: "PVR" },
  { match: (t) => t.includes("recliner"), className: "movies-exp-mark movies-exp-mark--seat", label: "🛋️" },
  { match: (t) => t.includes("dolby"), className: "movies-exp-mark movies-exp-mark--dolby", label: "Dolby" },
  { match: (t) => t.includes("book"), className: "movies-exp-mark movies-exp-mark--bms", label: "BMS" },
];

export function wrapExperienceSvg(iconSvg) {
  const raw = (iconSvg || "").trim();
  if (!raw) return null;
  if (raw.startsWith("<svg")) return raw;
  if (raw.includes("<path") || raw.includes("<circle") || raw.includes("<rect")) {
    return SVG_WRAP(raw);
  }
  return null;
}

export function experienceVisual(exp) {
  const title = String(exp?.title || "").toLowerCase();
  const mark = EXPERIENCE_MARKS.find((m) => m.match(title));
  if (mark) {
    return { type: "mark", className: mark.className, label: mark.label };
  }
  const svg = wrapExperienceSvg(exp?.icon_svg);
  if (svg) return { type: "svg", html: svg };
  return { type: "mark", className: "movies-exp-mark", label: "★" };
}
