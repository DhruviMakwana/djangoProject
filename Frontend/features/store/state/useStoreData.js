import { useState, useEffect, useMemo } from "react";
import { loadStorePage } from "../services/store.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { buildFloorFilterOptions, normalizeFloorLabel } from "@/shared/utils/mallFloors";
import { sortByName } from "@/shared/utils/sortByName";

export function useStoreData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadStorePage()
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error loading store page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = useMemo(() => data?.hero || null, [data]);
  const bannerSlides = useMemo(() => data?.banner_slides || [], [data]);

  const brands = useMemo(() => {
    if (data?.brands && data.brands.length > 0) {
      return sortByName(
        data.brands.map((b) => ({
          id: b.id,
          name: b.name,
          tagline: b.tagline,
          category: b.category === "Hypermarket" ? "Supermarket" : b.category,
          floor: normalizeFloorLabel(b.floor) || b.floor,
          image: resolveImageUrl(b.img_url || b.image_url),
          size: b.size || "normal",
          order: b.order,
        }))
      );
    }
    return [];
  }, [data]);

  const categories = useMemo(() => {
    const cats = new Set(brands.map((b) => b.category).filter(Boolean));
    return ["All", ...Array.from(cats)];
  }, [brands]);

  const floors = useMemo(
    () => buildFloorFilterOptions(brands.map((b) => b.floor)),
    [brands]
  );

  return {
    hero,
    bannerSlides,
    brands,
    categories,
    floors,
    isLoading,
  };
}
