import { type ItineraryDay } from "@/lib/winter-data";

/** The trip runs entirely on Central European Time (Vienna & Prague). */
const TRIP_TIMEZONE = "Europe/Vienna";

const MONTHS: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

/** "Thursday, Dec 17" → { month: 11, day: 17 } */
export function parseDayDate(date: string) {
  const match = date.match(/([A-Z][a-z]{2})[a-z]*\s+(\d{1,2})/);
  if (!match) return null;
  return { month: MONTHS[match[1]], day: Number(match[2]) };
}

/** "~9:00 AM" / "12:30 PM" → minutes after midnight, or null for "Evening" etc. */
export function parseActivityMinutes(time: string): number | null {
  const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return hours * 60 + Number(match[2]);
}

/** Current date & time as seen on the clock in Vienna/Prague. */
export function nowInTripZone(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TRIP_TIMEZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month") - 1,
    day: get("day"),
    minutes: get("hour") * 60 + get("minute"),
  };
}

function dayKey(year: number, month: number, day: number) {
  return Date.UTC(year, month, day) / 86_400_000;
}

export type TripStatus =
  | { phase: "before"; daysToGo: number }
  | {
      phase: "during";
      day: ItineraryDay;
      next: ItineraryDay["activities"][number] | null;
      nextIndex: number;
    }
  | { phase: "after" };

export function getTripStatus(
  days: ItineraryDay[],
  tripYear: number,
  now = new Date(),
): TripStatus {
  const today = nowInTripZone(now);
  const todayKey = dayKey(today.year, today.month, today.day);

  const keyed = days
    .map((d) => {
      const parsed = parseDayDate(d.date);
      return parsed
        ? { day: d, key: dayKey(tripYear, parsed.month, parsed.day) }
        : null;
    })
    .filter((d): d is { day: ItineraryDay; key: number } => d !== null);

  if (keyed.length === 0) return { phase: "after" };

  const first = keyed[0].key;
  const last = keyed[keyed.length - 1].key;
  if (todayKey < first) return { phase: "before", daysToGo: first - todayKey };
  if (todayKey > last) return { phase: "after" };

  const current = keyed.find((d) => d.key === todayKey)?.day ?? keyed[0].day;

  // Find the first timed activity that hasn't started yet. A "12:00 AM" at the
  // end of a day means midnight that night, so it counts as 24:00.
  let nextIndex = -1;
  current.activities.forEach((activity, index) => {
    if (nextIndex !== -1) return;
    let minutes = parseActivityMinutes(activity.time);
    if (minutes === null) return;
    if (minutes === 0 && index > 0) minutes = 24 * 60;
    if (minutes >= today.minutes) nextIndex = index;
  });

  return {
    phase: "during",
    day: current,
    next: nextIndex === -1 ? null : current.activities[nextIndex],
    nextIndex,
  };
}
