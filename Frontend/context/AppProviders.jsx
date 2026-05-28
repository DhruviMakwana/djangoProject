"use client";

import { AppConfigProvider } from "./AppConfigContext";
import { NotificationProvider } from "./NotificationContext";

export default function AppProviders({ children }) {
  return (
    <AppConfigProvider>
      <NotificationProvider>{children}</NotificationProvider>
    </AppConfigProvider>
  );
}
