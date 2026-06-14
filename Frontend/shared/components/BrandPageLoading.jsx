"use client";

import MagnetoLoader from "./MagnetoLoader";
import { useMinimumLoading } from "@/shared/hooks/useMinimumLoading";

export { useMinimumLoading as useBrandPageLoading } from "@/shared/hooks/useMinimumLoading";

export default function BrandPageLoading({ label = "Loading" }) {
  return (
    <div className="brand-page-loading" aria-busy="true" aria-live="polite">
      <MagnetoLoader variant="full" label={label} />
    </div>
  );
}
