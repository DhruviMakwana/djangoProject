"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import MagnetoLoader from "../components/MagnetoLoader";

const MIN_VISIBLE_MS = 550;
const FADE_MS = 380;

function PageTransitionLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const routeKey = search ? `${pathname}?${search}` : pathname;

  const [phase, setPhase] = useState("hidden");
  const isFirstRoute = useRef(true);
  const shownAt = useRef(0);
  const hideTimer = useRef(null);
  const fadeTimer = useRef(null);

  const showLoader = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    shownAt.current = Date.now();
    setPhase("visible");

    hideTimer.current = setTimeout(() => {
      setPhase("exiting");
      fadeTimer.current = setTimeout(() => setPhase("hidden"), FADE_MS);
    }, MIN_VISIBLE_MS);
  };

  useEffect(() => {
    const onNavigateClick = (event) => {
      const anchor = event.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      if (href.startsWith("http") && !href.startsWith(window.location.origin)) {
        return;
      }

      const nextPath = href.startsWith("http")
        ? new URL(href).pathname
        : href.split("?")[0];

      if (nextPath === pathname) return;

      showLoader();
    };

    document.addEventListener("click", onNavigateClick, true);
    return () => document.removeEventListener("click", onNavigateClick, true);
  }, [pathname]);

  useEffect(() => {
    if (isFirstRoute.current) {
      isFirstRoute.current = false;
      return;
    }

    showLoader();

    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    };
  }, [routeKey]);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      className={`magneto-loader-overlay magneto-loader-overlay--${phase}`}
      aria-busy="true"
      aria-live="polite"
    >
      <MagnetoLoader variant="compact" label="Loading page" />
    </div>
  );
}

export default function PageTransitionLoader() {
  return (
    <Suspense fallback={null}>
      <PageTransitionLoaderInner />
    </Suspense>
  );
}
