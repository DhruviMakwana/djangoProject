import { useState, useEffect } from "react";
import { loadServicesPage } from "../services/services.service";
import { devConsoleError } from "@/core/utils/devLog";

export function useServicesData() {
  const [servicesData, setServicesData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadServicesPage()
      .then((data) => {
        setServicesData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error loading services page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = servicesData?.hero || null;
  const bannerSlides = servicesData?.banner_slides || [];
  const services = servicesData?.services || [];

  return {
    hero,
    bannerSlides,
    services,
    isLoading,
  };
}
