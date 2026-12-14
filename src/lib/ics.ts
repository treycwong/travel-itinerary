import { type ItineraryDay, type Activity } from "@/lib/winter-data";
import { parseActivityMinutes, parseDayDate } from "@/lib/trip-time";

/** Minutes before each stop that the Calendar alert fires. */
const ALERT_MINUTES = 10;
const DEFAULT_DURATION_MIN = 90;
const MAX_DURATION_MIN = 180;

// Europe/Vienna (Vienna & Prague share it), so times stay right whatever
// time zone the phone is set to.
const VTIMEZONE = [
  "BEGIN:VTIMEZONE",
  "TZID:Europe/Vienna",
  "BEGIN:STANDARD",
  "DTSTART:19701025T030000",
  "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
  "TZOFFSETFROM:+0200",
  "TZOFFSETTO:+0100",
  "TZNAME:CET",
  "END:STANDARD",
  "BEGIN:DAYLIGHT",
  "DTSTART:19700329T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
  "TZOFFSETFROM:+0100",
  "TZOFFSETTO:+0200",
  "TZNAME:CEST",
  "END:DAYLIGHT",
  "END:VTIMEZONE",
];

function escapeText(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Fold lines longer than 75 octets, as RFC 5545 requires. */
function fold(line: string) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out: string[] = [];
  let current = "";
  let currentBytes = 0;
  for (const char of line) {
    const size = new TextEncoder().encode(char).length;
    const limit = out.length === 0 ? 75 : 74;
    if (currentBytes + size > limit) {
      out.push(current);
      current = "";
      currentBytes = 0;
    }
    current += char;
    currentBytes += size;
  }
  out.push(current);
  return out.map((part, i) => (i === 0 ? part : " " + part)).join("\r\n");
}

const pad = (n: number) => String(n).padStart(2, "0");

function localStamp(year: number, month: number, day: number, minutes: number) {
  // Let Date roll minutes past midnight into the next day.
  const d = new Date(Date.UTC(year, month, day, 0, minutes));
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00`
  );
}

/** Short title for the alert: the place name, or the first phrase of the description. */
function summaryFor(activity: Activity) {
  if (activity.location) return activity.location.split(",")[0].trim();
  const first = activity.description.split(/(?<=[.:!?])\s|\s[–—]\s/)[0].replace(/[.:]$/, "");
  return first.length > 60 ? first.slice(0, 57).trimEnd() + "…" : first;
}

export function buildItineraryCalendar(
  days: ItineraryDay[],
  tripYear: number,
  calendarName: string,
) {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Trey Travel//Itinerary//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(calendarName)}`,
    "X-WR-TIMEZONE:Europe/Vienna",
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H",
    "X-PUBLISHED-TTL:PT6H",
    ...VTIMEZONE,
  ];
  const now = new Date();
  const dtstamp =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  for (const day of days) {
    const date = parseDayDate(day.date);
    if (!date) continue;

    // Main-plan stops with a real clock time, in order.
    const timed = day.activities
      .map((activity, index) => {
        let minutes = parseActivityMinutes(activity.time);
        if (minutes === null) return null;
        if (minutes === 0 && index > 0) minutes = 24 * 60; // "12:00 AM" at night
        return { activity, index, minutes };
      })
      .filter((x): x is { activity: Activity; index: number; minutes: number } => x !== null)
      .filter((x) => !x.activity.tags?.includes("Optional"));

    // Duration runs until the next stop in the full plan; only key stops get events.
    timed.forEach(({ activity, index, minutes }, i) => {
      if (!activity.remind) return;
      const next = timed[i + 1];
      const gap = next ? next.minutes - minutes : DEFAULT_DURATION_MIN;
      const duration = Math.min(
        Math.max(gap > 0 ? gap : DEFAULT_DURATION_MIN, 10),
        MAX_DURATION_MIN,
      );
      const descriptionParts = [activity.description];
      if (activity.tags?.length) descriptionParts.push(`Tags: ${activity.tags.join(", ")}`);
      if (activity.url) descriptionParts.push(activity.url);

      lines.push(
        "BEGIN:VEVENT",
        `UID:trey-travel-day${day.dayNumber}-${index}@trey-travel.vercel.app`,
        `DTSTAMP:${dtstamp}`,
        `DTSTART;TZID=Europe/Vienna:${localStamp(tripYear, date.month, date.day, minutes)}`,
        `DTEND;TZID=Europe/Vienna:${localStamp(tripYear, date.month, date.day, minutes + duration)}`,
        `SUMMARY:${escapeText(activity.remind || summaryFor(activity))}`,
        `DESCRIPTION:${escapeText(descriptionParts.join("\n\n"))}`,
        ...(activity.location ? [`LOCATION:${escapeText(activity.location)}`] : []),
        ...(activity.url ? [`URL:${activity.url}`] : []),
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeText(activity.remind || summaryFor(activity))}`,
        `TRIGGER:-PT${ALERT_MINUTES}M`,
        "END:VALARM",
        "END:VEVENT",
      );
    });
  }

  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
