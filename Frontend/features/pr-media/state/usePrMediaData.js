import { useState, useEffect } from "react";
import { loadPrMediaPage } from "../services/pr-media.service";
import { devConsoleError } from "@/core/utils/devLog";

const CATEGORIES = [
  { id: "new_launch", label: "New Launch" },
  { id: "press", label: "Press" },
  { id: "social", label: "Social" },
  { id: "campaign", label: "Campaigns" },
];

export function usePrMediaData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("new_launch");

  useEffect(() => {
    setIsLoading(true);
    loadPrMediaPage()
      .then((res) => {
        setData(res);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching PR & Media page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = data?.hero || null;
  const bannerSlides = data?.banner_slides || [];
  const items = data?.items || [];

  const filteredItems = items.filter((item) => item.category === activeCategory);
  const featuredItems = items.filter((item) => item.is_featured);

  return {
    hero,
    bannerSlides,
    items,
    filteredItems,
    featuredItems,
    categories: CATEGORIES,
    activeCategory,
    setActiveCategory,
    isLoading,
  };
}
