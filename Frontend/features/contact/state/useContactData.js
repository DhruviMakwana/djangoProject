import { useState, useEffect } from "react";
import { loadContactPage } from "../services/contact.service";
import { devConsoleError } from "@/core/utils/devLog";

export function useContactData() {
  const [contactData, setContactData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadContactPage()
      .then((data) => {
        setContactData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching contact page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = contactData?.hero || null;
  const bannerSlides = contactData?.banner_slides || [];
  const marquee = contactData?.marquee && contactData.marquee.length > 0 
    ? contactData.marquee.map(item => item.text) 
    : [];
  const stats = contactData?.stats && contactData.stats.length > 0 
    ? contactData.stats 
    : [];
  const reachInfo = contactData?.reach_info || null;
  const bottomCta = contactData?.bottom_cta || null;

  return {
    isLoading,
    hero,
    bannerSlides,
    marquee,
    stats,
    reachInfo,
    bottomCta
  };
}
