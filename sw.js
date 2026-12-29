const V = 'casa-28', A = ['./', 'index.html', 'estilo.css', 'art.js', 'supabase.js', 'conexion.js', 'cambios.js', 'sabias.js', 'congelar.js', 'app.js', 'config.js', 'manifest.webmanifest', 'icono-192.png']
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(A)).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then((x) => x.put(e.request, c))) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())))
})
self.addEventListener('push', (e) => { let d = {}; try { d = e.data.json() } catch {} e.waitUntil(self.registration.showNotification(d.t || 'La casa', { body: d.x || '', icon: 'icono-192.png', data: d.u || '#fotos' })) })
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const u = new URL('./' + e.notification.data, self.registration.scope).href
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (c) => { if (c[0]) { await c[0].focus(); return c[0].navigate(u).catch(() => {}) } return self.clients.openWindow(u) }))
})
