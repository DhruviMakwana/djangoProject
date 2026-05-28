import { useState, useEffect } from "react";
import { loadPrivacyPage } from "../services/privacy.service";
import { devConsoleError } from "@/core/utils/devLog";

export function usePrivacyData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    loadPrivacyPage()
      .then((resData) => {
        setData(resData);
        setIsLoading(false);
      })
      .catch((err) => {
        devConsoleError("Error fetching privacy policy data:", err);
        setError(err.message || "Failed to fetch privacy policy");
        setIsLoading(false);
      });
  }, []);

  return {
    data,
    isLoading,
    error,
  };
}
