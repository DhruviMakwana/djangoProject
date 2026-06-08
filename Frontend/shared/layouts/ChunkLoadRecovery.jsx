"use client";

import { useEffect } from "react";

const RELOAD_KEY = "magneto-chunk-reload";

function isChunkLoadFailure(message) {
  if (!message || typeof message !== "string") return false;
  return (
    message.includes("Loading chunk") ||
    message.includes("ChunkLoadError") ||
    message.includes("Failed to fetch dynamically imported module")
  );
}

/**
 * After long idle (common in dev), stale JS chunks fail to load. Reload once per session.
 */
export default function ChunkLoadRecovery() {
  useEffect(() => {
    const tryRecover = (message) => {
      if (!isChunkLoadFailure(message)) return;
      if (sessionStorage.getItem(RELOAD_KEY)) return;
      sessionStorage.setItem(RELOAD_KEY, "1");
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
