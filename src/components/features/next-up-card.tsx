"use client";

import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Navigation, PlaneTakeoff } from "lucide-react";
import { type TripStatus } from "@/lib/trip-time";
import { mapsUrl } from "@/lib/maps";

interface NextUpCardProps {
  status: TripStatus;
  onOpenDay: (dayNumber: number) => void;
}

export function NextUpCard({ status, onOpenDay }: NextUpCardProps) {
  if (status.phase === "after") return null;

  if (status.phase === "before") {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl border bg-primary/5 border-primary/20">
        <PlaneTakeoff className="w-5 h-5 text-primary shrink-0" />
        <p className="text-sm">
          <span className="font-semibold">
            {status.daysToGo === 1 ? "Tomorrow" : `${status.daysToGo} days to go`}
          </span>
          <span className="text-muted-foreground">
            {" "}
            · The app saves this itinerary on your phone, so it opens without internet.
          </span>
        </p>
      </div>
    );
  }

  const { day, next } = status;

  return (
    <button
      type="button"
      id="next-up"
      onClick={() => onOpenDay(day.dayNumber)}
      className="scroll-mt-4 text-left flex flex-col gap-3 p-4 rounded-xl border-2 border-primary/30 bg-primary/5 shadow-sm active:scale-[0.99] transition-transform"
    >
      <div className="flex items-center gap-2">
        <Badge className="rounded-md">Today · Day {day.dayNumber}</Badge>
        <span className="text-sm text-muted-foreground line-clamp-1">
          {day.title}
        </span>
      </div>

      {next ? (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Next up
          </span>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <span className="font-semibold">{next.time}</span>
          </div>
          <p className="text-sm leading-relaxed text-foreground/90">
            {next.description}
          </p>
          {next.location && (
            <a
              href={mapsUrl(next.location)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 self-start h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
            >
              <Navigation className="w-4 h-4" />
              Directions to {next.location}
            </a>
          )}
        </div>
      ) : (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          Nothing else scheduled today. Enjoy the evening!
        </p>
      )}
    </button>
  );
}
