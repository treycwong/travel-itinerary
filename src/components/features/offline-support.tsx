"use client";

import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

/**
 * Registers the service worker that saves the itinerary for offline use,
 * and shows a small banner whenever the phone has no connection.
 */
export function OfflineSupport() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          // When online, refresh the saved copy so it matches the latest deploy.
          if (navigator.onLine) {
            (reg.active ?? reg.installing ?? reg.waiting)?.postMessage(
              "refresh-offline-copy",
            );
          }
        })
        .catch(() => undefined);
    }

    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-xs font-medium shadow-lg">
      <WifiOff className="w-3.5 h-3.5" />
      Offline: showing your saved itinerary
    </div>
  );
}
