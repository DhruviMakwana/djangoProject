import { useState, useEffect, useMemo } from "react";
import { loadFoodZonePage } from "../services/food-zone.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { buildFloorFilterOptions, normalizeFloorLabel } from "@/shared/utils/mallFloors";
import { sortByName } from "@/shared/utils/sortByName";

export function useFoodZoneData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadFoodZonePage()
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching food zone page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = useMemo(() => {
    const h = data?.hero || null;
    if (!h) return null;
    return { ...h };
  }, [data]);

  const restaurants = useMemo(() => {
    if (data?.restaurants && data.restaurants.length > 0) {
      return sortByName(
        data.restaurants.map((r) => ({
          id: r.id,
          name: r.name,
          cuisine: r.cuisine || "",
          category: r.category || "",
          place: r.place || "",
          floor: normalizeFloorLabel(r.floor) || "",
          openTime: r.open_time || "",
          isOpen: r.is_open || false,
          desc: r.description || "",
          image: resolveImageUrl(r.img_url || r.image_url),
        }))
      );
    }
    return [];
  }, [data]);

  const categories = useMemo(() => {
    const cats = new Set(restaurants.map((r) => r.category).filter(Boolean));
    return ["All", ...Array.from(cats)];
  }, [restaurants]);

  const cuisines = useMemo(() => {
    const allCuisinesSet = new Set();
    restaurants.forEach((r) => {
      if (r.cuisine) {
        const parts = r.cuisine.split(/[·,]/);
        parts.forEach((p) => {
          const trimmed = p.trim();
          if (trimmed) allCuisinesSet.add(trimmed);
        });
      }
    });
    return ["All Cuisines", ...Array.from(allCuisinesSet)];
  }, [restaurants]);

  const floors = useMemo(
    () => buildFloorFilterOptions(restaurants.map((r) => r.floor)),
    [restaurants]
  );

  const bannerSlides = useMemo(() => data?.banner_slides || [], [data]);

  return {
    hero,
    bannerSlides,
    restaurants,
    categories,
    cuisines,
    floors,
    isLoading,
  };
}
