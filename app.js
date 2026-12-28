// Pantallas de la web. Los datos vienen de `datos` (conexion.js).
{
const $ = (s, r = document) => r.querySelector(s), main = $('main'), dlg = $('dialog'), nav = $('nav')
const h = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const hn = (t) => h(t).replace(/\*\*(.+?)\*\*/g, '<b class="fu">$1</b>').replace(/(\d) (g|kg|ml|min|h)\b|(\d) (°C)/g, (m) => m.replace(' ', '\u00a0')) // el número no se separa de su unidad
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const F = (s) => { const [a, m, d] = s.split('-'); return new Date(+a, m - 1, +d) }
const mas = (s, n) => { const d = F(s); d.setDate(d.getDate() + n); return iso(d) }
const zona = () => S?.yo.zona || (S?.yo.nombre === 'Cote' ? 'Asia/Dubai' : 'America/Santiago') // Cote vive en Abu Dhabi
const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: zona(), year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()) // el día de quien mira
// Qué puede hacer cada uno (los mismos permisos están en la base)
const soy = (...n) => n.includes(S.yo.nombre), puede = { agregar: () => soy('Isi'), editar: () => soy('Isi'), comprar: (t) => soy('Isi') || (soy('Papá') && t === 'feria') }
// Fotos va siempre al centro de la barra. Si quedan pares, se suma Ajustes a la derecha
const VISTAS = { Papá: ['inicio', 'menu', 'fotos', 'compras', 'habitos'], Cote: ['inicio', 'recetario', 'fotos', 'habitos', 'ajustes'], Balti: ['inicio', 'menu', 'fotos', 'cocina', 'habitos'], Isi: ['inicio', 'menu', 'cocina', 'fotos', 'compras', 'habitos', 'ajustes'] }
const NOMBRES = { inicio: 'Inicio', menu: 'Menú', cocina: 'Cocina', fotos: 'Fotos', recetario: 'Recetas', compras: 'Compras', habitos: 'Hábitos', ajustes: 'Ajustes' }
const vistas = () => (VISTAS[S.yo.nombre] || VISTAS.Cote).map((k) => [k, k === 'compras' && soy('Papá') ? 'Feria' : NOMBRES[k]])
const domingo = (s) => mas(s, -F(s).getDay())
const DL = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], ML = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const dow = (s) => DL[F(s).getDay()], corta = (s) => `${dow(s).slice(0, 3).toLowerCase()} ${F(s).getDate()} ${ML[F(s).getMonth()].slice(0, 3)}`
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`
const HAB = [['deporte', 'Hice deporte', 'Deporte', 'var(--az)', 'var(--on)', '<path d="M4 9v6M7 6.5v11M17 6.5v11M20 9v6M7 12h10"/>'], ['sano', 'Comí sano', 'Sano', '#17181C', '#fff', '<path d="M12 8c-3-2.500-7-1-7 4 0 4.500 3 8.500 5 8.500 1 0 1.200-.500 2-.500s1 .500 2 .500c2 0 5-4 5-8.500 0-5-4-6.500-7-4zM12 8c0-2 1-4 3-4.500"/>'], ['agua', 'Tomé agua', 'Agua', '#73767F', '#fff', '<path d="M12 3.500c3.500 4.200 6 7.200 6 10.500a6 6 0 0 1-12 0c0-3.300 2.500-6.300 6-10.500z"/>']]
// Hábitos personales: cada uno ve solo los suyos y elige su ícono
const DIB = {
  estrella: ['Estrella', '<path d="M12 4l2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z"/>'],
  estirar: ['Estirar', '<circle cx="12" cy="4.800" r="1.900"/><path d="M12 8.500v6M12 10c-3 0-5-1.500-6-4M12 10c3 0 5-1.500 6-4M12 14.500l-4 6M12 14.500l4 6"/>', /estir|yoga|elong/i],
  libro: ['Libro', '<path d="M12 6.500c-2-1.500-5-2-8-1.500v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.500-6 0-8 1.500zM12 6.500v13"/>', /le[ei]r|lectura|estudi|libro/i],
  luna: ['Luna', '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>', /dorm|sueñ|acost/i],
  sol: ['Sol', '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>'],
  corazon: ['Corazón', '<path d="M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>'],
  sonrisa: ['Sonrisa', '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14c1.800 2.600 5.200 2.600 7 0M9 9.500v.500M15 9.500v.500"/>'],
  hoja: ['Hoja', '<path d="M5 19C4 10 10 5 20 4.500 20.500 14 15 20 7.500 17M5 20c2-5 5-8 9-10"/>'],
  musica: ['Música', '<circle cx="7.500" cy="17.500" r="2.500"/><circle cx="17" cy="15.500" r="2.500"/><path d="M10 17.500V6.500l9.500-2v11"/>'],
  lapiz: ['Lápiz', '<path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/>'],
  reloj: ['Reloj', '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>'],
  pastilla: ['Pastilla', '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9.200 9.200l5.600 5.600"/>'],
  celular: ['Celular', '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>'],
  pata: ['Pata', '<path d="M12 12c-3 0-5 3-5 5s2 2.500 5 2.500 5-.500 5-2.500-2-5-5-5z"/><circle cx="5.500" cy="11" r="1.500"/><circle cx="9.500" cy="6.500" r="1.600"/><circle cx="14.500" cy="6.500" r="1.600"/><circle cx="18.500" cy="11" r="1.500"/>'],
  casa: ['Casa', '<path d="M4 11l8-7 8 7v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19zM10 20v-6h4v6"/>'],
  taza: ['Taza', '<path d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.500a2.500 2.500 0 0 1 0 5H16M9 3.500V6M12.500 3.500V6"/>']
}
const icoHab = (x) => (Object.hasOwn(DIB, x.icono || '') ? x.icono : Object.keys(DIB).find((k) => DIB[k][2]?.test(x.nombre)) || 'estrella')
const TINTAS = ['#FF8112', '#00C2C7', '#F21C74', '#19BF56', '#FFC917', '#0AA8FA', '#FF6B57', '#9BDB17', '#1F5BFF', '#FF7AB8', '#1FD6A0', '#F01F36']
const tintaDe = (x, i) => (TINTAS.includes(x.color) ? x.color : TINTAS[i % TINTAS.length])
const propios = () => (S.habitos_propios || []).map((x, i) => { const t = tintaDe(x, i); return ['p' + x.id, x.nombre, x.nombre, t, encima(t), DIB[icoHab(x)][1]] })
const habDe = (id) => (id === S.yo.id ? [...HAB, ...propios()] : HAB)
// Color de cada uno: de un solo color salen todos los tonos de la pantalla
// Un solo color por persona; el resto de la app va en blanco, negro y gris. El tercero es para las letras
const COLORES = [['Rosado', '#D9145F'], ['Rosa claro', '#FF7AB8', '#E0176A'], ['Fucsia', '#FF1F8F', '#D4006E'], ['Coral', '#FF6B57', '#E8341F'], ['Rojo', '#F01F36'], ['Vino', '#8E1238'], ['Naranjo', '#FF8112'], ['Durazno', '#FF9E73', '#D9541E'], ['Amarillo', '#FFC917'], ['Lima', '#9BDB17'], ['Verde', '#19BF56'], ['Esmeralda', '#00875A'], ['Menta', '#1FD6A0'], ['Turquesa', '#00C2C7'], ['Celeste', '#0AA8FA'], ['Azul', '#1F5BFF']]
const luz = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0)
const contraste = (a, b) => { const x = luz(a), y = luz(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const encima = (a, min = 4) => (contraste(a, '#ffffff') >= min ? '#ffffff' : '#1B1B22') // letra que se lee sobre ese color
const guardado = (n) => { try { return localStorage['color-' + n] } catch {} }
const valido = (x) => (x === '#F21C74' ? '#D9145F' : COLORES.some((y) => y[1] === x) ? x : null)
const colorDe = (n) => valido(S?.personas.find((p) => p.nombre === n)?.color) || valido(guardado(n)) || (['Isi', 'Cote'].includes(n) ? '#D9145F' : '#1F5BFF')
const legible = (a) => { let x = a; for (let k = 0.95; contraste(x, '#ffffff') < 2.6; k -= 0.05) x = mezcla(a, '#101018', k); return x } // el mismo color, visible sobre blanco
const mezcla = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('')
const tema = (n) => {
  const a = n ? colorDe(n) : '#D9145F', r = document.documentElement.style, [, , letra = a] = COLORES.find((x) => x[1] === a), bg = '#ffffff'
  let tx = letra; for (let k = 0.95; contraste(tx, '#e6e7eb') < 4.6; k -= 0.05) tx = mezcla(letra, '#101018', k) // el mismo color, más oscuro, para las letras
  for (const [k, v] of Object.entries({ az: a, on: encima(a), tx, ag: mezcla(a, bg, 0.6), so: a + '55' })) r.setProperty('--' + k, v)
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', bg)
  if (n && S) try { localStorage['color-' + n] = a } catch {}
}
const TIC = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 6.500"/></svg>'
const ahora = () => hoy()
let S = null, semana = null, parte = '', vistos = new Set(), tocado = null, viaje = null, tm = true, modo = 'semana', plano = 'semana', corre = hoy(), ultimoHoy = hoy(), habRango = '', avisosOn = null, reloj

const avisar = (t) => { const a = $('#aviso'); a.textContent = t; a.hidden = true; void a.offsetWidth; a.hidden = false; clearTimeout(reloj); reloj = setTimeout(() => (a.hidden = true), 3800) }
// Cambia en pantalla al tiro; si falla, vuelve a cargar lo real
const porque = (e) => (/^(PGRST20|42P01|42703)/.test(e?.code || '') ? 'Falta correr el último archivo en Supabase.' : e?.message === 'vacío' ? 'Escribe un nombre.' : e?.code ? 'No se guardó. Prueba de nuevo.' : 'No se guardó. Revisa tu conexión y prueba de nuevo.')
async function guardar(cambio, accion, ok) {
  cambio?.(); pinta()
  try { await accion(); if (ok) avisar(ok); return true } catch (e) { console.error(e); avisar(porque(e)); await cargar(true).catch(() => {}); return false }
}
const D = (f) => S.dias.find((d) => d.fecha === f), R = (id) => S.recetas.find((r) => r.id === id), P = (id) => S.productos.find((p) => p.id === id) || { nombre: 'Producto', marca: '' }
const img = (p) => `<span class="img">${p.url ? `<img src="${h(p.url)}" alt="">` : ART.prod(p.arte)}</span>`
// Las semanas van de la 1 a la 4 (o 5) y vuelven a partir
const dom0 = () => [...new Set(S.dias.map((d) => domingo(d.fecha)))]
const numSem = (w) => S.dias.find((d) => domingo(d.fecha) === w)?.semana || dom0().indexOf(w) + 1
const delMes = (w) => { const W = dom0(); let i = W.indexOf(w), a = i, z = i; while (a > 0 && numSem(W[a]) !== 1) a--; while (z + 1 < W.length && numSem(W[z + 1]) !== 1) z++; return W.slice(a, z + 1) }
const diasMes = (w) => { const W = delMes(w); return S.dias.filter((d) => W.includes(domingo(d.fecha))) }
const dos = (d) => d?.personas === 2, todos = (d) => (dos(d) ? 'Isi y Papá' : 'Los 3'), fuera = (d) => dos(d) && soy('Balti')
const bajas = (d) => [...(d.baja || []), ...(d.baja_alm || [])]
const sacar = (f) => S.dias.flatMap((d) => bajas(d).filter((b) => mas(d.fecha, -b.n) === f))
const wa = (t) => `https://wa.me/?text=${encodeURIComponent(t)}`
const macros = (k, p) => (k ? `${k} kcal · ${p} g proteína` : '')

