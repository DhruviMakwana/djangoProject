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

  useEffect(() => {
    if (isLoading || !eventData) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".events-io");
    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isLoading, eventData]);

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
