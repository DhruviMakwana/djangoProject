import { useState, useEffect, useMemo } from "react";
import { loadMoviesPage } from "../services/movies.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveMoviePoster } from "@/shared/config/moviePosters";

export function useMoviesData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    loadMoviesPage()
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching movies page data:", err);
        setIsLoading(false);
      });
  }, []);

  const hero = useMemo(() => {
    if (!data?.hero) return null;
    return {
      ...data.hero,
      formats_list: data.hero.formats_list || (data.hero.formats ? data.hero.formats.split(",").map(f => f.trim()) : [])
    };
  }, [data]);

  const experiences = useMemo(() => {
    return data?.experiences || [];
  }, [data]);

  const movies = useMemo(() => {
    if (data?.movies && data.movies.length > 0) {
      return data.movies.map(m => ({
        id: m.id,
        title: m.title,
        genre: m.genre,
        rating: m.rating,
        duration: m.duration,
        poster: resolveMoviePoster(m.title, m.poster || m.poster_url),
        times: m.times_list || (m.times ? m.times.split(",").map(t => t.trim()) : []),
        synopsis: m.synopsis,
        category: m.category,
        is_spotlight: m.is_spotlight
      }));
    }
    return [];
  }, [data]);

  const categorySections = useMemo(() => {
    const rawSections = data?.category_sections || data?.category_sections;
    if (rawSections && rawSections.length > 0) {
      return rawSections.map(s => ({
        slug: s.slug,
        eyebrow: s.eyebrow,
        title: s.title,
        lead: s.lead,
        useBand: s.use_band !== undefined ? s.use_band : s.useBand,
      }));
    }
    return [];
  }, [data]);

  const marquee = useMemo(() => {
    return data?.marquee || null;
  }, [data]);

  const cta = useMemo(() => {
    return data?.cta || null;
  }, [data]);

  return {
    hero,
    experiences,
    movies,
    categorySections,
    marquee,
    cta,
    isLoading
  };
}
