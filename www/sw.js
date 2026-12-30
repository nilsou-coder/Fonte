// Service worker Fonte : l'app fonctionne hors ligne et se met à jour seule.
// Fichiers de l'app : réseau d'abord (4 s maximum), sinon copie locale.
const CACHE_NAME = "fonte-cache-v5";
const CORE_ASSETS = ["./", "./catalog.js", "./media.js", "./manifest.webmanifest", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-32.png"];

// Certains hébergeurs redirigent /index.html vers /. Safari refuse une page
// issue d'une redirection : on en garde une copie propre.
async function clean(resp) {
  if (!resp.redirected) return resp;
  return new Response(await resp.blob(), { status: resp.status, statusText: resp.statusText, headers: resp.headers });
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_ASSETS.map(async (url) => {
      const resp = await fetch(url, { cache: "reload" });
      if (!resp.ok) throw new Error(url + " " + resp.status);
      await cache.put(url, await clean(resp));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("fonte-cache-") && k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Démonstrations externes : jamais mises en cache, toujours par le réseau.
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === "navigate";
  const key = isPage ? "./" : req;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const network = fetch(isPage ? "./" : req, { cache: "no-cache" }).then(async (resp) => {
      const out = await clean(resp);
      if (out.ok) await cache.put(key, out.clone());
      return out;
    });
    network.catch(() => {});
    const cached = await cache.match(key);
    if (!cached) return network;
    const timeout = new Promise((resolve) => setTimeout(() => resolve(null), 4000));
    const resp = await Promise.race([network.catch(() => null), timeout]);
    return resp && resp.ok ? resp : cached;
  })());
});
