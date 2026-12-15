import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { MapPin, ExternalLink, Clock, Lightbulb, Route } from "lucide-react";
import { type ItineraryDay, type ActivityTag } from "@/lib/winter-data";
import { cn } from "@/lib/utils";
import { mapsUrl, dayRouteUrls } from "@/lib/maps";
import { activityPhotos } from "@/lib/activity-photos";

interface ItineraryDayCardProps {
  day: ItineraryDay;
  /** Index of the next upcoming activity today, or -1 */
  nextIndex?: number;
}

const tagStyles: Record<ActivityTag, string> = {
  Booked: "bg-primary text-primary-foreground border-primary",
  "Not Booked": "bg-secondary text-secondary-foreground",
  "Vienna Pass": "bg-accent/15 text-accent border-accent/30",
  "City Card": "bg-accent/15 text-accent border-accent/30",
  Free: "bg-background text-muted-foreground",
  Optional: "bg-background text-muted-foreground border-dashed",
  Transport: "bg-background text-muted-foreground",
  Food: "bg-background text-muted-foreground",
  Rest: "bg-chart-1/15 text-foreground border-chart-1/40",
};

function EffortMeter({ effort }: { effort: NonNullable<ItineraryDay["effort"]> }) {
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-1">
      <span
        className="inline-flex gap-0.5"
        role="img"
        aria-label={`Tiredness ${effort.level} of 5`}
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={cn(
              "size-2.5 border",
              i <= effort.level
                ? "bg-chart-1 border-chart-1"
                : "border-foreground/40",
            )}
          />
        ))}
      </span>
      <span className="font-semibold text-foreground">{effort.label}</span>
      <span className="text-muted-foreground font-normal">
        {effort.distance} on foot{effort.note ? `, ${effort.note}` : ""}
      </span>
    </span>
  );
}

export function ItineraryDayCard({ day, nextIndex = -1 }: ItineraryDayCardProps) {
  return (
    <AccordionItem
      value={`day-${day.dayNumber}`}
      id={`day-${day.dayNumber}`}
      className="scroll-mt-4 bg-card border rounded-xl px-4 sm:px-6 shadow-sm data-[state=open]:ring-1 data-[state=open]:ring-primary/20 transition-all mb-4 last:mb-0"
    >
      <AccordionTrigger className="hover:no-underline py-4">
        <div className="flex flex-col sm:flex-row sm:items-center text-left gap-2 sm:gap-4 w-full pr-4">
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="secondary" className="w-fit rounded-md py-1">
              Day {day.dayNumber}
            </Badge>
            {day.city && (
              <Badge variant="outline" className="w-fit rounded-md py-1 font-normal text-muted-foreground">
                {day.city}
              </Badge>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-base sm:text-lg">
              {day.title}
            </span>
            <span className="text-sm text-muted-foreground font-normal">
              {day.date}
            </span>
            {day.effort && <EffortMeter effort={day.effort} />}
          </div>
        </div>
      </AccordionTrigger>

      <AccordionContent className="pb-6 pt-2">
        <div className="flex flex-col gap-6">
          <div className="space-y-6 relative md:before:absolute md:before:inset-0 md:before:mx-auto md:before:translate-x-0 md:before:h-full md:before:w-0.5 md:before:bg-gradient-to-b md:before:from-border/10 md:before:via-border/50 md:before:to-border/10">
            {day.activities.map((activity, index) => (
              <div
                key={index}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group select-none"
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex items-center justify-center w-6 h-6 rounded-full border-2 border-background bg-primary absolute md:left-1/2 md:-translate-x-1/2 shrink-0 shadow"></div>

                <div
                  className={cn(
                    "w-full md:w-[calc(50%-2.5rem)] p-4 rounded-xl border bg-background/50 backdrop-blur-sm shadow-sm transition-colors hover:bg-secondary/40",
                    activity.tags?.includes("Rest") &&
                      "bg-chart-1/10 border-chart-1/30",
                    index === nextIndex &&
                      "border-primary/50 ring-2 ring-primary/20 bg-primary/5",
                    nextIndex > -1 && index < nextIndex && "opacity-60",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold tracking-tight">
                      {activity.time}
                    </span>
                    {index === nextIndex && (
                      <Badge className="text-[10px] px-1.5 py-0">Next up</Badge>
                    )}
                    {activity.tags?.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className={cn(
                          "text-[10px] px-1.5 py-0 font-medium",
                          tagStyles[tag],
                        )}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {activity.image && activityPhotos[activity.image] && (
                    <figure className="mb-3 -mx-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activityPhotos[activity.image].src}
                        alt={activityPhotos[activity.image].alt}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[8/5] object-cover rounded-lg bg-muted"
                      />
                      <figcaption className="mt-1 text-[10px] leading-tight text-muted-foreground/80">
                        Photo:{" "}
                        <a
                          href={activityPhotos[activity.image].source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-2 hover:underline"
                        >
                          {activityPhotos[activity.image].credit}
                        </a>
                        , {activityPhotos[activity.image].license}, via Wikimedia Commons
                      </figcaption>
                    </figure>
                  )}

                  <p className="text-sm text-foreground/90 leading-relaxed mb-3">
                    {activity.description}
                  </p>

                  {(activity.location || activity.url) && (
                    <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-border/50">
                      {activity.location && (
                        <a
                          href={mapsUrl(activity.location)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Badge
                            variant="outline"
                            className="h-8 px-3 gap-1.5 font-normal text-xs bg-background/50 hover:bg-secondary transition-colors whitespace-normal text-left"
                          >
                            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                            {activity.location}
                          </Badge>
                        </a>
                      )}
                      {activity.url && (
                        <a
                          href={activity.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                          <Badge
                            variant="secondary"
                            className="h-8 px-3 gap-1.5 font-normal text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Book / Info
                          </Badge>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {(() => {
            const routes = dayRouteUrls(day);
            if (routes.length === 0) return null;
            return (
              <div className="flex flex-wrap items-center gap-2">
                {routes.map((url, i) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <Route className="w-4 h-4" />
                    {routes.length === 1
                      ? "View day route on Google Maps"
                      : `Day route · part ${i + 1} of ${routes.length}`}
                  </a>
                ))}
              </div>
            );
          })()}

          {day.tips && day.tips.length > 0 && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center gap-2 mb-2 text-xs font-medium uppercase tracking-wider text-primary">
                <Lightbulb className="w-4 h-4" />
                Planner notes
              </div>
              <ul className="space-y-1.5 text-sm text-foreground/85 list-disc pl-5">
                {day.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
