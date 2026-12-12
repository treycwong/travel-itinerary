/** Google Maps link for a place name or address (opens the Maps app on phones). */
export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
