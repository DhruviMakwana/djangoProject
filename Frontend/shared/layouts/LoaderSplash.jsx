"use client";

import { useEffect, useState } from "react";
import MagnetoLoader from "../components/MagnetoLoader";

const SPLASH_MS = 1400;
const FADE_MS = 450;

export default function LoaderSplash() {
  const [phase, setPhase] = useState("visible");

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase("exiting"), SPLASH_MS);
    const hideTimer = window.setTimeout(() => setPhase("hidden"), SPLASH_MS + FADE_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      className={`magneto-loader-overlay magneto-loader-overlay--splash magneto-loader-overlay--${phase}`}
      aria-busy="true"
      aria-live="polite"
    >
      <MagnetoLoader variant="full" label="Welcome to Magneto Mall" />
    </div>
  );
}
