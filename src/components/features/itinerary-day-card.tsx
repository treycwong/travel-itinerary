import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { MapPin, ExternalLink, Clock, Lightbulb } from "lucide-react";
import { DayNotes } from "./day-notes";
import { type ItineraryDay, type ActivityTag } from "@/lib/winter-data";
import { cn } from "@/lib/utils";

interface ItineraryDayCardProps {
  day: ItineraryDay;
}

const tagStyles: Record<ActivityTag, string> = {
  Booked: "bg-primary text-primary-foreground border-primary",
  Paid: "bg-secondary text-secondary-foreground",
  "Vienna Pass": "bg-accent/15 text-accent border-accent/30",
  "City Card": "bg-accent/15 text-accent border-accent/30",
  Free: "bg-background text-muted-foreground",
  Optional: "bg-background text-muted-foreground border-dashed",
  Transport: "bg-background text-muted-foreground",
  Food: "bg-background text-muted-foreground",
};

export function ItineraryDayCard({ day }: ItineraryDayCardProps) {
  return (
    <AccordionItem
      value={`day-${day.dayNumber}`}
      className="bg-card border rounded-xl px-4 sm:px-6 shadow-sm data-[state=open]:ring-1 data-[state=open]:ring-primary/20 transition-all mb-4 last:mb-0"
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

                <div className="w-full md:w-[calc(50%-2.5rem)] p-4 rounded-xl border bg-background/50 backdrop-blur-sm shadow-sm transition-colors hover:bg-secondary/40">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold tracking-tight">
                      {activity.time}
                    </span>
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

                  <p className="text-sm text-foreground/90 leading-relaxed mb-3">
                    {activity.description}
                  </p>

                  {(activity.location || activity.url) && (
                    <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-border/50">
                      {activity.location && (
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.location)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Badge
                            variant="outline"
                            className="gap-1 font-normal bg-background/50 hover:bg-secondary transition-colors"
                          >
                            <MapPin className="w-3 h-3 text-muted-foreground" />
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
                            className="gap-1 font-normal bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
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

          <DayNotes dayNumber={day.dayNumber} />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
