// Guarda la página (no los datos) para que se abra aunque no haya cobertura. Primero la red, así se actualiza sola
const N = "taller-1", F = ["./", "movil.js", "movil.css", "icono.png", "icono192.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(N).then((c) => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("taller-") && x !== N).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => { if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(N).then((x) => x.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
