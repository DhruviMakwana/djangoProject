"use client";

import { BRAND_LOGO_MARK } from "@/shared/config/mallPhotos";

/** Magneto ribbon M mark — crisp on white splash (2x asset, display-sized). */
export default function MagnetoLoader({ variant = "full", label = "Loading" }) {
  const isInline = variant === "inline";
  const isCompact = variant === "compact";
  const displayHeight = isInline ? 72 : isCompact ? 120 : 160;
  const displayWidth = Math.round(displayHeight * (337 / 320));

  return (
    <div
      className={`magneto-loader magneto-loader--${variant}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="magneto-loader__logo-stage">
        <img
          src={BRAND_LOGO_MARK}
          alt=""
          className="magneto-loader__logo magneto-loader__logo--mark"
          width={displayWidth}
          height={displayHeight}
          decoding="async"
        />
      </div>
    </div>
  );
}
