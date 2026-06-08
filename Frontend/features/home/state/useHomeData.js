import { useState, useEffect } from "react";
import { loadHomePage, subscribeNewsletter } from "../services/home.service";
import { devConsoleError } from "@/core/utils/devLog";
import { PAGE_HERO_BANNERS } from "@/shared/config/pageHeroBanners";
import { HOME_HERO_SLIDES } from "@/shared/config/mallPhotos";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

export function useHomeData() {
  const [homeData, setHomeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState("");

  useEffect(() => {
    setIsLoading(true);
    loadHomePage()
      .then((data) => {
        setHomeData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching home page data:", err);
        setIsLoading(false);
      });
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus("Subscribing...");
    try {
      const data = await subscribeNewsletter(email);
      setSubStatus(data?.message || "Subscribed successfully!");
      setEmail("");
    } catch (err) {
      devConsoleError("Error subscribing:", err);
      setSubStatus(err.message || "Error subscribing. Please try again.");
    }
  };

  const heroSection = homeData?.hero_section || null;
  const heroBannerSources = heroSection
    ? [
        heroSection.image1 || heroSection.image1_url,
        heroSection.image2 || heroSection.image2_url,
        heroSection.image3 || heroSection.image3_url,
      ].filter(Boolean)
    : [];

  const heroBanners = (
    heroBannerSources.length
      ? heroBannerSources.map((src, idx) => resolveImageUrl(src, "home", idx))
      : HOME_HERO_SLIDES
  ).filter(Boolean);

  const heroBanner = heroBanners[0] || PAGE_HERO_BANNERS.home;

  const iconicSection = homeData?.iconic_boutiques_section || null;
  const iconicBrands = homeData?.iconic_boutique_brands || [];

  const extraSection = homeData?.extraordinary_section || null;
  const extraExperiences = homeData?.extraordinary_experiences || [];

  const videoSection = homeData?.video_showcase_section || null;
  const videoPills = videoSection?.pills_list || [];

  const diningSection = homeData?.dining_section || null;
  const diningSpots = homeData?.dining_spots || [];

  const newsSection = homeData?.newsletter_section || null;
  const newsItems = homeData?.newsletter_marquee_items || [];

  const upcomingEvents = homeData?.upcoming_events || [];
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const [activeBrandIndex, setActiveBrandIndex] = useState(0);

  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const nextTheme = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", nextTheme);
      return nextTheme;
    });
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      if (theme === "dark") {
        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");
      }
    }
  }, [theme]);

  useEffect(() => {
    const count = Math.min(upcomingEvents.length, 4);
    if (!count) return;
    const timer = setInterval(() => {
      setActiveEventIndex((current) => (current + 1) % count);
    }, 5000);
    return () => clearInterval(timer);
  }, [upcomingEvents.length]);

  useEffect(() => {
    if (!iconicBrands.length) return;
    const timer = setInterval(() => {
      setActiveBrandIndex((current) => (current + 1) % iconicBrands.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [homeData?.iconic_boutique_brands?.length]);

  return {
    isLoading,
    email,
    setEmail,
    subStatus,
    handleSubscribe,
    heroSection,
    heroBanner,
    heroBanners,
    iconicSection,
    iconicBrands,
    extraSection,
    extraExperiences,
    videoSection,
    videoPills,
    diningSection,
    diningSpots,
    newsSection,
    newsItems,
    upcomingEvents,
    activeEventIndex,
    setActiveEventIndex,
    activeBrandIndex,
    setActiveBrandIndex,
    theme,
    toggleTheme
  };
}
