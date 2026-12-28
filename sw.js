// C2 Roadmap service worker — app-shell caching + live-data network-first.
const CACHE = "c2-cache-v1";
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

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Live data: network first, cache fallback (offline view of last snapshot).
  // audit [16]: the app appends ?ts=... to bypass HTTP cache — key the cache by
  // the canonical URL (no query), or offline fallback never matches.
  if (url.pathname.endsWith("data/roadmap.json")) {
    const key = url.origin + url.pathname;
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put(key, copy));
          return r;
        })
        .catch(() => caches.match(key))
    );
    return;
  }
  // Everything else: cache first, network fill.
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request).then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
          return r;
        })
    )
  );
});
