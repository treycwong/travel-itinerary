"use client";

import { useEffect, useState } from "react";
import { Watch } from "lucide-react";

/**
 * Subscribes the iPhone Calendar to the itinerary feed (webcal://), so each
 * stop pings on Apple Watch 10 minutes before.
 */
export function CalendarSyncButton() {
  const [href, setHref] = useState("/calendar.ics");

  useEffect(() => {
    setHref(`webcal://${window.location.host}/calendar.ics`);
  }, []);

  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 self-center md:self-start h-9 px-4 rounded-lg border bg-background/70 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
    >
      <Watch className="w-4 h-4 text-primary" />
      Sync to Calendar & Apple Watch
    </a>
  );
}
