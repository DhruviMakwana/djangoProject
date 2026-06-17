import { useState, useEffect } from "react";
import { loadOffersPage } from "../services/offers.service";
import { devConsoleError } from "@/core/utils/devLog";

export function useOffersData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setLoadError(false);
    loadOffersPage()
      .then((res) => {
        setData(res);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching offers page data:", err);
        setLoadError(true);
        setIsLoading(false);
      });
  }, []);

  return {
    hero: data?.hero || null,
    bannerSlides: data?.banner_slides || [],
    cards: data?.cards || [],
    isLoading,
    loadError,
  };
}
