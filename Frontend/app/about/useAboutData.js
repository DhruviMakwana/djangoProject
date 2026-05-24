"use client";

import { useState, useEffect } from "react";

export function useAboutData() {
  const [aboutData, setAboutData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/about-page-data/")
      .then((res) => res.json())
      .then((data) => {
        setAboutData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching about page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = aboutData?.hero || null;
  const metrics = aboutData?.metrics || [];
  const splits = aboutData?.splits || [];
  const strip = aboutData?.strip || null;
  const pillars = aboutData?.pillars || [];
  const gallery = aboutData?.gallery || [];
  const cta = aboutData?.cta || null;

  return {
    hero,
    metrics,
    splits,
    strip,
    pillars,
    gallery,
    cta,
    isLoading,
  };
}
