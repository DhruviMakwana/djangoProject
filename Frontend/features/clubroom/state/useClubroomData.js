import { useState, useEffect } from "react";
import { loadClubroomPage } from "../services/clubroom.service";
import { devConsoleError } from "@/core/utils/devLog";

export function useClubroomData() {
  const [clubroomData, setClubroomData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadClubroomPage()
      .then((data) => {
        setClubroomData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching clubroom page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = clubroomData?.hero || null;
  const bannerSlides = clubroomData?.banner_slides || [];
  const marqueeItems = clubroomData?.marquee_items || [];
  const featuredHeader = clubroomData?.featured_header || null;
  const featuredNights = clubroomData?.featured_nights || [];
  const brandCollabHeader = clubroomData?.brand_collab_header || null;
  const brandCollabCards = clubroomData?.brand_collab_cards || [];
  const cta = clubroomData?.cta || null;

  return {
    hero,
    bannerSlides,
    marqueeItems,
    featuredHeader,
    featuredNights,
    brandCollabHeader,
    brandCollabCards,
    cta,
    isLoading,
  };
}
