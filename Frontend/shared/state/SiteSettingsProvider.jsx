"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { SITE_CONTACT } from "@/shared/config/siteContact";
import { loadSiteSettings } from "@/shared/services/siteSettings.service";

const SiteSettingsContext = createContext(SITE_CONTACT);

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(SITE_CONTACT);

  useEffect(() => {
    loadSiteSettings()
      .then((next) => {
        if (next) setSettings(next);
      })
      .catch(() => {
        /* keep SITE_CONTACT fallback when API is unreachable */
      });
  }, []);

  return (
    <SiteSettingsContext.Provider value={settings}>{children}</SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
