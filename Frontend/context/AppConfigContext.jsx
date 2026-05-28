"use client";

import { createContext, useContext } from "react";

const defaultAppConfig = {};

export const AppConfigContext = createContext(defaultAppConfig);

export function AppConfigProvider({ value = defaultAppConfig, children }) {
  return (
    <AppConfigContext.Provider value={value}>
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig() {
  return useContext(AppConfigContext);
}
