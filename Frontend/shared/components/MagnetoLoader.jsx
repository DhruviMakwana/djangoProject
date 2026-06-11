"use client";

/** Magneto ribbon M mark only — crisp logo on white splash */
export default function MagnetoLoader({ variant = "full", label = "Loading" }) {
  const isInline = variant === "inline";
  const isCompact = variant === "compact";
  const size = isInline ? 72 : isCompact ? 120 : 160;

  return (
    <div
      className={`magneto-loader magneto-loader--${variant}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="magneto-loader__logo-stage">
        <img
          src="/brand/logo-mark.png"
          alt=""
          className="magneto-loader__logo magneto-loader__logo--mark"
          width={size}
          height={size}
          decoding="async"
        />
      </div>
    </div>
  );
}
