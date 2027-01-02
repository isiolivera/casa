const V = 'casa-31', FOTOS = 'ropa-1', A = ['./', 'index.html', 'estilo.css', 'art.js', 'supabase.js', 'conexion.js', 'cambios.js', 'sabias.js', 'congelar.js', 'ropa.js', 'app.js', 'config.js', 'manifest.webmanifest', 'icono-192.png']
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(A)).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V && x !== FOTOS).map((x) => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  // Las fotos de la ropa no cambian: se bajan una sola vez
  if (/\/ropa\/.+\.(jpg|webp)$/.test(new URL(e.request.url).pathname)) return e.respondWith(caches.open(FOTOS).then(async (c) => { const g = await c.match(e.request); if (g) return g; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r }))
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then((x) => x.put(e.request, c))) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())))
})
self.addEventListener('push', (e) => { let d = {}; try { d = e.data.json() } catch {} e.waitUntil(self.registration.showNotification(d.t || 'La casa', { body: d.x || '', icon: 'icono-192.png', data: d.u || '#fotos' })) })
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const u = new URL('./' + e.notification.data, self.registration.scope).href
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (c) => { if (c[0]) { await c[0].focus(); return c[0].navigate(u).catch(() => {}) } return self.clients.openWindow(u) }))
})
