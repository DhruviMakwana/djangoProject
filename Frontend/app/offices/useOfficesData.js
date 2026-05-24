"use client";

import { useState, useEffect } from "react";

export function useOfficesData() {
  const [officesData, setOfficesData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/offices-page-data/")
      .then((res) => res.json())
      .then((data) => {
        setOfficesData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching offices page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = officesData?.hero || null;
  const stats = officesData?.stats || [];
  const splits = officesData?.splits || [];
  const operationsHeader = officesData?.operations_header || null;
  const services = officesData?.services || [];
  const inventoryHeader = officesData?.inventory_header || null;
  const suites = officesData?.suites || [];
  const cta = officesData?.cta || null;

  return {
    hero,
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
