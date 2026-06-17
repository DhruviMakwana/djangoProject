import { useState, useEffect } from "react";
import { loadOfficesPage } from "../services/offices.service";
import { devConsoleError } from "@/core/utils/devLog";

export function useOfficesData() {
  const [officesData, setOfficesData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadOfficesPage()
      .then((data) => {
        setOfficesData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error loading offices page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = officesData?.hero || null;
  const bannerSlides = officesData?.banner_slides || [];
  const stats = officesData?.stats || [];
  const splits = officesData?.splits || [];
  const operationsHeader = officesData?.operations_header || null;
  const services = officesData?.services || [];
  const inventoryHeader = officesData?.inventory_header || null;
  const suites = officesData?.suites || [];
  const cta = officesData?.cta || null;

  return {
    hero,
    bannerSlides,
    stats,
    splits,
    operationsHeader,
    services,
    inventoryHeader,
    suites,
    cta,
    isLoading,
  };
}
