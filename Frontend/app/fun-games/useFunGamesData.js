"use client";

import { useState, useEffect, useMemo } from "react";

export function useFunGamesData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/fun-games-page-data/")
      .then((res) => {
        if (!res.ok) throw new Error("API response error");
        return res.json();
      })
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching fun & games page data:", err);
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
      return data.features.map(f => ({
        title: f.title,
        tag: f.tag,
        text: f.text,
        image: f.img_url || f.image_url
      }));
    }
    return [];
  }, [data]);

  const story = useMemo(() => {
    return data?.story || null;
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

