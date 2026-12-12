"use client";

import { useEffect, useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { ItineraryDayCard } from "./itinerary-day-card";
import { NextUpCard } from "./next-up-card";
import { type ItineraryDay } from "@/lib/winter-data";
import { getTripStatus, type TripStatus } from "@/lib/trip-time";

interface ItineraryTimelineProps {
  days: ItineraryDay[];
  tripYear: number;
}

/**
 * Daily itinerary accordion that, during the trip, opens today's day
 * automatically and shows a "Next up" card above it.
 */
export function ItineraryTimeline({ days, tripYear }: ItineraryTimelineProps) {
  const [openDay, setOpenDay] = useState<string>("");
  const [status, setStatus] = useState<TripStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getTripStatus(days, tripYear));
    update();
    const current = getTripStatus(days, tripYear);
    if (current.phase === "during") {
      const value = `day-${current.day.dayNumber}`;
      setOpenDay(value);
      requestAnimationFrame(() =>
        document
          .getElementById("next-up")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
    // Keep "Next up" fresh while the app stays open.
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [days, tripYear]);

  return (
    <div className="flex flex-col gap-6">
      {status && (
        <NextUpCard
          status={status}
          onOpenDay={(dayNumber) => {
            const value = `day-${dayNumber}`;
            setOpenDay(value);
            requestAnimationFrame(() =>
              document
                .getElementById(value)
                ?.scrollIntoView({ behavior: "smooth", block: "start" }),
            );
          }}
        />
      )}

      <Accordion
        type="single"
        collapsible
        value={openDay}
        onValueChange={setOpenDay}
        className="w-full"
      >
        {days.map((day) => (
          <ItineraryDayCard
            key={day.dayNumber}
            day={day}
            nextIndex={
              status?.phase === "during" &&
              status.day.dayNumber === day.dayNumber
                ? status.nextIndex
                : -1
            }
          />
        ))}
      </Accordion>
    </div>
  );
}
