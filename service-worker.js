/* ==========================================================================
   RSR CREATIVE STUDIO — PWA Service Worker
   GitHub Pages & Subdirectory-Safe Cache Strategy
   Increment CACHE_VERSION whenever you deploy updated HTML/CSS/JS/assets.
   ========================================================================== */

const CACHE_VERSION = "v1.0.2";
const CACHE_NAME = `rsr-studio-card-${CACHE_VERSION}`;

// Relative to service worker scope (works at root OR /repo-name/ on GitHub Pages)
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./website.html",
  "./css/style.css",
  "./js/config.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./assets/logo-rsr.svg",
  "./assets/favicon-32.png",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png"
];

// Install: pre-cache the application shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate: remove outdated caches from previous versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("rsr-studio-card-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch: Network-First for HTML navigations (prevents stale pages),
// Stale-While-Revalidate for same-origin static assets.
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Do not intercept cross-origin requests (WhatsApp, Google Maps, Instagram, Fonts)
  if (url.origin !== self.location.origin) return;

  // Navigation requests (index.html, website.html, root)
  if (request.mode === "navigate" || (request.headers.get("accept") || "").includes("text/html")) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Same-origin static assets: Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