const lista = (L) => L.join(', ').replace(/, ([^,]*)$/, ' y $1')
// Fotos de Unsplash (uso gratuito). Si no cargan, queda el dibujo
const FOTOS = {
  'Galletas': '1723585137190-6ebb0afa1de6',
  'Bavarois': '1488477181946-6428a0291777',
  'Pollo al h': '1615557960916-5f4791effe9d',
  'Pavo al h': '1784902540709-082442918309',
  'Pavo para': '1784902540709-082442918309',
  'Pollo para': '1703219342277-1a78d6b4a27f',
  'Hamburguesas': '1615385361723-9f4c2daf42f4',
  'Pollo al lim': '1615557960916-5f4791effe9d',
  'Pavo a la': '1784902540709-082442918309',
  'Pollo en salsa de t': '1633457027853-106d9bed16ce',
  'Pollo en salsa r': '1603894584373-5ac82b2ae398',
  'Albóndigas': '1529042410759-befb1204b468',
  'Wraps': '1626700051175-6818013e1d4f',
  'Crema de z': '1476718406336-bb5a9690ee2a',
  'Crema de e': '1594756202469-9ff9799b2e4e',
  'Crema de b': '1626200419199-391ae4be7a41',
  'Hamburguesa con e': '1615385361723-9f4c2daf42f4',
  'Hamburguesa con p': '1615385361723-9f4c2daf42f4',
  'Zapallos': '1649434150059-13fee33e1de4',
  'Pimentones': '1673646960062-9aeb2188335f',
  'Camotes': '1585036746932-2680059332cc',
  'Budín de at': '1645453014403-4ad5170a386c',
  'Budín de z': '1673960729830-76830e8b3db4',
  'Tomat': '1716298774503-c9f98e5363df',
  'Tortilla': '1510693206972-df098062cb71',
  'Salmón al': '1560717845-968823efbee1',
  'Salmón con': '1675209705883-7aec595f5aa8',
  'Reineta': '1673646960049-2bfb54a22f4e',
  'Camarones al aji': '1782089543715-13daa38402b7',
  'Camarones con': '1709327515207-110f910e8913',
  'Camarones al ajo': '1666025954339-97a97468de17',
  'Pavo con ce': '1784902540709-082442918309',
  'Pollo con sa': '1703219342277-1a78d6b4a27f',
  'Butadon': '1724441980118-741eaf55b0f8',
  'Fajitas': '1788601988443-9b859ba3fdf4',
  'Fideos': '1635475556713-8d3ff880d9ba',
  'Chapsui': '1601226809816-b8c32440158a',
  'Carne mong': '1612259980822-e13d828e1076'
}
const cargadas = new Set()
const ARTE = { Galletas: 'galleta', Bavarois: 'bavarois', Cebolla: 'cebolla', 'Salsa á': 'limon', Relleno: 'pimenton', Papas: 'papa' }
const platoDe = (n = '') => { const k = Object.keys(FOTOS).find((x) => n.startsWith(x)); return `<span class="foto ${cargadas.has(k) ? 'ok' : ''}">${arteDe(n) ? ART.plato(arteDe(n)) : `<i class="dib">${ART.prod(ARTE[Object.keys(ARTE).find((x) => n.startsWith(x))])}</i>`}${k ? `<img src="https://images.unsplash.com/photo-${FOTOS[k]}?w=800&h=460&fit=crop&q=70&auto=format" alt="" decoding="async" onload="fotoLista(this,'${k}')" onerror="this.remove()">` : ''}</span>` }
const arteDe = (n = '') => ([[/^pollo/i, 'pollo'], [/^pavo/i, 'pavo'], [/^zapallos/i, 'zapallos'], [/^chapsui/i, 'wok'], [/^bud/i, 'budin'], [/^tomat/i, 'tomatican'], [/^carne mong/i, 'mongoliana'], [/^piment/i, 'pimentones'], [/^camote/i, 'camotes'], [/^crema de zap/i, 'crema'], [/^crema/i, 'cremav'], [/^(wraps|fajitas)/i, 'wraps'], [/^butadon/i, 'mongoliana'], [/^(camarones al ajo|fideos)/i, 'camarones'], [/^hamb/i, 'hamburguesa'], [/^alb/i, 'albondigas'], [/^salmón con soya/i, 'salmonsoya'], [/^salm/i, 'salmon'], [/^reineta/i, 'reineta'], [/^tortilla/i, 'porotos'], [/^camarones con b/i, 'camarones2'], [/^camarones/i, 'camarones']].find((x) => x[0].test(n)) || [])[1]
const libre = (t) => t === 'Sobras o libre'
const hecho = (k) => S.hechos.find((x) => x.clave === k)
const check = (k, t) => `<button class="chk" data-a="hecho" data-v="${h(k)}" aria-pressed="${!!hecho(k)}" aria-label="${h(t)}">${TIC}</button>`
const duracion = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) : ''}` : `${m} min`)
const cocineros = (d) => (d.cocina || '').split(' y ').filter(Boolean)
// Más o menos porciones: parte en lo que toca y cambia las cantidades
let porc = {}; try { porc = JSON.parse(localStorage.porciones || '{}') } catch {}
const UNI = { porciones: 'porción', unidades: 'unidad', rebanadas: 'rebanada', recetas: 'receta' }
const cuantas = (t, k) => (t.b ? porc[k] ?? t.b[0] : 1), factor = (t, k) => (t.b ? cuantas(t, k) / t.b[0] : 1)
const paso = (t) => (t.b[1] === 'g' ? (t.n === 'Arroz' ? 60 : 50) : t.b[1] === 'recetas' ? 0.5 : 1)
const fraccion = (n, q = 4) => { const e = Math.floor(n + 1e-6), r = Math.round((n - e) * q) / q; return r === 1 ? `${e + 1}` : [e || (r ? '' : '0'), { 0: '', 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' }[r]].filter(Boolean).join(' ') }
const gramos = (g, u) => (u === 'g' && g >= 1000 ? `${`${+(g / 1000).toFixed(2)}`.replace('.', ',')} kg` : `${g >= 100 ? Math.round(g / 5) * 5 : g >= 10 ? Math.round(g) : Math.max(0.5, Math.round(g * 2) / 2)}`.replace('.', ',') + ' ' + u)
const palabra = (w, n) => { const s = Object.values(UNI).find((x) => x === w || UNI[w] === x), uno = UNI[w] || s || w.replace(/s$/, ''); return n <= 1 ? uno : { porción: 'porciones', unidad: 'unidades' }[uno] || uno + 's' }
function escala(s, f) {
  if (s[0] === '=') return s.slice(1)
  if (f === 1) return s
  const m = /^(?:(\d+) )?(\d+)\/(\d+)(?= |$)|^(\d+(?:[.,]\d+)?)/.exec(s); if (!m) return s
  const n = (m[4] ? parseFloat(m[4].replace(',', '.')) : +(m[1] || 0) + m[2] / m[3]) * f, resto = s.slice(m[0].length), u = /^ (kg|gr|g|ml)\b/.exec(resto)
  if (u) return gramos(u[1] === 'kg' ? n * 1000 : n, u[1] === 'kg' ? 'g' : u[1]) + resto.slice(u[0].length)
  if (!resto) return `${Math.max(1, Math.round(n))}`
  const w = /^ ([a-záéíóúñ]+)(.*)$/.exec(resto), r = Math.max(0.25, n < 2 ? Math.round(n * 4) / 4 : Math.round(n * 2) / 2)
  return fraccion(r) + (w && !/^(de|por|y|en)$/.test(w[1]) ? ' ' + palabra(w[1], r) + w[2] : resto)
}
const enPaso = (x, f) => x.replace(/\{([^{}]+)\}/g, (m, y) => escala(y, f))
const cuantoTx = (t, n) => (t.b[1] === 'g' ? gramos(n, 'g') : `${fraccion(n)} ${palabra(t.b[1], n)}`)
function eligePorc(t, k) {
  if (!t.b) return ''
  const n = cuantas(t, k), p = paso(t), otro = n !== t.b[0], f = n / t.b[0], b = (v, s, l) => `<button data-a="porc" data-v="${h(`${v}~${t.b[0]}~${k}`)}" aria-label="${l}" ${v < p || v > t.b[0] * 6 ? 'disabled' : ''}>${s}</button>`
  return `<section><h2>¿Cuánto quieres hacer?</h2><div class="card porc">${t.ops ? segm('porc', t.ops.map((x) => [`${x}~${t.b[0]}~${k}`, x === t.b[0] ? `${cuantoTx(t, x)}, lo que toca` : cuantoTx(t, x)]), `${n}~${t.b[0]}~${k}`) : `<div class="mm">${b(n - p, '−', 'Menos')}<b aria-live="polite">${cuantoTx(t, n)}</b>${b(n + p, '+', 'Más')}</div>`}
    ${otro ? `<p>Cambié las cantidades de abajo.${f > 1 ? ' Si haces más, puede tardar unos minutos más. En la Thermomix no pases la marca de máximo.' : ''}${t.u ? ' Lo de guardar y congelar está pensado para lo que toca.' : ''}</p>${t.ops ? '' : `<button class="edit" data-a="porc" data-v="${h(`${t.b[0]}~${t.b[0]}~${k}`)}">Volver a ${cuantoTx(t, t.b[0])}</button>`}` : t.ops ? '' : `<p>${t.u ? 'Esto es lo que toca. ' : ''}Cambia la cantidad si quieres más o menos.</p>`}</div></section>`
}
// Para qué días es cada preparación, hasta cuándo se puede hacer y qué hacer con lo que sobra
const pasosDe = (t) => (tm && t.ptm ? t.ptm : tm ? t.pasos.map((p) => (p.tm ? { x: p.tm } : p)) : t.pasos)
const conTm = (t) => !!t.ptm || t.pasos.some((p) => p.tm)
const listaPasos = (t, k) => { const c = tm && t.ptm ? 'q' : 'p'; return pasosDe(t).map((p, i) => `${p.h ? `<h3 class="tramo">${h(p.h)}</h3>` : ''}<button class="toca" data-a="visto" data-v="${k}|${c}${i}" aria-pressed="${vistos.has(`${k}|${c}${i}`)}"><i><span>${i + 1}</span>${TIC}</i><span>${hn(enPaso(p.x, factor(t, k)))}${p.p ? `<span class="prog">${p.p.map((x) => `<b>${hn(x)}</b>`).join('')}</span>` : ''}</span></button>`).join('') }
const listaIng = (L, k, dos, f = 1) => L.map((x, i) => { let [n, g, m] = x.split('|'); if (g) { g = escala(g, f); m = m && escala(m, f) } else n = escala(n, f); if (dos && (tm ? /^en olla/ : /^en Thermomix/).test(m || '')) return ''; return `<button class="toca" data-a="visto" data-v="${k}|i${i}" aria-pressed="${vistos.has(`${k}|i${i}`)}"><i>${TIC}</i>${g ? `<span class="ing"><span>${hn(n)}${m ? `<small>${hn(m)}</small>` : ''}</span><b>${hn(g)}</b></span>` : `<span>${hn(n)}</span>`}</button>` }).join('')
const verPasos = (t, k) => `<section><h2>Pasos</h2>${conTm(t) ? segm('tm', [['1', 'Con Thermomix'], ['', 'Sin Thermomix']], tm ? '1' : '') : ''}<div class="card lista pasos">${listaPasos(t, k)}</div></section>`
const MOM = { A: 'antes de almuerzo', C: 'antes de la cena', N: 'en la noche' }
const diaDe = (x) => (x === ahora() ? 'hoy' : x === mas(ahora(), 1) ? 'mañana' : 'el ' + dow(x).toLowerCase())
const limite = (f, t) => mas(f, t.lim[0])
const hasta = (f, t) => `${diaDe(limite(f, t))} ${MOM[t.lim[1]]}`
const ultimo = (t) => t.u[t.u.length - 1][0]
const comidasDe = (f, t) => lista([['A', 'almuerzo'], ['C', 'cena']].map(([m, x]) => { const L = t.u.filter((y) => y[1] === m).map((y) => mas(f, y[0])); return L.length && `${x} ${L.length > 1 || L[0] === ahora() ? 'de' : 'del'} ${lista(L.map((y) => (y === ahora() ? 'hoy' : dow(y).toLowerCase())))}` }).filter(Boolean))
const deQuien = (d, q) => (d?.receta && cocineros(d).includes(q) ? mias(d, q).filter((t) => t.u && !hecho(`${d.fecha}|c|${t.id}`)) : [])
const filaMargen = (f, t, tx) => `<a href="#receta-${f}-${t.id}"><span class="img">${ART.prod(t.arte)}</span><span><b>${h(t.n)}</b><small>Para ${h(comidasDe(f, t))}</small></span><em>${h(tx)}</em></a>`
function margen(f, q) {
  const d = D(f), ay = D(mas(f, -1)), hoyL = deQuien(d, q), pend = deQuien(ay, q).filter((t) => limite(ay.fecha, t) >= f), ya = hoyL.filter((t) => limite(f, t) === f), dp = hoyL.filter((t) => limite(f, t) > f)
  const o = []
  if (pend.length) o.push(`<section><h2>Te quedó de ayer</h2><div class="card margen">${pend.map((t) => filaMargen(ay.fecha, t, 'Hasta ' + hasta(ay.fecha, t))).join('')}</div></section>`)
  if (hoyL.length) o.push(`<section><h2>¿Hoy te da lata cocinar?</h2><div class="card margen">${dp.length ? `<h3>Esto puede esperar</h3>${dp.map((t) => filaMargen(f, t, 'Hasta ' + hasta(f, t))).join('')}` : ''}${ya.length ? (dp.length ? `<h3>Esto sí es para hoy</h3>${ya.map((t) => filaMargen(f, t, MOM[t.lim[1]].replace(/^./, (c) => c.toUpperCase()))).join('')}` : `<p>Hoy no hay margen: ${ya.length > 1 ? 'todo se usa' : 'se usa'} ${ya.some((t) => t.lim[1] !== 'N') ? 'en la comida de hoy' : 'mañana temprano'}.</p>`) : ''}</div></section>`)
  return o.join('')
}
function seTermina(f, q) {
  const L = [1, 2, 3].flatMap((n) => { const d = D(mas(f, -n)); return d?.receta && cocineros(d).includes(q) ? mias(d, q).filter((t) => t.u && t.fz && ultimo(t) === n).map((t) => t.n) : [] }), nuevo = D(f)?.receta ? R(D(f).receta).tandas.map((t) => t.n) : [], N = [...new Set(L)].filter((x) => !nuevo.includes(x))
  return N.length ? `<section class="card"><b>Hoy es el último día de ${h(lista(N.map((x) => x.toLowerCase())))}</b><small>Mañana ya toca otra comida. Lo que sobre, congélalo esta noche en un pote con la fecha.</small></section>` : ''
}
function seCome(f, t) {
  if (!t.u) return ''
  const u = ultimo(t), n = Math.max(3, u + 2), us = (d, m) => t.u.some((x) => x[0] === d && x[1] === m), fin = mas(f, u), dn = (x) => dow(x).toLowerCase()
  const sobra = t.fz ? `${u ? `El ${dn(mas(fin, 1))} ya toca otra comida. ` : ''}Lo que sobre ${fin === ahora() ? 'hoy' : 'el ' + dn(fin)}, congélalo esa misma noche en un pote con la fecha.` : t.nf ? `No lo congeles: ${h(t.nf)}. Guárdalo en el refri y cómelo antes del ${dn(mas(f, 4))}.` : ''
  return `<section><h2>Cuándo se come</h2><div class="card cuando"><div class="cal7" style="--n:${n}"><i></i>${[...Array(n)].map((_, i) => `<b class="${i ? '' : 'coc'}">${dow(mas(f, i)).slice(0, 3)}</b>`).join('')}${[['A', 'Almuerzo'], ['C', 'Cena']].map(([m, x]) => `<small>${x}</small>${[...Array(n)].map((_, i) => `<span class="${us(i, m) ? 'si' : ''}">${us(i, m) ? TIC : ''}</span>`).join('')}`).join('')}</div>
    <p><b>Hazlo hasta</b><span>${h(hasta(f, t))}</span></p><p><b>Es para</b><span>${h(comidasDe(f, t))}${t.al ? ', y una parte va al freezer' : ''}</span></p>${sobra ? `<p><b>Si sobra</b><span>${sobra}</span></p>` : ''}</div></section>`
}
const wraps = (d) => /^(wraps|fajitas)/i.test(d.cena)
const quienCocina = (d) => (wraps(d) ? 'Cada uno arma el suyo' : d.cocina ? 'Cocina ' + d.cocina : !d.receta ? '' : 'Solo calentar')
const quienCena = (d) => (wraps(d) || !d.cocina ? quienCocina(d) : cocineros(d).length > 1 ? (soy('Isi') ? 'La haces tú' : 'La hace Isi') : d.cocina === S.yo.nombre ? 'Cocinas tú' : quienCocina(d))
const mias = (d, q) => R(d.receta).tandas.filter((t) => (t.q || d.cocina) === q)
const listas = (d, q) => mias(d, q).filter((t) => hecho(`${d.fecha}|c|${t.id}`)).length
const minutos = (d, q) => R(d.receta).min_q?.[q] || d.minutos
const titulo = (d) => (d.receta.startsWith('dom') ? 'Cocina para la semana' : d.receta.startsWith('lun') ? R(d.receta).nombre : d.receta.startsWith('jue') ? `${d.cena_corto}, y la cena del viernes` : d.cena)
window.fotoLista = (i, k) => { cargadas.add(k); i.parentNode.classList.add('ok') }
const nombreDia = (d, q) => (d.receta.startsWith('lun') ? D(mas(d.fecha, 1))?.almuerzo : d.receta.startsWith('dom') && q === 'Balti' ? d.almuerzo : d.cena)
const humo = '<svg class="humo" viewBox="0 0 60 40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M14 36c-7-9 7-14 0-26"/><path d="M30 36c-7-9 7-14 0-26"/><path d="M46 36c-7-9 7-14 0-26"/></svg>'
const barra = (id, n, de) => `<span class="barra" role="img" aria-label="${n} de ${de} listo"><i data-mv="${id}" data-val="${de ? n / de : 0}"></i></span>`
const segm = (id, L, act) => `<div class="seg ${L.length > 4 ? 's5' : ''}" data-mv="seg-${id}" data-val="${L.findIndex((x) => x[0] === act)}" style="--n:${L.length}">${L.map((x) => (x[2] ? `<a href="${x[2]}" ${x[0] === act ? 'aria-current="true"' : ''}>${x[1]}</a>` : `<button data-a="${id}" data-v="${h(x[0])}" aria-pressed="${x[0] === act}">${x[1]}</button>`)).join('')}</div>`
const SITIO = { hoy: ['Se come hoy', '<path d="M4 12a8 8 0 0 0 16 0zM3 12h18M9 5v3M13 4v4"/>'], refri: ['Al refri', '<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M6 10h12M9 6v1.500M9 13v3"/>'], freezer: ['Al freezer', '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>'] }
const ico = (x) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x}</svg>`
// Todo lo que hay que hacer un día, con su persona
function tareas(f) {
  const d = D(f), t = [], r = d && R(d.receta)
  viajes().filter((x) => x.fecha === f).forEach((x) => t.push({ k: `${f}|${x.tienda}`, q: x.tienda === 'feria' ? 'Papá' : 'Isi', h: '10:00', x: x.tienda === 'feria' ? 'Ir a la feria' : 'Ir al supermercado', s: x.falta ? `Faltan ${plural(x.falta, 'producto', 'productos')}` : 'Todo comprado', l: '#compras', v: `${x.fecha}|${x.tienda}` }))
  ;(S.recordatorios || []).forEach((x) => t.push({ k: `${f}|r${x.id}`, q: S.yo.nombre, h: x.hora, x: x.texto, s: x.nota }))
  if (!d) return t.sort((a, z) => (a.h || '99').localeCompare(z.h || '99'))
  if (r) for (const q of cocineros(d)) t.push({ k: `${f}|cocina|${q}`, q, h: d.hora, x: titulo(d), coc: 1, fin: listas(d, q) === mias(d, q).length, l: `#cocina-${f}` })
  const b = sacar(f); if (b.length && d.quien_baja) t.push({ k: `${f}|sacar`, q: d.quien_baja, h: '21:00', x: `Sacar del freezer: ${lista(b.map((x) => x.x))}`, s: 'Déjalo descongelando en el refri' })
  d.tareas.forEach((x, i) => t.push({ k: `${f}|t${i}`, ...x }))
  return t.sort((a, z) => (a.h || '99').localeCompare(z.h || '99'))
}
function almuerzoDe(q, d) {
  if (!d) return null
  if (q === 'Balti' && d.alm_balti) return { t: 'Almuerzo', x: d.alm_balti, s: 'Tu pote del domingo', k: D(mas(d.fecha, -1)) || d }
  const n = F(d.fecha).getDay(), casa = n === 0 || n === 6 || d.feriado
  if (libre(d.almuerzo)) return { t: 'Almuerzo', x: 'Libre, o lo que quede en el refri' }
  if (casa) return { t: 'Almuerzo', x: d.almuerzo, s: n === 0 ? dos(d) ? 'Recién hecho, almuerzan los 2' : 'Recién hecho, almuerzan los 3' : `Está en el refri, solo calentar. Almuerzan los ${dos(d) ? 2 : 3}`, k: d }
  if (q === 'Isi') return null
  return { t: 'Almuerzo', x: d.almuerzo, s: q === 'Balti' ? 'Es la vianda que te llevas al trabajo' : 'Está en el refri. Sírvete y calienta 2 a 3 min', k: d }
}
const altTxt = (d) => (d.cena_alt ? `<small class="alt">${h(d.cena_alt)}</small>` : '')
const enTxt = (e) => (e ? `Ensalada: ${typeof e === 'string' ? e.toLowerCase() : e.n.toLowerCase()}` : '')
const comida = (t, x, s, m, f, e, alt = '') => { if (soy('Papá')) m = ''; return `<a class="comida" href="#dia-${f}"><span class="mini">${platoDe(x)}</span><span><small>${t}</small><b>${h(x)}</b>${e ? `<small class="en">${h(enTxt(e))}</small>` : ''}${alt}<small>${s ? h(s) : ''}${s && m ? '<br>' : ''}${m}</small></span></a>` }
const LLAMA = '<svg class="fuego" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.500 2.500c.500 3.500 5.800 5.600 5.800 11.200a6.300 6.300 0 0 1-12.600.300c0-2.700 1.300-4.300 2.600-5.600.200 1.500.900 2.400 1.900 2.800-.600-3.600.300-6.700 2.300-8.700z" fill="var(--az)"/><path d="M12.200 11.500c.300 1.800 2.600 2.700 2.600 5a2.800 2.800 0 0 1-5.600 0c0-2.200 2.200-2.900 3-5z" fill="#fff"/></svg>'
const METAS = [3, 7, 14, 30, 60, 100, 200, 365]
const marcadoHoy = (k) => S.habitos.some((x) => x.persona === S.yo.id && x.fecha === hoy() && x.habito === k)
// Días seguidos: los de antes más el de hoy, si ya está marcado
const racha = (k) => { const r = S.rachas?.find((x) => x.habito === k), on = marcadoHoy(k), n = (r?.previa || 0) + (on ? 1 : 0); return { n, on, mejor: Math.max(r?.mejor || 0, n), meta: METAS.find((m) => m > n) || n + 100 } }
const dias = (n) => `${n} ${n === 1 ? 'día' : 'días'}`
const rachas = () => `<section><h2>Tus rachas</h2><div class="card lista">${habDe(S.yo.id).map((x) => { const r = racha(x[0]), t = !r.n ? 'Márcalo hoy y parte tu racha' : !r.on ? `Llevas ${dias(r.n)}. Márcalo hoy para seguir` : r.n === 1 ? 'Primer día. Mañana van 2' : `${dias(r.n)} seguidos`; return `<div class="racha ${r.n ? '' : 'cero'}"><i style="background:${x[3]};color:${x[4]}">${ico(x[5])}</i><div><b>${h(x[2])}</b><small>${t}</small>${r.n ? `<span class="barra" aria-hidden="true"><i data-mv="r${x[0]}" data-val="${r.n / r.meta}"></i></span><small>${r.meta - r.n === 1 ? 'Falta 1 día' : `Faltan ${r.meta - r.n} días`} para ${r.meta}${r.mejor > r.n ? ` · tu mejor: ${r.mejor}` : ''}</small>` : r.mejor > 1 ? `<small>Tu mejor: ${dias(r.mejor)}</small>` : ''}</div><strong>${LLAMA}${r.n}</strong></div>` }).join('')}</div></section>`
const toggles = (chico) => { const mio = marcadoHoy, L = habDe(S.yo.id); return `<div class="hab ${chico ? 'ch' : ''} ${L.length === 4 ? 'cuatro' : ''}">${L.map((x) => `<button data-a="habito" data-v="${x[0]}" aria-pressed="${mio(x[0])}" style="--c:${x[0][0] === 'p' ? x[3] : 'var(--az)'};--t:${x[0][0] === 'p' ? x[4] : 'var(--on)'};--i:${x[3][0] === '#' && x[0][0] === 'p' ? legible(x[3]) : 'var(--ink)'}">${racha(x[0]).n > 1 ? `<em aria-label="${dias(racha(x[0]).n)} seguidos">${LLAMA}${racha(x[0]).n}</em>` : ''}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x[5]}</svg><span>${h(x[1])}</span>${chico ? '' : `<small>${mio(x[0]) ? 'Listo' : 'Marcar'}</small>`}</button>`).join('')}</div>` }

