import { useState, useEffect, useMemo } from "react";
import { loadMallMapPage } from "../services/mall-map.service";
import { LAYOUTS_BY_FLOOR } from "@/shared/utils/mallMapLayouts";
import { centerOf } from "@/shared/utils/mallMapBlocks";
import { MALL_MAP_STORES_BY_FLOOR } from "@/shared/utils/mallMapStores";
import { devConsoleError } from "@/core/utils/devLog";

export function useMallMapData() {
  const [allStores, setAllStores] = useState([]);
  const [floorImages, setFloorImages] = useState({
    ground: null,
    first: null,
    second: null,
    third: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    loadMallMapPage()
      .then((data) => {
        if (data && data.stores) {
          setAllStores(data.stores);
          if (data.floor_plans) {
            setFloorImages((prev) => ({
              ...prev,
              ...data.floor_plans,
            }));
          }
        } else {
          setAllStores(data || []);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching mall map data:", err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const useDemoStores = allStores.length === 0;
  const storesByFloor = useMemo(() => {
    if (useDemoStores) {
      return MALL_MAP_STORES_BY_FLOOR;
    }

    const map = {
      ground: [],
      first: [],
      second: [],
      third: [],
    };

    const TIERS = ["sm", "md", "lg", "xl"];

    const grouped = allStores.reduce((acc, store) => {
      const fid = store.floor_id;
      if (acc[fid]) {
        acc[fid].push(store);
      }
      return acc;
    }, { ground: [], first: [], second: [], third: [] });

    // For each floor, map elements sequentially to coordinate blocks
    Object.keys(grouped).forEach((floorId) => {
      const rawStores = grouped[floorId].sort((a, b) => a.block_index - b.block_index);
      const blocks = LAYOUTS_BY_FLOOR[floorId] || [];

      map[floorId] = rawStores.map((s, idx) => {
        // Map store index to coordinate block index
        const rawBlock = blocks[s.block_index] ?? blocks[idx] ?? blocks[blocks.length - 1] ?? { x: 0, y: 0, w: 10, h: 10, tier: "md" };
        
        let labelTier = rawBlock.tier || "md";
        if (s.popular) {
          const tierIdx = TIERS.indexOf(labelTier);
          if (tierIdx !== -1) {
            labelTier = TIERS[Math.min(tierIdx + 1, 3)];
          }
        }

        const block = {
          x: rawBlock.x,
          y: rawBlock.y,
          w: rawBlock.w,
          h: rawBlock.h,
          tier: labelTier,
        };

        const { cx, cy } = centerOf(block);

        return {
          id: s.id_code || `${floorId}-${String(idx + 1).padStart(2, "0")}`,
          name: s.name,
          category: s.category,
          icon: s.icon || "bag",
          description: s.description,
          cx,
          cy,
          block,
          labelTier,
          anchor: labelTier === "xl" || labelTier === "lg",
          zone: s.zone || "shopping",
          popular: s.popular,
        };
      });
    });

    return map;
  }, [allStores, useDemoStores]);

  const searchIndex = useMemo(() => {
    const list = [];
    const floorLabels = {
      ground: "Ground Floor",
      first: "First Floor",
      second: "Second Floor",
      third: "Third Floor",
    };

    Object.keys(storesByFloor).forEach((floorId) => {
      const stores = storesByFloor[floorId];
      stores.forEach((s) => {
        list.push({
          ...s,
          floorId,
          floorLabel: floorLabels[floorId] || floorId,
          searchBlob: `${s.name} ${s.category} ${floorLabels[floorId] || floorId}`.toLowerCase(),
        });
      });
    });
    return list;
  }, [storesByFloor]);

  return {
    allStores,
    storesByFloor,
    searchIndex,
    floorImages,
    isLoading,
    error,
  };
}
