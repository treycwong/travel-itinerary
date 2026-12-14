import { type ItineraryDay } from "@/lib/winter-data";

/** Google Maps link for a place name or address (opens the Maps app on phones). */
export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}


/** Google Maps directions allow up to 10 stops per route. */
const MAX_STOPS = 10;
const CITY_WORDS = /praha|prague|wien|vienna|hallstatt|salzkammergut|\b1\d{3}\b/i;

const WOMBATS = "Wombat's City Hostel Naschmarkt, Rechte Wienzeile 35, 1040 Wien";
const CZECH_INN = "Czech Inn, Francouzská 76, Praha";
const IBIS = "ibis budget Wien Sankt Marx, Franzosengraben 15, 1030 Wien";
const VIE = "Vienna International Airport";

// Where each day's route starts and ends: the place you slept / will sleep.
const DAY_BASES: Record<number, [string | null, string | null]> = {
  1: [null, WOMBATS], // starts at the airport
  2: [WOMBATS, WOMBATS],
  3: [WOMBATS, WOMBATS],
  4: [WOMBATS, WOMBATS],
  5: [WOMBATS, WOMBATS],
  6: [WOMBATS, CZECH_INN],
  7: [CZECH_INN, CZECH_INN],
  8: [CZECH_INN, CZECH_INN],
  9: [CZECH_INN, CZECH_INN],
  10: [CZECH_INN, IBIS],
  11: [IBIS, VIE],
};

// Days that start in a different city from where they end.
const START_CITY: Record<number, string> = { 5: "Vienna", 6: "Vienna", 10: "Prague" };

/**
 * Google Maps multi-stop route links for one day, built from the main-plan
 * stops that have a location. Long days are split into parts of ≤10 stops.
 */
export function dayRouteUrls(day: ItineraryDay): string[] {
  let city = START_CITY[day.dayNumber] ?? day.city ?? "";
  const stops: string[] = [];

  for (const activity of day.activities) {
    if (!activity.location || activity.tags?.includes("Optional")) continue;
    // Czech addresses like "1683/41": the second number is the street number
    // Google Maps understands (and a "/" would break the URL path).
    const loc = activity.location.trim().replace(/(\d+)\/(\d+)/g, "$2");
    if (/praha|prague/i.test(loc)) city = "Prague";
    else if (/wien|vienna/i.test(loc)) city = "Vienna";
    const query = CITY_WORDS.test(loc) || !city ? loc : `${loc}, ${city}`;
    if (stops[stops.length - 1] !== query) stops.push(query);
  }
  // Begin and end at the hostel/hotel, unless the stop list already does.
  const isBase = (stop: string, base: string) =>
    stop.toLowerCase().startsWith(base.split(",")[0].toLowerCase());
  const [start, end] = DAY_BASES[day.dayNumber] ?? [null, null];
  if (start && !(stops[0] && isBase(stops[0], start))) stops.unshift(start);
  if (end && !(stops[stops.length - 1] && isBase(stops[stops.length - 1], end))) stops.push(end);

  if (stops.length < 2) return [];

  const parts: string[][] = [];
  for (let i = 0; i < stops.length - 1; i += MAX_STOPS - 1) {
    parts.push(stops.slice(i, i + MAX_STOPS));
  }
  return parts.map(
    (part) =>
      "https://www.google.com/maps/dir/" +
      part.map((s) => encodeURIComponent(s)).join("/"),
  );
}