const saludo = (f) => `<header class="saludo"><div><p class="m">${dow(f)} ${F(f).getDate()} de ${ML[F(f).getMonth()]}</p><h1>Hola, ${h(S.yo.nombre)}</h1></div><a href="#ajustes" aria-label="Ajustes">${ico(NAV.ajustes)}</a></header>`
const activar = () => (avisosOn === false ? `<button class="card activar" data-a="avisos"><span><b>Activa tus avisos</b><small>${soy('Cote') ? 'Te avisa cuando alguien comparte su comida' : 'En este celular te llega solo lo tuyo'}</small></span><span class="ir">Activar</span></button>` : '')
// Fotos de comida: quién, cuándo, qué era y los comentarios
const per = (id) => S.personas.find((p) => p.id === id) || { nombre: '' }
const cara = (n) => `<i class="cara" style="background:${colorDe(n)};color:${encima(colorDe(n))}" aria-hidden="true">${h(n[0] || '')}</i>`
const aHora = (t, o) => new Intl.DateTimeFormat(o.hour ? 'es-CL' : 'en-CA', { timeZone: zona(), ...o }).format(new Date(t))
const cuando = (t) => { const f = aHora(t, { year: 'numeric', month: '2-digit', day: '2-digit' }), a = aHora(t, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); return `${f === hoy() ? 'Hoy' : f === mas(hoy(), -1) ? 'Ayer' : corta(f).replace(/^./, (x) => x.toUpperCase())}, ${a}` }
const imgListas = new Set()
window.imgLista = (i) => { imgListas.add(i.getAttribute('src')); i.classList.add('ok') }
const imagen = (url, alt, x = '') => `<span class="fi ${x}">${url ? `<img class="${imgListas.has(url) ? 'ok' : ''}" src="${h(url)}" alt="${h(alt)}" decoding="async" ${x === 'post-i' ? 'loading="lazy"' : ''} onload="imgLista(this)" onerror="this.remove()">` : ''}</span>`
const comentariosDe = (id) => S.comentarios.filter((x) => x.comida === id)
const coment = (x) => `<p class="cm"><b>${h(per(x.persona).nombre)}</b> ${h(x.texto)}${x.persona === S.yo.id ? ` <button data-a="borraComentario" data-v="${x.id}" aria-label="Borrar mi comentario">Borrar</button>` : ''}</p>`
const nombreFoto = (c) => c.plato || `La comida de ${per(c.persona).nombre}`
const ultimas = () => `<section><h2>Lo último que compartieron</h2>${S.comidas.length ? `<div class="tresf">${S.comidas.slice(0, 3).map((c) => `<a href="#fotos-${c.id}">${imagen(c.url, nombreFoto(c))}<b>${h(per(c.persona).nombre)}</b></a>`).join('')}</div>` : '<div class="card"><b>Todavía no hay fotos</b></div>'}<button class="b" data-a="nuevaFoto">Compartir mi comida</button></section>`

const video = (v) => `<a class="card vid" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg></i><span><b>${v.igual ? 'Ver video' : 'Ver video parecido'}</b><small>${h(v.n)}, ${h(v.por)}</small>${v.cambio ? `<small>Cambios nuestros: ${h(v.cambio)}.</small>` : ''}</span></a>`
// Recetario de todos: lo que sube cada uno más las recetas del menú
let buscaR = '', filtroR = 'todas'
const segFeed = (x) => (soy('Cote') ? '' : segm('feed', [['fotos', 'Fotos', '#fotos'], ['recetario', 'Recetario', '#recetario']], x))
const renglones = (t) => (t || '').split('\n').map((x) => x.trim()).filter(Boolean)
const AFUERA = /^(Arroz|Ensalada|Armar|Albóndigas en salsa|Espárragos|Papas cocidas|Hamburguesas)$|^Armar/
function delMenu() {
  const m = new Map(), yaAB = new Set(S.recetas.filter((r) => /^ab_/.test(r.id)).map((r) => r.nombre.replace(/ AB$/, '')))
  for (const r of S.recetas) { if (/_(a|b|c|2|f|h)$|^cal_|^vie_|^snack_|^ab_/.test(r.id)) continue; for (const t of r.tandas) if (!AFUERA.test(t.n) && !m.has(t.n) && !yaAB.has(t.n)) { const fin = t.n === 'Hamburguesas de pavo' ? (S.recetas.find((x) => x.id === 'hamburguesas')?.tandas.find((x) => x.id === 'hamburguesas')?.pasos || []) : []; m.set(t.n, { id: `m${r.id}.${t.id}`, nombre: t.n, n: t.n, b: t.b, ops: t.ops, min: t.m, cuanto: t.c, i: t.i, pasos: [...t.pasos, ...fin], ptm: t.ptm && [...t.ptm, ...fin], v: t.v, arte: t.arte }) } }
  return [...m.values()].sort((a, b) => a.nombre.localeCompare(b.nombre))
}
const snacks = () => S.recetas.filter((r) => /^snack_/.test(r.id)).map((r) => { const t = r.tandas[0]; return { id: `m${r.id}.${t.id}`, snack: true, nombre: t.n, n: t.n, min: t.m, cuanto: t.c, b: t.b, de: t.de, nota: t.nota, i: t.i, pasos: t.pasos, ptm: t.ptm, arte: t.arte } })
// Recetas AB: van tal cual, con sus pasos de Thermomix y sus consejos
const recetasAB = () => S.recetas.filter((r) => /^ab_/.test(r.id)).map((r) => { const t = r.tandas[0]; return { id: 'm' + r.id, ab: !!t.de, casa: !t.de, foto: !!t.foto, nombre: r.nombre, n: r.nombre, min: t.m, tt: t.tt, cuanto: t.c, de: t.de, i: t.i, pasos: t.pasos, tips: t.tips, arte: t.arte } })
const figura = (r) => ((r.ab || r.casa) && !r.foto ? `<span class="foto"><i class="dib">${ART.prod(r.arte)}</i></span>` : platoDe(r.nombre))
const rotulo = (r) => (r.persona ? (r.snack ? 'Snack de ' : 'De ') + per(r.persona).nombre : r.snack ? 'Snack' : r.ab ? '' : r.casa ? 'De la casa' : 'Del menú')
const recetasTodas = () => [...S.recetario.map((r) => ({ snack: !!r.snack, b: r.porciones ? [r.porciones, 'porciones'] : null, n: r.nombre, id: 'u' + r.id, persona: r.persona, nombre: r.nombre, url: r.url, min: r.minutos, cuanto: r.porciones ? plural(r.porciones, 'porción', 'porciones') : '', i: renglones(r.ingredientes), pasos: renglones(r.pasos).map((x) => ({ x })) })), ...snacks(), ...[...recetasAB(), ...delMenu()].sort((a, b) => a.nombre.localeCompare(b.nombre))]
const sinTilde = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const tarjeta = (r) => `<a class="card rc" href="#recetario-${r.id}">${r.persona ? r.url ? imagen(r.url, r.nombre) : `<span class="fi sinf">${ico(NAV.recetario)}</span>` : `<span class="fi">${figura(r)}</span>`}<span class="et"><b>${h(r.nombre)}</b><small>${[rotulo(r), r.tt || (r.min ? duracion(r.min) : '')].filter(Boolean).map(h).join(' · ')}</small></span></a>`
const tarjetas = () => { const q = sinTilde(buscaR.trim()), L = recetasTodas().filter((r) => ({ todas: true, ab: r.ab, nuestras: !!r.persona || r.casa, snacks: r.snack, menu: !r.persona && !r.snack && !r.ab && !r.casa }[filtroR]) && (!q || sinTilde(r.nombre + ' ' + r.i.join(' ')).includes(q))); return L.map(tarjeta).join('') || `<div class="card vacio"><b>${q ? 'No hay recetas con eso' : 'Todavía no suben recetas'}</b><small>${q ? 'Prueba con otra palabra.' : 'Sube la primera y la ven los 4.'}</small></div>` }
const nuevasRec = () => (S.recetario.length ? `<section><h2>Recetas nuevas</h2><div class="recs">${recetasTodas().slice(0, Math.min(2, S.recetario.length)).map(tarjeta).join('')}</div></section>` : '')

