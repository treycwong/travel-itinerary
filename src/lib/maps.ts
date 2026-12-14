import { type ItineraryDay } from "@/lib/winter-data";

/** Google Maps link for a place name or address (opens the Maps app on phones). */
export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}


/** Google Maps directions allow up to 10 stops per route. */
const MAX_STOPS = 10;
const CITY_WORDS = /praha|prague|wien|vienna|hallstatt|salzkammergut|\b1\d{3}\b/i;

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
    // Czech house numbers like "1683/41" would break the URL path; keep the first.
    const loc = activity.location.trim().replace(/(\d+)\/(\d+)/g, "$1");
    if (/praha|prague/i.test(loc)) city = "Prague";
    else if (/wien|vienna/i.test(loc)) city = "Vienna";
    const query = CITY_WORDS.test(loc) || !city ? loc : `${loc}, ${city}`;
    if (stops[stops.length - 1] !== query) stops.push(query);
  }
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
