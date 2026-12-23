// Offline cache for Casual Angling: the trips run where there's no signal.
// - App files (same origin): network first, so edits land as soon as you're online; cache when offline.
// - Leaflet from unpkg: cache first (versioned, pinned by SRI in index.html).
// - Map tiles: only the ones you have already looked at, capped. No bulk downloading: the tile
//   providers' terms don't allow it. Google Maps is never cached; offline, the app falls back to Leaflet.
const APP = 'ca-app-v1', LIBS = 'ca-libs-v1', TILES = 'ca-tiles-v1', TILE_CAP = 1500;
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'drive-slider.js', 'spots.js', 'spots-research.js', 'trips.js', 'drive-grid.js', 'config.js'];
const TILE_HOSTS = ['server.arcgisonline.com', 'tile.opentopomap.org'];

self.addEventListener('install', e => {
  // One file failing (e.g. config.js absent locally) must not block the rest.
  e.waitUntil(caches.open(APP).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  const keep = [APP, LIBS, TILES];
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !keep.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);   // oldest first
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
    return;
  }
  if (url.hostname === 'unpkg.com') {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(LIBS).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (TILE_HOSTS.some(h => url.hostname.endsWith(h))) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      // Tiles come back opaque (no CORS), so res.ok can't be checked; store them anyway.
      const copy = res.clone();
      caches.open(TILES).then(async c => { await c.put(req, copy); trim(c, TILE_CAP); });
      return res;
    })));
  }
});
