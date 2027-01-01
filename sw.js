// C2 Roadmap service worker — network-first for HTML & live data, cache-first for hashed assets.
const CACHE = "c2-cache-v2";
const CORE = ["./", "./index.html", "./manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request, cacheKey) {
  try {
    const fresh = await fetch(request, { cache: "no-store" });
    if (fresh && fresh.ok) {
      const copy = fresh.clone();
      caches.open(CACHE).then((c) => c.put(cacheKey, copy)).catch(() => {});
    }
    return fresh;
  } catch {
    const cached = await caches.match(cacheKey);
    if (cached) return cached;
    throw new Error("Offline and no cached response available");
  }
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // Never intercept or cache cross-origin API/auth calls (e.g. Cloud Run backend).
  if (url.origin !== self.location.origin) return;

  const canonicalKey = url.origin + url.pathname;

  // 1. Live JSON data (/data/*.json): always network-first (no-store), canonical cache fallback offline.
  if (url.pathname.includes("/data/") && url.pathname.endsWith(".json")) {
    e.respondWith(networkFirst(e.request, canonicalKey));
    return;
  }

  // 2. HTML shell & manifest: network-first so new deployments appear immediately.
  if (
    e.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith("manifest.webmanifest")
  ) {
    e.respondWith(networkFirst(e.request, canonicalKey));
    return;
  }

  // 3. Immutable hashed bundles & icons: cache-first to save mobile data.
  if (url.pathname.includes("/assets/") || url.pathname.includes("/icons/")) {
    e.respondWith(
      caches.match(e.request).then((hit) => {
        if (hit) return hit;
        return fetch(e.request).then((r) => {
          if (r && r.ok) {
            const copy = r.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          }
          return r;
        });
      })
    );
    return;
  }

  // 4. Default for any other same-origin file: network-first with cache fallback.
  e.respondWith(networkFirst(e.request, canonicalKey));
});
