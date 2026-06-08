"use client";

import { useEffect } from "react";

const RELOAD_KEY = "magneto-chunk-reload";
const RELOAD_COOLDOWN_MS = 45_000;

function canReloadOnce() {
  const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
  if (Date.now() - last < RELOAD_COOLDOWN_MS) return false;
  sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  return true;
}

function isChunkLoadFailure(message) {
  if (!message || typeof message !== "string") return false;
  return (
    message.includes("Loading chunk") ||
    message.includes("ChunkLoadError") ||
    message.includes("Failed to fetch dynamically imported module") ||
    message.includes("timeout:")
  );
}

/**
 * After long idle (common in dev), stale JS chunks fail to load. Reload once per session.
 */
export default function ChunkLoadRecovery() {
  useEffect(() => {
    const tryRecover = (message) => {
      if (!isChunkLoadFailure(message)) return;
      if (!canReloadOnce()) return;
      window.location.reload();
    };

    const onError = (event) => {
      tryRecover(event?.message);
    };

    const onRejection = (event) => {
      const reason = event?.reason;
      tryRecover(reason?.message || String(reason ?? ""));
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);

    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
