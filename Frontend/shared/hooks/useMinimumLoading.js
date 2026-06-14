import { useEffect, useRef, useState } from "react";

/** Keep loading UI visible for at least `minMs` after loading starts. */
export function useMinimumLoading(isLoading, minMs = 1000) {
  const [holding, setHolding] = useState(Boolean(isLoading));
  const startedAt = useRef(isLoading ? Date.now() : null);

  useEffect(() => {
    if (isLoading) {
      startedAt.current = Date.now();
      setHolding(true);
      return;
    }

    if (startedAt.current == null) {
      setHolding(false);
      return;
    }

    const elapsed = Date.now() - startedAt.current;
    const remaining = Math.max(0, minMs - elapsed);

    if (remaining === 0) {
      setHolding(false);
      return;
    }

    setHolding(true);
    const timer = window.setTimeout(() => setHolding(false), remaining);
    return () => window.clearTimeout(timer);
  }, [isLoading, minMs]);

  return isLoading || holding;
}
