"use client";

import { useState, useEffect } from "react";

export function useClubroomData() {
  const [clubroomData, setClubroomData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/clubroom-page-data/")
      .then((res) => res.json())
      .then((data) => {
        setClubroomData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching clubroom page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = clubroomData?.hero || null;
  const marqueeItems = clubroomData?.marquee_items || [];
  const featuredHeader = clubroomData?.featured_header || null;
  const featuredNights = clubroomData?.featured_nights || [];
  const highlightsHeader = clubroomData?.highlights_header || null;
  const highlights = clubroomData?.highlights || [];
  const venueSections = clubroomData?.venue_sections || [];
  const cta = clubroomData?.cta || null;

  return {
    hero,
    marqueeItems,
    featuredHeader,
    featuredNights,
    highlightsHeader,
    highlights,
    venueSections,
    cta,
    isLoading,
  };
}
