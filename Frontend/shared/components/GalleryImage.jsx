"use client";

import { useState } from "react";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

/** CMS image with optional on-error hide (no static /images/ fallbacks). */
export default function GalleryImage({
  src,
  alt = "",
  className,
  loading = "lazy",
}) {
  const resolved = resolveImageUrl(src);
  const [failed, setFailed] = useState(false);

  if (!resolved || failed) return null;

  return (
    <img
      className={className}
      src={resolved}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
    />
  );
}
