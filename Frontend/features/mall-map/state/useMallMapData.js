import { useState, useEffect } from "react";
import { loadMallMapPage } from "../services/mall-map.service";
import { devConsoleError } from "@/core/utils/devLog";
import { MALL_MAP_FLOORS } from "@/shared/utils/mallMapStores";

const EMPTY_FLOOR_IMAGES = Object.fromEntries(
  MALL_MAP_FLOORS.map((f) => [f.id, null])
);

export function useMallMapData() {
  const [floorImages, setFloorImages] = useState(() => ({ ...EMPTY_FLOOR_IMAGES }));
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    loadMallMapPage()
      .then((data) => {
        if (data?.floor_plans) {
          setFloorImages((prev) => ({
            ...prev,
            ...data.floor_plans,
          }));
        }
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching mall map data:", err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  return {
    floorImages,
    isLoading,
    error,
  };
}
