"use client";

import { createContext, useContext } from "react";

const defaultNotificationState = {
  notifications: [],
};

export const NotificationContext = createContext(defaultNotificationState);

export function NotificationProvider({
  value = defaultNotificationState,
  children,
}) {
  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
