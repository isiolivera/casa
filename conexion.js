// Conexión con Supabase. Aquí no hay datos de la casa: se cargan después de entrar.
const datos = (() => {
  const c = window.CASA || {}, listo = /^https:\/\/.+/.test(c.url || '') && !/TU-/.test(c.url + c.llave)
  const db = listo ? supabase.createClient(c.url.replace(/\/+$/, ''), c.llave) : null
  const ok = ({ data, error }) => { if (error) throw error; return data }
  // Usuarios internos: no son correos reales
  const correo = { Isi: 'isi@lacasa.internal', Balti: 'balti@lacasa.internal', Cote: 'cote@lacasa.internal', Mauricio: 'papa@lacasa.internal', Paula: 'paula@lacasa.internal' }
  let yo = null, canal = null
  const url = async (p) => ok(await db.storage.from('fotos').createSignedUrl(p, 604800)).signedUrl
  // La misma foto usa siempre el mismo enlace, para no bajarla de nuevo cada vez
  const enlaces = async (L) => {
    let g = {}; try { g = JSON.parse(localStorage.enlaces || '{}') } catch {}
    const ya = Date.now(), nuevo = Object.fromEntries(L.filter((c) => g[c.foto]?.[1] > ya + 864e5).map((c) => [c.foto, g[c.foto]])), falta = L.filter((c) => !nuevo[c.foto]).map((c) => c.foto)
    if (falta.length) { const r = await db.storage.from('comidas').createSignedUrls(falta, 2592000); (r.data || []).forEach((x, i) => { if (x.signedUrl) nuevo[falta[i]] = [x.signedUrl, ya + 2592e6] }) }
    try { localStorage.enlaces = JSON.stringify(nuevo) } catch {}
    L.forEach((c) => (c.url = nuevo[c.foto]?.[0] || '')); return L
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
      const [personas, recetas, dias, productos, ensaladas, compras, hechos, comidas, comentarios, habitos_propios, recetario, recordatorios, me_gusta, guardados, sabias, lista, congelados] = await Promise.all([db.from('personas').select('*').order('orden').then(ok), t('recetas'), db.from('dias').select('*').gte('fecha', new Date(Date.now() - 40 * 864e5).toISOString().slice(0, 10)).order('fecha').then(ok), t('productos'), db.from('ensaladas').select('*').order('id').then(ok), db.from('compras').select('*').order('fecha', { ascending: false }).order('id', { ascending: false }).limit(1000).then(ok), db.from('hechos').select('*').order('fecha', { ascending: false }).limit(500).then(ok), db.from('comidas').select('*').order('creado', { ascending: false }).limit(40).then((r) => r.data || []), db.from('comentarios').select('*').order('creado', { ascending: false }).limit(500).then((r) => (r.data || []).reverse()), db.from('habitos_propios').select('*').order('id').then((r) => r.data || []), db.from('recetario').select('*').order('creado', { ascending: false }).then((r) => r.data || []), db.from('recordatorios').select('*').order('hora').then((r) => r.data || []), db.from('me_gusta').select('*').order('creado').then((r) => r.data || []), db.from('guardados').select('*').order('creado', { ascending: false }).then((r) => r.data || []), db.from('sabias').select('*').maybeSingle().then((r) => r.data), ...['lista', 'congelados'].map((n) => db.from(n).select('*').order('id').then((x) => x.data || []))])
      yo = personas.find((p) => p.id === id); if (!yo) throw new Error('casa')
      const f = productos.filter((p) => p.foto)
      if (f.length) { const r = await db.storage.from('fotos').createSignedUrls(f.map((p) => p.foto), 604800); (r.data || []).forEach((x, i) => (f[i].url = x.signedUrl)) }
      // Lo guardado puede ser más antiguo que las últimas 40 fotos
      const lejos = guardados.map((x) => x.comida).filter((x) => !comidas.some((c) => c.id === x)), viejas = lejos.length ? (await db.from('comidas').select('*').in('id', lejos)).data || [] : []
      await enlaces([...comidas, ...viejas, ...recetario.filter((r) => r.foto)])
      return { yo, personas, habitos_propios, recetario, recordatorios, comidas, viejas, me_gusta, guardados, sabias, lista, congelados, comentarios, recetas, dias, productos, ensaladas, compras: compras.reverse(), hechos }
    },
    habitos: async (a, z) => ok(await db.from('habitos').select('*').gte('fecha', a).lte('fecha', z)),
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
    subeComida: async (blob, plato) => {
      const foto = `${yo.id}/${crypto.randomUUID()}.jpg`; ok(await db.storage.from('comidas').upload(foto, blob, { contentType: 'image/jpeg', cacheControl: '31536000' }))
      const r = await db.from('comidas').insert({ foto, plato }).select().single(); if (r.error) { await db.storage.from('comidas').remove([foto]); throw r.error }
      return { ...r.data, url: URL.createObjectURL(blob) }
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
    borraComida: async (c) => { ok(await db.from('comidas').delete().eq('id', c.id)); await db.storage.from('comidas').remove([c.foto]) },
    probar: async () => ok(await db.rpc('probar_aviso')),
    llave: async () => ok(await db.rpc('llave_avisos')),
    celular: async (s) => ok(await db.from('celulares').upsert({ endpoint: s.endpoint, persona: yo.id, llaves: s.keys })),
    alCambiar: (f) => { if (canal) return; canal = db.channel('casa'); for (const t of ['dias', 'productos', 'compras', 'habitos', 'hechos', 'comidas', 'comentarios', 'personas', 'habitos_propios', 'recetario', 'me_gusta', 'guardados', 'lista', 'congelados']) canal.on('postgres_changes', { event: '*', schema: 'public', table: t }, f); canal.subscribe() }
  }
})()
