"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./mall-map-floating.css";

export default function MallMapFloating() {
  const pathname = usePathname();
  if (pathname === "/mall-map") {
    return null;
  }

  return (
    <div className="mall-map-float">
      <Link href="/mall-map" className="mall-map-float__link" prefetch aria-label="Open mall map">
        <span className="mall-map-float__pulse" aria-hidden="true" />
        <span className="mall-map-float__btn">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.25" />
            <path d="M4.5 4.5l2 2M19.5 4.5l-2 2" opacity="0.45" />
          </svg>
        </span>
        <span className="mall-map-float__label">Mall Map</span>
      </Link>
    </div>
  );
}
