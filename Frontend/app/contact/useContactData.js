"use client";

import { useState, useEffect } from "react";

export function useContactData() {
  const [contactData, setContactData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:8000/api/contact-page-data/")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setContactData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching contact page data:", err);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".contact-io");
    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isLoading, contactData]);

  const hero = contactData?.hero || null;
  const marquee = contactData?.marquee && contactData.marquee.length > 0 
    ? contactData.marquee.map(item => item.text) 
    : [];
  const stats = contactData?.stats && contactData.stats.length > 0 
    ? contactData.stats 
    : [];
  const reachInfo = contactData?.reach_info || null;
  const departments = contactData?.departments && contactData.departments.length > 0 
    ? contactData.departments 
    : [];
  const bottomCta = contactData?.bottom_cta || null;

  return {
    isLoading,
    hero,
    marquee,
    stats,
    reachInfo,
    departments,
    bottomCta
  };
}

