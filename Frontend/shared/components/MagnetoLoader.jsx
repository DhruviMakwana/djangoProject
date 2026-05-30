"use client";

import Image from "next/image";

/** Logo mark only — no text (Corporate Identity Guidelines). */
export default function MagnetoLoader({ variant = "full", label = "Loading" }) {
  const isCompact = variant === "compact";
  const isInline = variant === "inline";

  const size = isInline ? 72 : isCompact ? 120 : 160;

  return (
    <div
      className={`magneto-loader magneto-loader--${variant}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="magneto-loader__logo-stage">
        <Image
          src="/brand/logo-mark.png"
          alt=""
          width={size}
          height={size}
          priority
          className="magneto-loader__logo"
        />
      </div>
    </div>
  );
}
