"use client";

/** Full avinash Magneto Mall logo on white splash — no tiny default sizing */
export default function MagnetoLoader({ variant = "full", label = "Loading" }) {
  const isCompact = variant === "compact";
  const isInline = variant === "inline";

  return (
    <div
      className={`magneto-loader magneto-loader--${variant}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="magneto-loader__logo-stage">
        <img
          src="/brand/avinash-magneto-logo.png"
          alt=""
          className="magneto-loader__logo"
          width={280}
          height={64}
          decoding="async"
        />
      </div>
    </div>
  );
}
