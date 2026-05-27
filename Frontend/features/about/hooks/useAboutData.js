import { useState, useEffect } from "react";
import { loadAboutPage } from "../services/about.service";
import { devConsoleError } from "@/core/utils/devLog";

export function useAboutData() {
  const [aboutData, setAboutData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadAboutPage()
      .then((data) => {
        setAboutData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error loading about page data:", err);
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
