import { useState, useEffect } from "react";
import { loadEventsPage } from "../services/events.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

export function useEventsData() {
  const [eventData, setEventData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadEventsPage()
      .then((data) => {
        setEventData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching events data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = eventData?.hero || null;
  const highlights = eventData?.highlights || [];
  const featuredRaw = eventData?.featured || [];

  const mapEventImages = (item) => {
    const resolved = resolveImageUrl(item.img_url || item.image_url);
    return {
      ...item,
      img_url: resolved,
      image_url: resolved,
    };
  };

  const featured = featuredRaw.map(mapEventImages);
  const upcoming = (eventData?.upcoming || []).map(mapEventImages);

  const bannerSlides = eventData?.banner_slides || [];

  return {
    isLoading,
    hero,
    bannerSlides,
    highlights,
    featured,
    upcoming,
  };
}
