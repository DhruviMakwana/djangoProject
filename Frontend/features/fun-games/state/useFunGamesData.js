import { useState, useEffect, useMemo } from "react";
import { loadFunGamesPage } from "../services/fun-games.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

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

  const hero = useMemo(() => data?.hero || null, [data]);
  const bannerSlides = useMemo(() => data?.banner_slides || [], [data]);
  const stats = useMemo(() => data?.stats || [], [data]);
  const banner = useMemo(() => {
    const b = data?.banner;
    if (!b) return null;
    return {
      ...b,
      title:
        b.title?.replace(
          /Same roof as retail\s*(?:&amp;|&)\s*dining/gi,
          "Same Roof as Retail & Dining"
        ) ?? b.title,
    };
  }, [data]);

  const features = useMemo(() => {
    if (data?.features && data.features.length > 0) {
      return data.features.map((f) => ({
        title: f.title,
        tag: f.tag,
        text: f.text,
        image: resolveImageUrl(f.img_url || f.image_url),
      }));
    }
    return [];
  }, [data]);

  const story = useMemo(() => {
    const s = data?.story;
    if (!s) return null;
    return {
      ...s,
      image_url: resolveImageUrl(s.img_url || s.image_url),
    };
  }, [data]);

  const passes = useMemo(() => data?.passes || [], [data]);
  const cta = useMemo(() => data?.cta || null, [data]);

  return {
    hero,
    bannerSlides,
    stats,
    banner,
    features,
    story,
    passes,
    cta,
    isLoading,
  };
}
