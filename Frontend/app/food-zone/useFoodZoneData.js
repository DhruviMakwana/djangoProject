"use client";

import { useState, useEffect, useMemo } from "react";

export function useFoodZoneData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/food-zone-page-data/")
      .then((res) => {
        if (!res.ok) throw new Error("API response error");
        return res.json();
      })
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching food zone page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = useMemo(() => {
    return data?.hero || null;
  }, [data]);

  const restaurants = useMemo(() => {
    if (data?.restaurants && data.restaurants.length > 0) {
      return data.restaurants.map((r) => ({
        id: r.id,
        name: r.name,
        cuisine: r.cuisine || "",
        category: r.category || "",
        place: r.place || "",
        floor: r.floor || "",
        openTime: r.open_time || "",
        isOpen: r.is_open || false,
        desc: r.description || "",
        image: r.img_url || r.image_url || ""
      }));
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

  const floors = useMemo(() => {
    const fls = new Set(restaurants.map((r) => r.floor).filter(Boolean));
    return ["All Floors", ...Array.from(fls)];
  }, [restaurants]);

  return {
    hero,
    restaurants,
    categories,
    cuisines,
    floors,
    isLoading
  };
}

