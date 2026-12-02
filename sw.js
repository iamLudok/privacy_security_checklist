// =============================================
// SERVICE WORKER
// Guarda la web en el dispositivo para que se pueda instalar y funcione sin conexión.
// Responde con lo guardado y, a la vez, lo actualiza desde la red:
// los cambios que se suban se ven en la siguiente visita.
// =============================================

// Los pasos y las apps, para saber qué iconos guardar. Si data.js cambia,
// el navegador lo detecta y vuelve a instalar el service worker.
importScripts('data.js');

const CACHE = 'checklist-v1';

const icons = new Set();
for (const g of GROUPS) {
  for (const s of g.steps) {
    if (s.links) s.links.forEach(k => icons.add(k.icon));
    else if (s.url) icons.add(s.icon || s.id);
  }
}
for (const sec of TOOLS) for (const r of sec.rows) for (const i of r.items) icons.add(i.icon || i.id);

const FILES = [
  './', 'index.html', 'styles.css', 'data.js', 'letters.js', 'tools.js', 'app.js',
  'favicon.svg', 'manifest.webmanifest', 'fonts/inter-latin.woff2',
  'pwa/icon-192.png', 'pwa/icon-512.png', 'pwa/icon-maskable-512.png', 'pwa/apple-touch-icon.png',
  ...[...icons].map(name => `icons/${name}.png`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// Borra las cachés de versiones anteriores
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // Solo lo nuestro: los enlaces a otros sitios ni se tocan ni se guardan.
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = (await cache.match(req, { ignoreSearch: true }))
      || (req.mode === 'navigate' ? await cache.match('./') : undefined);
    const fresh = fetch(req)
      .then(res => { if (res.ok) cache.put(req, res.clone()); return res; })
      .catch(() => cached);
    return cached || fresh;
  }));
});