const V = {
  inicio() {
    const f = ahora(), d = D(f), yo = S.yo.nombre, T = tareas(f), papa = soy('Papá'), mias_ = T.filter((x) => x.q === yo && !x.coc), coc = T.find((x) => x.q === yo && x.coc), prox = papa && viajes().find((x) => x.fecha > f && x.falta), al = almuerzoDe(yo, d), prim = S.dias[0]?.fecha
    if (soy('Cote')) return `${saludo(f)}
    ${activar()}
    <section><h2>Tus hábitos de hoy</h2>${toggles(true)}</section>
    ${ultimas()}
    ${nuevasRec()}
    <button class="edit" style="justify-self:center" data-a="salir">Cambiar de persona</button>`
    return `${saludo(f)}
    ${activar()}
    <section><h2>Lo que te toca hoy</h2>${coc ? hero(d, yo, true) : ''}${mias_.length ? `<div class="card lista">${mias_.map((x) => `<div class="tar ${hecho(x.k) ? 'si' : ''}">${check(x.k, x.x)}<div><b>${h(x.x)}</b>${x.s ? `<small>${h(x.s)}</small>` : ''}${x.l ? `<a class="lk" href="${x.l}" ${x.v ? `data-a="viaje" data-v="${x.v}"` : ''}>Ver la lista</a>` : ''}</div><span class="m">${h(x.h || '')}</span></div>`).join('')}</div>` : coc ? '' : `<div class="card"><b>Hoy no te toca nada</b>${prox ? `<small>La próxima feria es el ${dow(prox.fecha).toLowerCase()} ${F(prox.fecha).getDate()}</small>` : ''}</div>`}</section>
    ${margen(f, yo)}${seTermina(f, yo)}
    ${fuera(d) ? '<section class="card"><b>Estos días no estás en el menú</b><small>Isi y Papá comen de a dos. En Menú puedes ver qué toca.</small></section>' : d ? `<section><h2>Lo que comes hoy</h2><div class="platos">${al ? (al.k ? comida(al.t, al.x, al.s, macros(al.k.alm_kcal, al.k.alm_prot), f, (yo === 'Balti' && d.ens_vianda) || d.ens_alm) : `<div class="comida sola"><span><small>${al.t}</small><b>${h(al.x)}</b></span></div>`) : '<div class="comida sola"><span><small>Almuerzo</small><b>Almuerzas en el trabajo</b></span></div>'}${libre(d.cena) ? '<div class="comida sola"><span><small>Cena</small><b>Libre, o lo que quede en el refri</b></span></div>' : comida('Cena', d.cena, papa && d.cocina && !wraps(d) ? '' : quienCena(d), macros(d.cena_kcal, d.cena_prot), f, d.ens_cena, altTxt(d))}</div></section>` : `<section class="card"><b>${prim && f < prim ? `El menú parte el ${corta(prim)}` : 'No hay menú para hoy'}</b></section>`}
    ${papa && d && (d.ens_alm || d.ens_cena) ? `<section><h2>La ensalada de hoy</h2><div class="card lista">${[['Almuerzo', d.ens_alm], ['Cena', d.ens_cena]].filter((x) => x[1]).map((x) => `<div class="ensa"><small>${x[0]}</small><b>${h(x[1].n)}</b><p>${h(x[1].x)}</p></div>`).join('')}</div></section>` : ''}
    <section><h2>Tus hábitos de hoy</h2>${toggles(true)}</section>
    <button class="edit" style="justify-self:center" data-a="salir">Cambiar de persona</button>`
  },
  menu() {
    const W = [...new Set(S.dias.map((d) => domingo(d.fecha)))]; if (!W.includes(semana)) semana = W.includes(domingo(ahora())) ? domingo(ahora()) : W.find((w) => w > hoy()) || W[W.length - 1]
    const i = W.indexOf(semana), tramo = (w) => `${corta(w).slice(4)} al ${corta(mas(w, 6)).slice(4)}`, b = (n, l, t) => (W[n] ? `<button data-a="semana" data-v="${W[n]}" aria-label="${l}">${t}</button>` : '<span></span>')
    const cab = `<h1>Menú</h1>${segm('plano', [['semana', 'Semana'], ['mes', 'Mes']], plano)}`
    const M = delMes(semana), m1 = W[W.indexOf(M[0]) - 1], m2 = W[W.indexOf(M[M.length - 1]) + 1], bm = (w, l, t) => (w ? `<button data-a="semana" data-v="${w}" aria-label="${l}">${t}</button>` : '<span></span>')
    const pagMes = m1 || m2 ? `<div class="pag">${bm(m1, 'Mes anterior', '‹')}<h2 style="text-align:center">${corta(M[0]).slice(4)} al ${corta(mas(M[M.length - 1], 6)).slice(4)}</h2>${bm(m2, 'Mes siguiente', '›')}</div>` : ''
    const hojas = (t, L) => soy('Papá') ? '' : `<section class="card" style="display:grid;gap:12px"><h2>${t}</h2>${L.map((x) => `<div class="hj"><b>${x[0]}</b><button data-a="imprimir" data-v="${x[1]}">Imprimir</button><a target="_blank" rel="noopener" href="${h(wa(x[2]))}">WhatsApp</a></div>`).join('')}</section>`
    if (plano === 'mes') return `${cab}${pagMes}${delMes(semana).map((w) => `<section class="card mesl"><h2>Semana ${numSem(w)}<small>${tramo(w)}</small></h2><div class="ml cb"><span>Día</span><span>Almuerzo</span><span>Cena</span></div>${S.dias.filter((d) => domingo(d.fecha) === w).map((d) => `<a class="ml ${d.fecha === hoy() ? 'hoy' : ''}" href="#dia-${d.fecha}"><b>${dow(d.fecha).slice(0, 3)} ${F(d.fecha).getDate()}</b><span>${h(d.alm_corto)}</span><span>${h(d.cena_corto)}</span></a>`).join('')}</section>`).join('')}${hojas('Hoja para el refri', [['Todo el mes', 'mes', textoMes()]])}`
    return `${cab}<div class="pag">${b(i - 1, 'Semana anterior', '‹')}<div style="text-align:center"><h2>Semana ${numSem(semana)}</h2><p class="m">${tramo(semana)}${dos(S.dias.find((d) => domingo(d.fecha) === semana)) ? ' · para 2' : ''}</p></div>${b(i + 1, 'Semana siguiente', '›')}</div>
    ${S.dias.filter((d) => domingo(d.fecha) === semana).map((d) => `<a class="card md ${d.fecha === hoy() ? 'hoy' : ''}" href="#dia-${d.fecha}"><div class="top"><b>${dow(d.fecha)} ${F(d.fecha).getDate()}${d.fecha === hoy() ? ' · hoy' : ''}</b><small>${h(d.receta?.startsWith('lun') ? /^Hamb/.test(R(d.receta)?.nombre) ? 'Isi hace hamburguesas y arroz' : 'Isi hace arroz' : quienCocina(d))}</small></div>${libre(d.cena) ? '<p class="m">Libre. Se come lo que quede en el refri</p>' : `<dl><dt>Almuerzo</dt><dd>${h(d.almuerzo)}${d.alm_balti ? `<small class="en">Balti: su pote de ${h(d.alm_balti.toLowerCase())}</small>` : ''}${d.ens_alm ? `<small class="en">${h(enTxt(d.ens_alm))}</small>` : ''}</dd><dt>Cena</dt><dd>${h(d.cena)}${d.ens_cena ? `<small class="en">${h(enTxt(d.ens_cena))}</small>` : ''}${altTxt(d)}</dd></dl>`}</a>`).join('')}
    ${hojas('Hojas para el refri', [['Esta semana', 'semana', textoSemana(semana)], ['Solo ensaladas', 'ensaladas', textoEnsaladas(semana)]])}`
  },
  dia(f) {
    const d = D(f); if (!d) return '<h1>No hay menú para ese día</h1><a class="b" href="#menu">Ver el menú</a>'
    const T = tareas(f), pl = (t, x, k, p, s, b, e, alt = '') => `<section class="card plato">${platoDe(x)}<div><div><p class="m">${t}</p><h2>${h(x)}</h2>${e ? `<small class="en">${h(enTxt(e))}</small>` : ''}${alt}<p class="m">${[s, soy('Papá') ? '' : macros(k, p)].filter(Boolean).join(' · ')}</p></div>${b}</div></section>`
    return `<a class="volver" href="#menu">‹ Menú</a><h1>${dow(f)} ${F(f).getDate()} de ${ML[F(f).getMonth()]}</h1>
    ${libre(d.cena) ? '<div class="card"><b>Libre. Se come lo que quede en el refri</b></div>' : pl('Almuerzo', d.almuerzo, d.alm_kcal, d.alm_prot, F(f).getDay() === 0 || d.feriado ? todos(d) : dos(d) ? 'Papá' : d.alm_balti ? `Papá. Balti lleva su pote de ${d.alm_balti.toLowerCase()}` : 'Papá y Balti', '', d.ens_alm) + pl('Cena', d.cena, d.cena_kcal, d.cena_prot, quienCena(d), soy('Papá') ? '' : `<a class="b" href="#cocina-${f}">${d.cocina ? 'Ver qué se cocina' : 'Ver cómo'}</a>${otras(d).length ? `<button class="b s" data-a="cambiar" data-v="${f}">Cambiar por otra noche</button>` : ''}`, d.ens_cena, altTxt(d))}
    ${T.length ? `<section><h2>Quién hace qué</h2><div class="card lista">${T.map((x) => `<div class="tarea"><b>${h(x.q)}</b><span>${h(x.x)}</span><span>${h(x.h || '')}</span></div>`).join('')}</div></section>` : ''}`
  },
  // 1. elige el día  2. qué cocinas  3. dónde queda cada cosa
  cocina(f) {
    const yo = S.yo.nombre, d = D(f) || D(ahora()) || (ahora() < S.dias[0].fecha ? S.dias[0] : S.dias[S.dias.length - 1]); f = d.fecha
    const W = [...new Set(S.dias.map((x) => domingo(x.fecha)))], w = domingo(f), i = W.indexOf(w), b = (n, l, t) => (W[n] ? `<a href="#cocina-${mas(f, 7 * (n - i))}" aria-label="${l}">${t}</a>` : '<span></span>')
    const cs = cocineros(d), q = cs.length > 1 ? (cs.includes(parte) ? parte : cs.includes(yo) ? yo : cs[0]) : cs[0]
    const cab = `<h1>Cocina</h1><div class="card semana"><div class="pag">${b(i - 1, 'Semana anterior', '‹')}<h2>Semana ${numSem(w)}</h2>${b(i + 1, 'Semana siguiente', '›')}</div><div class="tira7">${S.dias.filter((x) => domingo(x.fecha) === w).map((x) => { const c = cocineros(x); return `<a href="#cocina-${x.fecha}" class="${c.includes(yo) ? 'mio' : ''}" ${x.fecha === f ? 'aria-current="date"' : ''}><span>${dow(x.fecha).slice(0, 3)}</span><b>${F(x.fecha).getDate()}</b><small>${c.length > 1 ? 'Los 2' : c[0] || (x.receta ? 'Nadie' : 'Libre')}</small></a>` }).join('')}</div></div>`
    const snk = `<section><h2>Snacks</h2><p class="m">Para cuando se te antoje. No están en el menú ni en las compras.</p><div class="recs">${recetasTodas().filter((r) => r.snack).map(tarjeta).join('')}</div><button class="b s" data-a="nuevaReceta" data-v="" data-snack="1">Agregar un snack</button></section>
    <a class="lk" style="justify-self:center" href="#recetario">Ver el recetario de todos ›</a>`
    if (!d.receta) return cab + `<div class="card"><b>${dow(f)} ${F(f).getDate()}: no se cocina</b><small>Día libre. Se come lo que quede en el refri.</small></div>` + snk
    const r = R(d.receta), filas = (L) => `<div class="card lista">${L.map((t, n) => { const k = `${f}|c|${t.id}`, on = hecho(k); return `<div class="prep ${on ? 'si' : ''}"><button class="num" data-a="hecho" data-v="${k}" aria-pressed="${!!on}" aria-label="${h(t.n)}, listo">${on ? TIC : L.length > 1 ? n + 1 : ''}</button><a href="#receta-${f}-${t.id}"><span class="img">${ART.prod(t.arte)}</span><span><b>${h(t.n)}</b><small>${t.m} min</small><small class="para">${h(t.para)}</small>${t.lim && !on && limite(f, t) >= ahora() ? `<small class="plazo ${limite(f, t) > f ? 'hol' : ''}">Hasta ${h(hasta(f, t))}</small>` : ''}</span></a></div>` }).join('')}</div>`
    const suyas = q ? mias(d, q) : r.tandas, cada = q ? r.tandas.filter((t) => t.q === 'Cada uno') : [], rep = r.reparto.filter((x) => q && (!x.p || x.p === q)), ex = cada.length ? `<section><h2>La cena, cada uno la suya</h2>${filas(cada)}</section>` : ''
    return `${cab}${cs.length > 1 ? segm('parte', cs.map((x) => [x, x === yo ? 'Tu parte' : 'Lo de ' + x]), q) : ''}
    ${q ? hero(d, q) : `<div class="card"><b>${dow(f)} ${F(f).getDate()}: no se cocina</b><small>La cena ya está hecha, solo se calienta.</small></div>`}
    ${q === yo || !q ? '' : ex}
    <section><h2>${!q ? 'Cómo se calienta' : q === yo ? 'Primero, cocina' : `Lo que cocina ${h(q)}`}</h2>${q === yo ? '<p class="m">Toca cada una para ver la receta.</p>' : ''}${filas(suyas)}</section>
    ${rep.length ? `<section><h2>${q === yo ? 'Después, guarda' : 'Dónde queda cada cosa'}</h2><div class="card lista">${Object.keys(SITIO).map((a) => { const L = rep.filter((x) => x.a === a); return L.length ? `<div class="sitio ${a}"><i>${ico(SITIO[a][1])}</i><div><b>${SITIO[a][0]}</b>${L.map((x) => `<p><strong>${h(x.t)}</strong> <span>${h(x.q)}</span><br>${hn(x.x)}</p>`).join('')}</div></div>` : '' }).join('')}</div></section>` : ''}
    ${q === yo ? ex : ''}
    ${snk}`
  },
  // Una sola preparación por pantalla
  receta(v) {
    const f = v.slice(0, 10), d = D(f), r = d && R(d.receta), t = r?.tandas.find((x) => x.id === v.slice(11)); if (!t) return V.cocina(f)
    const q = t.q || d.cocina, L = r.tandas.filter((x) => (x.q || d.cocina) === q), n = L.indexOf(t), k = `${f}|c|${t.id}`, on = hecho(k), sig = L.find((x, i) => i > n && !hecho(`${f}|c|${x.id}`)) || L.find((x) => x !== t && !hecho(`${f}|c|${x.id}`))
    return `<a class="volver" href="#cocina-${f}">‹ ${dow(f)} ${F(f).getDate()}</a>
    <header class="rec"><span class="img">${ART.prod(t.arte)}</span><div>${L.length > 1 ? `<p class="m">${n + 1} de ${L.length}</p>` : ''}<h1>${h(t.n)}</h1></div></header>
    <div class="card datos"><p><small>Tiempo</small><b>${t.m} min</b></p><p><small>${t.b ? 'Lo que toca' : 'Cuánto'}</small><b>${h(t.c)}</b></p>${t.u ? '' : `<p><small>Para</small><b class="para">${h(t.para)}</b></p>`}</div>
    ${seCome(f, t)}
    ${eligePorc(t, k)}
    ${t.i.length ? `<section><h2>Necesitas</h2><div class="card lista">${listaIng(t.i, k, conTm(t), factor(t, k))}</div></section>` : ''}
    ${verPasos(t, k)}
    ${t.v ? video(t.v) : ''}
    <div class="fin"><button class="b ${on ? 's' : ''}" data-a="termine" data-v="${k}">${on ? 'Marcar como pendiente' : 'Terminé'}</button>${sig ? `<a class="lk" href="#receta-${f}-${sig.id}">${L.indexOf(sig) < n ? 'Te falta' : on ? 'Sigue' : 'Después sigue'}: ${h(sig.n)} ›</a>` : on ? `<a class="lk" href="#cocina-${f}">Ver qué guardar ›</a>` : ''}</div>`
  },
  compras() {
    const v = viajes(); if (!v.some((x) => x.k === viaje)) viaje = elegirViaje(v)
    const [fecha, tienda] = (viaje || '').split('|'), L = S.compras.filter((c) => c.fecha === fecha && c.tienda === tienda), falta = L.filter((c) => !c.comprado), cats = [...new Set(L.map((c) => P(c.producto).categoria))]
    return `<div class="top"><h1>${tienda === 'feria' ? 'Feria' : 'Supermercado'}</h1><span class="m">${L.length ? `${L.length - falta.length} de ${L.length} · ${tienda === 'feria' ? 'Papá' : 'Isi'}` : ''}</span></div>
    ${L.length ? barra('compras', L.length - falta.length, L.length) : ''}
    <div class="chips">${v.map((x) => `<button data-a="viaje" data-v="${x.k}" aria-pressed="${x.k === viaje}"><b>${x.tienda === 'feria' ? 'Feria' : 'Súper'} ${corta(x.fecha).slice(4)}</b>${x.falta ? 'Faltan ' + x.falta : 'Listo'}</button>`).join('')}</div>
    ${puede.comprar(tienda) || !fecha ? '' : `<p class="m">Puedes agregar productos. ${tienda === 'feria' ? 'Papá' : 'Isi'} los marca al comprar.</p>`}
    <div class="fila">${puede.agregar() ? '<button class="b s" data-a="agregar">Agregar</button>' : ''}${falta.length && soy('Isi') ? `<a class="b s" target="_blank" rel="noopener" href="${h(wa(textoLista(fecha, tienda, falta)))}">WhatsApp</a>` : ''}</div>
    ${cats.map((k) => `<h2>${h(k)}</h2><div class="grid">${L.filter((c) => P(c.producto).categoria === k).map((c) => { const p = P(c.producto); return `<article class="prod ${c.comprado ? 'si' : ''}"><${puede.comprar(tienda) ? `button data-a="comprar" data-v="${c.id}" aria-pressed="${!!c.comprado}"` : 'div'} class="marcar">${img(p)}${puede.comprar(tienda) || c.comprado ? `<span class="tic">${TIC}</span>` : ''}<b>${h(p.nombre)}</b>${p.marca ? `<small>${h(p.marca)}</small>` : ''}<small>${h(c.cantidad)}</small>${c.comprado ? `<small class="ok">Comprado ${corta(c.comprado)}</small>` : c.nota ? `<small>${h(c.nota)}</small>` : ''}</${puede.comprar(tienda) ? 'button' : 'div'}>${puede.editar() ? `<button class="edit" data-a="editar" data-v="${c.id}" aria-label="Editar ${h(p.nombre)}">${p.marca && p.foto ? 'Editar' : 'Marca y foto'}</button>` : ''}</article>` }).join('')}</div>`).join('') || '<div class="card"><p>No hay productos en esta lista.</p></div>'}`
  },
  fotos() {
    return `<h1>Fotos</h1>${segFeed('fotos')}<button class="b" data-a="nuevaFoto">${ico('<path d="M4 8.500h3.500L9 6h6l1.500 2.500H20a1 1 0 0 1 1 1V18a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18V9.500a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.500"/>')}Compartir mi comida</button>
    ${S.comidas.map((c) => { const L = comentariosDe(c.id), q = per(c.persona).nombre; return `<article class="card post" id="post-${c.id}"><header>${cara(q)}<div><b>${h(q)}</b><small>${cuando(c.creado)}</small></div>${c.persona === S.yo.id ? `<button class="edit" data-a="borraFoto" data-v="${c.id}">Borrar</button>` : ''}</header>${imagen(c.url, nombreFoto(c), 'post-i')}<div>${c.plato ? `<h2>${h(c.plato)}</h2>` : ''}${L.slice(-3).map(coment).join('')}<button class="edit" data-a="comentar" data-v="${c.id}">${L.length > 3 ? `Ver los ${L.length} comentarios` : 'Comentar'}</button></div></article>` }).join('') || '<div class="card"><b>Todavía no hay fotos</b><small>Sube la primera y les llega un aviso a los demás.</small></div>'}`
  },
  recetario(id) {
    const r = id && recetasTodas().find((x) => x.id === id)
    if (!r) return `<h1>Recetario</h1>${segFeed('recetario')}<button class="b" data-a="nuevaReceta" data-v="">Subir una receta</button>
    <input type="search" name="buscaR" data-b="buscaR" placeholder="Buscar receta o ingrediente" aria-label="Buscar receta o ingrediente" value="${h(buscaR)}" autocomplete="off">
    ${segm('filtroR', [['todas', 'Todas'], ['ab', 'AB'], ['nuestras', 'Nuestras'], ['snacks', 'Snacks'], ['menu', 'Menú']], filtroR)}
    <div class="recs" id="recs">${tarjetas()}</div>`
    const k = 'rec' + r.id
    return `<a class="volver" href="#${r.snack && vistas().some((x) => x[0] === 'cocina') ? 'cocina' : 'recetario'}">‹ ${r.snack && vistas().some((x) => x[0] === 'cocina') ? 'Cocina' : 'Recetario'}</a>
    <article class="card plato recg">${r.persona ? r.url ? imagen(r.url, r.nombre, 'grande') : '' : figura(r)}<div><h1>${h(r.nombre)}</h1><div class="autor">${r.persona ? `${cara(per(r.persona).nombre)}<span>Receta de <b>${h(per(r.persona).nombre)}</b></span>` : `<span>${r.snack ? r.de ? `Snack, de <b>${h(r.de)}</b>` : 'Snack' : r.ab ? `Receta de <b>${h(r.de)}</b>` : r.casa ? 'Receta de la casa' : 'Del menú de la casa'}</span>`}</div>${r.min || r.cuanto ? `<p class="m">${[r.tt || (r.min ? duracion(r.min) : ''), r.cuanto].filter(Boolean).map(h).join(' · ')}</p>` : ''}</div></article>
    ${r.nota ? `<div class="card"><b>${h(r.nota)}</b></div>` : ''}
    ${eligePorc(r, k)}
    ${r.i.length ? `<section><h2>Ingredientes</h2><div class="card lista">${listaIng(r.persona ? r.i.map((x) => x.replace(/\|/g, '/')) : r.i, k, conTm(r), factor(r, k))}</div></section>` : ''}
    ${r.pasos.length ? verPasos(r, k) : ''}
    ${r.tips?.length ? `<section><h2>Consejos</h2><div class="card"><ul class="tips">${r.tips.map((x) => `<li>${hn(x)}</li>`).join('')}</ul></div></section>` : ''}
    ${r.v ? video(r.v) : ''}
    ${r.persona === S.yo.id ? `<div class="fila"><button class="b s" data-a="nuevaReceta" data-v="${r.id.slice(1)}">Editar</button><button class="b r" data-a="borraReceta" data-v="${r.id.slice(1)}">Borrar</button></div>` : ''}`
  },
  ajustes() {
    const mio = colorDe(S.yo.nombre), L = propios()
    return `<a class="volver" href="#inicio">‹ Inicio</a><h1>Ajustes</h1>
    <section><h2>Tu color</h2><div class="card colores">${COLORES.map((x) => `<button data-a="color" data-v="${x[1]}" aria-pressed="${x[1] === mio}"><i style="background:${x[1]};--on:${encima(x[1])}">${TIC}</i>${x[0]}</button>`).join('')}</div></section>
    <section><h2>Tus avisos</h2><div class="card avi"><div><b>${avisosOn ? 'Activados en este celular' : 'Apagados en este celular'}</b><small>${avisosOn ? 'Mándate uno para ver que llega.' : 'Actívalos para que te lleguen.'}</small></div><button class="edit" data-a="${avisosOn ? 'probar' : 'avisos'}">${avisosOn ? 'Probar' : 'Activar'}</button></div></section>
    <section><h2>Hábitos de todos</h2><div class="card lista">${HAB.map((x) => `<div class="aj"><i style="background:${x[3]};color:${x[4]}">${ico(x[5])}</i><b>${x[1]}</b></div>`).join('')}</div></section>
    <section><h2>Tus hábitos</h2><p class="m">Estos los ves solo tú.</p>${L.length ? `<div class="card lista">${L.map((x) => `<div class="aj"><i style="background:${x[3]};color:${x[4]}">${ico(x[5])}</i><b>${h(x[1])}</b><button class="edit" data-a="editaHabito" data-v="${x[0].slice(1)}" aria-label="Editar ${h(x[1])}">Editar</button></div>`).join('')}</div>` : ''}<button class="b s" data-a="editaHabito" data-v="">Agregar hábito</button></section>`
  },
  habitos() {
    const si = (p, f, k) => S.habitos.some((x) => x.persona === p && x.fecha === f && x.habito === k)
    const [a, z] = rango(), DD = []; for (let f = a; f <= z; f = mas(f, 1)) DD.push(f)
    const t = modo === 'semana' ? (a === domingo(hoy()) ? 'Esta semana' : `${corta(a).slice(4)} al ${corta(z).slice(4)}`) : `${ML[F(a).getMonth()]} ${F(a).getFullYear()}`.replace(/^./, (c) => c.toUpperCase())
    const cel = (p, f, x) => `<i style="${si(p, f, x[0]) ? 'background:' + x[3] : ''}"></i>`
    return `<div class="top"><h1>Hábitos</h1><span class="m">${h(S.yo.nombre)} · hoy</span></div>
    ${toggles()}
    <button class="mas" data-a="editaHabito" data-v="">+ Agregar un hábito tuyo</button>
    ${rachas()}
    ${segm('modo', [['semana', 'Semana'], ['mes', 'Mes']], modo)}
    <div class="pag"><button data-a="corre" data-v="-1" aria-label="Anterior">‹</button><h2>${t}</h2><button data-a="corre" data-v="1" aria-label="Siguiente" ${z >= hoy() ? 'disabled' : ''}>›</button></div>
    ${modo === 'semana' ? `<div class="ley">${habDe(S.yo.id).map((x) => `<span><i style="background:${x[3]}"></i>${h(x[2])}</span>`).join('')}</div>` : ''}
    ${S.personas.map((p) => { const HAB = habDe(p.id), n = (k) => DD.filter((f) => si(p.id, f, k)).length; const tot = HAB.reduce((s, x) => s + n(x[0]), 0)
      return modo === 'semana' ? `<section class="card per"><div><b>${h(p.nombre)}</b><span class="m">${plural(tot, 'marca', 'marcas')}</span></div><div class="dias" role="img" aria-label="${HAB.map((x) => `${h(x[2])} ${plural(n(x[0]), 'día', 'días')}`).join(', ')}">${DD.map((f) => `<div class="${f === hoy() ? 'hoy' : ''}">${HAB.map((x) => cel(p.id, f, x)).join('')}${dow(f)[0]}</div>`).join('')}</div></section>`
        : `<section class="card"><b style="font-size:18px">${h(p.nombre)}</b>${HAB.map((x) => `<div class="mesh ${HAB.length > 3 ? 'lg' : ''}"><span>${h(x[2])}</span><span class="tira" aria-hidden="true">${DD.map((f) => cel(p.id, f, x)).join('')}</span><span>${plural(n(x[0]), 'día', 'días')}</span></div>`).join('')}</section>` }).join('')}`
  }
}
// Tarjeta grande del día: dibujo, quién, cuánto rato y avance
const hero = (d, q, ir) => {
  const L = mias(d, q), n = listas(d, q), yo = q === S.yo.nombre, fin = n === L.length, e = ir ? 'a' : 'div'
  return `<${e} class="hero ${fin ? 'fin2' : ''}" ${ir ? `href="#cocina-${d.fecha}"` : ''}><div class="pinta">${platoDe(nombreDia(d, q))}${humo}</div><div class="txt"><small>${ir ? `${h(d.hora)} · ${duracion(minutos(d, q))}` : `${dow(d.fecha)} ${F(d.fecha).getDate()} · ${yo ? 'cocinas tú' : 'cocina ' + h(q)} · ${duracion(minutos(d, q))}`}</small><h2>${h(titulo(d))}</h2>${ir ? `<p>${h(lista(L.map((t) => t.n.toLowerCase())).replace(/^./, (c) => c.toUpperCase()))}</p>` : ''}<div class="av">${barra(`${d.fecha}${q}`, n, L.length)}<span>${fin ? 'Todo listo' : `${n} de ${L.length}`}</span></div>${ir ? `<span class="b">${fin ? 'Ver' : n ? 'Seguir cocinando' : 'Empezar'}</span>` : ''}</div></${e}>`
}
const otras = (d) => (d.movible && d.fecha >= hoy() ? S.dias.filter((x) => x.movible && x.fecha !== d.fecha && x.fecha >= hoy() && domingo(x.fecha) === domingo(d.fecha)) : [])
const viajes = () => { const m = {}; S.compras.forEach((c) => { const k = `${c.fecha}|${c.tienda}`; m[k] ??= { k, fecha: c.fecha, tienda: c.tienda, falta: 0 }; if (!c.comprado) m[k].falta++ }); return Object.values(m).filter((x) => x.fecha >= mas(hoy(), -14) && (x.tienda === 'feria' || !soy('Papá'))).sort((a, b) => a.k.localeCompare(b.k)) }
const elegirViaje = (v) => { const t = soy('Papá') ? 'feria' : 'super', q = v.filter((x) => x.falta); return (q.find((x) => x.tienda === t && x.fecha >= mas(hoy(), -1)) || q.find((x) => x.fecha >= hoy()) || q[0] || v[v.length - 1])?.k || null }
const rango = () => { if (modo === 'semana') { const a = domingo(corre); return [a, mas(a, 6)] } const d = F(corre); return [iso(new Date(d.getFullYear(), d.getMonth(), 1)), iso(new Date(d.getFullYear(), d.getMonth() + 1, 0))] }
const textoLista = (f, t, L) => `*${t === 'feria' ? 'Feria' : 'Supermercado'} ${corta(f)}*\n` + L.map((c) => { const p = P(c.producto); return `- ${p.nombre}${p.marca ? ` (${p.marca})` : ''}: ${c.cantidad}` }).join('\n')
// Ensaladas de una semana con su fecha. En feriado se adelantan al día anterior.
const ensaladas = (w) => { const G = {}, np = S.dias.find((x) => domingo(x.fecha) === w)?.personas || 3; S.ensaladas.filter((e) => (e.personas || 3) === np).forEach((e) => { let d = S.dias.find((x) => domingo(x.fecha) === w && dow(x.fecha) === e.dia); if (d?.feriado) d = D(mas(d.fecha, -1)) || d; if (d) (G[d.fecha] ??= []).push(e) }); return Object.entries(G).sort((a, b) => a[0].localeCompare(b[0])) }
const REGLA = 'Lavar, picar, escurrir y guardar en potes tapados. Sin sal, limón, aceite ni palta.'
const textoEnsaladas = (w) => '*Ensaladas de la semana*\n' + ensaladas(w).map(([f, L]) => `\n*${dow(f)} ${F(f).getDate()}*\n` + L.map((e) => `- ${e.nombre}: ${e.cantidades}. Guardar: ${e.guardar.toLowerCase()}.`).join('\n')).join('\n') + '\n\n' + REGLA
const textoSemana = (w) => '*Menú de la semana*\n' + S.dias.filter((d) => domingo(d.fecha) === w).map((d) => `\n*${dow(d.fecha)} ${F(d.fecha).getDate()}*\n` + (libre(d.cena) ? 'Libre' : `Almuerzo: ${d.almuerzo}${d.alm_balti ? ` (Balti, ${d.alm_balti.toLowerCase()})` : ''}${d.ens_alm ? `. ${enTxt(d.ens_alm)}` : ''}\nCena: ${d.cena}${d.cena_alt ? ' o tostadas' : ''}${d.ens_cena ? `. ${enTxt(d.ens_cena)}` : ''} (${quienCocina(d).toLowerCase().replace(/isi|balti/g, (c) => c[0].toUpperCase() + c.slice(1))})`)).join('\n')
const hojaEns = (w) => `<div class="hens">${ensaladas(w).map(([f, L]) => `<div style="--c:${L.length}"><h3>${dow(f)} ${F(f).getDate()}</h3><div>${L.map((e) => `<p><b>${h(e.nombre)}</b>${h(e.cantidades)}. <i>${h(e.guardar)}.</i></p>`).join('')}</div></div>`).join('')}</div><p class="regla">${REGLA}</p>`
const enCorta = (e) => enTxt(e).replace(' con cebolla', '').replace('tomate cherry', 'cherry')
const corto = (t) => t.replace(/(Alb[óo]ndigas|Hamburguesas?|rellenos) de pavo/i, '$1').replace('rellenos y choclo', 'rellenos con choclo').replace('choclo con arroz', 'choclo y arroz').replace('zapallo italiano, champiñones', 'verduras')
const ini = (t) => t.replace(/^./, (c) => c.toUpperCase())
const deFreezer = (f) => ini(lista(sacar(f).map((x) => corto(x.x).replace(' con arroz', '').replace('carne molida de', 'carne de'))).replace('pechuga de pavo y pechuga de pollo', 'pechugas de pavo y pollo'))
// Hojas tamaño carta, horizontales: una columna por día
const hojaSemana = (w) => {
  const L = S.dias.filter((d) => domingo(d.fecha) === w), n = numSem(w)
  const plato = (x, e, alt = '') => `<b>${h(corto(x))}</b>${e ? `<em>${h(ini(enCorta(e)))}${/^Junta/.test(e.x) ? '. La arma Papá' : ''}</em>` : ''}${alt}`
  const fila = (t, k, fn) => `<tr class="${k}"><th>${t}</th>${L.map((d) => `<td>${fn(d)}</td>`).join('')}</tr>`, nada = '<span class="nada">–</span>'
  return `<article class="hs"><header><h1>Semana ${n}</h1><p>${tramoLargo(L)}</p></header><table class="sem"><thead><tr><td></td>${L.map((d) => `<th>${dow(d.fecha)}<b>${F(d.fecha).getDate()}</b></th>`).join('')}</tr></thead><tbody>
  ${fila('Almuerzo', 'com', (d) => (libre(d.almuerzo) ? '<span class="nada">Libre</span>' : plato(d.almuerzo, d.ens_alm, d.alm_balti ? `<small>Balti: ${h(corto(d.alm_balti).toLowerCase())}</small>` : '')))}
  ${fila('Cena', 'com', (d) => (libre(d.cena) ? '<span class="nada">Libre</span>' : plato(d.cena, d.ens_cena, d.cena_alt ? '<small>O tostadas</small>' : '')))}
  ${fila('Cocina', 'coc', (d) => (libre(d.cena) ? nada : h(wraps(d) ? /^Hamb/.test(R(d.receta)?.nombre) ? 'Isi, hamburguesas y arroz' : 'Isi, solo arroz' : d.cocina || 'Solo calentar')))}
  ${fila('Sacar del freezer', 'fre', (d) => h(deFreezer(d.fecha)) || nada)}
  </tbody></table><section><h2>Ensaladas para dejar listas</h2>${hojaEns(w)}</section></article>`
}
const tramoLargo = (L) => { const f = (d) => `${F(d.fecha).getDate()} de ${ML[F(d.fecha).getMonth()]}`; return `${f(L[0])} al ${f(L[L.length - 1])}` }
const textoMes = () => '*Menú del mes*' + diasMes(semana).map((d) => `${F(d.fecha).getDay() ? '' : '\n'}\n${dow(d.fecha).slice(0, 3)} ${F(d.fecha).getDate()}: ${libre(d.cena) ? 'libre' : `${d.alm_corto} / ${d.cena_corto}`}`).join('')
const hojaMes = () => { const T = diasMes(semana), W = []; T.forEach((d, i) => (W[Math.floor(i / 7)] ??= []).push(d)); return `<article class="hs"><header><h1>Menú del mes</h1><p>${tramoLargo(T)}</p></header><table class="mes ${W.length > 4 ? 'cinco' : ''}" style="--f:${W.length}"><thead><tr>${DL.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${W.map((L) => `<tr>${L.map((d) => `<td><strong>${F(d.fecha).getDate()}</strong>${libre(d.cena) ? '<span class="nada">Libre</span>' : `<p><i>Almuerzo</i>${h(d.alm_corto)}</p><p><i>Cena</i>${h(d.cena_corto)}</p>`}</td>`).join('')}</tr>`).join('')}</tbody></table></article>` }
const ultima = (id) => S.compras.filter((c) => c.producto === id && c.comprado).map((c) => c.comprado).sort().pop()
const hace = (f) => { const n = Math.round((F(hoy()) - F(f)) / 864e5); return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días` }

const NAV = { recetario: '<path d="M6 3.500h11.500a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.500a2 2 0 0 1-2-2V5a1.500 1.500 0 0 1 1.500-1.500zM4.500 18.500a2 2 0 0 1 2-2h12M9 7v2.500a1.500 1.500 0 0 0 3 0V7M10.500 11v2.500M15 7v6.500"/>', ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.300"/><circle cx="9" cy="17" r="2.300"/>', fotos: '<path d="M4 8.500h3.500L9 6h6l1.500 2.500H20a1 1 0 0 1 1 1V18a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18V9.500a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.500"/>', inicio: '<path d="M4 11l8-7 8 7v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19zM10 20v-6h4v6"/>', menu: '<rect x="4" y="5" width="16" height="15.500" rx="3"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>', cocina: '<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M8 7h8M12 7V4.500"/>', compras: '<path d="M4 9.500h16l-1.600 9a2 2 0 0 1-2 1.500H7.600a2 2 0 0 1-2-1.500zM8 9.500L11 4M16 9.500L13 4M10 13v3.500M14 13v3.500"/>', habitos: '<path d="M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>' }
const quieto = matchMedia('(prefers-reduced-motion:reduce)')
let antes = '', actAntes = '', navDe = ''
const valores = new Map()
// Barras y selectores parten de su valor anterior y se deslizan al nuevo
function deslizar() { const L = main.querySelectorAll('[data-mv]'); L.forEach((e) => { e.style.setProperty('--v', valores.get(e.dataset.mv) ?? (e.classList.contains('seg') ? e.dataset.val : 0)) }); void main.offsetWidth; L.forEach((e) => { e.classList.add('mueve'); e.style.setProperty('--v', e.dataset.val); valores.set(e.dataset.mv, e.dataset.val) }) }
function fiesta(x, y, n = 18) {
  if (quieto.matches) return
  for (let i = 0; i < n; i++) { const e = document.createElement('i'), a = (i / n) * 6.283 + Math.random() * 0.4, r = 50 + Math.random() * 70; e.className = 'papel'; e.style.cssText = `left:${x}px;top:${y}px;background:${[colorDe(S?.yo.nombre), '#17181C', '#73767F', '#C9CCD3', colorDe(S?.yo.nombre)][i % 5]}`; document.body.append(e); e.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${a * 90}deg)`, opacity: 1, offset: 0.55, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.1}px,${Math.sin(a) * r + 70}px) rotate(${a * 200}deg) scale(.7)`, opacity: 0 }], { duration: 950, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => e.remove() }
}
function pinta() {
  if (!S) return
  if (ultimoHoy !== hoy()) { if (corre === ultimoHoy) corre = hoy(); ultimoHoy = hoy() }
  const v = location.hash.slice(1) || 'inicio', [k0, ...res] = v.split('-'), padre = { dia: 'menu', receta: 'cocina', recetario: 'fotos' }, hay = (x) => vistas().some((y) => y[0] === x), k = Object.hasOwn(V, k0) && (['ajustes', 'recetario'].includes(k0) || hay(padre[k0] || k0)) ? k0 : 'inicio', act = hay(k) ? k : k === 'ajustes' ? 'inicio' : padre[k] || k
  const cx = $('.chips')?.scrollLeft, foco = main.contains(document.activeElement) && document.activeElement.dataset, mismo = antes.split('-')[0] === 'cocina' && k === 'cocina'
  main.innerHTML = V[k](res.join('-')); tema(S.yo.nombre); main.className = ''
  const c = $('.chips'); if (c) { if (cx != null && antes === v) c.scrollLeft = cx; else { const s = $('[aria-pressed=true]', c); if (s) c.scrollLeft = s.offsetLeft - 20 } }
  if (navDe !== S.yo.nombre) { navDe = S.yo.nombre; $('div', nav).innerHTML = vistas().map((x) => `<a href="#${x[0]}" ${x[0] === 'fotos' ? 'class="centro"' : ''}>${ico(NAV[x[0]])}${x[1]}</a>`).join('') }
  nav.hidden = false; nav.querySelectorAll('a').forEach((a) => (a.hash === '#' + act ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')))
  if (antes !== v) { void main.offsetWidth; const L = vistas().map((x) => x[0]), hija = (x) => ['dia', 'receta'].includes(x.split('-')[0]) || /^recetario-/.test(x), lado = hija(v) !== hija(antes) ? (hija(v) ? 1 : -1) : Math.sign(L.indexOf(act) - L.indexOf(actAntes)); main.style.setProperty('--dx', `${lado * 26}px`); main.style.setProperty('--dy', lado ? '0px' : '14px'); main.className = mismo ? 'cambia' : 'entra'; if (!mismo) scrollTo(0, 0); if (k === 'fotos' && res[0]) $(`#post-${CSS.escape(res[0])}`)?.scrollIntoView() }
  else if (foco && foco.b) { const e = $(`[name=${foco.b}]`, main); if (e) { e.focus({ preventScroll: true }); e.setSelectionRange?.(e.value.length, e.value.length) } }
  else if (foco?.a) main.querySelector(`[data-a="${foco.a}"][data-v="${CSS.escape(foco.v ?? '')}"]`)?.focus({ preventScroll: true })
  deslizar()
  if (tocado) { main.querySelectorAll(`[data-v="${CSS.escape(tocado)}"][aria-pressed=true]`).forEach((e) => e.classList.add('pop')); tocado = null }
  antes = v; actAntes = act
}
// Al llegar a una meta: la llama crece y se cuentan los días
const celebrados = new Set()
function logro(k, n) {
  const x = S && habDe(S.yo.id).find((y) => y[0] === k); if (!x || dlg.open || celebrados.has(k + n + hoy())) return
  celebrados.add(k + n + hoy())
  abrir('', `<div class="logro">${LLAMA}<strong>${n}</strong><h2>${n} días seguidos</h2><p>${h(x[2])}. ${n < 7 ? 'Vas muy bien.' : n < 30 ? 'Ya es costumbre.' : 'Qué constancia.'} La próxima meta son ${METAS.find((m) => m > n) || n + 100}.</p><button class="b" data-a="cerrar">Seguir</button></div>`)
  const s = $('.logro strong'); if (!quieto.matches) { const t0 = performance.now(), paso = (t) => { const p = Math.min(1, (t - t0) / 700); s.textContent = Math.max(1, Math.round(n * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(paso) }; requestAnimationFrame(paso) }
  fiesta(innerWidth / 2, innerHeight * 0.45, 34)
}
const esqueleto = () => { main.className = ''; main.innerHTML = '<div class="esq" style="height:58px;width:62%"></div><div class="esq" style="height:260px"></div><div class="esq" style="height:112px"></div><div class="esq" style="height:112px"></div><p class="oculto" role="status">Cargando</p>' }
async function cargar(todo) {
  if (todo || !S) S = { ...(await datos.todo()), habitos: S?.habitos || [], rachas: S?.rachas || [] }
  const [a, z] = rango(), i = a < domingo(hoy()) ? a : domingo(hoy()), f = z > hoy() ? z : hoy()
  const [H, r] = await Promise.all([datos.habitos(i, f), datos.rachas(hoy()).catch(() => [])]); S.habitos = H; S.rachas = r; habRango = a + z; pinta()
}

const cierraYa = HTMLDialogElement.prototype.close.bind(dlg)
let saliendo; dlg.close = () => { if (!dlg.open || saliendo) return; if (quieto.matches) return cierraYa(); dlg.classList.add('sale'); saliendo = setTimeout(() => { saliendo = 0; dlg.classList.remove('sale'); cierraYa() }, 190) }
const abrir = (t, x) => { clearTimeout(saliendo); saliendo = 0; dlg.classList.remove('sale'); dlg.innerHTML = `<div><div class="top" style="align-items:center"><h2>${t}</h2><button class="cerrar" data-a="cerrar" aria-label="Cerrar">×</button></div>${x}</div>`; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0 }
const campo = (n, t, v = '', x = '') => `<label>${t}<input name="${n}" value="${h(v)}" ${x}></label>`
function buscar(q = '') {
  const tienda = viaje?.split('|')[1] || 'super', f = $('[name=para]', dlg)?.value, nn = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  $('#res').innerHTML = S.productos.filter((p) => nn(p.nombre + ' ' + p.marca).includes(nn(q)) && (q || p.tienda === tienda)).sort((a, b) => a.nombre.localeCompare(b.nombre)).map((p) => {
    const u = ultima(p.id), ya = S.compras.some((c) => c.producto === p.id && !c.comprado && c.fecha === f && c.tienda === tienda), rec = u && F(hoy()) - F(u) < 14 * 864e5
    return `<button class="item" data-a="${rec ? 'confirmar' : 'poner'}" data-v="${p.id}" ${ya ? 'disabled' : ''}>${img(p)}<div><b>${h(p.nombre)}</b><small class="${rec ? 'al' : ''}">${ya ? 'Ya está en esta lista' : u ? 'Comprado ' + hace(u) : h(p.marca || p.categoria)}</small></div><span class="edit" style="display:grid;place-items:center">${ya ? '' : 'Agregar'}</span></button>`
  }).join('') || '<p class="m" style="padding:12px 0">No está en el catálogo. Créalo con el botón de abajo.</p>'
}
async function achicar(file, lado = 700, q = 0.82) {
  const b = await createImageBitmap(file), k = Math.min(1, lado / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(b, 0, 0, c.width, c.height)
  return new Promise((ok, no) => c.toBlob((x) => (x ? ok(x) : no(new Error('foto'))), 'image/jpeg', q))
}
const poner = (id, cant) => { const [fv, tienda] = (viaje || `${hoy()}|super`).split('|'), fecha = $('[name=para]', dlg)?.value || fv; viaje = `${fecha}|${tienda}`; dlg.close(); const ult = S.compras.filter((c) => c.producto === id).pop(); return guardar(null, async () => { S.compras.push(await datos.agrega('compras', { producto: id, fecha, tienda, cantidad: cant ?? ult?.cantidad ?? '1' })); pinta() }, 'Agregado a la lista') }

const A = {
  semana: (v) => { semana = v; pinta() }, plano: (v) => { plano = v; pinta() }, parte: (v) => { parte = v; pinta() },
  hecho: (k) => { const x = { clave: k, fecha: k.split('|')[0], por: S.yo.nombre }, on = !hecho(k); tocado = k; const p = guardar(() => (S.hechos = on ? [...S.hechos, x] : S.hechos.filter((y) => y.clave !== k)), () => datos.hecho(x, on)); if (on) celebra(k); return p },
  visto: (k, b) => { const on = !vistos.has(k); on ? vistos.add(k) : vistos.delete(k); b.setAttribute('aria-pressed', on); b.classList.toggle('pop', on) },
  termine: (k) => { const on = !hecho(k), f = k.split('|')[0]; A.hecho(k); if (!on) return; const d = D(f), t = R(d.receta).tandas.find((x) => x.id === k.split('|')[2]), L = mias(d, t.q || d.cocina), s = L.find((x) => !hecho(`${f}|c|${x.id}`)); avisar(s ? `Listo. Sigue: ${s.n}` : 'Terminaste de cocinar'); setTimeout(() => { if (location.hash.startsWith(`#receta-${f}-${t.id}`)) location.hash = s ? `receta-${f}-${s.id}` : `cocina-${f}` }, quieto.matches ? 0 : 750) },
  viaje: (v) => { viaje = v; pinta() }, tm: (v) => { tm = !!v; pinta() },
  quien: async (v) => { if (datos.demo && v) { datos.persona(v); location.hash = 'inicio'; await inicio() } else entrar(v) },
  cerrar: () => dlg.close(), salir: async () => { await datos.salir().catch(() => {}); S = null; antes = ''; try { localStorage.removeItem('quien') } catch {} entrar() },
  modo: (v) => { modo = v; corre = hoy(); cargar() }, corre: (v) => { const d = F(corre); if (modo === 'semana') corre = mas(corre, 7 * v); else corre = iso(new Date(d.getFullYear(), d.getMonth() + +v, 1)); if (corre > hoy()) corre = hoy(); cargar().catch(() => avisar('Sin conexión')) },
  habito: (k) => { const x = { persona: S.yo.id, fecha: hoy(), habito: k }, i = S.habitos.findIndex((y) => y.persona === x.persona && y.fecha === x.fecha && y.habito === k), on = i < 0; tocado = k; const antes_ = racha(k).n; if (on && METAS.includes(antes_ + 1)) setTimeout(() => logro(k, antes_ + 1), 450); else if (on && habDe(S.yo.id).every((y) => y[0] === k || S.habitos.some((z) => z.persona === x.persona && z.fecha === x.fecha && z.habito === y[0]))) fiesta(innerWidth / 2, innerHeight * 0.45, 30); guardar(() => (on ? S.habitos.push(x) : S.habitos.splice(i, 1)), () => datos.habito(x, on)) },
  comprar: (v) => { const c = S.compras.find((x) => x.id == v), n = c.comprado ? { comprado: null, por: null } : { comprado: hoy(), por: S.yo.nombre }; tocado = v; guardar(() => Object.assign(c, n), () => datos.cambia('compras', c.id, n)) },
  cambiar: (v) => { const d = D(v); abrir(`Cambiar la cena del ${dow(v).toLowerCase()}`, `<p class="m">${h(d.cena)}. ¿Por cuál la cambias?</p><div class="lista">${otras(d).map((o) => `<button class="item" data-a="swap" data-v="${v}|${o.fecha}"><div></div><div><b>${h(o.cena)}</b><small>${corta(o.fecha)} · ${o.minutos} min · cocina ${h(o.cocina)}</small></div></button>`).join('')}</div><p class="m">Quien cocina cada plato se cambia junto con él. El aviso para sacar del freezer se ajusta solo.</p>`) },
  swap: (v) => { const [a, b] = v.split('|'), x = D(a), y = D(b); dlg.close(); guardar(() => { for (const k of ['cena', 'cena_corto', 'cena_alt', 'cena_kcal', 'cena_prot', 'receta', 'minutos', 'cocina', 'baja']) [x[k], y[k]] = [y[k], x[k]] }, () => datos.cenas(a, b), 'Cenas cambiadas') },
  editar: (v) => { const c = S.compras.find((x) => x.id == v), p = P(c.producto); abrir(h(p.nombre), `<form data-f="editar" data-v="${c.id}" style="display:grid;gap:14px"><div style="display:grid;place-items:center">${img(p)}</div>${campo('marca', 'Marca', p.marca, 'placeholder="La que compran en la casa"')}${campo('cantidad', 'Cantidad', c.cantidad)}${campo('nota', 'Nota', c.nota)}<label>Foto de referencia<input type="file" name="foto" accept="image/*"></label><button class="b">Guardar</button><button type="button" class="b r" data-a="quitar" data-v="${c.id}">Quitar de esta lista</button></form>`) },
  quitar: (v) => { dlg.close(); guardar(() => (S.compras = S.compras.filter((x) => x.id != v)), () => datos.borra('compras', +v), 'Quitado de la lista') },
  agregar: () => { const f = viaje?.split('|')[0]; abrir('Agregar a la lista', `${campo('para', 'Para el día', f && f >= hoy() ? f : hoy(), 'type="date" required')}${campo('q', 'Buscar', '', 'type="search" placeholder="Huevos, salmón..." autocomplete="off"')}<div id="res" class="lista"></div><button class="b s" data-a="crear">Crear producto nuevo</button>`); buscar() },
  confirmar: (v) => { const p = P(+v), f = $('[name=para]', dlg).value; abrir('Lo compraron hace poco', `<p>${h(p.nombre)}: comprado ${hace(ultima(+v))}. ¿Lo agrego igual?</p><input type="hidden" name="para" value="${h(f)}"><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="poner" data-v="${v}">Agregar igual</button></div>`) },
  poner: (v) => poner(+v),
  crear: () => { const f = $('[name=para]', dlg).value, q = $('[name=q]', dlg).value; abrir('Producto nuevo', `<form data-f="crear" style="display:grid;gap:14px"><input type="hidden" name="para" value="${h(f)}">${campo('nombre', 'Producto', q, 'required')}${campo('marca', 'Marca')}${campo('cantidad', 'Cantidad', '1', 'required')}<label>Foto de referencia<input type="file" name="foto" accept="image/*"></label><button class="b">Crear y agregar</button></form>`) },
  color: (v) => { if (!valido(v)) return; guardar(() => { S.yo.color = v; const p = S.personas.find((x) => x.id === S.yo.id); if (p) p.color = v }, () => datos.color(v), 'Color guardado') },
  editaHabito: (v) => { const x = v && S.habitos_propios.find((y) => y.id == v), t = x ? tintaDe(x, S.habitos_propios.indexOf(x)) : TINTAS[S.habitos_propios.length % TINTAS.length]; abrir(x ? 'Editar hábito' : 'Agregar hábito', `<form data-f="habitoPropio" data-v="${v}" style="display:grid;gap:16px;--hc:${t};--ht:${encima(t)}">${campo('nombre', 'Nombre', x ? x.nombre : '', 'maxlength="24" required autocomplete="off" placeholder="Ej: leer"')}<fieldset class="iconos"><legend>Ícono</legend>${Object.keys(DIB).map((k) => `<label aria-label="${DIB[k][0]}"><input type="radio" name="icono" value="${k}" ${k === (x ? icoHab(x) : 'estrella') ? 'checked' : ''}><span>${ico(DIB[k][1])}</span></label>`).join('')}</fieldset><fieldset class="iconos tintas"><legend>Color del ícono</legend>${TINTAS.map((k, i) => `<label aria-label="Color ${i + 1}"><input type="radio" name="color" value="${k}" ${k === t ? 'checked' : ''}><span style="background:${k};--on:${encima(k)}">${TIC}</span></label>`).join('')}</fieldset><button class="b">Guardar</button>${x ? `<button type="button" class="b r" data-a="borraHabito" data-v="${v}">Borrar hábito</button>` : ''}</form>`) },
  borraHabito: (v) => { const x = S.habitos_propios.find((y) => y.id == v); abrir(`¿Borrar ${h(x.nombre)}?`, `<p>Se borran también los días que marcaste.</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siBorraHabito" data-v="${v}">Borrar</button></div>`) },
  siBorraHabito: (v) => { dlg.close(); guardar(() => { S.habitos_propios = S.habitos_propios.filter((x) => x.id != v); S.habitos = S.habitos.filter((x) => x.habito !== 'p' + v) }, () => datos.borra('habitos_propios', +v), 'Hábito borrado') },
  filtroR: (v) => { filtroR = v; pinta() },
  porc: (v) => { const [n, base, ...r] = v.split('~'), k = r.join('~'); +n === +base ? delete porc[k] : (porc[k] = +n); try { localStorage.porciones = JSON.stringify(Object.fromEntries(Object.entries(porc).slice(-60))) } catch {} pinta() },
  nuevaReceta: (v, bt) => {
    const r = v && S.recetario.find((x) => x.id == v); let b = {}; if (!r) try { b = JSON.parse(localStorage.borrador || '{}') } catch {}
    const d = r || b, sn = r ? r.snack : !!bt?.dataset.snack || filtroR === 'snacks', area = (n, t, p) => `<label>${t}<textarea name="${n}" rows="5" maxlength="5000" placeholder="${p}">${h(d[n] || '')}</textarea></label>`
    abrir(r ? 'Editar receta' : 'Subir una receta', `<form data-f="receta" data-v="${v}" style="display:grid;gap:14px">${campo('nombre', 'Nombre', d.nombre, 'maxlength="80" required autocomplete="off"')}<label class="sacar">Foto<span id="previa">${r?.url ? `<img src="${h(r.url)}" alt="Foto actual">` : 'Toca para sacar o elegir una foto'}</span><input type="file" name="foto" accept="image/*"></label><div class="fila">${campo('porciones', 'Porciones', d.porciones || '', 'type="number" min="1" max="50" inputmode="numeric"')}${campo('minutos', 'Minutos', d.minutos || '', 'type="number" min="1" max="1440" inputmode="numeric"')}</div>${area('ingredientes', 'Ingredientes, uno por línea', '3 huevos&#10;1 taza de harina')}${area('pasos', 'Pasos, uno por línea', 'Bate los huevos&#10;Mezcla con la harina')}<label class="sino"><input type="checkbox" name="snack" ${sn ? 'checked' : ''}><span>Es un snack</span></label><button class="b">Guardar</button></form>`)
  },
  borraReceta: (v) => abrir('¿Borrar esta receta?', `<p>Se borra para todos.</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siBorraReceta" data-v="${v}">Borrar</button></div>`),
  siBorraReceta: (v) => { const r = S.recetario.find((x) => x.id == v); dlg.close(); location.hash = 'recetario'; guardar(() => (S.recetario = S.recetario.filter((x) => x.id != v)), () => datos.borraReceta(r), 'Receta borrada') },
  nuevaFoto: () => abrir('Compartir mi comida', `<form data-f="comida" style="display:grid;gap:14px"><label class="sacar"><span id="previa">Toca para sacar o elegir una foto</span><input type="file" name="foto" accept="image/*" required></label>${campo('plato', '¿Qué es?', '', 'maxlength="80" placeholder="Ej: fajitas de pavo" autocomplete="off"')}<p class="m">La ven los que están en la app, y les llega un aviso.</p><button class="b">Compartir</button></form>`),
  comentar: (v) => { const c = S.comidas.find((x) => x.id == v); if (!c) return; abrir(h(nombreFoto(c)), `<div class="cms">${comentariosDe(c.id).map(coment).join('') || '<p class="m">Todavía no hay comentarios.</p>'}</div><form data-f="comentario" data-v="${c.id}" style="display:grid;gap:14px">${campo('texto', 'Tu comentario', '', 'maxlength="300" required autocomplete="off"')}<button class="b">Comentar</button></form>`) },
  borraFoto: (v) => abrir('¿Borrar esta foto?', `<p>Se borra para todos, con sus comentarios.</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siBorraFoto" data-v="${v}">Borrar</button></div>`),
  siBorraFoto: (v) => { const c = S.comidas.find((x) => x.id == v); dlg.close(); guardar(() => (S.comidas = S.comidas.filter((x) => x.id != v)), () => datos.borraComida(c), 'Foto borrada') },
  borraComentario: (v) => { if (dlg.open) dlg.close(); guardar(() => (S.comentarios = S.comentarios.filter((x) => x.id != v)), () => datos.borra('comentarios', +v), 'Comentario borrado') },
  imprimir: (v) => { $('.hoja').innerHTML = v === 'mes' ? hojaMes() : v === 'semana' ? hojaSemana(semana) : `<article class="hs solo"><header><h1>Ensaladas de la semana</h1></header><section>${hojaEns(semana)}</section></article>`; datos.demo ? avisar('En la web real se abre la impresora') : print() },
  probar: async () => { try { await datos.probar(); avisar('Enviado. Te llega en menos de un minuto') } catch (e) { console.error(e); avisar(porque(e)) } },
  avisos: async () => {
    if (datos.demo) return avisar('En la web real, aquí se activan los avisos')
    if (!('PushManager' in window)) return abrir('Primero, agrégala a tu inicio', '<ol style="margin:0;padding-left:22px;line-height:1.8"><li>Abre esta página en Safari.</li><li>Toca Compartir.</li><li>Toca "Agregar a inicio".</li><li>Ábrela desde el ícono nuevo y vuelve a tocar "Activar avisos".</li></ol><p class="m">Necesitas iOS 16.4 o más nuevo.</p>')
    try {
      if ((await Notification.requestPermission()) !== 'granted') return avisar('Los avisos quedaron bloqueados. Actívalos en Ajustes > Notificaciones.')
      const k = await datos.llave(); if (!k) return avisar('Los avisos aún no están instalados en Supabase.')
      const b = Uint8Array.from(atob(k.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)), sw = await navigator.serviceWorker.ready
      const s = (await sw.pushManager.getSubscription()) || (await sw.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b }))
      await datos.celular(s.toJSON()); avisosOn = true; pinta(); avisar('Avisos activados en este celular')
    } catch (e) { console.error(e); avisar('No se pudieron activar los avisos. Prueba de nuevo.') }
  }
}
// Papelitos cuando se completa todo lo del día
function celebra(k) { const [f, t, id] = k.split('|'), d = D(f); if (!d) return; if (t === 'c') { const x = R(d.receta).tandas.find((y) => y.id === id), q = x.q || d.cocina; if (d.cocina && listas(d, q) < mias(d, q).length) return } else if (tareas(f).some((x) => x.q === S.yo.nombre && (x.coc ? !x.fin : !hecho(x.k)))) return; fiesta(innerWidth / 2, innerHeight * 0.4, 30) }
const FORM = {
  receta: async (f, v) => {
    const n = { nombre: f.nombre.value.trim(), porciones: +f.porciones.value || null, minutos: +f.minutos.value || null, ingredientes: f.ingredientes.value.trim(), pasos: f.pasos.value.trim() }, a = f.foto.files[0], b = a && (await achicar(a, 1080, 0.76)), r = v && S.recetario.find((x) => x.id == v)
    if (!n.nombre) throw new Error('vacío')
    if (f.snack.checked || r?.snack) n.snack = f.snack.checked
    const x = await datos.guardaReceta(r, b, n); if (r) Object.assign(S.recetario.find((y) => y.id == v) || r, x); else { if (!S.recetario.some((y) => y.id === x.id)) S.recetario.unshift(x); try { localStorage.removeItem('borrador') } catch {} }
    location.hash = 'recetario-u' + x.id
  },
  habitoPropio: async (f, v) => { const n = { nombre: f.nombre.value.trim(), icono: f.icono.value, color: f.color.value }; if (!n.nombre) throw new Error('vacío'); if (v) { await datos.cambia('habitos_propios', +v, n); Object.assign(S.habitos_propios.find((x) => x.id == v), n) } else { const x = await datos.agrega('habitos_propios', n); if (!S.habitos_propios.some((y) => y.id === x.id)) S.habitos_propios.push(x) } },
  comida: async (f) => { const c = await datos.subeComida(await achicar(f.foto.files[0], 1080, 0.76), f.plato.value.trim()); if (!S.comidas.some((x) => x.id === c.id)) S.comidas.unshift(c); location.hash = 'fotos' },
  comentario: async (f, v) => { const c = await datos.agrega('comentarios', { comida: +v, texto: f.texto.value.trim() }); if (!S.comentarios.some((x) => x.id === c.id)) S.comentarios.push(c) },
  editar: async (f, v) => { const c = S.compras.find((x) => x.id == v), p = P(c.producto), n = { cantidad: f.cantidad.value.trim(), nota: f.nota.value.trim() }, m = { marca: f.marca.value.trim() }; await foto(f, m); await datos.cambia('productos', p.id, m); await datos.cambia('compras', c.id, n); Object.assign(p, m); Object.assign(c, n); await urls(m, p) },
  crear: async (f) => { const t = viaje?.split('|')[1] || 'super', n = { nombre: f.nombre.value.trim(), marca: f.marca.value.trim(), tienda: t, categoria: 'Otros' }; await foto(f, n); const p = await datos.agrega('productos', n); S.productos.push(p); await urls(n, p); await poner(p.id, f.cantidad.value.trim()) }
}
const foto = async (f, n) => { const a = f.foto.files[0]; if (a) n.foto = await datos.sube(await achicar(a)) }
const urls = async (n, p) => { if (n.foto) p.url = await datos.url(n.foto) }

document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.v, b); else if (e.target === dlg) dlg.close() })
document.addEventListener('input', (e) => { if (e.target.name === 'q') buscar(e.target.value); if (e.target.name === 'para' && $('#res')) buscar($('[name=q]', dlg).value) })
document.addEventListener('input', (e) => {
  const f = e.target.closest?.('[data-f=receta]')
  if (f && !f.dataset.v) try { localStorage.borrador = JSON.stringify(Object.fromEntries(['nombre', 'porciones', 'minutos', 'ingredientes', 'pasos'].map((k) => [k, f[k].value]))) } catch {}
  if (e.target.name === 'buscaR') { buscaR = e.target.value; $('#recs').innerHTML = tarjetas() }
  if (e.target.name === 'color') { e.target.form.style.setProperty('--hc', e.target.value); e.target.form.style.setProperty('--ht', encima(e.target.value)) }
})
document.addEventListener('change', (e) => { const a = e.target.name === 'foto' && $('#previa') && e.target.files[0]; if (a) { const u = URL.createObjectURL(a), i = new Image(); i.alt = 'Tu foto'; i.onload = () => URL.revokeObjectURL(u); i.src = u; $('#previa').replaceChildren(i) } })
document.addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target, b = $('.b', f); b.disabled = true
  if (f.dataset.f === 'entrar') { try { await datos.entrar(f.usuario.value, f.clave.value); try { localStorage.quien = f.usuario.value } catch {} history.replaceState(null, '', '#inicio'); antes = ''; await inicio() } catch (x) { console.error(x); $('.err').textContent = x.message === 'casa' ? 'Esta persona no está en la lista de la casa.' : /fetch|network/i.test(x.message) ? 'Sin conexión. Prueba de nuevo.' : /rate|429/i.test(x.message + x.status) ? 'Muchos intentos. Espera unos minutos.' : 'Esa no es tu clave. Prueba de nuevo.' } b.disabled = false; return }
  try { await FORM[f.dataset.f](f, f.dataset.v); dlg.close(); pinta(); avisar('Guardado') } catch (x) { console.error(x); b.disabled = false; $('.err', f)?.remove(); b.insertAdjacentHTML('beforebegin', `<p class="err">${porque(x)}</p>`) }
})
addEventListener('hashchange', pinta)
let espera; const refresca = () => { clearTimeout(espera); espera = setTimeout(() => S && cargar(true).catch(() => {}), 400) }
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresca() })

