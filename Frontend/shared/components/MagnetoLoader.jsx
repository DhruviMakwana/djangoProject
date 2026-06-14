"use client";

import { BRAND_LOADER_IMAGE } from "@/shared/config/mallPhotos";

/** Magneto “Toh chalein” loader — shown on route and page data loading. */
export default function MagnetoLoader({ variant = "full", label = "Loading" }) {
  const isInline = variant === "inline";
  const isCompact = variant === "compact";
  const maxHeight = isInline ? 72 : isCompact ? 140 : 220;

  return (
    <div
      className={`magneto-loader magneto-loader--${variant}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="magneto-loader__logo-stage">
        <img
          src={BRAND_LOADER_IMAGE}
          alt=""
          className="magneto-loader__logo magneto-loader__logo--campaign"
          style={{ maxHeight: `min(52vw, ${maxHeight}px)` }}
          decoding="async"
        />
      </div>
    </div>
  );
}
