"use client";

import { useMemo, useState } from "react";
import { OFFICIAL_GALLERY } from "@/shared/config/galleryImages";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

/**
 * CMS image with pool fallbacks when the primary URL is missing or 404s.
 */
export default function GalleryImage({
  src,
  pool,
  index = 0,
  alt = "",
  className,
  loading = "lazy",
}) {
  const candidates = useMemo(() => {
    const urls = [];
    const add = (url) => {
      if (url && !urls.includes(url)) urls.push(url);
    };

    add(resolveImageUrl(src, pool, index));

    const poolImages = OFFICIAL_GALLERY[pool] || [];
    poolImages.forEach((_, i) => {
      add(poolImages[(index + i) % poolImages.length]);
    });

    return urls;
  }, [src, pool, index]);

  const [activeIndex, setActiveIndex] = useState(0);
  const current = candidates[activeIndex];

  if (!current) return null;

  return (
    <img
      className={className}
      src={current}
      alt={alt}
      loading={loading}
      onError={() => {
        setActiveIndex((prev) => (prev + 1 < candidates.length ? prev + 1 : prev));
      }}
    />
  );
}
