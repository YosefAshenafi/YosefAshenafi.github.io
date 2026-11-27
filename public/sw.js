// Keeps a copy of the site on the visitor's device so later visits open instantly.
//
// - Next.js build files (/_next/static/) never change once published (their names
//   carry a hash), so they are served from the device and only fetched once.
// - Pages, images, fonts and the store's files are served from the device right away,
//   and a fresh copy is fetched in the background for the next visit.
// - Downloads (/store/downloads/) and other sites are never touched.
//
// Bump VERSION to throw away every saved copy.
const VERSION = "v1";
const BUILD = `build-${VERSION}`;
const FILES = `files-${VERSION}`;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = [BUILD, FILES];
      const names = await caches.keys();
      await Promise.all(names.filter((name) => !keep.includes(name)).map((name) => caches.delete(name)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/store/downloads/")) return;
  if (url.pathname === "/sw.js") return;

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(fromDeviceFirst(request));
    return;
  }

  event.respondWith(fromDeviceThenRefresh(event, request, request.mode === "navigate"));
});

async function fromDeviceFirst(request) {
  const cache = await caches.open(BUILD);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function fromDeviceThenRefresh(event, request, isPage) {
  const cache = await caches.open(FILES);
  // Pages are saved without their query string, so links shared with tracking
  // parameters (?fbclid=…, ?utm_…) still open from the saved copy.
  const key = isPage ? stripQuery(request.url) : request;
  const saved = await cache.match(key);

  const fresh = fetch(request)
    .then((response) => {
      if (response.ok && response.type === "basic") cache.put(key, response.clone());
      return response;
    })
    .catch(() => null);

  if (saved) {
    event.waitUntil(fresh);
    return saved;
  }
  const response = await fresh;
  return response || Response.error();
}

function stripQuery(href) {
  const url = new URL(href);
  url.search = "";
  url.hash = "";
  return url.href;
}
