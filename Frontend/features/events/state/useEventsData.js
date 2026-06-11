import { useState, useEffect } from "react";
import { loadEventsPage } from "../services/events.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { MALL_PHOTOS } from "@/shared/config/mallPhotos";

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
  const featuredFallback = [
    {
      id: "demo-celeb",
      title: "Celebrity's Favorite",
      tag: "Magneto · Raipur",
      day: "01",
      month: "JUN",
      year: "2026",
      time: "Evenings & appearances",
      description:
        "When celebrities visit Chhattisgarh, Magneto is where they choose to be seen.",
      image_url: MALL_PHOTOS.atriumMultiHero,
    },
    {
      id: "demo-fashion",
      title: "Fashion Week at Magneto",
      tag: "Style · Runway",
      day: "15",
      month: "AUG",
      year: "2026",
      time: "Evening showcases",
      description:
        "Designer previews and runway moments on the mall floor — where Raipur's fashion scene comes alive.",
      image_url: MALL_PHOTOS.storesLifestyle,
    },
    {
      id: "demo-live",
      title: "Live at the Atrium",
      tag: "Music · Culture",
      day: "20",
      month: "OCT",
      year: "2026",
      time: "Weekend performances",
      description:
        "Regional artists, live bands, and cultural acts beneath Magneto's multi-level atrium.",
      image_url: MALL_PHOTOS.atriumMulti,
    },
  ];
  const featuredSource = featuredRaw.length >= 2 ? featuredRaw : featuredFallback;
  const featured = featuredSource.map((f, idx) => ({
    ...f,
    img_url: resolveImageUrl(f.img_url || f.image_url, "about", idx),
    image_url: resolveImageUrl(f.img_url || f.image_url, "about", idx),
  }));
  const upcoming = (eventData?.upcoming || []).map((e, idx) => {
    const title = (e.title || "").toLowerCase();
    const seasonalFallback =
      title.includes("atrium") || title.includes("décor") || title.includes("decor")
        ? MALL_PHOTOS.atriumMultiHero
        : null;
    const resolved =
      resolveImageUrl(e.img_url || e.image_url, "about", idx) || seasonalFallback;
    return {
      ...e,
      img_url: resolved,
      image_url: resolved,
    };
  });

  return {
    isLoading,
    hero,
    highlights,
    featured,
    upcoming
  };
}
