"use client";

import { useState, useEffect } from "react";

export function useHomeData() {
  const [homeData, setHomeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState("");

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/home-page-data/")
      .then((res) => res.json())
      .then((data) => {
        setHomeData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching home page data:", err);
        setIsLoading(false);
      });
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus("Subscribing...");
    try {
      const res = await fetch("http://localhost:8000/api/subscribe/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setSubStatus(data.message || "Subscribed successfully!");
      if (res.ok) setEmail("");
    } catch (err) {
      setSubStatus("Error subscribing. Please try again.");
    }
  };

  const heroSection = homeData?.hero_section || null;
  const heroImages = heroSection ? [
    heroSection.image1,
    heroSection.image2,
    heroSection.image3
  ].filter(Boolean) : [];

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
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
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
    if (!upcomingEvents.length) return;
    const timer = setInterval(() => {
      setActiveEventIndex((current) => (current + 1) % upcomingEvents.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [upcomingEvents.length]);

  return {
    isLoading,
    email,
    setEmail,
    subStatus,
    handleSubscribe,
    heroSection,
    heroImages,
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


