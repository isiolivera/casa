// Conexión con Supabase. Aquí no hay datos de la casa: se cargan después de entrar.
const datos = (() => {
  const c = window.CASA || {}, listo = /^https:\/\/.+/.test(c.url || '') && !/TU-/.test(c.url + c.llave)
  const db = listo ? supabase.createClient(c.url.replace(/\/+$/, ''), c.llave) : null
  const ok = ({ data, error }) => { if (error) throw error; return data }
  // Usuarios internos: no son correos reales
  const correo = { Isi: 'isi@lacasa.internal', Balti: 'balti@lacasa.internal', 'Papá': 'papa@lacasa.internal' }
  let yo = null, canal = null
  const url = async (p) => ok(await db.storage.from('fotos').createSignedUrl(p, 604800)).signedUrl
  return {
    listo, url, quienes: Object.keys(correo),
    sesion: async () => !!(await db.auth.getSession()).data.session,
    entrar: async (q, password) => { ok(await db.auth.signInWithPassword({ email: correo[q], password })) },
    salir: async () => {
      const s = 'serviceWorker' in navigator && (await navigator.serviceWorker.getRegistration()), u = s && s.pushManager && (await s.pushManager.getSubscription())
      if (u) { await db.from('celulares').delete().eq('endpoint', u.endpoint); await u.unsubscribe() }
      if (canal) { db.removeChannel(canal); canal = null }
      await db.auth.signOut({ scope: 'local' })
    },
    todo: async () => {
      const t = (n) => db.from(n).select('*').then(ok), id = (await db.auth.getSession()).data.session?.user.id
      const [personas, recetas, dias, productos, freezer, ensaladas, compras, hechos] = await Promise.all([db.from('personas').select('*').order('orden').then(ok), t('recetas'), db.from('dias').select('*').gte('fecha', new Date(Date.now() - 40 * 864e5).toISOString().slice(0, 10)).order('fecha').then(ok), t('productos'), db.from('freezer').select('*').order('id').then(ok), db.from('ensaladas').select('*').order('id').then(ok), db.from('compras').select('*').order('fecha', { ascending: false }).order('id', { ascending: false }).limit(1000).then(ok), db.from('hechos').select('*').order('fecha', { ascending: false }).limit(500).then(ok)])
      yo = personas.find((p) => p.id === id); if (!yo) throw new Error('casa')
      const f = productos.filter((p) => p.foto)
      if (f.length) { const r = await db.storage.from('fotos').createSignedUrls(f.map((p) => p.foto), 604800); (r.data || []).forEach((x, i) => (f[i].url = x.signedUrl)) }
      return { yo, personas, recetas, dias, productos, freezer, ensaladas, compras: compras.reverse(), hechos }
    },
    habitos: async (a, z) => ok(await db.from('habitos').select('*').gte('fecha', a).lte('fecha', z)),
    habito: async (x, on) => ok(on ? await db.from('habitos').upsert(x, { ignoreDuplicates: true }) : await db.from('habitos').delete().match(x)),
    hecho: async (x, on) => ok(on ? await db.from('hechos').upsert(x) : await db.from('hechos').delete().eq('clave', x.clave)),
    agrega: async (t, x) => ok(await db.from(t).insert(x).select().single()),
    cambia: async (t, id, x) => ok(await db.from(t).update(x).eq('id', id).select().single()),
    borra: async (t, id) => ok(await db.from(t).delete().eq('id', id)),
    cenas: async (a, b) => ok(await db.rpc('cambiar_cenas', { a, b })),
    sube: async (blob) => { const n = `${crypto.randomUUID()}.jpg`; ok(await db.storage.from('fotos').upload(n, blob, { contentType: 'image/jpeg' })); return n },
    llave: async () => ok(await db.rpc('llave_avisos')),
    celular: async (s) => ok(await db.from('celulares').upsert({ endpoint: s.endpoint, persona: yo.id, llaves: s.keys })),
    alCambiar: (f) => { if (canal) return; canal = db.channel('casa'); for (const t of ['dias', 'productos', 'compras', 'freezer', 'habitos', 'hechos']) canal.on('postgres_changes', { event: '*', schema: 'public', table: t }, f); canal.subscribe() }
  }
})()
