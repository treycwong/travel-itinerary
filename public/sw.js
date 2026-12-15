/*
 * Offline support for Trey Travel.
 *
 * - Pages: network-first (fresh when online), falling back to the saved copy offline.
 * - Next.js build assets (/_next/static): cache-first, they are content-hashed.
 * - Everything else same-origin: served from cache, refreshed in the background.
 *
 * On install, every trip page is downloaded together with the JS/CSS/fonts it
 * needs, so the whole itinerary opens offline even if a page was never visited.
 */
const CACHE = "trey-travel-v2";
const PAGES = ["/", "/trips/winter-2026"];
const EXTRAS = ["/manifest.webmanifest", "/images/winter.png", "/icons/icon-192.png"];

async function precache() {
  const cache = await caches.open(CACHE);
  const assets = new Set(EXTRAS);
  for (const page of PAGES) {
    try {
      const res = await fetch(page, { cache: "no-store" });
      if (!res.ok) continue;
      const html = await res.clone().text();
      await cache.put(page, res);
      for (const m of html.matchAll(/\/_next\/static\/[^"'\s)\\]+/g)) assets.add(m[0]);
    } catch (_) {
      /* offline during install — runtime caching will fill in later */
    }
  }
  // Itinerary photos: listed in a small index so they're saved for offline too.
  try {
    const res = await fetch("/images/itinerary/index.json", { cache: "no-store" });
    if (res.ok) for (const url of await res.json()) assets.add(url);
  } catch (_) {
    /* offline during install */
  }
  await Promise.all(
    [...assets].map((url) => cache.add(url).catch(() => undefined)),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** Lets the page ask for a fresh offline copy (e.g. after a new deploy). */
self.addEventListener("message", (event) => {
  if (event.data === "refresh-offline-copy") event.waitUntil(precache());
});

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
}

async function networkFirst(request, cacheKey) {
  const cache = await caches.open(CACHE);
  try {
    // Patchy roaming data: give up on the network after 4 s and use the saved copy.
    const res = await Promise.race([fetch(request), timeout(4000)]);
    if (res.ok) cache.put(cacheKey, res.clone());
    return res;
  } catch (_) {
    const cached =
      (await cache.match(cacheKey, { ignoreSearch: true })) ||
      (await cache.match("/trips/winter-2026"));
    if (cached) return cached;
    return new Response("You're offline and this page hasn't been saved yet.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res.ok) cache.put(request, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Google Maps, booking links, etc.

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, url.pathname));
    return;
  }
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
    return;
  }
  // Client-side navigation data (React Server Components payloads).
  if (request.headers.get("RSC") || url.searchParams.has("_rsc")) {
    event.respondWith(networkFirst(request, request.url));
    return;
  }
  event.respondWith(staleWhileRevalidate(request));
});
