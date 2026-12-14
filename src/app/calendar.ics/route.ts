import { itineraryData, tripDetails } from "@/lib/winter-data";
import { buildItineraryCalendar } from "@/lib/ics";

// Subscribable calendar feed of the itinerary: each timed stop becomes an
// event with a 10-minute alert, which iPhone forwards to Apple Watch.
export const dynamic = "force-static";

export function GET() {
  const body = buildItineraryCalendar(
    itineraryData,
    new Date(tripDetails.startDate).getFullYear(),
    "Vienna & Prague 2026",
  );
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="vienna-prague-2026.ics"',
      "Cache-Control": "public, max-age=0, s-maxage=300",
    },
  });
}
