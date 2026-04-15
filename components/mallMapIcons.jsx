/** Premium inline shop glyphs for mall map pins (category-themed). */

export const SHOP_ICON_TYPES = [
  "bag",
  "sparkle",
  "shoe",
  "watch",
  "utensils",
  "game",
  "screen",
  "bank",
  "spa",
  "book",
  "coffee",
  "kids",
  "sport",
];

const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.65,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function MallMapShopIcon({ type, className = "" }) {
  const t = type && SHOP_ICON_TYPES.includes(type) ? type : "bag";
  const svgProps = { ...base, className, "aria-hidden": true };

  switch (t) {
    case "sparkle":
      return (
        <svg {...svgProps}>
          <path d="M12 3l1.2 3.6L17 8l-3.8 1.4L12 13l-1.2-3.6L7 8l3.8-1.4L12 3z" />
          <path d="M19 15l.6 1.8 1.9.7-1.9.7-.6 1.8-.6-1.8-1.9-.7 1.9-.7.6-1.8zM5 16l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z" />
        </svg>
      );
    case "shoe":
      return (
        <svg {...svgProps}>
          <path d="M4 16c2-1 5-1 8 0l3 2h5v2H4v-4z" />
          <path d="M6 16V10c2-2 5-3 9-2l3 3" />
        </svg>
      );
    case "watch":
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="7" />
          <path d="M12 9v3l2 1.2M9 3h6M9 21h6" />
        </svg>
      );
    case "utensils":
      return (
        <svg {...svgProps}>
          <path d="M8 4v7c0 2 1.5 3 3 3s3-1 3-3V4M8 4H6M14 4h2" />
          <path d="M17 11v10M5 20h14" />
        </svg>
      );
    case "game":
      return (
        <svg {...svgProps}>
          <rect x="4" y="6" width="16" height="12" rx="2" />
          <path d="M8 12h4M10 10v4M16 11h2M16 15h2" />
        </svg>
      );
    case "screen":
      return (
        <svg {...svgProps}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );
    case "bank":
      return (
        <svg {...svgProps}>
          <path d="M3 10l9-5 9 5v2H3v-2z" />
          <path d="M5 12v7M9 12v7M15 12v7M19 12v7M3 19h18" />
        </svg>
      );
    case "spa":
      return (
        <svg {...svgProps}>
          <path d="M12 3c2 2 2 4 0 6M8 5c1.5 1.5 1.5 3.5 0 5M16 5c-1.5 1.5-1.5 3.5 0 5" />
          <path d="M4 14c3 4 13 4 16 0v6H4v-6z" />
        </svg>
      );
    case "book":
      return (
        <svg {...svgProps}>
          <path d="M5 4h11a2 2 0 012 2v14l-8-3-8 3V6a2 2 0 012-2z" />
        </svg>
      );
    case "coffee":
      return (
        <svg {...svgProps}>
          <path d="M6 8h8a3 3 0 010 6H6M6 8V5M14 8v0a3 3 0 013 3v1" />
          <path d="M6 18h8" />
        </svg>
      );
    case "kids":
      return (
        <svg {...svgProps}>
          <circle cx="9" cy="9" r="2.5" />
          <circle cx="16" cy="10" r="2" />
          <path d="M3 20c1.5-3 4.5-5 9-5s7.5 2 9 5" />
        </svg>
      );
    case "sport":
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v10M7 12h10" />
        </svg>
      );
    default:
      return (
        <svg {...svgProps}>
          <path d="M8 9h12v10a2 2 0 01-2 2H8V9z" />
          <path d="M8 9V7a2 2 0 012-2h4a2 2 0 012 2v2M8 13h12" />
        </svg>
      );
  }
}