const previo = () => { try { return localStorage.quien } catch {} }
function entrar(q) {
  dlg.open && cierraYa(); nav.hidden = true; tema(q); main.className = 'entrar entra'
  main.innerHTML = q ? `<button class="volver" data-a="quien" data-v="">‹ No soy ${h(q)}</button><h1>Hola, ${h(q)}</h1><p class="m">Pon tu clave. Este celular la recuerda, así que es solo una vez.</p><form data-f="entrar" class="card" style="display:grid;gap:14px"><input type="text" name="usuario" autocomplete="username" value="${h(q)}" hidden><label>Tu clave<input type="password" name="clave" autocomplete="current-password" required></label><p class="err" role="alert"></p><button class="b">Entrar</button></form>`
    : `<h1>¿Quién eres?</h1><p class="m">La app se arma con lo que te toca a ti.</p><div class="quien">${datos.quienes.map((n) => `<button class="card" data-a="quien" data-v="${n}"><span style="background:${colorDe(n)};color:${encima(colorDe(n))}">${n[0]}</span><b>${n}</b></button>`).join('')}</div>`
  if (q) $('[name=clave]').focus()
}
async function inicio() {
  viaje = null; semana = null; parte = ''; vistos.clear(); valores.clear(); buscaR = ''; filtroR = 'todas'; S = null; nav.hidden = true; esqueleto(); await cargar(true); tm = S.yo.nombre !== 'Balti';  datos.alCambiar(refresca)
  if (datos.demo) avisosOn = false
  else { const s = 'serviceWorker' in navigator && 'PushManager' in window && (await Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(r, 2500))])); const u = s && (await s.pushManager.getSubscription()); if (u && Notification.permission === 'granted') { avisosOn = true; datos.celular(u.toJSON()).catch(() => (avisosOn = false)) } else avisosOn = false }
  pinta()
}
;(async () => {
  if (!datos.demo && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(console.error)
  if (!datos.listo) { main.className = 'entrar'; main.innerHTML = '<h1>Falta conectar la web</h1><p class="m">Completa config.js con los dos datos de Supabase.</p>'; return }
  try { if (await datos.sesion()) { tema(previo()); await inicio() } else entrar(previo()) } catch (e) { console.error(e); if (e.message === 'casa') { await datos.salir(); entrar() } else { main.innerHTML = '<h1>Sin conexión</h1><p class="m">No pude cargar los datos.</p><button class="b" onclick="location.reload()">Probar de nuevo</button>' } }
})()
}
