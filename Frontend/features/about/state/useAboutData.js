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
  const bannerSlides = aboutData?.banner_slides || [];
  const overviewFootnote = aboutData?.overview_footnote || null;
  const overviewMetrics = aboutData?.overview_metrics || [];
  const excellenceMetrics = aboutData?.excellence_metrics || [];
  const splits = aboutData?.splits || [];
  const highlightSections = [...(aboutData?.highlight_sections || [])].sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99)
  );

  return {
    hero,
    bannerSlides,
    overviewFootnote,
    overviewMetrics,
    excellenceMetrics,
    splits,
    highlightSections,
    isLoading,
  };
}
