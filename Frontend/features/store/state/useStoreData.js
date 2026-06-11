import { useState, useEffect, useMemo } from "react";
import { loadStorePage } from "../services/store.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { storeImageForCategory } from "@/shared/config/galleryImages";
import { PAGE_HERO_BANNERS } from "@/shared/config/pageHeroBanners";

const STORE_CARD_FALLBACK = PAGE_HERO_BANNERS.store;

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

  const hero = useMemo(() => {
    return data?.hero || null;
  }, [data]);

  const brands = useMemo(() => {
    if (data?.brands && data.brands.length > 0) {
      return data.brands.map((b, idx) => ({
        id: b.id,
        name: b.name,
        tagline: b.tagline,
        category: b.category === "Hypermarket" ? "Supermarket" : b.category,
        floor: b.floor,
        image:
          resolveImageUrl(b.img_url || b.image_url, "store", idx) ||
          storeImageForCategory(b.category, idx) ||
          STORE_CARD_FALLBACK,
        size: b.size || "normal",
        order: b.order,
      }));
    }
    return [];
  }, [data]);

  const categories = useMemo(() => {
    const cats = new Set(brands.map(b => b.category).filter(Boolean));
    return ["All", ...Array.from(cats)];
  }, [brands]);

  const floors = useMemo(() => {
    const fls = new Set(brands.map(b => b.floor).filter(Boolean));
    return ["All Floors", ...Array.from(fls).sort()];
  }, [brands]);

  return {
    hero,
    brands,
    categories,
    floors,
    isLoading
  };
}
