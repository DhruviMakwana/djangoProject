"use client";

import { useState, useEffect } from "react";

export function useEventsData() {
  const [eventData, setEventData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/events-page-data/")
      .then((res) => res.json())
      .then((data) => {
        setEventData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching events data:", err);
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
  const featured = eventData?.featured || [];
  const upcoming = eventData?.upcoming || [];

  return {
    isLoading,
    hero,
    highlights,
    featured,
    upcoming
  };
}
