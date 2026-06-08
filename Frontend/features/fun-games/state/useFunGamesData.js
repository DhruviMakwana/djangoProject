import { useState, useEffect, useMemo } from "react";
import { loadFunGamesPage } from "../services/fun-games.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { funImageForTitle } from "@/shared/config/mallPhotos";

export function useFunGamesData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadFunGamesPage()
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching fun & games page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = useMemo(() => {
    return data?.hero || null;
  }, [data]);

  const stats = useMemo(() => {
    return data?.stats || [];
  }, [data]);

  const banner = useMemo(() => {
    return data?.banner || null;
  }, [data]);

  const features = useMemo(() => {
    if (data?.features && data.features.length > 0) {
      return data.features.map((f, idx) => ({
        title: f.title,
        tag: f.tag,
        text: f.text,
        image:
          funImageForTitle(f.title) ||
          resolveImageUrl(f.img_url || f.image_url, "fun", idx),
      }));
    }
    return [];
  }, [data]);

  const story = useMemo(() => {
    const s = data?.story;
    if (!s) return null;
    return {
      ...s,
      image_url: resolveImageUrl(s.img_url || s.image_url, "fun", 0),
    };
  }, [data]);

  const passes = useMemo(() => {
    return data?.passes || [];
  }, [data]);

  const cta = useMemo(() => {
    return data?.cta || null;
  }, [data]);

  return {
    hero,
    stats,
    banner,
    features,
    story,
    passes,
    cta,
    isLoading
  };
}
