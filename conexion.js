// Conexión con Supabase. Aquí no hay datos de la casa: se cargan después de entrar.
const datos = (() => {
  const c = window.CASA || {}, listo = /^https:\/\/.+/.test(c.url || '') && !/TU-/.test(c.url + c.llave)
  const db = listo ? supabase.createClient(c.url.replace(/\/+$/, ''), c.llave) : null
  const ok = ({ data, error }) => { if (error) throw error; return data }
  // Usuarios internos: no son correos reales
  const correo = { Isi: 'isi@lacasa.internal', Balti: 'balti@lacasa.internal', Cote: 'cote@lacasa.internal', Mauricio: 'papa@lacasa.internal', Paula: 'paula@lacasa.internal' }
  let yo = null, canal = null
  const url = async (p) => ok(await db.storage.from('fotos').createSignedUrl(p, 604800)).signedUrl
  // Una publicación puede tener varias fotos: la primera en foto y el resto en mas
  const lasDe = (c) => [c.foto, ...(c.mas || [])]
  // La misma foto usa siempre el mismo enlace, para no bajarla de nuevo cada vez
  const enlaces = async (L) => {
    let g = {}; try { g = JSON.parse(localStorage.enlaces || '{}') } catch {}
    const ya = Date.now(), T = [...new Set(L.flatMap(lasDe))], nuevo = Object.fromEntries(T.filter((f) => g[f]?.[1] > ya + 864e5).map((f) => [f, g[f]])), falta = T.filter((f) => !nuevo[f])
    if (falta.length) { const r = await db.storage.from('comidas').createSignedUrls(falta, 2592000); (r.data || []).forEach((x, i) => { if (x.signedUrl) nuevo[falta[i]] = [x.signedUrl, ya + 2592e6] }) }
    try { localStorage.enlaces = JSON.stringify(nuevo) } catch {}
    L.forEach((c) => { c.urls = lasDe(c).map((f) => nuevo[f]?.[0] || ''); c.url = c.urls[0] }); return L
  }
  return {
    listo, url, quienes: Object.keys(correo),
    sesion: async () => !!(await db.auth.getSession()).data.session,
    entrar: async (q, password) => { ok(await db.auth.signInWithPassword({ email: correo[q], password })) },
    salir: async () => {
      const s = 'serviceWorker' in navigator && (await navigator.serviceWorker.getRegistration()), u = s && s.pushManager && (await s.pushManager.getSubscription())
      if (u) { await db.from('celulares').delete().eq('endpoint', u.endpoint); await u.unsubscribe() }
      if (canal) { db.removeChannel(canal); canal = null }
      try { localStorage.removeItem('enlaces') } catch {}
      await db.auth.signOut({ scope: 'local' })
    },
    todo: async () => {
      const t = (n) => db.from(n).select('*').then(ok), id = (await db.auth.getSession()).data.session?.user.id
      const [personas, recetas, dias, productos, ensaladas, compras, hechos, comidas, comentarios, habitos_propios, recetario, recordatorios, me_gusta, guardados, sabias, lista, congelados, looks, looks_usados] = await Promise.all([db.from('personas').select('*').order('orden').then(ok), t('recetas'), db.from('dias').select('*').gte('fecha', new Date(Date.now() - 40 * 864e5).toISOString().slice(0, 10)).order('fecha').then(ok), t('productos'), db.from('ensaladas').select('*').order('id').then(ok), db.from('compras').select('*').order('fecha', { ascending: false }).order('id', { ascending: false }).limit(1000).then(ok), db.from('hechos').select('*').order('fecha', { ascending: false }).limit(500).then(ok), db.from('comidas').select('*').order('creado', { ascending: false }).limit(40).then((r) => r.data || []), db.from('comentarios').select('*').order('creado', { ascending: false }).limit(500).then((r) => (r.data || []).reverse()), db.from('habitos_propios').select('*').order('id').then((r) => r.data || []), db.from('recetario').select('*').order('creado', { ascending: false }).then((r) => r.data || []), db.from('recordatorios').select('*').order('hora').then((r) => r.data || []), db.from('me_gusta').select('*').order('creado').then((r) => r.data || []), db.from('guardados').select('*').order('creado', { ascending: false }).then((r) => r.data || []), db.from('sabias').select('*').maybeSingle().then((r) => r.data), ...['lista', 'congelados', 'looks'].map((n) => db.from(n).select('*').order('id').then((x) => x.data || [])), db.from('looks_usados').select('*').order('fecha', { ascending: false }).then((x) => x.data || [])])
      yo = personas.find((p) => p.id === id); if (!yo) throw new Error('casa')
      const f = productos.filter((p) => p.foto)
      if (f.length) { const r = await db.storage.from('fotos').createSignedUrls(f.map((p) => p.foto), 604800); (r.data || []).forEach((x, i) => (f[i].url = x.signedUrl)) }
      // Lo guardado puede ser más antiguo que las últimas 40 fotos
      const lejos = guardados.map((x) => x.comida).filter((x) => !comidas.some((c) => c.id === x)), viejas = lejos.length ? (await db.from('comidas').select('*').in('id', lejos)).data || [] : []
      await enlaces([...comidas, ...viejas, ...recetario.filter((r) => r.foto)])
      return { yo, personas, habitos_propios, recetario, recordatorios, comidas, viejas, me_gusta, guardados, sabias, lista, congelados, looks, looks_usados, comentarios, recetas, dias, productos, ensaladas, compras: compras.reverse(), hechos }
    },
    habitos: async (a, z) => { // de a mil, que es lo máximo que entrega Supabase por vez
      const pag = (i, x) => db.from('habitos').select('persona, fecha, habito', x).gte('fecha', a).lte('fecha', z).order('fecha').order('persona').order('habito').range(i * 1000, i * 1000 + 999)
      const r = await pag(0, { count: 'exact' }), L = [ok(r)], resto = Math.max(0, Math.ceil((r.count || 0) / 1000) - 1)
      return [...L, ...(await Promise.all(Array.from({ length: resto }, (_, i) => pag(i + 1).then(ok))))].flat()
    },
    habito: async (x, on) => ok(on ? await db.from('habitos').upsert(x, { ignoreDuplicates: true }) : await db.from('habitos').delete().match(x)),
    color: async (color) => ok(await db.from('personas').update({ color }).eq('id', yo.id).select().single()),
    hecho: async (x, on) => ok(on ? await db.from('hechos').upsert(x) : await db.from('hechos').delete().eq('clave', x.clave)),
    agrega: async (t, x) => ok(await db.from(t).insert(x).select().single()),
    cambia: async (t, id, x) => ok(await db.from(t).update(x).eq('id', id).select().single()),
    borra: async (t, id) => ok(await db.from(t).delete().eq('id', id)),
    cambio: async (c) => ok(await db.rpc('cambiar_comida', { c: { dias: c.dias, recetas: c.recetas, compras: c.compras } })),
    gusta: async (comida, on) => ok(on ? await db.from('me_gusta').upsert({ comida }, { onConflict: 'comida,persona', ignoreDuplicates: true }) : await db.from('me_gusta').delete().match({ comida, persona: yo.id })),
    sabias: async (x) => ok(await db.from('sabias').upsert({ persona: yo.id, ...x })),
    guarda: async (comida, on) => ok(on ? await db.from('guardados').upsert({ comida }, { onConflict: 'persona,comida', ignoreDuplicates: true }) : await db.from('guardados').delete().match({ comida, persona: yo.id })),
    sube: async (blob) => { const n = `${crypto.randomUUID()}.jpg`; ok(await db.storage.from('fotos').upload(n, blob, { contentType: 'image/jpeg' })); return n },
    subeComida: async (blobs, plato, avance = () => {}) => {
      const L = blobs.map(() => `${yo.id}/${crypto.randomUUID()}.jpg`), caja = db.storage.from('comidas')
      try {
        for (let i = 0; i < L.length; i++) { avance(i + 1); ok(await caja.upload(L[i], blobs[i], { contentType: 'image/jpeg', cacheControl: '31536000' })) }
        const c = ok(await db.from('comidas').insert({ foto: L[0], plato, ...(L.length > 1 ? { mas: L.slice(1) } : {}) }).select().single()), urls = blobs.map((x) => URL.createObjectURL(x)); return { ...c, url: urls[0], urls }
      } catch (e) { await caja.remove(L).catch(() => {}); throw e }
    },
    rachas: async (hoy) => ok(await db.rpc('rachas', { hoy })),
    guardaReceta: async (r, blob, n) => {
      const x = { ...n }; if (blob) { x.foto = `${yo.id}/${crypto.randomUUID()}.jpg`; ok(await db.storage.from('comidas').upload(x.foto, blob, { contentType: 'image/jpeg', cacheControl: '31536000' })) }
      const q = r ? await db.from('recetario').update(x).eq('id', r.id).select().single() : await db.from('recetario').insert(x).select().single()
      if (q.error) { if (blob) await db.storage.from('comidas').remove([x.foto]); throw q.error }
      if (blob && r?.foto) await db.storage.from('comidas').remove([r.foto])
      return blob ? { ...q.data, url: URL.createObjectURL(blob) } : q.data
    },
    borraReceta: async (r) => { ok(await db.from('recetario').delete().eq('id', r.id)); if (r.foto) await db.storage.from('comidas').remove([r.foto]) },
    borraComida: async (c) => { ok(await db.from('comidas').delete().eq('id', c.id)); await db.storage.from('comidas').remove(lasDe(c)) },
    probar: async () => ok(await db.rpc('probar_aviso')),
    llave: async () => ok(await db.rpc('llave_avisos')),
    celular: async (s) => ok(await db.from('celulares').upsert({ endpoint: s.endpoint, persona: yo.id, llaves: s.keys })),
    alCambiar: (f) => { if (canal) return; canal = db.channel('casa'); for (const t of ['dias', 'productos', 'compras', 'habitos', 'hechos', 'comidas', 'comentarios', 'personas', 'habitos_propios', 'recetario', 'me_gusta', 'guardados', 'lista', 'congelados', 'looks', 'looks_usados']) canal.on('postgres_changes', { event: '*', schema: 'public', table: t }, f); canal.subscribe() }
  }
})()
