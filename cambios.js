// Cambiar una comida por otra del mismo menú que alcance para los mismos días y no se repita pronto.
// Arma todo lo que cambia (días, receta, freezer y compras); la base solo lo guarda.
const cambios = (() => {
  const F = (s) => { const [a, m, d] = s.split('-'); return new Date(+a, m - 1, +d) }
  const mas = (s, n) => { const d = F(s); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
  const dif = (a, b) => Math.round((F(b) - F(a)) / 864e5), copia = (x) => JSON.parse(JSON.stringify(x)), may = (t) => t.replace(/^./, (c) => c.toUpperCase())
  const DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], cuando = (f) => `${DL[F(f).getDay()]} ${F(f).getDate()}`
  const CENA = ['cena', 'cena_corto', 'cena_alt', 'cena_kcal', 'cena_prot'], ALM = ['almuerzo', 'alm_corto', 'alm_kcal', 'alm_prot']
  const saca = (o, L) => Object.fromEntries(L.map((k) => [k, o[k]]))
  // La carne de cada plato, para no repetirla seguido
  const carne = (t = '') => (/^(pavo|fajitas de pavo|wraps de pavo|hamburguesa|zapallos|pimentones|camotes|budín de zapallo)/i.test(t) ? 'pavo' : /pollo/i.test(t) ? 'pollo' : /butadon|cerdo/i.test(t) ? 'cerdo' : /mongoliana|tomatic/i.test(t) ? 'vacuno' : /camaron/i.test(t) ? 'camarones' : /salmón/i.test(t) ? 'salmón' : /reineta/i.test(t) ? 'reineta' : /atún/i.test(t) ? 'atún' : '')
  const PLATO = { dom: /^(cebolla|carne|relleno|salsa|potes|arroz|papas|butadon)$/, crema: /^crema$/, salsa: /^pollo(tomate|rosado)$/ }, ACOMP = /^(arroz|papas)$/
  const usos = (t) => (t.u || []).map((x) => x.join(''))
  const PROPIO = { mie: ['0C', '1A'], jue: ['0C'], vie: ['1C'] }

  function hacer(S, hoy, esc0) {
    const esc = (y, f) => (y[0] === '=' ? y : esc0(y, f)) // lo que va fijo no se escala
    const D = (f) => S.dias.find((d) => d.fecha === f), R = (id) => S.recetas.find((r) => r.id === id), libre = (d) => !d || !d.receta || d.personas !== 3
    // A qué bloque pertenece una comida: día en que se cocina y días que cubre
    function bloque(f, m) {
      const d = D(f), n = F(f).getDay(), dom = mas(f, -n), s = D(dom); if (!d || d.personas !== 3) return null
      const rd = s && R(s.receta), tiene = (r, x) => r?.tandas.some((t) => t.id === x)
      if (m === 'C' && n === 0 && tiene(rd, 'crema')) return { tipo: 'crema', d0: dom }
      if (rd && ((m === 'A' && n <= 1) || (m === 'C' && n === 1) || (m === 'A' && n === 2 && d.almuerzo === s.almuerzo))) return { tipo: 'dom', d0: dom }
      if (m === 'A' && (n === 2 || n === 3) && rd?.tandas.some((t) => PLATO.salsa.test(t.id)) && /^pollo en salsa/i.test(d.almuerzo)) return { tipo: 'salsa', d0: dom }
      if (m === 'C' && n === 2 && d.receta && !tiene(R(d.receta), 'hamburguesas')) return { tipo: 'mar', d0: f }
      if (m === 'C' && n === 3 && d.receta) return { tipo: 'mie', d0: f }
      if (m === 'A' && n === 4 && D(mas(f, -1))?.cena === d.almuerzo) return { tipo: 'mie', d0: mas(f, -1) }
      if (m === 'C' && n === 4 && R(d.receta)?.tandas.some((t) => usos(t).includes('0C'))) return { tipo: 'jue', d0: f }
      if (m === 'C' && n === 5 && !libre(D(mas(f, -1)))) return { tipo: 'vie', d0: mas(f, -1) }
      return null
    }
    const deLunes = (r) => r.tandas.find((t) => /^(wraps|fajitas)$/.test(t.id))
    const suyas = (tipo, r) => r.tandas.filter((t) => (PLATO[tipo] ? PLATO[tipo].test(t.id) : tipo === 'mar' ? true : tipo === 'mie' ? !ACOMP.test(t.id) : !ACOMP.test(t.id) && usos(t).includes(PROPIO[tipo][0])))
    const plato = (tipo, d0) => { const d = D(d0); return tipo === 'dom' ? d.almuerzo : tipo === 'salsa' ? D(mas(d0, 3)).almuerzo : tipo === 'vie' ? D(mas(d0, 1)).cena : d.cena }
    // Cambia cantidades de una preparación
    const escala = (t, f) => {
      if (Math.abs(f - 1) < 0.01) return copia(t)
      const x = copia(t), ps = (L) => L?.map((p) => ({ ...p, x: p.x.replace(/\{([^{}]+)\}/g, (m, y) => `{${esc(y, f)}}`) }))
      x.i = x.i.map((l) => { const [n, g, m] = l.split('|'); return g ? [n, esc(g, f), m ? esc(m, f) : ''].join('|') : l }); x.pasos = ps(x.pasos); if (x.ptm) x.ptm = ps(x.ptm)
      if (x.b) { x.b = [x.b[1] === 'g' ? Math.round((x.b[0] * f) / 10) * 10 : Math.max(1, Math.round(x.b[0] * f)), x.b[1]]; delete x.ops; x.c = x.b[1] === 'g' ? `${x.b[0]} g${x.id === 'arroz' ? ' crudo' : ''}` : `${x.b[0]} ${x.b[1]}` }
      return x
    }
    const gente = (t, L) => L.reduce((s, u) => s + (u[1] === 'A' && u[0] !== '0' ? 2 : 3), 0)
    // El arroz o las papas: la parte que es de este plato y la que es de otros días
    const parteDe = (t, L, al) => { const n = gente(t, L) + (al ? 2 : 0); if (!n) return null; const x = escala(t, n / (gente(t, usos(t)) + (t.al ? 2 : 0))); x.u = L.map((u) => [+u[0], u[1]]); if (al) x.al = 1; else delete x.al; x.para = 'Acompañamiento'; return x }
    const idNuevo = (base, f) => `${base.replace(/_x\d{8}$/, '')}_x${f.replace(/-/g, '')}`

    function armar(b, o) { // b: lo que se cambia, o: de dónde viene la otra comida
      const { tipo, d0 } = b, viejo = plato(tipo, d0), nuevo = plato(tipo, o), dias = {}, pon = (f, x) => (dias[f] = { ...(dias[f] || {}), ...x }), recetas = []
      const rv = R(D(d0).receta), ro = R(D(o).receta); if (!rv || !ro) return null
      const vie = suyas(tipo, rv), nue = suyas(tipo, ro); if (!nue.length || !vie.length) return null
      const falta = Math.max(1, dif(hoy, d0)), otro = (t) => rv.tandas.filter((x) => !t.includes(x)), sin = [], con = []
      const nombraV = (f, corto) => { const T = copia(dias[f]?.tareas || D(f).tareas || []); let on = false; T.forEach((t) => { if (t.q === 'Balti' && /vianda/.test(t.x)) { t.s = t.s.replace(/pote de [^,]+/, `pote de ${corto.toLowerCase()}`); on = true } }); if (on) pon(f, { tareas: T }) }
      let tandas, reparto, id = D(d0).receta, min_q = copia(rv.min_q || {}), min = rv.min, nombre = rv.nombre
      if (tipo === 'crema' || tipo === 'salsa') {
        tandas = [...otro(vie), ...nue.map((t) => escala(t, 1))]; sin.push(...vie); con.push(...nue)
        const es = (x) => (tipo === 'crema' ? x.t === 'Cena de hoy' : /^Martes y miércoles/.test(x.t)); reparto = rv.reparto.map((x) => (es(x) ? ro.reparto.find(es) || x : x))
        if (tipo === 'crema') pon(d0, saca(D(o), CENA)); else for (const n of [2, 3]) if (D(mas(d0, n)).almuerzo === viejo) { pon(mas(d0, n), saca(D(mas(o, n)), ALM)); nombraV(mas(d0, n), D(mas(o, n)).alm_corto) }
      } else if (tipo === 'dom') {
        const mar = D(mas(d0, 2)), marO = D(mas(o, 2)), l = D(mas(d0, 1)), lo = D(mas(o, 1)), junto = mar.almuerzo === viejo
        const porc = (r, x) => (x ? 7 : 6), base = (r) => suyas('dom', r).find((t) => t.b?.[1] === 'porciones')?.b[0] || 6, f = (junto || base(rv) === 7 ? 7 : 6) / base(ro)
        const N = nue.map((t) => (usos(t).join() === '1C' ? copia(t) : escala(t, f))); tandas = [...N.filter((t) => t.q !== 'Isi'), ...N.filter((t) => t.q === 'Isi'), ...otro(vie)]; sin.push(...vie); con.push(...N)
        const es = (x) => !/^(Cena de hoy|Martes y miércoles)/.test(x.t); reparto = [...ro.reparto.filter(es).map((x) => (/^Lunes(, | y martes, )almuerzo/.test(x.t) && /^(Papá|Mauricio)$/.test(x.q) ? { ...x, t: junto ? 'Lunes y martes, almuerzo' : 'Lunes, almuerzo' } : x)), ...rv.reparto.filter((x) => !es(x))]
        min_q = { ...min_q, Balti: ro.min_q?.Balti || ro.min }; if (N.some((t) => t.q === 'Isi') && !vie.some((t) => t.q === 'Isi')) min_q.Isi = (min_q.Isi || 40) + 10
        min = Math.max(...Object.values(min_q), 0) || ro.min
        pon(d0, saca(D(o), ALM)); pon(mas(d0, 1), { ...saca(lo, ALM), ...saca(lo, CENA) }); pon(mas(d0, 2), junto ? { ...saca(lo, ALM), alm_balti: null } : { alm_balti: nuevo })
        nombraV(d0, D(o).alm_corto); nombraV(mas(d0, 1), D(o).alm_corto)
        const rl = R(l.receta), rlo = R(lo.receta), a = rl && deLunes(rl), z = rlo && deLunes(rlo); if (!a || !z) return null
        const idl = idNuevo(l.receta, mas(d0, 1)); recetas.push({ ...copia(rl), id: idl, tandas: rl.tandas.map((t) => (t === a ? copia(z) : t)) }); pon(mas(d0, 1), { receta: idl }); sin.push(a); con.push(z)
        const c = carne(viejo), k = carne(nuevo), fresca = S.compras.some((x) => x.tienda === 'super' && x.fecha === mas(d0, -1) && x.fecha >= hoy), CN = { pavo: 'pechuga de pavo', pollo: 'pechuga de pollo', cerdo: 'lomo de cerdo' }
        const B = (D(d0).baja_alm || []).filter((x) => !(x.x === CN[c] && c !== 'pollo') && !(c === 'pollo' && x.x === CN.pollo && !rv.tandas.some((t) => PLATO.salsa.test(t.id)))); pon(d0, { baja_alm: fresca || B.some((x) => x.x === CN[k]) ? B : [...B, { n: Math.min(2, falta), x: CN[k] }] })
      } else {
        const propio = tipo === 'mar' ? null : PROPIO[tipo], alV = vie.some((t) => t.al), fecha = tipo === 'vie' ? mas(d0, 1) : d0
        if (tipo === 'vie' && alV) return null
        if (alV && nue.some((t) => !t.fz && t.b)) return null
        if (tipo === 'mar') { tandas = copia(nue); reparto = ro.reparto; sin.push(...vie); con.push(...nue) }
        else {
          const g = (t) => gente(t, propio) + (alV ? 2 : 0), G = (t) => gente(t, usos(t)) + (t.al ? 2 : 0)
          const N = nue.map((t) => { const x = escala(t, t.b && /porciones/.test(t.b[1]) ? g(t) / G(t) : 1); if (alV) x.al = 1; else delete x.al; return x })
          const quedan = [], propias = [], mios = (t) => usos(t).filter((u) => propio.includes(u)), ajenos = (t) => usos(t).filter((u) => !propio.includes(u))
          for (const t of rv.tandas.filter((x) => ACOMP.test(x.id))) { const x = parteDe(t, ajenos(t), t.al && !mios(t).length); if (x) quedan.push(x); const m = parteDe(t, mios(t), t.al && mios(t).length); if (m) sin.push(m) }
          for (const t of ro.tandas.filter((x) => ACOMP.test(x.id))) { const m = mios(t).length && parteDe(t, propio.filter((u) => mios(t).includes(u)), alV); if (m) propias.push(m) }
          const antesHay = R(D(mas(d0, tipo === 'mie' ? 0 : -1))?.receta)?.tandas.some((t) => t.id === 'arroz' && usos(t).includes(tipo === 'vie' ? '2C' : '1C')) && tipo !== 'mie', cArroz = / arroz/.test(nuevo) && !antesHay && !propias.some((t) => t.id === 'arroz'); if (cArroz) { const t = S.recetas.flatMap((r) => r.tandas).find((x) => x.id === 'arroz' && usos(x).join() === '0C' && x.b[0] === 120); if (!t) return null; const x = copia(t); x.u = propio.map((u) => [+u[0], u[1]]); propias.push(x) }
          sin.push(...vie); con.push(...N, ...propias)
          for (const p of propias) { const q = quedan.find((x) => x.id === p.id); if (q) { const mayor = p.b[0] > q.b[0] ? p : q, x = escala(mayor, (p.b[0] + q.b[0]) / mayor.b[0]); x.u = [...p.u, ...q.u].sort((a, z) => a[0] - z[0]); if (p.al || q.al) x.al = 1; quedan[quedan.indexOf(q)] = x } else quedan.push(p) }
          tandas = [...N, ...quedan, ...rv.tandas.filter((t) => !vie.includes(t) && !ACOMP.test(t.id))]
          if (tipo === 'mie') { const es = (x) => /^(Cena de hoy|Jueves, almuerzo)/.test(x.t); reparto = [...ro.reparto.filter(es), ...rv.reparto.filter((x) => !es(x)).map((x) => (x.a === 'freezer' ? { ...x, x: `2 potes iguales de ${nuevo.toLowerCase()}.` } : x))] }
          else { const es = (x) => x.t === (tipo === 'jue' ? 'Cena de hoy' : 'Viernes, cena'); reparto = rv.reparto.some(es) ? [...ro.reparto.filter(es).slice(0, 1), ...rv.reparto.filter((x) => !es(x))] : rv.reparto; if (tipo === 'vie') reparto = [...ro.reparto.filter(es).map((x) => (cArroz ? { ...x, x: x.x.replace('El arroz ya está hecho. ', 'Y 1 pote con arroz. ') } : x)), ...rv.reparto.filter((x) => !es(x))] }
        }
        tandas.forEach((t) => { if (t.lim && t.u?.length) { const u = t.u[0]; if (u[0] < t.lim[0] || (u[0] === t.lim[0] && u[1] === 'C' && t.lim[1] === 'N')) t.lim = [u[0], u[1]] } })
        if (tipo === 'mar' || tipo === 'mie') { id = D(o).receta; nombre = ro.nombre; min = ro.min; min_q = {} } else min = Math.max(rv.min, ro.min)
        pon(fecha, saca(D(tipo === 'vie' ? mas(o, 1) : o), CENA))
        // Lo que hay que sacar del freezer
        const esV = (x) => /camarones|chapsui/.test(x.x), del = (d) => (d.baja || []).filter((x) => (tipo === 'vie' ? esV(x) : tipo === 'jue' ? !esV(x) : true)), dd = D(d0), oo = D(o)
        pon(d0, { baja: [...(dd.baja || []).filter((x) => !del(dd).includes(x)), ...del(oo).map((x) => ({ n: Math.min(x.n, falta), x: x.x }))] })
        if (tipo === 'mie') {
          pon(mas(d0, 1), saca(D(mas(o, 1)), ALM)); nombraV(d0, D(mas(o, 1)).alm_corto)
          if (alV) for (const d of S.dias) { const n = dif(d0, d.fecha); if (n > 1 && n < 22 && d.almuerzo === viejo && (d.baja_alm || []).some((x) => x.x.toLowerCase().includes(viejo.split(' ')[0].toLowerCase()))) { pon(d.fecha, { ...saca(D(mas(o, 1)), ALM), baja_alm: d.baja_alm.map((x) => (x.x.toLowerCase().includes(viejo.split(' ')[0].toLowerCase()) ? { ...x, x: nuevo.toLowerCase() } : x)) }); const v = mas(d.fecha, -1); if (D(v)) nombraV(v, D(mas(o, 1)).alm_corto) } }
        }
        if (tipo === 'vie') pon(fecha, { receta: D(mas(o, 1)).receta, minutos: D(mas(o, 1)).minutos })
      }
      const idn = idNuevo(id, d0); recetas.push({ id: idn, nombre, min, min_q, reparto: copia(reparto), tandas: copia(tandas) }); pon(d0, { receta: idn, minutos: min })
      return { nombre: nuevo, antes: viejo, d0, dias: Object.entries(dias).map(([fecha, x]) => ({ fecha, ...x })), recetas, ...comprar(d0, sin, con) }
    }

    // Ingrediente de la receta: producto de la lista, gramos por unidad y cuánto se pierde al limpiarlo
    const PROD = { 'Pechuga de pollo': ['Pechuga de pollo'], 'Pechuga de pavo': ['Pechuga de pavo'], 'Carne molida de pavo': ['Carne molida de pechuga de pavo'], 'Posta sin grasa': ['Posta de vacuno'], 'Lomo de cerdo': ['Lomo de cerdo'], 'Lomo de cerdo sin grasa': ['Lomo de cerdo'], 'Salmón': ['Salmón en filetes'], Reineta: ['Reineta en filetes'], 'Camarones pelados': ['Camarones pelados'], 'Espárragos congelados': ['Espárragos congelados'], 'Zapallos italianos': ['Zapallo italiano', 250], 'Zapallo italiano': ['Zapallo italiano', 250], 'Pimentones grandes': ['Pimentón rojo', 200], 'Pimentón rojo': ['Pimentón rojo', 200], 'Brócoli': ['Brócoli', 500], 'Brócoli en ramitos': ['Brócoli', 500], 'Camotes chicos': ['Camotes'], Papas: ['Papas'], Cebolla: ['Cebolla'], Zanahoria: ['Zanahorias'], 'Porotos verdes': ['Porotos verdes'], 'Porotos verdes delgados': ['Porotos verdes'], 'Champiñones': ['Champiñones frescos'], 'Puerro, solo la parte blanca': ['Puerros', 100], 'Tomates maduros': ['Tomates', 130], Tomate: ['Tomates', 130], 'Zapallo sin cáscara ni pepas': ['Zapallo (calabaza)', 0, 1.3], 'Atún en agua, escurrido': ['Atún en agua', 100], Quesillo: ['Quesillo'], 'Queso crema light': ['Queso crema light'], Fideos: ['Fideos'], Palta: ['Palta', 135] }
    const gr = (t) => { const m = /^(\d+(?:[.,]\d+)?) (kg|g)$/.exec(t || ''); return m ? parseFloat(m[1].replace(',', '.')) * (m[2] === 'kg' ? 1000 : 1) : 0 }
    const texto = (g) => (g >= 1000 ? `${+(g / 1000).toFixed(2)}`.replace('.', ',') + ' kg' : `${g} g`)
    function ajusta(c, g, u) { // suma o resta gramos a una cantidad escrita; '' = ya no queda, null = no se puede
      let m = /^(\d+(?:[.,]\d+)?) (kg|g)\b(.*)$/.exec(c); if (m) { const x = Math.round((gr(`${m[1]} ${m[2]}`) + g) / 50) * 50; return x < 60 ? '' : texto(x) + m[3] }
      m = /^(\d+) bolsas? de (\d+) g$/.exec(c); if (m) { const x = Math.ceil((m[1] * m[2] + g) / m[2] - 0.05); return x < 1 ? '' : `${x} ${x > 1 ? 'bolsas' : 'bolsa'} de ${m[2]} g` }
      m = /^(\d+)( .*)?$/.exec(c); if (m && u) { const x = Math.ceil(+m[1] + g / u - 0.25); return x < 1 ? '' : `${x}${m[2] || ''}` }
      return null
    }
    function comprar(d0, sin, con) {
      const T = {}, suma = (L, s) => L.forEach((t) => (t.i || []).forEach((l) => { const [n, g] = l.split('|'), p = PROD[n]; if (p && gr(g)) { (T[p[0]] ??= { g: 0, u: p[1] }).g += s * gr(g) * (p[2] || 1) } })); suma(sin, -1); suma(con, 1)
      const O = { cambia: [], borra: [], agrega: [] }, compra = [], queda = [], nota = `Por el cambio del ${cuando(d0)}`, viajes = [...new Set(S.compras.filter((c) => c.fecha >= hoy && c.fecha <= d0).map((c) => `${c.fecha}|${c.tienda}`))].sort()
      for (const [nom, { g, u }] of Object.entries(T)) {
        const p = S.productos.find((x) => x.nombre === nom), grande = /Carnes|Congelados/.test(p?.categoria); if (!p || Math.abs(g) < (grande ? 60 : 140)) continue
        const l = S.compras.filter((c) => c.producto === p.id && !c.comprado && c.fecha >= hoy && c.fecha <= d0).sort((a, z) => z.fecha.localeCompare(a.fecha))[0], n = l && ajusta(l.cantidad, g, u), cant = u ? `${Math.max(1, Math.ceil(g / u - 0.1))}` : texto(Math.ceil(g / 50) * 50)
        if (l && n === '') O.borra.push(l.id)
        else if (l && n != null) { if (n !== l.cantidad) O.cambia.push({ id: l.id, cantidad: n, nota: [l.nota.replace(/\.? ?Por el cambio del .*$/, ''), nota].filter(Boolean).join('. ') }) }
        if (g > 0) compra.push(`${nom}: ${cant}`)
        if (g > 0 && (!l || n == null)) { const v = viajes.filter((x) => x.endsWith(p.tienda)).pop() || viajes[viajes.length - 1], f = v ? v.split('|')[0] : hoy; O.agrega.push({ producto: p.id, fecha: f, tienda: p.tienda, cantidad: cant, nota }) }
        if (g < 0 && !l && grande) queda.push(`${nom}: ${texto(Math.round(-g / 10) * 10)}`)
      }
      return { compras: O, compra, queda }
    }

    // Otra cena para un día: algo del freezer o una receta cualquiera. Lo que tocaba se puede pasar a un día libre.
    const NAC = /^(arroz|papas|esparragos)$/, QUE = { A: 'almuerzo', C: 'cena' }
    const esLibre = (d) => d.cena === 'Sobras o libre'
    const comen = (f, m) => { const d = D(f), n = F(f).getDay(); return !d ? 2 : m === 'C' || n === 0 || n === 6 || d.feriado ? d.personas : d.personas === 3 ? 2 : 1 }
    const quienes = (f, m) => { const n = comen(f, m); return n === 3 ? 'Los 3' : n === 2 ? (D(f).personas === 3 ? 'Mauricio y Balti' : 'Isi y Mauricio') : 'Mauricio' }
    const cambiada = (f) => R(D(f)?.receta)?.tandas.find((t) => t.id === 'otra')
    function cena(f) { // qué tocaba y qué otras comidas salían de ahí
      const d = D(f); if (!d || f < hoy) return null
      if (esLibre(d) || !R(d.receta)) return { libre: true, tocaba: '', otras: [], principal: [] }
      const T = R(d.receta).tandas, principal = T.filter((t) => !NAC.test(t.id) && (!t.u || usos(t).includes('0C')))
      const otras = [...new Set(principal.flatMap(usos))].filter((u) => u !== '0C').map((u) => ({ u, f: mas(f, +u[0]), t: `${may(QUE[u[1]])} del ${cuando(mas(f, +u[0]))}` }))
      const al = principal.some((t) => t.al), futuro = al ? S.dias.find((x) => dif(f, x.fecha) > 1 && dif(f, x.fecha) < 22 && x.almuerzo === d.cena && (x.baja_alm || []).length) : null
      return { tocaba: d.cena, otras, principal, futuro, sacada: (d.baja || []).length > 0, libres: S.dias.filter((x) => x.fecha > f && dif(f, x.fecha) < 15 && esLibre(x)).slice(0, 2).map((x) => x.fecha) }
    }
    function otra(f, nuevo, con = [], destino = '') { // nuevo: { nombre, tanda, saca }, con: otras comidas que también cambian ('1A'), destino: día libre o ''
      const c = cena(f), d = D(f), dias = {}, recetas = [], pon = (x, y) => (dias[x] = { ...(dias[x] || {}), ...y }); if (!c || cambiada(f)) return null
      const rv = c.libre ? null : R(d.receta), quita = ['0C', ...con], gen = (L) => L.reduce((s, u) => s + comen(mas(f, +u[0]), u[1]), 0)
      const paraTx = (L) => L.map((u) => (u[0] === '0' ? `${may(QUE[u[1]])} de hoy` : `${QUE[u[1]]} del ${DL[F(mas(f, +u[0])).getDay()]}`)).join(', ').replace(/, ([^,]*)$/, ' y $1').replace(/^./, (x) => x.toUpperCase())
      const lim = (L) => { const u = L[0]; return u[1] === 'C' ? [+u[0], 'C'] : +u[0] ? [+u[0] - 1, 'N'] : [0, 'A'] }
      // Lo que igual hay que cocinar ese día, sin la parte que se cambió
      const resto = (rv?.tandas || []).flatMap((t) => {
        if (!t.u) return t.q === 'Cada uno' || t.id === 'potes' ? [copia(t)] : []
        const L = usos(t), Q = L.filter((u) => !quita.includes(u)); if (Q.length === L.length) return [copia(t)]
        if (!Q.length) return []
        const al = t.al && !c.principal.includes(t) && !destino ? 1 : t.al && c.principal.includes(t) ? 1 : 0, g = (gen(Q) + (al ? 2 : 0)) / (gen(L) + (t.al ? 2 : 0)), x = escala(t, g)
        x.u = Q.map((u) => [+u[0], u[1]]); if (!al) delete x.al; x.lim = lim(Q); x.para = paraTx(Q) + (al ? ' y 2 al freezer' : ''); return [x]
      })
      const queda = resto.some((t) => c.principal.some((p) => p.id === t.id))
      const n = gen(quita), t = nuevo.tanda, N = t.b && /^porci/.test(t.b[1]) ? escala(t, n / t.b[0]) : copia(t), quien = c.principal[0]?.q && c.principal[0].q !== 'Cada uno' ? c.principal[0].q : null
      Object.assign(N, { id: 'otra', q: null, u: quita.map((u) => [+u[0], u[1]]), lim: [0, 'C'], para: paraTx(quita) }); if (N.b && /^porci/.test(N.b[1])) N.c = `${N.b[0]} ${N.b[0] > 1 ? 'porciones' : 'porción'}`
      const varios = / y /.test(d.cocina || ''); if (varios) N.q = quien || 'Isi'
      const id = resto.length ? idNuevo(d.receta, f) : idNuevo('otra', f), dn = con.map((u) => may(DL[F(mas(f, +u[0])).getDay()]))
      const rep = [{ a: 'hoy', p: varios ? N.q : '', q: quienes(f, 'C'), t: 'Cena de hoy', x: `${nuevo.nombre}. ${comen(f, 'C')} platos.` }, ...con.map((u) => { const g = mas(f, +u[0]), k = comen(g, u[1]); return { a: 'refri', p: varios ? N.q : '', q: quienes(g, u[1]), t: `${may(DL[F(g).getDay()])}, ${QUE[u[1]]}`, x: `Guarda ${k} ${k > 1 ? 'porciones' : 'porción'} de ${nuevo.nombre.toLowerCase()}.` } }), ...(rv && resto.length ? rv.reparto.filter((x) => x.t !== 'Cena de hoy' && !dn.some((y) => x.t.startsWith(y + ',')) && !(x.a === 'freezer' && c.principal.some((p) => p.al) && !queda)) : [])]
      recetas.push({ id, nombre: nuevo.nombre, min: resto.length ? Math.max(rv.min, N.m) : N.m, min_q: resto.length ? copia(rv.min_q || {}) : {}, reparto: rep, tandas: [N, ...resto] })
      const cocina = d.cocina || nuevo.quien || 'Isi'
      const bajas = queda ? [] : (d.baja || []).filter((b) => !resto.some((x) => !NAC.test(x.id) && x.n.toLowerCase().split(/\W+/).some((w) => w.length > 4 && b.x.toLowerCase().includes(w))))
      pon(f, { cena: nuevo.nombre, cena_corto: nuevo.nombre, cena_alt: '', cena_kcal: null, cena_prot: null, receta: id, cocina, hora: d.hora || '18:30', minutos: resto.length ? Math.max(d.minutos || 0, N.m) : N.m, baja: [...(d.baja || []).filter((b) => !bajas.includes(b)), ...(nuevo.saca && f > hoy ? [{ n: 1, x: nuevo.nombre.toLowerCase() }] : [])] })
      const pote = (g, tx) => { const v = mas(g, -1), dv = D(v); if (!dv || v < hoy) return; const T = copia(dias[v]?.tareas || dv.tareas || []), i = T.findIndex((x) => x.q === 'Balti' && /vianda/.test(x.x)); if (i < 0) return; if (tx) T[i].s = (T[i].s || '').replace(/pote de [^,]+/, `pote de ${tx.toLowerCase()}`); else T.splice(i, 1); pon(v, { tareas: T }) }
      for (const u of con) { const g = mas(f, +u[0]); if (u[1] === 'A') { pon(g, { almuerzo: nuevo.nombre, alm_corto: nuevo.nombre, alm_kcal: null, alm_prot: null, alm_balti: null }); pote(g, nuevo.nombre) } else pon(g, { cena: nuevo.nombre, cena_corto: nuevo.nombre, cena_alt: '', cena_kcal: null, cena_prot: null }) }
      let aviso = ''
      if (destino && !c.libre) {
        const g = destino, L = rv.tandas.filter((t) => !t.u || usos(t).includes('0C')).map((t) => { if (!t.u) return copia(t); const al = t.al && !queda, x = escala(t, (comen(g, 'C') + (al ? 2 : 0)) / (gen(usos(t)) + (t.al ? 2 : 0))); Object.assign(x, { q: null, u: [[0, 'C']], lim: [0, 'C'], para: 'Cena de hoy' + (al ? ' y 2 al freezer' : '') }); if (al) x.al = 1; else delete x.al; return x })
        const cruda = c.principal.some((t) => /hamburguesa/i.test(t.n)), idg = idNuevo(d.receta, g), sola = L.every((t) => !t.u)
        recetas.push({ id: idg, nombre: rv.nombre, min: rv.min, min_q: {}, reparto: [{ a: 'hoy', p: '', q: quienes(g, 'C'), t: 'Cena de hoy', x: `${d.cena}. ${comen(g, 'C')} platos.` }, ...(queda ? [] : rv.reparto.filter((x) => x.a === 'freezer'))], tandas: L })
        pon(g, { ...saca(d, CENA), cena_alt: '', receta: idg, cocina: sola ? null : quien || (varios ? 'Isi' : d.cocina) || 'Isi', hora: sola ? null : '18:30', minutos: rv.min, baja: bajas.length ? copia(bajas) : cruda ? [{ n: 1, x: 'hamburguesas de pavo' }] : [] })
      } else if (c.futuro && !queda) { const g = c.futuro.fecha; pon(g, { almuerzo: 'Sobras o libre', alm_corto: 'Libre', alm_kcal: null, alm_prot: null, baja_alm: [] }); pote(g, '') }
      // Para poder volver atrás
      N.volver = Object.entries(dias).map(([x, y]) => ({ fecha: x, ...saca(D(x), Object.keys(y)) }))
      return { nombre: nuevo.nombre, antes: c.tocaba, d0: f, dias: Object.entries(dias).map(([fecha, x]) => ({ fecha, ...x })), recetas, compras: { cambia: [], borra: [], agrega: [] }, compra: [], queda: [], aviso }
    }
    const volver = (f) => { const t = cambiada(f); return t?.volver && { dias: copia(t.volver).filter((x) => x.fecha >= hoy), recetas: [], compras: { cambia: [], borra: [], agrega: [] } } }
    // Las que sirven: mismo tipo de comida, 3 personas, y ni el plato ni la carne vienen pronto
    function opciones(f, m) {
      const b = bloque(f, m); if (!b) return null
      if (b.d0 <= hoy) return { tarde: true }
      const viejo = plato(b.tipo, b.d0), largo = { dom: 2, crema: 0, salsa: 3, mar: 0, mie: 1, jue: 0, vie: 1 }[b.tipo], ini = { salsa: 2, vie: 1 }[b.tipo] || 0, L = new Map()
      const suyo = (d, k) => { const x = bloque(d, k); return x && x.tipo === b.tipo && x.d0 === b.d0 }
      const cerca = (a, z) => { const o = []; for (let n = a; n <= z; n++) { const d = D(mas(b.d0, n)); if (d) for (const [k, x] of [['A', d.almuerzo], ['C', d.cena]]) if (x && !suyo(d.fecha, k)) o.push(x) } return o }
      const carnes = new Set(cerca(ini - 1, largo + 4).map(carne)), platos = new Set(cerca(ini - 6, largo + 7))
      for (const d of [...S.dias].sort((x, y) => Math.abs(dif(b.d0, x.fecha)) - Math.abs(dif(b.d0, y.fecha)))) {
        if (d.fecha === b.d0 || F(d.fecha).getDay() !== F(b.d0).getDay() || libre(d) || [d.fecha, mas(d.fecha, 1), mas(d.fecha, 2)].some(cambiada) || esLibre(d)) continue
        const x = bloque(b.tipo === 'vie' ? mas(d.fecha, 1) : b.tipo === 'salsa' ? mas(d.fecha, 3) : d.fecha, b.tipo === 'dom' || b.tipo === 'salsa' ? 'A' : 'C'); if (!x || x.tipo !== b.tipo) continue
        const n = plato(b.tipo, d.fecha), c = carne(n); if (n === viejo || L.has(n) || platos.has(n)) continue
        if (b.tipo !== 'crema' && c && c !== carne(viejo) && carnes.has(c)) continue
        const r = armar(b, d.fecha); if (r) L.set(n, { ...r, fuente: mas(d.fecha, ini) })
      }
      const cubre = { dom: `los almuerzos del domingo y lunes, la cena del lunes y el pote de Balti del martes`, crema: `la cena del ${cuando(b.d0)}`, salsa: 'los almuerzos del martes y miércoles', mar: `la cena del ${cuando(b.d0)}`, mie: `la cena del miércoles y el almuerzo del jueves`, jue: `la cena del ${cuando(b.d0)}`, vie: `la cena del ${cuando(mas(b.d0, 1))}` }[b.tipo]
      return { viejo, cubre, L: [...L.values()] }
    }
    return { opciones, bloque, cena, otra, volver, cambiada }
  }
  // Deja aplicado el cambio en los datos de la pantalla (o de la demo)
  const aplicar = (S, c, id = () => -Math.random()) => {
    for (const r of c.recetas) { const i = S.recetas.findIndex((x) => x.id === r.id); i < 0 ? S.recetas.push(copia(r)) : (S.recetas[i] = copia(r)) }
    for (const x of c.dias) Object.assign(S.dias.find((d) => d.fecha === x.fecha), copia(x))
    for (const x of c.compras.cambia) { const l = S.compras.find((y) => y.id === x.id); if (l) Object.assign(l, x) }
    S.compras = S.compras.filter((x) => !c.compras.borra.includes(x.id)); c.compras.agrega.forEach((x) => S.compras.push({ id: id(), comprado: null, por: null, ...x }))
  }
  return { hacer, aplicar, carne }
})()
