import { useState, useEffect, useMemo } from "react";
import { loadMoviesPage } from "../services/movies.service";
import { devConsoleError } from "@/core/utils/devLog";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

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

  const bannerSlides = useMemo(() => data?.banner_slides || [], [data]);

  const hero = useMemo(() => {
    if (!data?.hero) return null;
    return {
      ...data.hero,
      formats_list:
        data.hero.formats_list ||
        (data.hero.formats ? data.hero.formats.split(",").map((f) => f.trim()) : []),
    };
  }, [data]);

  const experiences = useMemo(() => data?.experiences || [], [data]);

  const movies = useMemo(() => {
    if (data?.movies && data.movies.length > 0) {
      return data.movies.map((m) => ({
        id: m.id,
        title: m.title,
        genre: m.genre,
        rating: m.rating,
        duration: m.duration,
        poster: resolveImageUrl(m.poster || m.poster_url),
        times: m.times_list || (m.times ? m.times.split(",").map((t) => t.trim()) : []),
        synopsis: m.synopsis,
        category: m.category,
        is_spotlight: m.is_spotlight,
      }));
    }
    return [];
  }, [data]);

  const spotlight = useMemo(() => {
    return movies.find((m) => m.is_spotlight) || movies[0] || null;
  }, [movies]);

  const categorySections = useMemo(() => data?.category_sections || [], [data]);

  const marquee = useMemo(() => data?.marquee || null, [data]);

  const nowShowingMovies = useMemo(() => {
    return movies.filter((m) => m.category === "now-showing" || !m.category);
  }, [movies]);

  const comingSoonMovies = useMemo(() => {
    return movies.filter((m) => m.category === "coming-soon");
  }, [movies]);

  const cta = useMemo(() => data?.cta || null, [data]);

  return {
    hero,
    bannerSlides,
    experiences,
    movies,
    categorySections,
    marquee,
    spotlight,
    nowShowingMovies,
    comingSoonMovies,
    cta,
    isLoading,
  };
}
