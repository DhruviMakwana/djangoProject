"use client";

import { useState, useEffect } from "react";

export function useServicesData() {
  const [servicesData, setServicesData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/services-page-data/")
      .then((res) => res.json())
      .then((data) => {
        setServicesData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching services page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = servicesData?.hero || null;
  const services = servicesData?.services || [];

  return {
    hero,
    services,
    isLoading,
  };
}
