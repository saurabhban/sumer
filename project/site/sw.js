/*
  Sumer: keeps the site's own files on the phone, so that it opens without internet,
  for example inside a hospital. With internet, the newest version always wins.
  It never keeps answers from Google (/api/) or anything a person typed.
  Change VERSION when files are added or removed.
*/
const VERSION = "sumer-3";
const FILES = ["./", "index.html", "styles.css", "favicon.svg", "icon-192.png", "icon-512.png", "father.jpg", "manifest.webmanifest", "fonts/anek-latin.woff2", "fonts/anek-devanagari.woff2", "js/reference.js", "js/terms.js", "js/situations.js", "js/approvals.js", "js/doctors.js", "js/hospitals.js", "js/towns.js", "js/strings.js", "js/guide-text.js", "js/tribute.js", "js/engine.js", "js/finder.js", "js/guide.js", "js/visit.js", "js/app.js"];

self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION).then((box) => box.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())));

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  e.respondWith(caches.open(VERSION).then(async (box) => {
    try {
      const fresh = await fetch(e.request);
      if (fresh.ok) box.put(e.request, fresh.clone());
      return fresh;
    } catch {
      return (await box.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" ? box.match("./") : Response.error());
    }
  }));
});
