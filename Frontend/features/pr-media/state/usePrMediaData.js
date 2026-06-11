import { useState, useEffect } from "react";
import { loadPrMediaPage } from "../services/pr-media.service";
import { devConsoleError } from "@/core/utils/devLog";

export function usePrMediaData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");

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
  const items = data?.items || [];

  const categories = [
    { id: "all", label: "All media" },
    { id: "press", label: "Press" },
    { id: "social", label: "Social" },
    { id: "campaign", label: "Campaigns" },
    { id: "screenshot", label: "Screenshots" },
    { id: "video", label: "Video" },
  ];

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const featuredItems = items.filter((item) => item.is_featured);

  return {
    hero,
    items,
    filteredItems,
    featuredItems,
    categories,
    activeCategory,
    setActiveCategory,
    isLoading,
  };
}
