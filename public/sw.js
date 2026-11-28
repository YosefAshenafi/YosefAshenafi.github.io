// Keeps a copy of the site on the visitor's device so it still opens when the
// network is slow or gone, without ever hiding a newer version of a page.
//
// - Next.js build files (/_next/static/) never change once published (their names
//   carry a hash), so they are served from the device and only fetched once.
// - Pages and the store's scripts and styles are fetched fresh first. The saved copy is
//   used only when the network takes longer than NETWORK_WAIT_MS or fails, so a new
//   deploy shows up on the next visit instead of one visit later.
// - Images and fonts are served from the device right away, and a fresh copy is
//   fetched in the background for the next visit.
// - Downloads (/store/downloads/) and other sites are never touched.
//
// Bump VERSION to throw away every saved copy.
const VERSION = "v2";
const BUILD = `build-${VERSION}`;
const FILES = `files-${VERSION}`;
const NETWORK_WAIT_MS = 2500;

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

  const isPage = request.mode === "navigate";
  if (isPage || /\.(html|css|js|json|txt)$/.test(url.pathname)) {
    event.respondWith(fromNetworkFirst(event, request, isPage));
    return;
  }

  event.respondWith(fromDeviceThenRefresh(event, request));
});

async function fromDeviceFirst(request) {
  const cache = await caches.open(BUILD);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function fromNetworkFirst(event, request, isPage) {
  const cache = await caches.open(FILES);
  // Pages are saved without their query string, so links shared with tracking
  // parameters (?fbclid=…, ?utm_…) still open from the saved copy.
  const key = isPage ? stripQuery(request.url) : request;

  const fresh = fetch(request)
    .then((response) => {
      if (response.ok && response.type === "basic") cache.put(key, response.clone());
      return response;
    })
    .catch(() => null);
  event.waitUntil(fresh);

  const slow = new Promise((resolve) => setTimeout(() => resolve("slow"), NETWORK_WAIT_MS));
  const first = await Promise.race([fresh, slow]);
  if (first && first !== "slow") return first;

  // The network is slow or down: use the saved copy if there is one, otherwise keep waiting.
  const saved = await cache.match(key);
  if (saved) return saved;
  const response = await fresh;
  return response || Response.error();
}

async function fromDeviceThenRefresh(event, request) {
  const cache = await caches.open(FILES);
  const saved = await cache.match(request);

  const fresh = fetch(request)
    .then((response) => {
      if (response.ok && response.type === "basic") cache.put(request, response.clone());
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
