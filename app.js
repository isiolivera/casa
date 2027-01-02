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
const soy = (...n) => n.includes(S.yo.nombre), puede = { agregar: () => soy('Isi'), editar: () => soy('Isi'), comprar: (t) => soy('Isi') || (soy('Mauricio') && t === 'feria') }
// Todos parten en Fotos. Paula no ve la cocina ni el menú, y Mauricio ve el menú con sus calorías
const VISTAS = { Paula: ['fotos', 'recetario', 'habitos', 'guardado'], Mauricio: ['fotos', 'menu', 'habitos', 'guardado'], Cote: ['fotos', 'recetario', 'habitos', 'guardado'], Balti: ['inicio', 'menu', 'fotos', 'cocina', 'habitos'], Isi: ['inicio', 'ropa', 'cocina', 'fotos', 'compras', 'recetario', 'habitos'] }
const NOMBRES = { inicio: 'Hoy', menu: 'Menú', ropa: 'Ropa', cocina: 'Cocina', fotos: 'Fotos', recetario: 'Recetas', compras: 'Inventario', habitos: 'Hábitos', guardado: 'Guardado' }
const vistas = () => (VISTAS[S.yo.nombre] || VISTAS.Cote).map((k) => [k, NOMBRES[k]]), hayVista = (x) => vistas().some((y) => y[0] === x)
const cocina = () => soy('Isi', 'Balti') // los que cocinan y pueden cambiar comidas
const AB = 'Álvaro Barrientos'
const domingo = (s) => mas(s, -F(s).getDay())
const DL = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], ML = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const dow = (s) => DL[F(s).getDay()], corta = (s) => `${dow(s).slice(0, 3).toLowerCase()} ${F(s).getDate()} ${ML[F(s).getMonth()].slice(0, 3)}`
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`
const HAB = [['deporte', 'Hice deporte', 'Deporte', '', '', '<path d="M4 9v6M7 6.5v11M17 6.5v11M20 9v6M7 12h10"/>'], ['sano', 'Comí sano', 'Sano', '', '', '<path d="M12 8c-3-2.500-7-1-7 4 0 4.500 3 8.500 5 8.500 1 0 1.200-.500 2-.500s1 .500 2 .500c2 0 5-4 5-8.500 0-5-4-6.500-7-4zM12 8c0-2 1-4 3-4.500"/>'], ['agua', 'Tomé agua', 'Agua', '', '', '<path d="M12 3.500c3.500 4.200 6 7.200 6 10.500a6 6 0 0 1-12 0c0-3.300 2.500-6.300 6-10.500z"/>']]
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
  zapatilla: ["Zapatilla", '<path d="M3 16.500V9.500c2 1.500 4 1 5-1l5 4.500c2 1.500 4.500 1 6.500 2 1.200.600 1.500 1.500 1.500 3H4.500A1.500 1.500 0 0 1 3 16.500zM10.500 10.700l-1.500 1.500M12.800 12.700l-1.500 1.500"/>', /camin|corr|trot|paso/i],
  bici: ["Bicicleta", '<circle cx="6" cy="16" r="3.800"/><circle cx="18" cy="16" r="3.800"/><path d="M6 16l4-7h5.500L18 16M10 9l3 7H6M8.500 6.500h3M15.500 9l-1-3h2.500"/>', /bici/i],
  olas: ["Nadar", '<path d="M3 13c2-1.800 4-1.800 6 0s4 1.800 6 0 4-1.800 6 0M3 18c2-1.800 4-1.800 6 0s4 1.800 6 0 4-1.800 6 0"/><circle cx="16.500" cy="7" r="2"/><path d="M5 10l5-4 4 4.500"/>', /nad|pisc/i],
  cerro: ["Cerro", '<path d="M2.500 19.500l7-12 4 6.500 2-3 6 8.500zM7.500 11l2 1.500 2-1.500"/>', /cerro|trek|montañ/i],
  pelota: ["Pelota", '<circle cx="12" cy="12" r="8.500"/><path d="M12 8l3.800 2.800-1.500 4.400H9.700l-1.500-4.400zM12 8V3.500M15.800 10.800l4.300-1.300M14.300 15.200l2.600 3.700M9.700 15.200l-2.600 3.700M8.200 10.800L3.900 9.500"/>', /f[uú]tbol|pelota|tenis|p[aá]del/i],
  cepillo: ["Dientes", '<path d="M4 20L14.500 9.500M13 5.500l5.500 5.500M15 3.500l5.500 5.500-2 2L13 5.500zM16.800 2.500l1 1M19 4.700l1 1"/>', /dient|cepill|hilo/i],
  ducha: ["Ducha", '<path d="M5 20.500V7a3.500 3.500 0 0 1 7 0v1M8 11.500a4 4 0 0 1 8 0zM9 15v.800M12 15v.800M15 15v.800M9 19v.800M12 19v.800M15 19v.800"/>', /duch|baño/i],
  cama: ["Cama", '<path d="M3 6v13M3 16h18M21 19v-5a3 3 0 0 0-3-3h-7v5M3 13h8"/><circle cx="7" cy="10.500" r="1.700"/>', /cama|siesta/i],
  crema: ["Crema", '<path d="M8 8.500h8l1 10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM9.500 8.500V5a1.500 1.500 0 0 1 1.500-1.500h2A1.500 1.500 0 0 1 14.500 5v3.500M10 13h4"/>', /crema|bloque|piel|skin/i],
  olla: ["Cocinar", '<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M8 7h8M12 7V4.500"/>', /cocin/i],
  zanahoria: ["Verdura", '<path d="M13.500 7.500c3 0 3.500 2 2.500 4C14 15.500 9 19 4 20c1-5 4.500-10 8.500-12M15 9l5-1.500M15 9l1.500-5M9.500 12.500l2 1.500M7.500 16l1.500 1"/>', /verdura|ensal/i],
  planta: ["Planta", '<path d="M7 14.500h10l-1.200 6H8.200zM12 14.500V9M12 9c0-3 2-5 5.500-5 0 3.500-2 5-5.500 5zM12 11c0-2.500-1.800-4-5-4 0 3 1.800 4 5 4z"/>', /plant|regar|jard/i],
  pincel: ["Pintar", '<path d="M20 4c-4 1.500-8 5-10 9l2 2c4-2 7-6 8-11zM9.500 14c-2.500 0-3.500 1.500-3.500 3.500 0 1-.800 1.800-2 2 3.500 1.300 7 .300 7-3.500"/>', /pint|dibuj|art/i],
  ovillo: ["Tejer", '<circle cx="11" cy="12" r="7.500"/><path d="M5 8c4-1 9 1 12 6M4 13c4-1 7 1 9 6M9 5c4 0 7 3 9 7M17 17c1 2 2.500 2.500 4.500 2.500"/>', /tej|crochet/i],
  camara: ["Cámara", '<path d="M4 8.500h3.500L9 6h6l1.500 2.500H20a1 1 0 0 1 1 1V18a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18V9.500a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.500"/>', /foto/i],
  avion: ["Avión", '<path d="M21 3.500L3 11l6 2.500L12 20zM21 3.500l-12 10"/>', /viaj|mensaj/i],
  conversar: ["Conversar", '<path d="M4 5.500h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8L7 20.500v-4H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM8 11h.500M12 11h.500M16 11h.500"/>', /llam|convers|habl/i],
  amigos: ["Amigos", '<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.500"/><path d="M2.500 19.500c0-4 2.500-6 6-6s6 2 6 6M15.500 14c3.500-.500 6 1.500 6 5"/>', /amig|famil/i],
  escoba: ["Ordenar", '<path d="M19 4l-7 8M9 11l5 4.500c-1 3-4.500 5-10 5 1.500-1 2-2 2-3.500 0-2.500 1-4.500 3-6zM8 20l1.500-3"/>', /orden|aseo|limpi/i],
  moneda: ["Ahorrar", '<circle cx="12" cy="12" r="8.500"/><path d="M14.800 9.500c-.500-1-1.500-1.500-2.800-1.500-1.600 0-2.800.800-2.800 2s1.200 1.700 2.800 2 2.800.800 2.800 2-1.200 2-2.800 2c-1.300 0-2.300-.500-2.800-1.500M12 6.500V8M12 16v1.500"/>', /ahorr|plata|gast/i],
  computador: ["Estudiar", '<rect x="4.500" y="5" width="15" height="10.500" rx="1.500"/><path d="M2.500 19h19M10 19l.500-1.500h3l.500 1.500"/>', /trabaj|comput|curso/i],
  idea: ["Idea", '<path d="M9 17.500h6M10 20.500h4M8.500 14.500a6 6 0 1 1 7 0c-.500.500-.500 1.500-.500 3H9c0-1.500 0-2.500-.500-3z"/>', /idea|crea|aprend/i],
  puzle: ["Juego", '<path d="M4.500 8.500H9c-1-3 4-3 3 0h4.500V13c3-1 3 4 0 3v4.500H4.500V16c3 1 3-4 0-3z"/>', /jueg|puzl|sudoku/i],
  calma: ["Meditar", '<circle cx="12" cy="6" r="2.300"/><path d="M12 10c-2 0-3 1.500-3.500 4L6 16M12 10c2 0 3 1.500 3.500 4l2.500 2M4.500 19.500c3-2.500 5-3 7.500-3s4.500.500 7.500 3zM12 10v6.500"/>', /medit|respir|rez|calma/i],
  ojo: ["Vista", '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>', /ojo|vista|pantall/i],
  regalo: ["Regalo", '<path d="M4 11.500h16V20H4zM3 8h18v3.500H3zM12 8v12M12 8c-1-4-6-4.500-6-2 0 1.500 2 2 6 2zM12 8c1-4 6-4.500 6-2 0 1.500-2 2-6 2z"/>', /regal|ayud/i],
  casa: ['Casa', '<path d="M4 11l8-7 8 7v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19zM10 20v-6h4v6"/>'],
  taza: ['Taza', '<path d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.500a2.500 2.500 0 0 1 0 5H16M9 3.500V6M12.500 3.500V6"/>']
}
const icoHab = (x) => (Object.hasOwn(DIB, x.icono || '') ? x.icono : Object.keys(DIB).find((k) => DIB[k][2]?.test(x.nombre)) || 'estrella')
const propios = () => (S.habitos_propios || []).map((x, i) => { const t = colorDe(S.yo.nombre); return ['p' + x.id, x.nombre, x.nombre, t, encima(t), DIB[icoHab(x)][1]] })
const habDe = (id) => { const c = colorDe(per(id).nombre), L = HAB.map((x) => [...x.slice(0, 3), c, encima(c), x[5]]); return id === S.yo.id ? [...L, ...propios()] : L }
// Color de cada uno: de un solo color salen todos los tonos de la pantalla
// Un solo color por persona; el resto de la app va en blanco, negro y gris. El tercero es para las letras
// Cada persona tiene un color base, y así la ven siempre los demás. En su propia app puede elegir otro tono: ese lo ve solo ella
const TONOS = [['Rosado claro', '#FFA9D2'], ['Rosado fuerte', '#FF4FA0'], ['Fucsia', '#FF1F8F'], ['Coral', '#FF6B57'], ['Durazno', '#FF9E73'], ['Naranjo', '#FF8112'], ['Verde', '#19BF56'], ['Menta', '#4FE0A8'], ['Verde agua', '#8BE5D3'], ['Celeste claro', '#86CBFF'], ['Azul', '#1F5BFF']]
const TONOSDE = { Paula: [['Rosado pastel', '#FFB3D4'], ['Rosado fuerte', '#FF4F93'], ['Frambuesa', '#D81E62'], ['Coral', '#FF6F61'], ['Coral claro', '#FF9F8F'], ['Palo rosa', '#DE8E9E'], ['Burdeo', '#9B1C3F'], ['Vino', '#6B1533'], ['Calipso claro', '#84E6DC'], ['Calipso fuerte', '#00AEB8'], ['Calipso oscuro', '#0B7F8C']] }
const SUYO = { Isi: '#FFD400', Balti: '#0AA8FA', Mauricio: '#A5E020', Cote: '#12CFC0', Paula: '#FF7AB8' }
const luz = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0)
const contraste = (a, b) => { const x = luz(a), y = luz(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const encima = (a, min = 4) => (contraste(a, '#ffffff') >= min ? '#ffffff' : '#1B1B22') // letra que se lee sobre ese color
const tonosDe = (n) => [['Tu color', SUYO[n]], ...(TONOSDE[n] || TONOS)], valido = (x, n) => (tonosDe(n).some((y) => y[1] === x) ? x : null)
const colorDe = (n) => (n === S?.yo.nombre && valido(S.yo.color, n)) || SUYO[n] || '#0AA8FA'
const legible = (a) => { let x = a; for (let k = 0.95; contraste(x, '#ffffff') < 2.6; k -= 0.05) x = mezcla(a, '#101018', k); return x } // el mismo color, visible sobre blanco
const mezcla = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('')
const tema = (n) => {
  let g; if (!S && n) try { g = JSON.parse(localStorage.tinte) } catch {}
  const a = g?.n === n && valido(g?.c, n) ? g.c : n ? colorDe(n) : '#0AA8FA', r = document.documentElement.style, bg = '#ffffff', ft = { '#9B1C3F': '#EC4A74', '#6B1533': '#DB5C86', '#0B7F8C': '#16B4C6' }[a] || a, cl = luz(a) > 0.42 ? 1.6 : 1
  // las letras van siempre en negro: el color queda para los fondos
  const T = { az: a, on: encima(a), tx: '#17181c', ag: mezcla(a, bg, 0.6), so: a + '55', t1: mezcla(ft, bg, 0.13 * cl), t3: mezcla(ft, bg, 0.26 * cl), t4: mezcla(ft, bg, 0.42 * cl) }
  for (const k in T) r.setProperty('--' + k, T[k])
  if (S && !datos.demo) try { localStorage.tinte = JSON.stringify({ n, c: a, v: T }) } catch {}
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', mezcla(ft, bg, 0.13 * cl))
}
const TIC = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 6.500"/></svg>'
const ahora = () => hoy()
let contar = false, parteR = 'looks', catR = 'poleras', modoA = 'deslizar', puesto = [], filtroL = 'todos', deHoy = false, opc = [], otraC = null, inv = 'lista', anota = '', buscaO = '', S = null, semana = null, parte = '', vistos = new Set(), tocado = null, viaje = null, tm = true, modo = 'semana', plano = 'semana', verDe = '', diaMenu = '', corre = hoy(), ultimoHoy = hoy(), habRango = '', avisosOn = null, reloj

const avisar = (t) => { const a = $('#aviso'); a.textContent = t; a.hidden = true; void a.offsetWidth; a.hidden = false; clearTimeout(reloj); reloj = setTimeout(() => (a.hidden = true), 3800) }
// Cambia en pantalla al tiro; si falla, vuelve a cargar lo real
const porque = (e) => (/^(PGRST20|42P01|42703)/.test(e?.code || '') ? 'Falta correr el último archivo en Supabase.' : e?.message === 'vacío' ? 'Escribe un nombre.' : e?.message === 'sin foto' ? 'Elige al menos una foto.' : e?.message === 'foto' || e?.name === 'InvalidStateError' ? 'No pude abrir una de las fotos. Quítala y prueba de nuevo.' : e?.message === 'fecha' ? 'Elige hoy o un día que ya pasó.' : e?.message === 'número' ? 'Escribe un número, por ejemplo 4 o 1,5.' : e?.message === 'tarde' ? 'Ese día ya no se puede cambiar.' : e?.code ? 'No se guardó. Prueba de nuevo.' : 'No se guardó. Revisa tu conexión y prueba de nuevo.')
async function guardar(cambio, accion, ok) {
  cambio?.(); pinta()
  try { await accion(); if (ok) avisar(ok); return true } catch (e) { console.error(e); avisar(porque(e)); await cargar(true).catch(() => {}); return false }
}
const D = (f) => S.dias.find((d) => d.fecha === f), R = (id) => S.recetas.find((r) => r.id === id), P = (id) => S.productos.find((p) => p.id === id) || { nombre: 'Producto', marca: '' }
const img = (p) => `<span class="img">${p.url ? `<img src="${h(p.url)}" alt="">` : ART.prod(p.arte)}</span>`
// Las semanas van de la 1 a la 4 (o 5) y vuelven a partir
const dom0 = () => [...new Set(S.dias.map((d) => domingo(d.fecha)))]
// La ensalada no se muestra: se da por hecho que va
const sinEnsalada = (L) => L.forEach((d) => { d.ens_alm = d.ens_cena = d.ens_vianda = null; d.tareas = (d.tareas || []).filter((t) => !/ensalada/i.test(t.x)).map((t) => ({ ...t, s: (t.s || '').replace(/, y aparte ensalada: .*$/, '') })) })
const numSem = (w) => S.dias.find((d) => domingo(d.fecha) === w)?.semana || dom0().indexOf(w) + 1
const delMes = (w) => { const W = dom0(); let i = W.indexOf(w), a = i, z = i; while (a > 0 && numSem(W[a]) !== 1) a--; while (z + 1 < W.length && numSem(W[z + 1]) !== 1) z++; return W.slice(a, z + 1) }
const diasMes = (w) => { const W = delMes(w); return S.dias.filter((d) => W.includes(domingo(d.fecha))) }
const dos = (d) => d?.personas === 2, todos = (d) => (dos(d) ? 'Isi y Mauricio' : 'Los 3'), fuera = (d) => dos(d) && soy('Balti')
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
const platoDe = (n = '') => { const k = Object.keys(FOTOS).find((x) => n.startsWith(x)); return `<span class="foto ${cargadas.has(k) ? 'ok' : ''}">${arteDe(n) ? ART.plato(arteDe(n)) : `<i class="dib">${ART.prod(ARTE[Object.keys(ARTE).find((x) => n.startsWith(x))] || freezer.busca(n)?.arte || 'olla')}</i>`}${k ? `<img src="https://images.unsplash.com/photo-${FOTOS[k]}?w=800&h=460&fit=crop&q=70&auto=format" alt="" decoding="async" onload="fotoLista(this,'${k}')" onerror="this.remove()">` : ''}</span>` }
const arteDe = (n = '') => ([[/^pollo/i, 'pollo'], [/^pavo/i, 'pavo'], [/^zapallos/i, 'zapallos'], [/^chapsui/i, 'wok'], [/^bud/i, 'budin'], [/^tomat/i, 'tomatican'], [/^carne mong/i, 'mongoliana'], [/^piment/i, 'pimentones'], [/^camote/i, 'camotes'], [/^crema de zap/i, 'crema'], [/^crema/i, 'cremav'], [/^(wraps|fajitas)/i, 'wraps'], [/^butadon/i, 'mongoliana'], [/^(camarones al ajo|fideos)/i, 'camarones'], [/^hamb/i, 'hamburguesa'], [/^alb/i, 'albondigas'], [/^salmón con soya/i, 'salmonsoya'], [/^salm/i, 'salmon'], [/^reineta/i, 'reineta'], [/^tortilla/i, 'porotos'], [/^camarones con b/i, 'camarones2'], [/^camarones/i, 'camarones']].find((x) => x[0].test(n)) || [])[1]
const libre = (t) => t === 'Sobras o libre'
const hecho = (k) => S.hechos.find((x) => x.clave === k)
const check = (k, t) => `<button class="chk" data-a="hecho" data-v="${h(k)}" aria-pressed="${!!hecho(k)}" aria-label="${h(t)}">${TIC}</button>`
const duracion = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) : ''}` : `${m} min`)
const cocineros = (d) => (d.cocina || '').split(' y ').filter(Boolean)
// Más o menos porciones: parte en lo que toca y cambia las cantidades
let porc = {}; try { porc = JSON.parse(localStorage.porciones || '{}') } catch {}
const UNI = { porciones: 'porción', unidades: 'unidad', rebanadas: 'rebanada', recetas: 'receta', panes: 'pan', flanes: 'flan', sándwiches: 'sándwich' }
const cuantas = (t, k) => (t.b ? porc[k] ?? t.b[0] : 1), factor = (t, k) => (t.b ? cuantas(t, k) / t.b[0] : 1)
const paso = (t) => (t.b[1] === 'g' ? (t.n === 'Arroz' ? 60 : t.b[0] >= 1000 ? 100 : 50) : t.b[1] === 'ml' ? 100 : t.b[1] === 'recetas' ? 0.5 : 1)
const fraccion = (n, q = 4) => { const e = Math.floor(n + 1e-6), r = Math.round((n - e) * q) / q; return r === 1 ? `${e + 1}` : [e || (r ? '' : '0'), { 0: '', 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' }[r]].filter(Boolean).join(' ') }
const gramos = (g, u) => (u === 'g' && g >= 1000 ? `${`${+(g / 1000).toFixed(2)}`.replace('.', ',')} kg` : `${g >= 100 ? Math.round(g / 5) * 5 : g >= 10 ? Math.round(g) : Math.max(0.5, Math.round(g * 2) / 2)}`.replace('.', ',') + ' ' + u)
const palabra = (w, n) => { const s = Object.values(UNI).find((x) => x === w || UNI[w] === x), uno = UNI[w] || s || w.replace(/s$/, ''); return n <= 1 ? uno : { porción: 'porciones', unidad: 'unidades', pan: 'panes', flan: 'flanes', sándwich: 'sándwiches' }[uno] || uno + 's' }
function escala(s, f) {
  if (s[0] === '=') return s.slice(1)
  if (f === 1) return s
  if (s[0] === '≈') return '≈' + escala(s.slice(1), f)
  { const d = /^(\d+) a (\d+) (kg|g|ml)\b/.exec(s); if (d) return `${gramos(d[1] * f, d[3]).split(' ')[0]} a ${gramos(d[2] * f, d[3])}` }
  const m = /^(?:(\d+) )?(\d+)\/(\d+)(?= |$)|^(\d+(?:[.,]\d+)?)/.exec(s); if (!m) return s
  const n = (m[4] ? parseFloat(m[4].replace(',', '.')) : +(m[1] || 0) + m[2] / m[3]) * f, resto = s.slice(m[0].length), u = /^ (kg|gr|g|ml)\b/.exec(resto)
  if (u) return gramos(u[1] === 'kg' ? n * 1000 : n, u[1] === 'kg' ? 'g' : u[1]) + resto.slice(u[0].length)
  if (!resto) return `${Math.max(1, Math.round(n))}`
  const w = /^ ([a-záéíóúñ]+)(.*)$/.exec(resto), r = Math.max(0.25, n < 2 ? Math.round(n * 4) / 4 : Math.round(n * 2) / 2)
  return fraccion(r) + (w && !/^(de|por|y|en)$/.test(w[1]) ? ' ' + palabra(w[1], r) + w[2] : resto)
}
const enPaso = (x, f) => x.replace(/\{([^{}]+)\}/g, (m, y) => escala(y, f))
// Las recetas sin marcas en los pasos: se cambia la cantidad solo si es la misma de un ingrediente
const pesos = (t) => new Set(t.i.flatMap((x) => [...x.matchAll(/(\d+(?:,\d+)?) (kg|g|ml)\b/g)].map((m) => m[0])))
const pasoTx = (t, x, f) => (f === 1 || /\{/.test(x) ? enPaso(x, f) : x.replace(/(\d+(?:,\d+)?) (kg|g|ml)\b/g, (m) => (pesos(t).has(m) ? escala(m, f) : m)))
// A cada receta con porciones escritas se le puede cambiar la cantidad
const conCantidad = (L) => L.forEach((r) => (r.tandas || []).forEach((t) => { if (t.b || !/^(ab|snack)_/.test(r.id)) return; const m = /^≈?(\d+(?:,\d+)?) ([a-záéíóúñ]+)/.exec(t.c || ''); if (!m) return; const n = +m[1].replace(',', '.'); t.b = m[2] === 'kg' ? [n * 1000, 'g'] : /^litro/.test(m[2]) ? [n * 1000, 'ml'] : [n, /s$|^(g|ml)$/.test(m[2]) ? m[2] : m[2] === 'pan' ? 'panes' : m[2] === 'porción' ? 'porciones' : m[2] + 's'] }))
const cuantoTx = (t, n) => (/^(g|ml)$/.test(t.b[1]) ? gramos(n, t.b[1]) : `${fraccion(n)} ${palabra(t.b[1], n)}`)
function eligePorc(t, k) {
  if (!t.b) return ''
  const n = cuantas(t, k), p = paso(t), otro = n !== t.b[0], f = n / t.b[0], b = (v, s, l) => `<button data-a="porc" data-v="${h(`${v}~${t.b[0]}~${k}`)}" aria-label="${l}" ${v < p || v > t.b[0] * 10 ? 'disabled' : ''}>${s}</button>`
  return `<section><div class="card porc"><h2>¿Cuánto quieres hacer?</h2><div class="mm">${b(n > p ? Math.max(p, +(n - p).toFixed(2)) : n - p, '−', 'Menos')}<button class="nro" data-a="porcEsc" data-v="${h(`${t.b[0]}~${t.b[1]}~${n}~${k}`)}" aria-label="Escribir la cantidad. Ahora: ${h(cuantoTx(t, n))}"><b aria-live="polite">${cuantoTx(t, n)}</b><small>Toca para escribirla</small></button>${b(+(n + p).toFixed(2), '+', 'Más')}</div>
    ${otro ? `<p>Cambié los ingredientes${t.pasos.some((x) => /\{/.test(x.x)) ? ' y los pasos' : '. Si un paso dice otra cantidad, manda la de los ingredientes'}.${f > 1 ? ' Puede tardar unos minutos más, y en la Thermomix no pases la marca de máximo.' : ''}${t.u ? ' Lo de guardar y congelar está pensado para lo que toca.' : ''}</p><button class="edit" data-a="porc" data-v="${h(`${t.b[0]}~${t.b[0]}~${k}`)}">Volver a ${cuantoTx(t, t.b[0])}</button>` : t.u ? '<p>Esto es lo que toca hoy en el menú.</p>'.replace(' hoy', '') : ''}</div></section>`
}
// Para qué días es cada preparación, hasta cuándo se puede hacer y qué hacer con lo que sobra
const pasosDe = (t) => (tm && t.ptm ? t.ptm : tm ? t.pasos.map((p) => (p.tm ? { x: p.tm } : p)) : t.pasos)
const conTm = (t) => !soloAB() && !!t.ptm || !soloAB() && t.pasos.some((p) => p.tm)
const listaPasos = (t, k) => { const c = tm && t.ptm ? 'q' : 'p'; return pasosDe(t).map((p, i) => `${p.h ? `<h3 class="tramo">${h(p.h)}</h3>` : ''}<button class="toca" data-a="visto" data-v="${k}|${c}${i}" aria-pressed="${vistos.has(`${k}|${c}${i}`)}"><i><span>${i + 1}</span>${TIC}</i><span>${hn(pasoTx(t, p.x, factor(t, k)))}${p.p ? `<span class="prog">${p.p.map((x) => `<b>${hn(x)}</b>`).join('')}</span>` : ''}</span></button>`).join('') }
const listaIng = (L, k, dos, f = 1) => L.map((x, i) => { let [n, g, m] = x.split('|'); const g0 = g || ''; if (g) { g = escala(g, f); m = m && (f !== 1 && /^\D/.test(m) ? m.replace(/(\d+(?:,\d+)?) (kg|g|ml)/g, (y) => escala(y, f)) : escala(m, f)) } else n = escala(n, f); if (dos && (tm ? /^en olla/ : /^en Thermomix/).test(m || '')) return ''; const ap = !/^Agua$/.test(n) ? ` data-ing="${h(`${n}~${g || ''}~${g0}~${f}~${k}`)}"` : ''; return `<button class="toca"${ap} data-a="visto" data-v="${k}|i${i}" aria-pressed="${vistos.has(`${k}|i${i}`)}"><i>${TIC}</i>${g ? `<span class="ing"><span>${hn(n)}${m ? `<small>${hn(m)}</small>` : ''}</span><b>${hn(g)}</b></span>` : `<span>${hn(n)}</span>`}</button>` }).join('')
const pistaIng = (t) => (soy('Isi') ? `<p class="m pista">Mantén apretado un ingrediente para agregarlo a tu lista del súper${t.b ? ' o para decir cuánto tienes' : ''}.</p>` : t.b ? '<p class="m pista">Mantén apretado un ingrediente para decir cuánto tienes.</p>' : '')
const tipsDe = (r) => (r.tips || []).filter((x) => (tm && conTm(r)) || !/\bvaso\b|Thermomix|cestillo/.test(x))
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
const nomT = (t) => (t.id === 'otra' ? t.n : t.n === 'Hamburguesas de pavo' && t.u ? 'Armar las hamburguesas' : t.n === 'Hamburguesas' && t.u ? 'Cocinar las hamburguesas ya armadas' : t.n)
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
  viajes().filter((x) => x.fecha === f && x.tienda === 'super').forEach((x) => t.push({ k: `${f}|${x.tienda}`, q: 'Isi', h: '10:00', x: 'Ir al supermercado', s: porComprar().length ? `Tienes ${plural(porComprar().length, 'cosa', 'cosas')} en tu lista` : 'Tu lista está vacía', l: '#compras' }))
  ;(S.recordatorios || []).forEach((x) => t.push({ k: `${f}|r${x.id}`, q: S.yo.nombre, h: x.hora, x: x.texto, s: x.nota }))
  if (!d) return t.sort((a, z) => (a.h || '99').localeCompare(z.h || '99'))
  if (r) for (const q of cocineros(d)) t.push({ k: `${f}|cocina|${q}`, q, h: d.hora, x: titulo(d), coc: 1, fin: listas(d, q) === mias(d, q).length, l: `#cocina-${f}` })
  const b = sacar(f); if (b.length && d.quien_baja) t.push({ k: `${f}|sacar`, q: d.quien_baja, h: '21:00', x: `Sacar del freezer: ${lista(b.map((x) => x.x))}`, s: 'Déjalo descongelando en el refri' })
  d.tareas.forEach((x, i) => t.push({ k: `${f}|t${i}`, ...x }))
  return t.sort((a, z) => (a.h || '99').localeCompare(z.h || '99'))
}
function almuerzoDe(q, d) {
  if (!d?.almuerzo) return null
  if (q === 'Balti' && d.alm_balti) return { t: 'Almuerzo', x: d.alm_balti, s: 'Tu pote del domingo', k: D(mas(d.fecha, -1)) || d }
  const n = F(d.fecha).getDay(), casa = n === 0 || n === 6 || d.feriado
  if (libre(d.almuerzo)) return { t: 'Almuerzo', x: 'Libre, o lo que quede en el refri' }
  if (casa) return { t: 'Almuerzo', x: d.almuerzo, s: n === 0 ? dos(d) ? 'Recién hecho, almuerzan los 2' : 'Recién hecho, almuerzan los 3' : `Está en el refri, solo calentar. Almuerzan los ${dos(d) ? 2 : 3}`, k: d }
  if (q === 'Isi') return null
  return { t: 'Almuerzo', x: d.almuerzo, s: q === 'Balti' ? 'Es la vianda que te llevas al trabajo' : 'Está en el refri. Sírvete y calienta 2 a 3 min', k: d }
}
const altTxt = (d) => (d.cena_alt ? `<small class="alt">${h(d.cena_alt)}</small>` : '')
const enTxt = (e) => (e ? `Ensalada: ${typeof e === 'string' ? e.toLowerCase() : e.n.toLowerCase()}` : '')
const comida = (t, x, s, m, f, e, alt = '') => { return `<a class="comida" href="#dia-${f}"><span class="mini">${platoDe(x)}</span><span><small>${t}</small><b>${h(x)}</b>${e ? `<small class="en">${h(enTxt(e))}</small>` : ''}${alt}<small>${s ? h(s) : ''}${s && m ? '<br>' : ''}${m}</small></span></a>` }
const LLAMA = '<svg class="fuego" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.500 2.500c.500 3.500 5.800 5.600 5.800 11.200a6.300 6.300 0 0 1-12.600.300c0-2.700 1.300-4.300 2.600-5.600.200 1.500.900 2.400 1.900 2.800-.600-3.600.300-6.700 2.300-8.700z" fill="var(--az)"/><path d="M12.200 11.500c.300 1.800 2.600 2.700 2.600 5a2.800 2.800 0 0 1-5.600 0c0-2.200 2.200-2.900 3-5z" fill="#fff"/></svg>'
const METAS = [3, 7, 14, 30, 60, 100, 200, 365]
const marcadoHoy = (k) => S.habitos.some((x) => x.persona === S.yo.id && x.fecha === hoy() && x.habito === k)
// Días seguidos: los de antes más el de hoy, si ya está marcado
const racha = (k) => { const r = S.rachas?.find((x) => x.habito === k), on = marcadoHoy(k), n = (r?.previa || 0) + (on ? 1 : 0); return { n, on, mejor: Math.max(r?.mejor || 0, n), meta: METAS.find((m) => m > n) || n + 100 } }
const dias = (n) => `${n} ${n === 1 ? 'día' : 'días'}`
// El año: un mes por fila y un cuadrito por día, más fuerte mientras más hábitos hizo. Tocar un mes lo abre
function delAno(p, HAB, DD, si, tapa, n, i) {
  const c = HAB[0][3], H = hoy(), K = HAB.map((x) => x[0]), A_ = DD[0].slice(0, 4), niv = (f) => K.filter((k) => si(p.id, f, k)).length
  const col = (m) => (!m ? '' : m === K.length ? c : mezcla(c, '#ffffff', m / K.length <= 0.5 ? 0.38 : 0.68))
  const meses = ML.map((m, j) => { const L = DD.filter((f) => +f.slice(5, 7) === j + 1), fut = L[0] > H, N = L.reduce((s, f) => s + (niv(f) ? 1 : 0), 0); return `<button data-a="irMes" data-v="${L[0]}" ${fut ? 'disabled' : ''} aria-label="${m}: ${plural(N, 'día', 'días')} con hábitos"><b>${m.slice(0, 3)}</b>${L.map((f) => { const q = niv(f); return `<i class="${f > H ? 'fu' : f === H ? 'ho' : ''}" ${q ? `style="background:${col(q)}"` : ''}></i>` }).join('')}</button>` }).join('')
  return `<section class="card ano">${tapa}<div class="anual">${meses}</div><div class="totA">${HAB.map((x) => `<div>${i(x)}<span>${h(x[2])}</span><b>${plural(n(x[0]), 'día', 'días')}</b></div>`).join('')}</div></section>`
}
const rachas = () => `<section><h2>Tus rachas</h2><div class="card lista">${habDe(S.yo.id).map((x) => { const r = racha(x[0]), t = !r.n ? 'Márcalo hoy y parte tu racha' : !r.on ? `Llevas ${dias(r.n)}. Márcalo hoy para seguir` : r.n === 1 ? 'Primer día. Mañana van 2' : `${dias(r.n)} seguidos`; return `<div class="racha ${r.n ? '' : 'cero'}"><i style="background:${x[3]};color:${x[4]}">${ico(x[5])}</i><div><b>${h(x[2])}</b><small>${t}</small>${r.n ? `<span class="barra" aria-hidden="true"><i data-mv="r${x[0]}" data-val="${r.n / r.meta}"></i></span><small>${r.meta - r.n === 1 ? 'Falta 1 día' : `Faltan ${r.meta - r.n} días`} para ${r.meta}${r.mejor > r.n ? ` · tu mejor: ${r.mejor}` : ''}</small>` : r.mejor > 1 ? `<small>Tu mejor: ${dias(r.mejor)}</small>` : ''}</div><strong>${LLAMA}${r.n}</strong></div>` }).join('')}</div></section>`
const toggles = (chico) => { const mio = marcadoHoy, L = habDe(S.yo.id); return `<div class="hab ${chico ? 'ch' : ''} ${L.length === 4 ? 'cuatro' : ''}">${L.map((x) => `<button data-a="habito" data-v="${x[0]}" aria-pressed="${mio(x[0])}" style="--c:${x[3]};--t:${x[4]};--i:${x[3][0] === '#' && x[0][0] === 'p' ? legible(x[3]) : 'var(--ink)'}">${racha(x[0]).n > 1 ? `<em aria-label="${dias(racha(x[0]).n)} seguidos">${LLAMA}${racha(x[0]).n}</em>` : ''}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x[5]}</svg><span>${h(x[1])}</span>${chico ? '' : `<small>${mio(x[0]) ? 'Listo' : 'Marcar'}</small>`}</button>`).join('')}</div>` }

const arriba = (t, x = '') => `<header class="saludo"><h1>${t}</h1><div class="btns">${x}<a href="#ajustes" aria-label="Ajustes">${ico(NAV.ajustes)}</a></div></header>`
const fechaL = (f) => `${dow(f)} ${F(f).getDate()} de ${ML[F(f).getMonth()]}`
const activar = () => (avisosOn === false ? `<button class="card activar" data-a="avisos"><span><b>Activa tus avisos</b><small>${cocina() ? 'En este celular te llega solo lo tuyo' : 'Te avisa cuando alguien sube una foto o le gusta la tuya'}</small></span><span class="ir">Activar</span></button>` : '')
// Fotos de comida: quién, cuándo, qué era y los comentarios
const per = (id) => S.personas.find((p) => p.id === id) || { nombre: '' }
const cara = (n) => `<i class="cara" style="background:${colorDe(n)};color:${encima(colorDe(n))}" aria-hidden="true">${h(n[0] || '')}</i>`
const aHora = (t, o, z = zona()) => new Intl.DateTimeFormat(o.hour ? 'es-CL' : 'en-CA', { timeZone: z, ...o }).format(new Date(t)), diaEn = (t, z) => aHora(t, { year: 'numeric', month: '2-digit', day: '2-digit' }, z)
// Las fotos de Cote se ven con la hora de Abu Dhabi, donde ella está. Cote ve todo con la suya
const cuando = (t, de) => { const lejos = per(de).nombre === 'Cote' && !soy('Cote'), z = lejos ? 'Asia/Dubai' : zona(), H = diaEn(Date.now(), z), f = diaEn(t, z); return `${f === H ? 'Hoy' : f === mas(H, -1) ? 'Ayer' : corta(f).replace(/^./, (x) => x.toUpperCase())}, ${aHora(t, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }, z)}${lejos ? ' en Abu Dhabi' : ''}` }
const imgListas = new Set()
window.imgLista = (i) => { imgListas.add(i.getAttribute('src')); i.classList.add('ok') }
const imagen = (url, alt, x = '') => `<span class="fi ${x}">${url ? `<img class="${imgListas.has(url) ? 'ok' : ''}" src="${h(url)}" alt="${h(alt)}" decoding="async" ${x === 'post-i' ? 'loading="lazy"' : ''} onload="imgLista(this)" onerror="this.remove()">` : ''}</span>`
const comentariosDe = (id) => S.comentarios.filter((x) => x.comida === id)
const coment = (x) => `<p class="cm"><b>${h(per(x.persona).nombre)}</b> ${h(x.texto)}${x.persona === S.yo.id ? ` <button data-a="borraComentario" data-v="${x.id}" aria-label="Borrar mi comentario">Borrar</button>` : ''}</p>`
const nombreFoto = (c) => (c.plato ? (c.plato.length > 60 ? c.plato.slice(0, 57).trim() + '…' : c.plato) : `Foto de ${per(c.persona).nombre}`)
// ¿Sabías que…? Los de adulto mayor (marcados con 1) salen solo a Paula y Mauricio. Queda ahí hasta que tocan Leído; el siguiente sale al volver a entrar, desde una hora después.
// Cuando ya leyeron todos, no aparece más
let tocaSabias = false
const miraSabias = () => { tocaSabias = !S?.sabias?.ultimo || Date.now() - new Date(S.sabias.ultimo) >= 36e5 }
const sabias = () => { const x = tocaSabias && (soy('Paula', 'Mauricio') ? SABIAS : SABIAS.filter((y) => !y[2]))[S.sabias?.leidos || 0]; return x ? `<section class="sabias"><h2>¿Sabías que…</h2><p>${h(x[0])}?</p>${x[1] ? `<small>${h(x[1])}</small>` : ''}<button class="b" data-a="leido">Leído</button></section>` : '' }
// Me gusta y guardado
const gustan = (id) => (S.me_gusta || []).filter((x) => x.comida === id), meGusta = (id) => gustan(id).some((x) => x.persona === S.yo.id), guarde = (id) => (S.guardados || []).some((x) => x.comida === id)
const CORA = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/></svg>'
const quienes = (id) => { const L = gustan(id).map((x) => per(x.persona).nombre).filter(Boolean), O = L.filter((n) => n !== S.yo.nombre), N = [...(meGusta(id) ? ['ti'] : []), ...O]; if (!N.length) return ''; const t = N.length <= 3 ? N : [...N.slice(0, 2), `${N.length - 2} más`]; return `<button class="gustos" data-a="verGustos" data-v="${id}"><span>${L.slice(0, 4).map(cara).join('')}</span><em>${N.length > 1 ? 'Les' : 'Le'} gusta ${lista(t.map((x) => 'a ' + h(x)))}</em></button>` }
const varias = (c) => (c.urls?.length > 1 ? c.urls : null)
const galeria = (c) => { const L = varias(c); if (!L) return imagen(c.url, nombreFoto(c), 'post-i'); return `<div class="post-i car" data-en="ini"><div class="riel" data-c="${c.id}" tabindex="0" role="group" aria-label="${L.length} fotos, desliza hacia el lado">${L.map((u, i) => imagen(u, `${nombreFoto(c)}, foto ${i + 1} de ${L.length}`)).join('')}</div><span class="ncar" aria-hidden="true">1/${L.length}</span>${[-1, 1].map((d) => `<button class="pasaC ${d < 0 ? 'iz' : 'de'}" data-a="pasaC" data-v="${c.id}|${d}" aria-label="Foto ${d < 0 ? 'anterior' : 'siguiente'}">${flecha(d)}</button>`).join('')}</div><div class="puntos" aria-hidden="true">${L.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` }
const post = (c) => { const L = comentariosDe(c.id), q = per(c.persona).nombre, g = meGusta(c.id), s = guarde(c.id); return `<article class="post" id="post-${c.id}"><header>${cara(q)}<div><b>${h(q)}</b><small>${cuando(c.creado, c.persona)}</small></div>${c.persona === S.yo.id ? `<button class="edit" data-a="editaFoto" data-v="${c.id}">Editar</button>` : ''}</header>${galeria(c)}<div class="pie">${c.plato ? (c.plato.length > 60 || c.plato.includes('\n') ? `<p class="texto">${h(c.plato)}</p>` : `<h2>${h(c.plato)}</h2>`) : ''}<div class="acc"><button data-a="gusta" data-v="${c.id}" aria-pressed="${g}">${CORA}Me gusta</button><button data-a="comentar" data-v="${c.id}">Comentar</button><button class="gua" data-a="guarda" data-v="${c.id}" aria-pressed="${s}" aria-label="${s ? 'Quitar de guardado' : 'Guardar esta foto'}">${ico(NAV.guardado)}</button></div>${quienes(c.id)}${L.slice(-3).map(coment).join('')}${L.length > 3 ? `<button class="edit" data-a="comentar" data-v="${c.id}">Ver los ${L.length} comentarios</button>` : ''}</div></article>` }

const video = (v) => `<a class="card vid" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg></i><span><b>${v.igual ? 'Ver video' : 'Ver video parecido'}</b><small>${h(v.n)}, ${h(v.por)}</small>${v.cambio ? `<small>Cambios nuestros: ${h(v.cambio)}.</small>` : ''}</span></a>`
// Recetario de todos: lo que sube cada uno más las recetas del menú
let buscaR = '', filtroR = 'todas'
const renglones = (t) => (t || '').split('\n').map((x) => x.trim()).filter(Boolean)
const AFUERA = /^(Arroz|Ensalada|Armar|Albóndigas en salsa|Espárragos|Papas cocidas|Hamburguesas)$|^Armar/
function delMenu() {
  const m = new Map(), yaAB = new Set(S.recetas.filter((r) => /^ab_/.test(r.id)).map((r) => r.nombre.replace(/ AB$/, '')))
  for (const r of S.recetas) { if (/_x\d+$|_(a|b|c|2|f|h)$|^cal_|^vie_|^snack_|^ab_/.test(r.id)) continue; for (const t of r.tandas) if (!AFUERA.test(t.n) && !m.has(t.n) && !yaAB.has(t.n)) { const fin = t.n === 'Hamburguesas de pavo' ? (S.recetas.find((x) => x.id === 'hamburguesas')?.tandas.find((x) => x.id === 'hamburguesas')?.pasos || []) : []; m.set(t.n, { id: `m${r.id}.${t.id}`, nombre: t.n, n: t.n, b: t.b, ops: t.ops, min: t.m, cuanto: t.c, i: t.i, pasos: [...t.pasos, ...fin], ptm: t.ptm && [...t.ptm, ...fin], v: t.v, arte: t.arte }) } }
  return [...m.values()].sort((a, b) => a.nombre.localeCompare(b.nombre))
}
const snacks = () => S.recetas.filter((r) => /^snack_/.test(r.id)).map((r) => { const t = r.tandas[0]; return { id: `m${r.id}.${t.id}`, snack: true, nombre: t.n, n: t.n, min: t.m, cuanto: t.c, b: t.b, de: t.de, nota: t.nota, i: t.i, pasos: t.pasos, ptm: t.ptm, arte: t.arte } })
// Recetas AB: van tal cual, con sus pasos de Thermomix y sus consejos
const recetasAB = () => S.recetas.filter((r) => /^ab_/.test(r.id)).map((r) => { const t = r.tandas[0]; return { id: 'm' + r.id, ab: !!t.de, casa: !t.de, foto: !!t.foto, g: t.g, b: t.b, nombre: r.nombre.replace(/ AB$/, ''), n: r.nombre, min: t.m, tt: t.tt, cuanto: t.c, de: t.de, i: t.i, pasos: t.pasos, ptm: t.ptm, tips: t.tips, arte: t.arte } })
const figura = (r) => ((r.ab || r.casa) && !r.foto ? `<span class="foto"><i class="dib">${ART.prod(r.arte)}</i></span>` : platoDe(r.nombre))
const rotulo = (r) => (r.persona ? (r.snack ? 'Snack de ' : 'De ') + per(r.persona).nombre : r.snack ? 'Snack' : r.ab ? (soloAB() ? '' : AB) : r.casa ? 'De la casa' : 'Del menú')
const soloAB = () => soy('Paula') // Paula ve solo las de Álvaro Barrientos, sin Thermomix
const recetasTodas = () => soloAB() ? recetasAB().filter((r) => r.ab).sort((a, b) => a.nombre.localeCompare(b.nombre)) : [...S.recetario.map((r) => ({ snack: !!r.snack, b: r.porciones ? [r.porciones, 'porciones'] : null, n: r.nombre, id: 'u' + r.id, persona: r.persona, nombre: r.nombre, url: r.url, min: r.minutos, cuanto: r.porciones ? plural(r.porciones, 'porción', 'porciones') : '', i: renglones(r.ingredientes), pasos: renglones(r.pasos).map((x) => ({ x })) })), ...snacks(), ...[...recetasAB(), ...delMenu()].sort((a, b) => a.nombre.localeCompare(b.nombre))]
const sinTilde = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const tarjeta = (r) => `<a class="card rc" href="#recetario-${r.id}">${r.persona ? r.url ? imagen(r.url, r.nombre) : `<span class="fi sinf">${ico(NAV.recetario)}</span>` : `<span class="fi">${figura(r)}</span>`}<span class="et"><b>${h(r.nombre)}</b><small>${[rotulo(r), r.tt || (r.min ? duracion(r.min) : '')].filter(Boolean).map(h).join(' · ')}</small></span></a>`
const tarjetas = () => { const q = sinTilde(buscaR.trim()), L = recetasTodas().filter((r) => ({ todas: true, ab: r.ab, nuestras: !!r.persona || r.casa, snacks: r.snack, menu: !r.persona && !r.snack && !r.ab && !r.casa, c: r.g === 'c', d: r.g === 'd', p: r.g === 'p' }[filtroR]) && (!q || sinTilde(r.nombre + ' ' + r.i.join(' ')).includes(q))); return L.map(tarjeta).join('') || `<div class="card vacio"><b>${q ? 'No hay recetas con eso' : 'Todavía no suben recetas'}</b><small>${q ? 'Prueba con otra palabra.' : 'Sube la primera y la ven los demás.'}</small></div>` }
// La feria de Mauricio: qué podría comprar, sin cantidades
const proxFeria = () => viajes().filter((x) => x.tienda === 'feria' && x.fecha >= hoy())[0]
const feria = () => { const v = proxFeria(); if (!v) return ''; const L = S.compras.filter((c) => c.fecha === v.fecha && c.tienda === 'feria').sort((a, b) => P(a.producto).categoria.localeCompare(P(b.producto).categoria)), es = v.fecha === hoy(); return `<section><h2>${es ? 'Hoy podrías comprar' : `Para la feria del ${dow(v.fecha).toLowerCase()}`}</h2><div class="card feria">${L.map((c) => `<button data-a="comprar" data-v="${c.id}" aria-pressed="${!!c.comprado}">${img(P(c.producto))}<span class="tic">${TIC}</span><b>${h(P(c.producto).nombre.replace(/ \(.*/, '').replace(' frescos', ''))}</b></button>`).join('')}</div><p class="m">Toca lo que ya compraste.</p></section>` }
// Un aviso corto sobre las fotos con lo que toca hoy
const tocaHoy = () => {
  const f = ahora(), d = D(f), yo = S.yo.nombre
  if (soy('Mauricio')) { const v = proxFeria(), L = v?.fecha === hoy() ? S.compras.filter((c) => c.fecha === v.fecha && c.tienda === 'feria' && !c.comprado).map((c) => P(c.producto).nombre.toLowerCase().replace(/ \(.*/, '')) : []; return L.length ? `<a class="toca-hoy" href="#menu-feria"><i>${ico(NAV.compras)}</i><span><b>Hoy podrías comprar</b><small>${h(L.length > 3 ? L.slice(0, 3).join(', ') + ' y más' : lista(L))}</small></span></a>` : '' }
  if (!cocina()) return ''
  const T = tareas(f).filter((x) => x.q === yo && (x.coc ? !x.fin : !hecho(x.k))); if (!T.length) return ''
  return `<a class="toca-hoy" href="#inicio"><i>${ico(NAV.cocina)}</i><span><b>${T.length > 1 ? `Hoy te tocan ${T.length} cosas` : 'Hoy te toca'}</b><small>${h(lista(T.map((x) => x.x)))}</small></span></a>`
}
const gente = () => S.personas.filter((p) => p.id !== S.yo.id && !noSeVen(p.nombre))
const noSeVen = (n) => (soy('Paula') && n === 'Mauricio') || (soy('Mauricio') && n === 'Paula') // la base tampoco se lo manda
const kc = (d) => [(d.alm_kcal || 0) + (d.cena_kcal || 0), (d.alm_prot || 0) + (d.cena_prot || 0)]
const mil = (n) => String(n).replace(/\B(?=(\d{3})+$)/, '.')

// ---- Lista del súper: la llena solo Isi
const porComprar = () => (S.lista || []).filter((x) => !x.comprado), yaCompre = () => (S.lista || []).filter((x) => x.comprado).sort((a, b) => b.comprado.localeCompare(a.comprado) || b.id - a.id)
const limpio = (t) => sinTilde(t).replace(/\(.*?\)/g, '').replace(/\b(frescos?|light|picad[oa]s?|rallad[oa]s?|sin .*|en .*|para .*|congelad[oa]s?)\b/g, '').replace(/\s+/g, ' ').replace(/s$/, '').trim()
const prodDe = (n) => { const q = limpio(n); return S.productos.find((p) => limpio(p.nombre) === q) || (q.length > 3 && S.productos.find((p) => limpio(p.nombre).startsWith(q) || q.startsWith(limpio(p.nombre)))) || null }
const dibDe = (n) => prodDe(n)?.arte || freezer.busca(n)?.arte
const enLista = (n) => porComprar().find((x) => limpio(x.nombre) === limpio(n))
const sugerencias = () => { const q = sinTilde(anota.trim()); if (q.length < 2) return ''; return S.productos.filter((p) => sinTilde(p.nombre).includes(q) && !enLista(p.nombre)).slice(0, 5).map((p) => `<button type="button" data-a="sumar" data-v="${h(p.nombre)}">${h(p.nombre)}</button>`).join('') }
const filaL = (x) => { const p = prodDe(x.nombre), on = !!x.comprado; return `<div class="fl ${on ? 'si' : ''}"><button class="chk" data-a="compre" data-v="${x.id}" aria-pressed="${on}" aria-label="${h(x.nombre)}, comprado">${TIC}</button><span class="img">${p?.url ? `<img src="${h(p.url)}" alt="">` : ART.prod(dibDe(x.nombre))}</span><button class="nom" data-a="editaL" data-v="${x.id}"><b>${h(x.nombre)}</b><small>${on ? `Comprado ${hace(x.comprado)}` : h(x.cantidad)}</small></button></div>` }
const pideMenu = () => { const v = viajes().filter((x) => x.fecha >= hoy()); return [v.find((x) => x.tienda === 'super'), v.find((x) => x.tienda === 'feria')].filter(Boolean) }
function verLista() {
  const L = porComprar(), C = yaCompre(), M = pideMenu()
  return `<form class="anota" data-f="anota"><input name="anota" data-b="anota" value="${h(anota)}" placeholder="¿Qué falta comprar?" aria-label="¿Qué falta comprar?" maxlength="80" autocomplete="off" enterkeyhint="done"><button class="b">Agregar</button></form><div class="sug" id="sug">${sugerencias()}</div>
    <section><div class="top"><h2>Por comprar</h2>${L.length ? `<a class="edit" target="_blank" rel="noopener" href="${h(wa('*Lista del súper*\n' + L.map((x) => `- ${x.nombre}${x.cantidad ? ': ' + x.cantidad : ''}`).join('\n')))}">WhatsApp</a>` : ''}</div>
    ${L.length ? `<div class="card lista fls">${L.map(filaL).join('')}</div><p class="m">Marca el círculo cuando lo compres. Toca el nombre para poner la cantidad.</p>` : '<div class="card"><b>No falta nada</b><small>Escribe arriba, o mantén apretado un ingrediente en cualquier receta.</small></div>'}</section>
    ${C.length ? `<section><div class="top"><h2>Ya compré</h2><button class="edit" data-a="limpiaL">Borrar todo</button></div><div class="card lista fls">${C.slice(0, 40).map(filaL).join('')}</div><p class="m">Si se acaba algo, desmárcalo y vuelve a la lista.</p></section>` : ''}
    ${M.length ? `<section class="card pide"><b>¿Quieres ver lo que pide el menú?</b><small>No se agrega solo. Tú eliges qué sumar.</small>${M.map((x) => `<button class="lk" data-a="pide" data-v="${x.k}">${x.tienda === 'feria' ? 'Feria' : 'Súper'} del ${corta(x.fecha)} ›</button>`).join('')}</section>` : ''}`
}
// ---- Freezer
const venceC = (x) => { const g = freezer.guia(x.tipo); return g ? freezer.vence(x.fecha, g.meses) : '' }
const quedanC = (x) => { const v = venceC(x); return v ? Math.round((F(v) - F(hoy())) / 864e5) : 9999 }
const cantC = (x) => { const n = +x.cantidad; return /^(g|ml)$/.test(x.unidad) ? gramos(n, x.unidad) : x.unidad === 'kg' ? `${`${n}`.replace('.', ',')} kg` : `${fraccion(n)} ${palabra(x.unidad, n)}` }
const fechaC = (f) => `${F(f).getDate()} de ${ML[F(f).getMonth()]}${f.slice(0, 4) !== hoy().slice(0, 4) ? ' de ' + f.slice(0, 4) : ''}`
const estadoC = (x) => { const n = quedanC(x), v = venceC(x); return !v ? '<em>Sin fecha máxima</em>' : n < 0 ? `<em class="mal">Se pasó el ${fechaC(v)}</em>` : n <= 14 ? `<em class="ojo">Cómelo antes del ${fechaC(v)}</em>` : `<em>Hasta el ${fechaC(v)}</em>` }
const enFreezer = () => [...(S.congelados || [])].sort((a, b) => quedanC(a) - quedanC(b) || a.id - b.id)
function verFreezer() {
  const L = enFreezer()
  return `<button class="b" data-a="congela" data-v="">Anotar algo que congelé</button>
    ${L.length ? `<div class="card lista fz">${L.map((x) => `<button data-a="verC" data-v="${x.id}"><span class="img">${ART.prod(freezer.guia(x.tipo)?.arte || dibDe(x.nombre))}</span><span><b>${h(x.nombre)}</b><small>${h(cantC(x))} · congelado ${hace(x.fecha)}</small>${estadoC(x)}</span></button>`).join('')}</div><p class="m">Primero sale lo que hay que comer antes. Toca uno para ver cómo se descongela o para descontar.</p>` : '<div class="card"><b>El freezer está vacío</b><small>Anota lo que congeles y te digo hasta cuándo lo puedes comer.</small></div>'}
    <button class="b s" data-a="guiaC">¿Cómo se congela cada cosa?</button>`
}
const pasosC = (g, solo) => `${solo !== 'desc' ? `<section><h3>Cómo se congela</h3><p class="env">${h(g.en)}</p><ol class="ol">${g.como.map((x) => `<li>${hn(x)}</li>`).join('')}</ol></section>` : ''}${solo !== 'como' ? `<section><h3>Cómo se descongela</h3><ol class="ol">${g.desc.map((x) => `<li>${hn(x)}</li>`).join('')}</ol></section>` : ''}`
// Al escribir el nombre, sale al tiro hasta cuándo dura y cómo se guarda
function previaC(f) { const t = f.tipo.value, g = freezer.guia(t), no = freezer.no(f.nombre.value), fe = f.fecha.value || hoy(); return `${no ? `<p class="nocong"><b>No conviene congelarlo:</b> ${no}.</p>` : ''}${g ? `<div class="tope"><small>Cómelo antes del</small><strong>${fechaC(freezer.vence(fe, g.meses))}</strong><small>Dura hasta ${plural(g.meses, 'mes', 'meses')} en el freezer</small></div>${pasosC(g)}` : no ? '' : `<p class="m">${f.nombre.value.trim().length > 2 ? 'No reconozco qué es. Elige arriba a qué se parece y te digo cuánto dura.' : 'Escribe qué es y te digo hasta cuándo dura.'}</p>`}` }
const UNC = ['unidades', 'porciones', 'potes', 'bolsas', 'g', 'kg']
const formC = (x) => `<form data-f="congela" data-v="${x.id || ''}" style="display:grid;gap:14px">${campo('nombre', '¿Qué es?', x.nombre || '', 'maxlength="80" required autocomplete="off" placeholder="Ej: ñoquis"')}<label>Se parece a<select name="tipo"><option value="">Elegir</option>${CONGELAR.map((g) => `<option value="${g.k}" ${g.k === x.tipo ? 'selected' : ''}>${h(g.n)}</option>`).join('')}</select></label><div class="fila">${campo('cantidad', 'Cuánto', x.cantidad ? `${+x.cantidad}`.replace('.', ',') : '', 'required inputmode="decimal" autocomplete="off" placeholder="4"')}<label>Medida<select name="unidad">${UNC.map((u) => `<option ${u === (x.unidad || 'unidades') ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div>${campo('fecha', '¿Qué día lo congelaste?', x.fecha || hoy(), `type="date" required max="${hoy()}"`)}${campo('nota', 'Nota, si quieres', x.nota || '', 'maxlength="200" autocomplete="off" placeholder="Ej: sin sal"')}<div id="previaC"></div><button class="b">Guardar</button></form>`
const abreC = (t, x) => { abrir(t, formC(x)); const f = $('[data-f=congela]', dlg); f.dataset.auto = x.tipo ? '' : '1'; $('#previaC').innerHTML = previaC(f) }
const mueveC = (e) => { const f = e.target.closest?.('[data-f=congela]'); if (!f || !['nombre', 'tipo', 'fecha'].includes(e.target.name)) return; if (e.target.name === 'tipo') f.dataset.auto = ''; if (e.target.name === 'nombre' && f.dataset.auto) f.tipo.value = freezer.busca(f.nombre.value)?.k || ''; $('#previaC').innerHTML = previaC(f) }
const numero = (t) => { const m = /^(\d+) (\d+)\/(\d+)$|^(\d+)\/(\d+)$/.exec(String(t).trim()); return m ? (m[4] ? m[4] / m[5] : +m[1] + m[2] / m[3]) : parseFloat(String(t).replace(',', '.')) }
// ---- Ropa: los 53 looks, los que arma Isi y sus prendas
const fotoP = (id) => `ropa/prendas/${id}.webp`, dicho = (id) => { const p = ROPA.P[id]; return p ? `${p.n}, ${p.c.toLowerCase()}` : '' }
const lienzo = (ids) => `<span class="lienzo">${ROPA.arma(ids).map((x) => `<img src="${fotoP(x.id)}" alt="" style="left:${x.x.toFixed(2)}%;top:${x.y.toFixed(2)}%;width:${x.w.toFixed(2)}%;z-index:${x.z}">`).join('')}</span>`
const todosLooks = () => [...[...(S.looks || [])].sort((a, b) => b.id - a.id).map((x) => ({ k: `m${x.id}`, mio: x.id, prendas: x.prendas, n: `Look armado por ti: ${x.prendas.map(dicho).filter(Boolean).join('; ')}` })), ...ROPA.looks.map(([k, n, prendas]) => ({ k, n, prendas }))]
// Cada uso queda con su fecha. Por 30 días el look sale apagado; después vuelve a verse, con el tiempo que lleva sin usarse
const REPOSO = 30, usosDe = (k) => (S.looks_usados || []).filter((x) => x.look === k).sort((a, b) => b.fecha.localeCompare(a.fecha)), diasDe = (f) => Math.max(0, Math.round((F(hoy()) - F(f)) / 864e5))
const haceL = (f) => { const n = diasDe(f); return n < 14 ? hace(f) : n < 60 ? `hace ${Math.floor(n / 7)} semanas` : n < 365 ? `hace ${Math.floor(n / 30.4)} meses` : `hace más de ${plural(Math.floor(n / 365), 'año', 'años')}` }
const fechaU = (f) => `${dow(f).toLowerCase()} ${F(f).getDate()} de ${ML[F(f).getMonth()]}${f.slice(0, 4) !== hoy().slice(0, 4) ? ' de ' + f.slice(0, 4) : ''}`
const figL = (x) => (x.mio ? lienzo(x.prendas) : `<img src="ropa/looks/${x.k}.jpg" alt="" width="900" height="1200" loading="lazy">`)
const claseL = (U) => (!U.length ? '' : diasDe(U[0].fecha) < REPOSO ? 'si' : 'antes')
const selloL = (U) => (U.length ? `<span class="sello">${TIC}<b>${diasDe(U[0].fecha) ? '' : 'Usado '}${haceL(U[0].fecha)}</b></span>` : '')
const botonU = (x, U) => { const on = U[0]?.fecha === hoy(); return `<button class="uso" data-a="usoL" data-v="${x.k}" aria-pressed="${on}" aria-label="${on ? 'Usado hoy, tocar para quitar' : U.length ? 'Lo usé hoy' : 'Ya lo usé'}: ${h(x.n)}"><i>${TIC}</i>${on ? 'Usado hoy' : U.length ? 'Lo usé hoy' : 'Ya lo usé'}</button>` }
function verLooks() {
  const T = todosLooks().map((x) => ({ x, U: usosDe(x.k) })), usados = T.filter((y) => y.U.length), L = filtroL === 'sin' ? T.filter((y) => !y.U.length) : filtroL === 'usados' ? [...usados].sort((a, b) => a.U[0].fecha.localeCompare(b.U[0].fecha)) : T
  return `<div class="chips">${[['todos', 'Todos', T.length], ['sin', 'Sin usar', T.length - usados.length], ['usados', 'Ya usados', usados.length]].map(([k, n, c]) => `<button data-a="filtroL" data-v="${k}" aria-pressed="${filtroL === k}"><b>${n} ${c}</b></button>`).join('')}</div>${filtroL === 'usados' && usados.length > 1 ? '<p class="m">Primero los que llevas más tiempo sin usar, por si quieres repetir.</p>' : ''}
    ${L.length ? `<div class="looks">${L.map(({ x, U }) => `<article class="look ${claseL(U)}"><button class="ver" data-a="verL" data-v="${x.k}" aria-label="Ver más grande${U.length ? ' y sus fechas' : ''}: ${h(x.n)}">${figL(x)}${selloL(U)}</button>${botonU(x, U)}${U.length || x.mio ? `<div class="pieL">${U.length ? `<button data-a="verL" data-v="${x.k}">${U.length > 1 ? `${U.length} veces` : '1 vez'} · ${corta(U[0].fecha).slice(4)}</button>` : ''}${x.mio ? `<button data-a="borraLook" data-v="${x.mio}">Borrar</button>` : ''}</div>` : ''}</article>`).join('')}</div>` : `<div class="card"><b>${filtroL === 'sin' ? 'Ya usaste todos tus looks' : 'Todavía no marcas ninguno'}</b><small>${filtroL === 'sin' ? 'En "Ya usados" están primero los que llevas más tiempo sin repetir.' : 'Toca "Ya lo usé" en un look y queda con la fecha.'}</small></div>`}`
}
const fichaL = (k) => { const x = todosLooks().find((y) => y.k === k), U = usosDe(k), otro = `<form data-f="otroDia" data-v="${k}" class="otrod">${campo('fecha', U.length ? '¿Lo usaste otro día?' : '¿Qué día lo usaste?', mas(hoy(), -1), `type="date" required max="${hoy()}"`)}<button class="b s">Anotar</button></form>`, atras = deP ? `<button class="volver" data-a="verP" data-v="${deP}|${k}">‹ Volver a los looks con esta prenda</button>` : ''; if (!x) return
  if (!U.length) return abrir('', `<div class="look gran solo"><div class="fondoL"><span class="ver" role="img" aria-label="${h(x.n)}">${figL(x)}</span></div>${botonU(x, U).replace('Ya lo usé</button>', 'Lo usé hoy</button>')}</div><details class="otroL"><summary>Lo usé otro día</summary>${otro}</details>${atras}`)
  abrir(`Lo has usado ${plural(U.length, 'vez', 'veces')}`, `<div class="look gran"><span class="ver">${figL(x)}</span>${botonU(x, U)}</div>
  ${U.length ? `<section><h3>Cuándo lo usaste</h3><div class="lista fechasL">${U.map((u) => `<div><span><b>${fechaU(u.fecha).replace(/^./, (c) => c.toUpperCase())}</b><small>${haceL(u.fecha).replace(/^./, (c) => c.toUpperCase())}</small></span><button class="edit" data-a="quitaU" data-v="${u.id}|${k}" aria-label="Quitar el ${fechaU(u.fecha)}">Quitar</button></div>`).join('')}</div></section>` : ''}
  ${otro}${atras}`) }
// Al tocar una prenda: sus looks para deslizar. Primero los que no ha usado y después los que lleva más tiempo sin usar
let deP = '', looksP = []
const verPrenda = (id, k) => { const u = (x) => usosDe(x.k)[0]?.fecha || ''
  if (deP !== id || !k) looksP = todosLooks().filter((x) => x.prendas.includes(id)).sort((a, b) => u(a).localeCompare(u(b))).map((x) => x.k)
  deP = id; abrir(`<span class="cabP"><img src="${fotoP(id)}" alt=""><span>${h(ROPA.P[id].n)}<small>${looksP.length ? plural(looksP.length, 'look', 'looks') + ' con esta prenda' : 'Todavía sin looks'}</small></span></span>`, '<div id="looksP"></div>'); pintaP(Math.max(0, looksP.indexOf(k))) }
function pintaP(en) {
  const T = todosLooks(), L = looksP.map((k) => T.find((x) => x.k === k)).filter(Boolean), n = L.length, e0 = $('#looksP .rielP'), i = Math.min(n - 1, en ?? (e0 ? cualP(e0) : 0))
  $('#looksP').innerHTML = n ? `<div class="marcoP"><div class="rielP" tabindex="0" role="group" aria-label="Looks con esta prenda, desliza hacia el lado">${L.map((x) => { const U = usosDe(x.k); return `<article class="look ${U.length ? 'antes' : ''}"><button class="ver" data-a="verL" data-v="${x.k}" aria-label="Ver más grande: ${h(x.n)}">${figL(x).replace(' loading="lazy"', '')}${selloL(U)}</button>${botonU(x, U)}</article>` }).join('')}</div>${n > 1 ? [-1, 1].map((d) => `<button class="pasaC ${d < 0 ? 'iz' : 'de'}" data-a="pasaP" data-v="${d}" aria-label="Look ${d < 0 ? 'anterior' : 'siguiente'}">${flecha(d)}</button>`).join('') : ''}</div><p class="m cuentaP" aria-live="polite">${i + 1} de ${n}</p>` : '<p class="m">Puedes armar uno en "Armar look".</p>'
  irP(i, false); if (n) marcaP($('#looksP .rielP'))
}
const pasoP = (e) => (e.children[1] ? e.children[1].offsetLeft - e.children[0].offsetLeft : e.clientWidth), cualP = (e) => Math.max(0, Math.min(e.children.length - 1, Math.round(e.scrollLeft / pasoP(e))))
const marcaP = (e) => { const i = cualP(e), n = e.children.length; $('.cuentaP').textContent = `${i + 1} de ${n}`; e.parentNode.dataset.en = i === 0 ? 'ini' : i === n - 1 ? 'fin' : '' }
const irP = (i, suave = true) => { const e = $('#looksP .rielP'); if (e) e.scrollTo({ left: i * pasoP(e), behavior: suave && !quieto.matches ? 'smooth' : 'instant' }) }
const anotaUso = async (look, fecha) => { const x = await datos.agrega('looks_usados', { look, fecha }); S.looks_usados = [...S.looks_usados.filter((y) => y.id && y.id !== x.id), x]; pinta() }
// Una prenda por categoría; polera o blusa, pantalón o jeans, una sola capa, zapatos o zapatillas
const PAR = [['poleras', 'blusas'], ['pantalones', 'jeans'], ['chaquetas', 'sueteres-y-chalecos'], ['zapatos', 'zapatillas']]
const tapa = (k) => PAR.find((x) => x.includes(k)) || [k]
// Deslizar: las poleras y blusas arriba, los pantalones y jeans abajo, a su tamaño real y unidos en la cintura
const RIEL = { a: ROPA.prendas.filter((p) => PAR[0].includes(p[1])).map((p) => ROPA.P[p[0]]), b: ROPA.prendas.filter((p) => PAR[1].includes(p[1])).map((p) => ROPA.P[p[0]]) }
const CINT = Math.max(...RIEL.a.map((p) => p.h - p.solapa)), SOL = Math.max(...RIEL.a.map((p) => p.solapa)), LARGO = Math.max(...RIEL.b.map((p) => p.h))
const enRiel = (k) => RIEL[k].findIndex((p) => puesto.includes(p.id)), otrasR = () => puesto.filter((x) => !RIEL.a.includes(ROPA.P[x]) && !RIEL.b.includes(ROPA.P[x]))
const porFuera = () => { const a = RIEL.a[enRiel('a')]; return !!a && (a.modo === 2 || (a.modo === 1 && !puesto.some((x) => ROPA.P[x].k === 'cinturones'))) }
const dichoR = () => ['a', 'b'].map((k) => dicho(RIEL[k][enRiel(k)].id)).join(' con ')
const flecha = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`
function verDeslizar() {
  for (const k of ['a', 'b']) if (enRiel(k) < 0) puesto = [...puesto, RIEL[k][0].id]
  const riel = (k, t) => { const i = enRiel(k); return `<div class="rr r${k}" data-r="${k}" tabindex="0" role="group" aria-label="${t}, desliza hacia el lado">${RIEL[k].map((p, j) => `<button class="${j === i ? 'on' : ''}" data-a="irR" data-v="${k}${j}" tabindex="-1" aria-label="${h(dicho(p.id))}"><img src="${fotoP(p.id)}" alt="" draggable="false" style="width:calc(var(--u)*${p.w})${k === 'a' ? `;margin-bottom:calc(var(--u)*${SOL - p.solapa})` : ''}"></button>`).join('')}</div>` }, O = otrasR()
  const pasa = (k, t) => [-1, 1].map((d) => `<button class="pasaR p${k} ${d < 0 ? 'iz' : 'de'}" data-a="pasaR" data-v="${k}${d}" aria-label="${d < 0 ? 'Anterior' : 'Siguiente'}: ${t}">${flecha(d)}</button>`).join('')
  return `<div class="desliza ${porFuera() ? 'fuera' : ''}" style="--t:${CINT + LARGO + 8};--ci:${CINT + 4};--so:${SOL};--la:${LARGO + 4}">${riel('a', 'Poleras y blusas')}${riel('b', 'Pantalones y jeans')}${pasa('a', 'polera o blusa')}${pasa('b', 'pantalón o jeans')}</div><p class="quedaR oculto" aria-live="polite">${h(dichoR())}</p>
    ${O.length ? `<div class="tambien"><span>También lleva</span>${O.map((x) => `<img src="${fotoP(x)}" alt="${h(dicho(x))}">`).join('')}</div>` : ''}
    <div class="fila"><button class="b s" data-a="sumaR">${O.length ? 'Cambiar lo demás' : 'Sumar zapatos, bolso y más'}</button><button class="b" data-a="guardaL">Guardar look</button></div>`
}
const irRiel = (k, i, suave = true) => { const e = $(`.rr[data-r=${k}]`), b = e?.children[i]; if (b) e.scrollTo({ left: i * b.offsetWidth, behavior: suave && !quieto.matches ? 'smooth' : 'instant' }) }
// Carruseles: lo que queda al medio es lo elegido. Al volver a pintar, cada uno sigue donde estaba
const vaEn = new Map()
document.addEventListener('scroll', ({ target: e }) => {
  if (!e.dataset) return
  if (e.classList.contains('rielP')) { marcaP(e); return }
  if (e.dataset.r) { const k = e.dataset.r, i = Math.round(e.scrollLeft / e.children[0].offsetWidth), p = RIEL[k][i], ya = enRiel(k); if (!p || i === ya) return
    puesto = puesto.map((x) => (x === RIEL[k][ya]?.id ? p.id : x)); [...e.children].forEach((b, j) => b.classList.toggle('on', j === i)); e.parentNode.classList.toggle('fuera', porFuera()); $('.quedaR').textContent = dichoR() }
  else if (e.dataset.c) { const i = Math.round(e.scrollLeft / e.clientWidth), c = e.closest('.post'); vaEn.set(e.dataset.c, i); marcaC(c, i) }
}, { capture: true, passive: true })
const marcaC = (c, i) => { const P = c.querySelectorAll('.puntos i'); $('.ncar', c).textContent = `${i + 1}/${P.length}`; P.forEach((x, j) => x.classList.toggle('on', j === i)); $('.car', c).dataset.en = i === 0 ? 'ini' : i === P.length - 1 ? 'fin' : '' }
const acomoda = () => { for (const k of ['a', 'b']) irRiel(k, enRiel(k), false); main.querySelectorAll('.riel').forEach((e) => { const i = vaEn.get(e.dataset.c); if (i) { e.scrollTo({ left: i * e.clientWidth, behavior: 'instant' }); marcaC(e.closest('.post'), i) } }) }
addEventListener('resize', () => S && acomoda())
const verArmar = () => `<div class="chips modoA">${[['deslizar', 'Deslizar'], ['elegir', 'Elegir una a una']].map(([k, n]) => `<button data-a="modoA" data-v="${k}" aria-pressed="${modoA === k}"><b>${n}</b></button>`).join('')}</div>${modoA === 'deslizar' ? verDeslizar() : verElegir()}`
function verElegir() {
  const de = (k) => ROPA.prendas.filter((p) => p[1] === k)
  return `<div class="armado"><div class="card marco">${puesto.length ? lienzo(puesto) : '<span class="lienzo vac"><span>Elige prendas abajo y aquí ves cómo quedan juntas</span></span>'}</div><div class="bts"><button class="b s" data-a="vaciaL" ${puesto.length ? '' : 'disabled'}>Empezar de nuevo</button><button class="b" data-a="guardaL" ${puesto.length > 1 ? '' : 'disabled'}>Guardar look</button></div><div class="chips">${ROPA.cats.map(([k, n]) => `<button data-a="catR" data-v="${k}" aria-pressed="${k === catR}"><b>${n}${puesto.some((x) => ROPA.P[x].k === k) ? ' ✓' : ''}</b></button>`).join('')}</div></div>
    <div class="ropas">${de(catR).map((p) => `<button class="pr" data-a="ponR" data-v="${p[0]}" aria-pressed="${puesto.includes(p[0])}" aria-label="${h(dicho(p[0]))}"><img src="${fotoP(p[0])}" alt=""><i>${TIC}</i></button>`).join('')}</div>`
}
const verPrendas = () => ROPA.cats.map(([k, n]) => `<section><h2>${n}</h2><div class="ropas">${ROPA.prendas.filter((p) => p[1] === k).map((p) => `<button class="pr" data-a="verP" data-v="${p[0]}" aria-label="Ver los looks con ${h(dicho(p[0]))}"><img src="${fotoP(p[0])}" alt="" width="${p[4]}" height="${p[5]}" loading="lazy"></button>`).join('')}</div></section>`).join('')
// ---- Otra comida para un día
const recetasO = () => { const q = sinTilde(buscaO.trim()), L = recetasTodas().filter((r) => !r.snack && r.g !== 'd' && r.g !== 'p' && r.pasos.length && (!q || sinTilde(r.nombre + ' ' + r.i.join(' ')).includes(q))); return L.slice(0, q ? 12 : 5).map((r) => `<button class="item opc" data-a="otraDe" data-v="r|${r.id}"><span class="mini">${r.url ? `<img src="${h(r.url)}" alt="">` : figura(r)}</span><div><b>${h(r.nombre)}</b><small>${[rotulo(r), r.tt || (r.min ? duracion(r.min) : '')].filter(Boolean).map(h).join(' · ')}</small></div></button>`).join('') || '<p class="m">No hay recetas con eso.</p>' }
const botonOtra = (f) => { const d = D(f); if (!cocina() || !d || f < hoy()) return ''; const c = motor().cambiada(f); return c ? `<button class="b s" data-a="vuelve" data-v="${f}">Volver a lo que tocaba</button>` : `<button class="b s" data-a="otra" data-v="${f}">${libre(d.cena) ? 'Poner una comida este día' : '¿No te apetece? Elige otra cena'}</button>` }

const V = {
  inicio() {
    const f = ahora(), d = D(f), yo = S.yo.nombre, T = tareas(f), papa = soy('Mauricio'), mias_ = T.filter((x) => x.q === yo && !x.coc), coc = T.find((x) => x.q === yo && x.coc), prox = papa && viajes().find((x) => x.fecha > f && x.falta), al = almuerzoDe(yo, d), prim = S.dias[0]?.fecha
    return `${arriba('Lo que te toca hoy')}${soy('Isi') ? `<div class="m bajo fsem"><span>${fechaL(f)}</span><a class="lk" href="#semana">Ver la semana</a></div>` : `<p class="m bajo">${fechaL(f)}</p>`}
    ${activar()}
    <section>${coc ? hero(d, yo, true) : ''}${mias_.length ? `<div class="card lista">${mias_.map((x) => `<div class="tar ${hecho(x.k) ? 'si' : ''}">${check(x.k, x.x)}<div><b>${h(x.x)}</b>${x.s ? `<small>${h(x.s)}</small>` : ''}${x.l ? `<a class="lk" href="${x.l}" ${x.v ? `data-a="viaje" data-v="${x.v}"` : ''}>Ver la lista</a>` : ''}</div><span class="m">${h(x.h || '')}</span></div>`).join('')}</div>` : coc ? '' : `<div class="card"><b>Hoy no te toca nada</b>${prox ? `<small>La próxima feria es el ${dow(prox.fecha).toLowerCase()} ${F(prox.fecha).getDate()}</small>` : ''}</div>`}</section>
    ${margen(f, yo)}${seTermina(f, yo)}
    ${fuera(d) ? '<section class="card"><b>Estos días no estás en el menú</b><small>Isi y Mauricio comen de a dos. En Menú puedes ver qué toca.</small></section>' : d ? `<section><h2>Lo que comes hoy</h2><div class="platos">${al ? (al.k ? comida(al.t, al.x, al.s, macros(al.k.alm_kcal, al.k.alm_prot), f, (yo === 'Balti' && d.ens_vianda) || d.ens_alm) : `<div class="comida sola"><span><small>${al.t}</small><b>${h(al.x)}</b></span></div>`) : '<div class="comida sola"><span><small>Almuerzo</small><b>Almuerzas en el trabajo</b></span></div>'}${libre(d.cena) ? '<div class="comida sola"><span><small>Cena</small><b>Libre, o lo que quede en el refri</b></span></div>' : comida('Cena', d.cena, papa && d.cocina && !wraps(d) ? '' : quienCena(d), macros(d.cena_kcal, d.cena_prot), f, d.ens_cena, altTxt(d))}</div></section>` : `<section class="card"><b>${prim && f < prim ? `El menú parte el ${corta(prim)}` : 'No hay menú para hoy'}</b></section>`}
`
  },
  semana() { return V.menu() },
  menu() {
    if (soy('Mauricio')) return menuM()
    const W = [...new Set(S.dias.map((d) => domingo(d.fecha)))]; if (!W.includes(semana)) semana = W.includes(domingo(ahora())) ? domingo(ahora()) : W.find((w) => w > hoy()) || W[W.length - 1]
    const i = W.indexOf(semana), tramo = (w) => `${corta(w).slice(4)} al ${corta(mas(w, 6)).slice(4)}`, b = (n, l, t) => (W[n] ? `<button data-a="semana" data-v="${W[n]}" aria-label="${l}">${t}</button>` : '<span></span>')
    const cab = `${soy('Isi') ? `<a class="volver" href="#inicio">‹ Hoy</a><h1>${plano === 'mes' ? 'El mes' : 'La semana'}</h1>` : '<h1>Menú</h1>'}${segm('plano', [['semana', 'Semana'], ['mes', 'Mes']], plano)}`
    const M = delMes(semana), m1 = W[W.indexOf(M[0]) - 1], m2 = W[W.indexOf(M[M.length - 1]) + 1], bm = (w, l, t) => (w ? `<button data-a="semana" data-v="${w}" aria-label="${l}">${t}</button>` : '<span></span>')
    const pagMes = m1 || m2 ? `<div class="pag">${bm(m1, 'Mes anterior', '‹')}<h2 style="text-align:center">${corta(M[0]).slice(4)} al ${corta(mas(M[M.length - 1], 6)).slice(4)}</h2>${bm(m2, 'Mes siguiente', '›')}</div>` : ''
    const hojas = (t, L) => soy('Mauricio') ? '' : `<section class="card" style="display:grid;gap:12px"><h2>${t}</h2>${L.map((x) => `<div class="hj"><b>${x[0]}</b><button data-a="imprimir" data-v="${x[1]}">Imprimir</button><a target="_blank" rel="noopener" href="${h(wa(x[2]))}">WhatsApp</a></div>`).join('')}</section>`
    if (plano === 'mes') return `${cab}${pagMes}${delMes(semana).map((w) => `<section class="card mesl"><h2>Semana ${numSem(w)}<small>${tramo(w)}</small></h2><div class="ml cb"><span>Día</span><span>Almuerzo</span><span>Cena</span></div>${S.dias.filter((d) => domingo(d.fecha) === w).map((d) => `<a class="ml ${d.fecha === hoy() ? 'hoy' : ''}" href="#dia-${d.fecha}"><b>${dow(d.fecha).slice(0, 3)} ${F(d.fecha).getDate()}</b><span>${h(d.alm_corto)}</span><span>${h(d.cena_corto)}</span></a>`).join('')}</section>`).join('')}${hojas('Hoja para el refri', [['Todo el mes', 'mes', textoMes()]])}`
    return `${cab}<div class="pag">${b(i - 1, 'Semana anterior', '‹')}<div style="text-align:center"><h2>Semana ${numSem(semana)}</h2><p class="m">${tramo(semana)}${dos(S.dias.find((d) => domingo(d.fecha) === semana)) ? ' · para 2' : ''}</p></div>${b(i + 1, 'Semana siguiente', '›')}</div>
    ${S.dias.filter((d) => domingo(d.fecha) === semana).map((d) => `<a class="card md ${d.fecha === hoy() ? 'hoy' : ''}" href="#dia-${d.fecha}"><div class="top"><b>${dow(d.fecha)} ${F(d.fecha).getDate()}${d.fecha === hoy() ? ' · hoy' : ''}</b><small>${h(d.receta?.startsWith('lun') ? /^Hamb/.test(R(d.receta)?.nombre) ? 'Isi hace hamburguesas y arroz' : 'Isi hace arroz' : quienCocina(d))}</small></div>${libre(d.cena) ? '<p class="m">Libre. Se come lo que quede en el refri</p>' : `<dl><dt>Almuerzo</dt><dd>${h(d.almuerzo)}${d.alm_balti ? `<small class="en">Balti: su pote de ${h(d.alm_balti.toLowerCase())}</small>` : ''}${d.ens_alm ? `<small class="en">${h(enTxt(d.ens_alm))}</small>` : ''}</dd><dt>Cena</dt><dd>${h(d.cena)}${d.ens_cena ? `<small class="en">${h(enTxt(d.ens_cena))}</small>` : ''}${altTxt(d)}</dd></dl>`}</a>`).join('')}
    ${hojas('Hoja para el refri', [['Esta semana', 'semana', textoSemana(semana)]])}`
  },
  dia(f) {
    const d = D(f); if (soy('Mauricio') && d) { diaMenu = f; plano = 'dia'; return menuM() } if (!d) return '<h1>No hay menú para ese día</h1><a class="b" href="' + (soy('Isi') ? '#semana' : '#menu') + '">' + (soy('Isi') ? 'Ver la semana' : 'Ver el menú') + '</a>'
    const T = tareas(f), pl = (t, x, k, p, s, b, e, alt = '') => `<section class="card plato">${platoDe(x)}<div><div><p class="m">${t}</p><h2>${h(x)}</h2>${e ? `<small class="en">${h(enTxt(e))}</small>` : ''}${alt}<p class="m">${[s, soy('Mauricio') ? '' : macros(k, p)].filter(Boolean).join(' · ')}</p></div>${b}</div></section>`
    if (/^(inicio|semana)/.test(antes)) deHoy = antes === 'inicio'
    return `${soy('Isi') ? (deHoy ? '<a class="volver" href="#inicio">‹ Hoy</a>' : '<a class="volver" href="#semana">‹ La semana</a>') : '<a class="volver" href="#menu">‹ Menú</a>'}<h1>${dow(f)} ${F(f).getDate()} de ${ML[F(f).getMonth()]}</h1>
    ${libre(d.cena) ? `<div class="card"><b>Libre. Se come lo que quede en el refri</b></div>${botonOtra(f)}` : pl('Almuerzo', d.almuerzo, d.alm_kcal, d.alm_prot, F(f).getDay() === 0 || d.feriado ? todos(d) : dos(d) ? 'Mauricio' : d.alm_balti ? `Mauricio. Balti lleva su pote de ${d.alm_balti.toLowerCase()}` : 'Mauricio y Balti', botonCambio(f, 'A'), d.ens_alm) + pl('Cena', d.cena, d.cena_kcal, d.cena_prot, quienCena(d), soy('Mauricio') ? '' : `<a class="b" href="#cocina-${f}">${d.cocina ? 'Ver qué se cocina' : 'Ver cómo'}</a>${botonOtra(f)}`, d.ens_cena, altTxt(d))}
    ${T.length ? `<section><h2>Quién hace qué</h2><div class="card lista">${T.map((x) => `<div class="tarea"><b>${h(x.q)}</b><span>${h(x.x)}</span><span>${h(x.h || '')}</span></div>`).join('')}</div></section>` : ''}`
  },
  // 1. elige el día  2. qué cocinas  3. dónde queda cada cosa
  cocina(f) {
    const yo = S.yo.nombre, d = D(f) || D(ahora()) || (ahora() < S.dias[0].fecha ? S.dias[0] : S.dias[S.dias.length - 1]); f = d.fecha
    const W = [...new Set(S.dias.map((x) => domingo(x.fecha)))], w = domingo(f), i = W.indexOf(w), b = (n, l, t) => (W[n] ? `<a href="#cocina-${mas(f, 7 * (n - i))}" aria-label="${l}">${t}</a>` : '<span></span>')
    const cs = cocineros(d), q = cs.length > 1 ? (cs.includes(parte) ? parte : cs.includes(yo) ? yo : cs[0]) : cs[0]
    const cab = `<h1>Cocina</h1><div class="card semana"><div class="pag">${b(i - 1, 'Semana anterior', '‹')}<h2>Semana ${numSem(w)}</h2>${b(i + 1, 'Semana siguiente', '›')}</div><div class="tira7">${S.dias.filter((x) => domingo(x.fecha) === w).map((x) => { const c = cocineros(x); return `<a href="#cocina-${x.fecha}" class="${c.includes(yo) ? 'mio' : ''}" ${x.fecha === f ? 'aria-current="date"' : ''}><span>${dow(x.fecha).slice(0, 3)}</span><b>${F(x.fecha).getDate()}</b><small>${c.length > 1 ? 'Los 2' : c[0] || (x.receta ? 'Nadie' : 'Libre')}</small></a>` }).join('')}</div></div>`
    const nfz = (S.congelados || []).length, irFz = `<a class="card irfz" href="${soy('Isi') ? '#compras-freezer' : '#freezer'}"><i>${ico(SITIO.freezer[1])}</i><span><b>Lo que hay en el freezer</b><small>${nfz ? plural(nfz, 'cosa anotada', 'cosas anotadas') : 'Todavía no anotas nada'}</small></span></a>`
    const snk = `<section><h2>Snacks</h2><p class="m">Para cuando se te antoje. No están en el menú.</p><div class="recs">${recetasTodas().filter((r) => r.snack).map(tarjeta).join('')}</div><button class="b s" data-a="nuevaReceta" data-v="" data-snack="1">Agregar un snack</button></section>
    <a class="lk" style="justify-self:center" href="#recetario">Ver el recetario de todos ›</a>`
    if (!d.receta) return cab + `<div class="card"><b>${dow(f)} ${F(f).getDate()}: no se cocina</b><small>Día libre. Se come lo que quede en el refri.</small></div>${botonOtra(f)}${irFz}` + snk
    const r = R(d.receta), filas = (L) => `<div class="card lista">${L.map((t, n) => { const k = `${f}|c|${t.id}`, on = hecho(k); return `<div class="prep ${on ? 'si' : ''}"><button class="num" data-a="hecho" data-v="${k}" aria-pressed="${!!on}" aria-label="${h(t.n)}, listo">${on ? TIC : L.length > 1 ? n + 1 : ''}</button><a href="#receta-${f}-${t.id}"><span class="img">${ART.prod(t.arte)}</span><span><b>${h(nomT(t))}</b><small>${t.m} min</small><small class="para">${h(t.para)}</small>${t.lim && !on && limite(f, t) >= ahora() ? `<small class="plazo ${limite(f, t) > f ? 'hol' : ''}">Hasta ${h(hasta(f, t))}</small>` : ''}</span></a></div>` }).join('')}</div>`
    const suyas = q ? mias(d, q) : r.tandas, cada = q ? r.tandas.filter((t) => t.q === 'Cada uno') : [], rep = r.reparto.filter((x) => q && (!x.p || x.p === q)), ex = cada.length ? `<section><h2>La cena, cada uno la suya</h2>${filas(cada)}</section>` : ''
    return `${cab}${cs.length > 1 ? segm('parte', cs.map((x) => [x, x === yo ? 'Tu parte' : 'Lo de ' + x]), q) : ''}
    ${q ? hero(d, q) : `<div class="card"><b>${dow(f)} ${F(f).getDate()}: no se cocina</b><small>La cena ya está hecha, solo se calienta.</small></div>`}
    ${botonOtra(f)}
    ${q === yo || !q ? '' : ex}
    <section><h2>${!q ? 'Cómo se calienta' : q === yo ? 'Primero, cocina' : `Lo que cocina ${h(q)}`}</h2>${q === yo ? '<p class="m">Toca cada una para ver la receta.</p>' : ''}${filas(suyas)}</section>
    ${rep.length ? `<section><h2>${q === yo ? 'Después, guarda' : 'Dónde queda cada cosa'}</h2><div class="card lista">${Object.keys(SITIO).map((a) => { const L = rep.filter((x) => x.a === a); return L.length ? `<div class="sitio ${a}"><i>${ico(SITIO[a][1])}</i><div><b>${SITIO[a][0]}</b>${L.map((x) => `<p><strong>${h(x.t)}</strong> <span>${h(x.q)}</span><br>${hn(x.x)}</p>`).join('')}</div></div>` : '' }).join('')}</div></section>` : ''}
    ${q === yo ? ex : ''}
    ${irFz}${snk}`
  },
  // Una sola preparación por pantalla
  receta(v) {
    const f = v.slice(0, 10), d = D(f), r = d && R(d.receta), t = r?.tandas.find((x) => x.id === v.slice(11)); if (!t) return V.cocina(f)
    const q = t.q || d.cocina, L = r.tandas.filter((x) => (x.q || d.cocina) === q), n = L.indexOf(t), k = `${f}|c|${t.id}`, on = hecho(k), sig = L.find((x, i) => i > n && !hecho(`${f}|c|${x.id}`)) || L.find((x) => x !== t && !hecho(`${f}|c|${x.id}`))
    return `<a class="volver" href="#cocina-${f}">‹ ${dow(f)} ${F(f).getDate()}</a>
    <header class="rec"><span class="img">${ART.prod(t.arte)}</span><div>${L.length > 1 ? `<p class="m">${n + 1} de ${L.length}</p>` : ''}<h1>${h(nomT(t))}</h1></div></header>
    <div class="card datos"><p><small>Tiempo</small><b>${t.m} min</b></p><p><small>${t.b ? 'Lo que toca' : 'Cuánto'}</small><b>${h(t.c)}</b></p>${t.u ? '' : `<p><small>Para</small><b class="para">${h(t.para)}</b></p>`}</div>
    ${eligePorc(t, k)}
    ${seCome(f, t)}
    ${t.i.length ? `<section><h2>Necesitas</h2>${pistaIng(t)}<div class="card lista">${listaIng(t.i, k, conTm(t), factor(t, k))}</div></section>` : ''}
    ${verPasos(t, k)}
    ${t.v ? video(t.v) : ''}
    ${t.u && !t.cg ? `<button class="b s" data-a="congela" data-v="${h(t.n.replace(/ AB$/, ''))}">Anotar lo que congelé</button>` : ''}
    <div class="fin"><button class="b ${on ? 's' : ''}" data-a="termine" data-v="${k}">${on ? 'Marcar como pendiente' : 'Terminé'}</button>${sig ? `<a class="lk" href="#receta-${f}-${sig.id}">${L.indexOf(sig) < n ? 'Te falta' : on ? 'Sigue' : 'Después sigue'}: ${h(sig.n)} ›</a>` : on ? `<a class="lk" href="#cocina-${f}">Ver qué guardar ›</a>` : ''}</div>`
  },
  compras(x) {
    if (x === 'freezer' || x === 'lista') inv = x
    return `<h1>Inventario</h1>${segm('inv', [['lista', 'Lista del súper'], ['freezer', 'Freezer']], inv)}${inv === 'freezer' ? verFreezer() : verLista()}`
  },
  freezer() { return `<a class="volver" href="#cocina">‹ Cocina</a><h1>Freezer</h1>${verFreezer()}` },
  ropa() {
    return `<h1>Ropa</h1>${segm('ropa', [['looks', 'Looks'], ['armar', 'Armar look'], ['prendas', 'Prendas']], parteR)}${{ looks: verLooks, armar: verArmar, prendas: verPrendas }[parteR]()}`
  },
  fotos() {
    const G = gente(); if (verDe && !G.some((p) => p.id === verDe)) verDe = ''
    const L = S.comidas.filter((c) => !verDe || c.persona === verDe), lib = cocina() ? `${hayVista('recetario') ? '' : `<a href="#recetario" aria-label="Recetas">${ico(NAV.recetario)}</a>`}<a href="#guardado" aria-label="Guardado">${ico(NAV.guardado)}</a>` : ''
    return `${arriba(`Hola, ${h(S.yo.nombre)}`, lib)}
    <div class="circ" style="--n:${G.length + 1}"><button data-a="nuevaFoto"><i>${ico(NAV.fotos)}</i>Tu foto</button>${G.map((p) => `<button data-a="verDe" data-v="${p.id}" aria-pressed="${verDe === p.id}">${cara(p.nombre)}${h(p.nombre)}</button>`).join('')}</div>
    ${tocaHoy()}${sabias()}${activar()}
    ${verDe ? `<div class="top"><h2>Las fotos de ${h(per(verDe).nombre)}</h2><button class="edit" data-a="verDe" data-v="">Ver todas</button></div>` : ''}
    ${L.map(post).join('') || `<div class="card"><b>Todavía no hay fotos</b><small>${verDe ? '' : 'Toca "Tu foto" y sube la primera.'}</small></div>`}`
  },
  guardado() {
    const L = (S.guardados || []).map((x) => S.comidas.find((c) => c.id === x.comida) || S.viejas?.find((c) => c.id === x.comida)).filter(Boolean)
    return `${hayVista('guardado') ? arriba('Guardado') : '<a class="volver" href="#fotos">‹ Fotos</a><h1>Guardado</h1>'}<p class="m">Solo tú ves lo que guardas.</p>
    ${L.length ? `<div class="recs">${L.map((c) => `<button class="card rc" data-a="verFoto" data-v="${c.id}">${imagen(c.url, nombreFoto(c))}${varias(c) ? `<i class="cuantas">${c.urls.length} fotos</i>` : ''}<span class="et"><b>${h(nombreFoto(c))}</b><small>${h(per(c.persona).nombre)}</small></span></button>`).join('')}</div>` : `<div class="card"><b>Todavía no guardas nada</b><small>En cada foto, toca el marcador que está al lado de Comentar.</small></div>`}`
  },
  recetario(id) {
    const r = id && recetasTodas().find((x) => x.id === id)
    if (!r) return `${hayVista('recetario') ? arriba(soloAB() ? `Recetas de<br>${AB}` : 'Recetas') : '<a class="volver" href="#fotos">‹ Fotos</a><h1>Recetas</h1>'}${soloAB() ? '' : '<button class="b" data-a="nuevaReceta" data-v="">Subir una receta</button>'}
    <input type="search" name="buscaR" data-b="buscaR" placeholder="${soloAB() ? 'Buscar una receta' : 'Buscar receta o ingrediente'}" aria-label="Buscar receta o ingrediente" value="${h(buscaR)}" autocomplete="off">
    <div class="chips">${(soloAB() ? [['todas', 'Todas'], ['c', 'Comidas'], ['d', 'Dulces'], ['p', 'Pan']] : [['todas', 'Todas'], ['ab', AB], ['nuestras', 'Nuestras'], ['snacks', 'Snacks'], ['menu', 'Menú']]).map((x) => `<button data-a="filtroR" data-v="${x[0]}" aria-pressed="${filtroR === x[0]}"><b>${x[1]}</b></button>`).join('')}</div>
    <div class="recs" id="recs">${tarjetas()}</div>`
    const k = 'rec' + r.id
    return `<a class="volver" href="#${r.snack && hayVista('cocina') ? 'cocina' : 'recetario'}">‹ ${r.snack && hayVista('cocina') ? 'Cocina' : 'Recetas'}</a>
    <article class="card plato recg">${r.persona ? r.url ? imagen(r.url, r.nombre, 'grande') : '' : figura(r)}<div><h1>${h(r.nombre)}</h1><div class="autor">${r.persona ? `${cara(per(r.persona).nombre)}<span>Receta de <b>${h(per(r.persona).nombre)}</b></span>` : `<span>${r.snack ? r.de ? `Snack, de <b>${h(r.de)}</b>` : 'Snack' : r.ab ? `Receta de <b>${h(r.de)}</b>` : r.casa ? 'Receta de la casa' : 'Del menú de la casa'}</span>`}</div>${r.min || r.cuanto ? `<p class="m">${[r.tt || (r.min ? duracion(r.min) : ''), r.cuanto].filter(Boolean).map(h).join(' · ')}</p>` : ''}</div></article>
    ${r.nota ? `<div class="card"><b>${h(r.nota)}</b></div>` : ''}
    ${eligePorc(r, k)}
    ${r.i.length ? `<section><h2>Ingredientes</h2>${pistaIng(r)}<div class="card lista">${listaIng(r.persona ? r.i.map((x) => x.replace(/\|/g, '/')) : r.i, k, conTm(r), factor(r, k))}</div></section>` : ''}
    ${r.pasos.length ? verPasos(r, k) : ''}
    ${tipsDe(r).length ? `<section><h2>Consejos</h2><div class="card"><ul class="tips">${tipsDe(r).map((x) => `<li>${hn(x)}</li>`).join('')}</ul></div></section>` : ''}
    ${r.v ? video(r.v) : ''}
    ${cocina() ? `<button class="b s" data-a="congela" data-v="${h(r.nombre)}">Anotar lo que congelé</button>` : ''}
    ${r.persona === S.yo.id ? `<div class="fila"><button class="b s" data-a="nuevaReceta" data-v="${r.id.slice(1)}">Editar</button><button class="b r" data-a="borraReceta" data-v="${r.id.slice(1)}">Borrar</button></div>` : ''}`
  },
  ajustes() {
    const mio = colorDe(S.yo.nombre), L = propios()
    return `<a class="volver" href="#fotos">‹ Fotos</a><h1>Ajustes</h1>
    <section><h2>Tu color</h2><p class="m">Este tono lo ves solo tú. Los demás te siguen viendo con tu color de siempre.</p><div class="card colores">${tonosDe(S.yo.nombre).map((x) => `<button data-a="color" data-v="${x[1]}" aria-pressed="${x[1] === mio}"><i style="background:${x[1]};--on:${encima(x[1])}">${TIC}</i>${x[0]}</button>`).join('')}</div></section>
    <section><h2>Tus avisos</h2><div class="card avi"><div><b>${avisosOn ? 'Activados en este celular' : 'Apagados en este celular'}</b><small>${avisosOn ? 'Mándate uno para ver que llega.' : 'Actívalos para que te lleguen.'}</small></div><button class="edit" data-a="${avisosOn ? 'probar' : 'avisos'}">${avisosOn ? 'Probar' : 'Activar'}</button></div></section>
    <section><h2>Hábitos de todos</h2><div class="card lista">${habDe(S.yo.id).slice(0, 3).map((x) => `<div class="aj"><i style="background:${x[3]};color:${x[4]}">${ico(x[5])}</i><b>${x[1]}</b></div>`).join('')}</div></section>
    <section><h2>Tus hábitos</h2><p class="m">Estos los ves solo tú.</p>${L.length ? `<div class="card lista">${L.map((x) => `<div class="aj"><i style="background:${x[3]};color:${x[4]}">${ico(x[5])}</i><b>${h(x[1])}</b><button class="edit" data-a="editaHabito" data-v="${x[0].slice(1)}" aria-label="Editar ${h(x[1])}">Editar</button></div>`).join('')}</div>` : ''}<button class="b s" data-a="editaHabito" data-v="">Agregar hábito</button></section>
    <button class="edit" style="justify-self:center" data-a="salir">Cambiar de persona</button>`
  },
  habitos() {
    const M = new Set(S.habitos.map((x) => `${x.persona}|${x.fecha}|${x.habito}`)), si = (p, f, k) => M.has(`${p}|${f}|${k}`)
    const [a, z] = rango(), DD = []; for (let f = a; f <= z; f = mas(f, 1)) DD.push(f)
    const t = modo === 'semana' ? (a === domingo(hoy()) ? 'Esta semana' : `${corta(a).slice(4)} al ${corta(z).slice(4)}`) : modo === 'ano' ? a.slice(0, 4) : `${ML[F(a).getMonth()]} ${F(a).getFullYear()}`.replace(/^./, (c) => c.toUpperCase())
    const cel = (p, f, x) => `<i style="${si(p, f, x[0]) ? 'background:' + x[3] : ''}"></i>`
    return `${arriba('¿Qué hiciste hoy?')}
    ${toggles()}
    <button class="mas" data-a="editaHabito" data-v="">+ Agregar un hábito tuyo</button>
    ${segm('modo', [['semana', 'Semana'], ['mes', 'Mes'], ['ano', 'Año']], modo)}
    ${modo === 'ano' ? '<p class="m">Cada cuadrito es un día. Mientras más fuerte el color, más hábitos ese día. Toca un mes para verlo por dentro.</p>' : ''}
    <div class="pag"><button data-a="corre" data-v="-1" aria-label="Anterior">‹</button><h2>${t}</h2><button data-a="corre" data-v="1" aria-label="Siguiente" ${z >= hoy() ? 'disabled' : ''}>›</button></div>
    ${[S.yo, ...gente()].map((p) => { const HAB = habDe(p.id), n = (k) => DD.filter((f) => si(p.id, f, k)).length; const tot = HAB.reduce((s, x) => s + n(x[0]), 0)
      const nom = p.id === S.yo.id ? 'Tú' : p.nombre, tapa = `<div class="quienh">${cara(p.nombre)}<b>${h(nom)}</b><span class="m">${modo === 'semana' ? `${tot} de ${HAB.length * 7}` : plural(tot, 'marca', 'marcas')}</span></div>`, i = (x) => `<span class="ih" style="background:${x[3]};color:${x[4]}" title="${h(x[2])}">${ico(x[5])}</span>`
      if (modo === 'ano') return delAno(p, HAB, DD, si, tapa, n, i)
      return modo === 'semana' ? `<section class="card">${tapa}<div class="sem7"><i></i>${DD.map((f) => `<b class="${f === hoy() ? 'hoy' : ''}">${'DLMMJVS'[F(f).getDay()]}</b>`).join('')}${HAB.map((x) => `${i(x)}${DD.map((f) => cel(p.id, f, x)).join('')}`).join('')}</div><p class="oculto">${HAB.map((x) => `${h(x[2])}: ${plural(n(x[0]), 'día', 'días')}`).join(', ')}</p></section>`
        : `<section class="card">${tapa}${HAB.map((x) => `<div class="mesh">${i(x)}<span class="tira" aria-hidden="true">${DD.map((f) => cel(p.id, f, x)).join('')}</span><span>${plural(n(x[0]), 'día', 'días')}</span></div>`).join('')}</section>` }).join('')}
    ${rachas()}`
  }
}
// Tarjeta grande del día: dibujo, quién, cuánto rato y avance
const hero = (d, q, ir) => {
  const L = mias(d, q), n = listas(d, q), yo = q === S.yo.nombre, fin = n === L.length, e = ir ? 'a' : 'div'
  return `<${e} class="hero ${fin ? 'fin2' : ''}" ${ir ? `href="#cocina-${d.fecha}"` : ''}><div class="pinta">${platoDe(nombreDia(d, q))}${humo}</div><div class="txt"><small>${ir ? `${h(d.hora)} · ${duracion(minutos(d, q))}` : `${dow(d.fecha)} ${F(d.fecha).getDate()} · ${yo ? 'cocinas tú' : 'cocina ' + h(q)} · ${duracion(minutos(d, q))}`}</small><h2>${h(titulo(d))}</h2>${ir ? `<p>${h(lista(L.map((t) => nomT(t).toLowerCase())).replace(/^./, (c) => c.toUpperCase()))}</p>` : ''}<div class="av">${barra(`${d.fecha}${q}`, n, L.length)}<span>${fin ? 'Todo listo' : `${n} de ${L.length}`}</span></div>${ir ? `<span class="b">${fin ? 'Ver' : n ? 'Seguir cocinando' : 'Empezar'}</span>` : ''}</div></${e}>`
}
// Cambiar una comida por otra equivalente (cambios.js arma todo)
const motor = () => cambios.hacer(S, hoy(), escala)
const botonCambio = (f, m) => { if (!cocina() || f <= hoy()) return ''; const b = motor().bloque(f, m); return b && b.d0 > hoy() ? `<button class="b s" data-a="cambiar" data-v="${f}|${m}">Cambiar por otra comida</button>` : '' }
// Menú de Mauricio: por día, semana y mes, con calorías y proteínas
function menuM() {
  const pl = plano, W = dom0(), f0 = S.dias[0]?.fecha, fz = S.dias[S.dias.length - 1]?.fecha
  const cab = arriba('Menú') + segm('plano', [['dia', 'Día'], ['semana', 'Semana'], ['mes', 'Mes']], pl); if (!f0) return cab + '<div class="card"><b>Todavía no hay menú</b></div>'
  const num = (n, t) => `<span><b>${n ? mil(n) : '–'}</b><small>${t}</small></span>`, nums = (k, p) => (k ? `<div class="nums">${num(k, 'calorías')}${num(p, 'g de proteína')}</div>` : '')
  const pag = (a, t, z, s = '') => `<div class="pag">${a ? `<button data-a="irDia" data-v="${a}" aria-label="Anterior">‹</button>` : '<span></span>'}<div><h2>${t}</h2>${s ? `<p class="m">${s}</p>` : ''}</div>${z ? `<button data-a="irDia" data-v="${z}" aria-label="Siguiente">›</button>` : '<span></span>'}</div>`
  const f = D(diaMenu) ? diaMenu : D(hoy()) ? hoy() : hoy() < f0 ? f0 : fz, d = D(f), w = domingo(f)
  if (pl === 'dia') {
    const T = f === hoy() ? tareas(f).filter((x) => x.q === 'Mauricio') : [], n = F(f).getDay(), [k, p] = kc(d), plato = (t, x, k1, p1) => (libre(x) ? `<section class="card"><small>${t}</small><b>Libre, o lo que quede en el refri</b></section>` : `<section class="card plato">${platoDe(x)}<div><div><p class="m">${t}</p><h2>${h(x)}</h2></div>${nums(k1, p1)}</div></section>`)
    return `${cab}${pag(f > f0 && mas(f, -1), f === hoy() ? 'Hoy' : f === mas(hoy(), 1) ? 'Mañana' : dow(f), f < fz && mas(f, 1), fechaL(f))}
    ${T.length ? `<div class="card lista">${T.map((x) => `<div class="tar ${hecho(x.k) ? 'si' : ''}">${check(x.k, x.x)}<div><b>${h(x.x)}</b>${x.s ? `<small>${h(x.s)}</small>` : ''}</div><span class="m">${h(x.h || '')}</span></div>`).join('')}</div>` : ''}
    ${plato('Almuerzo', d.almuerzo, d.alm_kcal, d.alm_prot)}${plato('Cena', d.cena, d.cena_kcal, d.cena_prot)}
    ${k ? `<section class="card total"><b>Las dos comidas</b>${nums(k, p)}</section>` : ''}
    ${f === hoy() ? feria() : ''}`
  }
  const fila = (d) => { const [k, p] = kc(d); return `<a class="card dm ${d.fecha === hoy() ? 'hoy' : ''}" href="#dia-${d.fecha}"><div class="top"><b>${dow(d.fecha)} ${F(d.fecha).getDate()}${d.fecha === hoy() ? ' · hoy' : ''}</b>${k ? `<small>${mil(k)} kcal · ${p} g prot.</small>` : ''}</div>${libre(d.cena) ? '<p class="m">Libre</p>' : `<dl><dt>Almuerzo</dt><dd>${h(d.almuerzo)}</dd><dt>Cena</dt><dd>${h(d.cena)}</dd></dl>`}</a>` }
  const prom = (L) => { const N = L.map(kc).filter((x) => x[0]), m = (i) => Math.round(N.reduce((s, x) => s + x[i], 0) / N.length); return N.length ? `<section class="card total"><b>Promedio al día</b>${nums(m(0), m(1))}</section>` : '' }
  const dias_ = (w) => S.dias.filter((x) => domingo(x.fecha) === w)
  if (pl === 'semana') { const i = W.indexOf(w); return `${cab}${pag(W[i - 1], `Semana ${numSem(w)}`, W[i + 1], `${corta(w).slice(4)} al ${corta(mas(w, 6)).slice(4)}`)}${prom(dias_(w))}${dias_(w).map(fila).join('')}` }
  const M = delMes(w), a = W[W.indexOf(M[0]) - 1], z = W[W.indexOf(M[M.length - 1]) + 1], T = M.flatMap(dias_)
  return `${cab}${pag(a, `${corta(M[0]).slice(4)} al ${corta(mas(M[M.length - 1], 6)).slice(4)}`, z)}${prom(T)}${M.map((x) => `<section class="card mesl"><h2>Semana ${numSem(x)}<small>${corta(x).slice(4)} al ${corta(mas(x, 6)).slice(4)}</small></h2>${dias_(x).map((d) => { const [k, p] = kc(d); return `<a class="ml kc ${d.fecha === hoy() ? 'hoy' : ''}" href="#dia-${d.fecha}"><b>${dow(d.fecha).slice(0, 3)} ${F(d.fecha).getDate()}</b><span>${libre(d.cena) ? 'Libre' : `${h(d.alm_corto)}<br>${h(d.cena_corto)}`}</span><small>${k ? `${mil(k)} kcal<br>${p} g` : ''}</small></a>` }).join('')}</section>`).join('')}<p class="m">Arriba el almuerzo y abajo la cena. A la derecha, calorías y proteína de los dos.</p>`
}
const viajes = () => { const m = {}; S.compras.forEach((c) => { const k = `${c.fecha}|${c.tienda}`; m[k] ??= { k, fecha: c.fecha, tienda: c.tienda, falta: 0 }; if (!c.comprado) m[k].falta++ }); return Object.values(m).filter((x) => x.fecha >= mas(hoy(), -14) && (x.tienda === 'feria' || !soy('Mauricio'))).sort((a, b) => a.k.localeCompare(b.k)) }
const elegirViaje = (v) => { const t = soy('Mauricio') ? 'feria' : 'super', q = v.filter((x) => x.falta); return (q.find((x) => x.tienda === t && x.fecha >= mas(hoy(), -1)) || q.find((x) => x.fecha >= hoy()) || q[0] || v[v.length - 1])?.k || null }
const rango = () => { if (modo === 'ano') return [corre.slice(0, 4) + '-01-01', corre.slice(0, 4) + '-12-31']; if (modo === 'semana') { const a = domingo(corre); return [a, mas(a, 6)] } const d = F(corre); return [iso(new Date(d.getFullYear(), d.getMonth(), 1)), iso(new Date(d.getFullYear(), d.getMonth() + 1, 0))] }
const textoLista = (f, t, L) => `*${t === 'feria' ? 'Feria' : 'Supermercado'} ${corta(f)}*\n` + L.map((c) => { const p = P(c.producto); return `- ${p.nombre}${p.marca ? ` (${p.marca})` : ''}: ${c.cantidad}` }).join('\n')
const textoSemana = (w) => '*Menú de la semana*\n' + S.dias.filter((d) => domingo(d.fecha) === w).map((d) => `\n*${dow(d.fecha)} ${F(d.fecha).getDate()}*\n` + (libre(d.cena) ? 'Libre' : `Almuerzo: ${d.almuerzo}${d.alm_balti ? ` (Balti, ${d.alm_balti.toLowerCase()})` : ''}${d.ens_alm ? `. ${enTxt(d.ens_alm)}` : ''}\nCena: ${d.cena}${d.cena_alt ? ' o tostadas' : ''}${d.ens_cena ? `. ${enTxt(d.ens_cena)}` : ''} (${quienCocina(d).toLowerCase().replace(/isi|balti/g, (c) => c[0].toUpperCase() + c.slice(1))})`)).join('\n')
const enCorta = (e) => enTxt(e).replace(' con cebolla', '').replace('tomate cherry', 'cherry')
const corto = (t) => t.replace(/(Alb[óo]ndigas|Hamburguesas?|rellenos) de pavo/i, '$1').replace('rellenos y choclo', 'rellenos con choclo').replace('choclo con arroz', 'choclo y arroz').replace('zapallo italiano, champiñones', 'verduras')
const ini = (t) => t.replace(/^./, (c) => c.toUpperCase())
const deFreezer = (f) => ini(lista(sacar(f).map((x) => corto(x.x).replace(' con arroz', '').replace('carne molida de', 'carne de'))).replace('pechuga de pavo y pechuga de pollo', 'pechugas de pavo y pollo'))
// Hojas tamaño carta, horizontales: una columna por día
const hojaSemana = (w) => {
  const L = S.dias.filter((d) => domingo(d.fecha) === w), n = numSem(w)
  const plato = (x, e, alt = '') => `<b>${h(corto(x))}</b>${e ? `<em>${h(ini(enCorta(e)))}${/^Junta/.test(e.x) ? '. La arma Mauricio' : ''}</em>` : ''}${alt}`
  const fila = (t, k, fn) => `<tr class="${k}"><th>${t}</th>${L.map((d) => `<td>${fn(d)}</td>`).join('')}</tr>`, nada = '<span class="nada">–</span>'
  return `<article class="hs"><header><h1>Semana ${n}</h1><p>${tramoLargo(L)}</p></header><table class="sem"><thead><tr><td></td>${L.map((d) => `<th>${dow(d.fecha)}<b>${F(d.fecha).getDate()}</b></th>`).join('')}</tr></thead><tbody>
  ${fila('Almuerzo', 'com', (d) => (libre(d.almuerzo) ? '<span class="nada">Libre</span>' : plato(d.almuerzo, d.ens_alm, d.alm_balti ? `<small>Balti: ${h(corto(d.alm_balti).toLowerCase())}</small>` : '')))}
  ${fila('Cena', 'com', (d) => (libre(d.cena) ? '<span class="nada">Libre</span>' : plato(d.cena, d.ens_cena, d.cena_alt ? '<small>O tostadas</small>' : '')))}
  ${fila('Cocina', 'coc', (d) => (libre(d.cena) ? nada : h(wraps(d) ? /^Hamb/.test(R(d.receta)?.nombre) ? 'Isi, hamburguesas y arroz' : 'Isi, solo arroz' : d.cocina || 'Solo calentar')))}
  ${fila('Sacar del freezer', 'fre', (d) => h(deFreezer(d.fecha)) || nada)}
  </tbody></table></article>`
}
const tramoLargo = (L) => { const f = (d) => `${F(d.fecha).getDate()} de ${ML[F(d.fecha).getMonth()]}`; return `${f(L[0])} al ${f(L[L.length - 1])}` }
const textoMes = () => '*Menú del mes*' + diasMes(semana).map((d) => `${F(d.fecha).getDay() ? '' : '\n'}\n${dow(d.fecha).slice(0, 3)} ${F(d.fecha).getDate()}: ${libre(d.cena) ? 'libre' : `${d.alm_corto} / ${d.cena_corto}`}`).join('')
const hojaMes = () => { const T = diasMes(semana), W = []; T.forEach((d, i) => (W[Math.floor(i / 7)] ??= []).push(d)); return `<article class="hs"><header><h1>Menú del mes</h1><p>${tramoLargo(T)}</p></header><table class="mes ${W.length > 4 ? 'cinco' : ''}" style="--f:${W.length}"><thead><tr>${DL.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${W.map((L) => `<tr>${L.map((d) => `<td><strong>${F(d.fecha).getDate()}</strong>${libre(d.cena) ? '<span class="nada">Libre</span>' : `<p><i>Almuerzo</i>${h(d.alm_corto)}</p><p><i>Cena</i>${h(d.cena_corto)}</p>`}</td>`).join('')}</tr>`).join('')}</tbody></table></article>` }
const ultima = (id) => S.compras.filter((c) => c.producto === id && c.comprado).map((c) => c.comprado).sort().pop()
const hace = (f) => { const n = Math.round((F(hoy()) - F(f)) / 864e5); return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días` }

const NAV = { ropa: '<path d="M12 9.500V8.300a2.300 2.300 0 1 0-2.300-2.300M12 9.500l8.300 6.300a1.500 1.500 0 0 1-.9 2.700H4.600a1.500 1.500 0 0 1-.9-2.700z"/>', guardado: '<path d="M6.500 4h11v16.500L12 16l-5.500 4.500z"/>', recetario: '<path d="M6 3.500h11.500a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.500a2 2 0 0 1-2-2V5a1.500 1.500 0 0 1 1.500-1.500zM4.500 18.500a2 2 0 0 1 2-2h12M9 7v2.500a1.500 1.500 0 0 0 3 0V7M10.500 11v2.500M15 7v6.500"/>', ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.300"/><circle cx="9" cy="17" r="2.300"/>', fotos: '<path d="M4 8.500h3.500L9 6h6l1.500 2.500H20a1 1 0 0 1 1 1V18a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18V9.500a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.500"/>', inicio: '<path d="M4 11l8-7 8 7v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19zM10 20v-6h4v6"/>', menu: '<rect x="4" y="5" width="16" height="15.500" rx="3"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>', cocina: '<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M8 7h8M12 7V4.500"/>', compras: '<path d="M4 9.500h16l-1.600 9a2 2 0 0 1-2 1.500H7.600a2 2 0 0 1-2-1.500zM8 9.500L11 4M16 9.500L13 4M10 13v3.500M14 13v3.500"/>', habitos: '<circle cx="12" cy="12" r="8.500"/><path d="M8 12.200l2.800 2.800L16 9.500"/>' }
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
  let v = location.hash.slice(1) || 'fotos'; if (v === 'compras' && soy('Mauricio')) v = 'menu'
  if (soy('Isi') ? /^menu/.test(v) : v === 'semana') v = soy('Isi') ? 'semana' : 'menu'
  const [k0, ...res] = v.split('-'), padre = { dia: soy('Isi') ? 'inicio' : 'menu', semana: 'inicio', receta: 'cocina', freezer: 'cocina', recetario: 'fotos', guardado: 'fotos', ajustes: 'fotos' }, hay = hayVista, k = Object.hasOwn(V, k0) && (k0 === 'ajustes' || (hay(k0) && k0 !== 'receta') || (['recetario', 'guardado'].includes(k0) && cocina()) || (padre[k0] && !['recetario', 'guardado'].includes(k0) && hay(padre[k0]))) ? k0 : 'fotos', act = hay(k) ? k : padre[k] || k
  const cx = $('.chips:not(.modoA)')?.scrollLeft, foco = main.contains(document.activeElement) && document.activeElement.dataset, mismo = antes.split('-')[0] === 'cocina' && k === 'cocina'
  main.innerHTML = V[k](res.join('-')); tema(S.yo.nombre); main.className = ''; acomoda()
  const c = $('.chips:not(.modoA)'); if (c) { if (cx != null && antes === v) c.scrollLeft = cx; else { const s = $('[aria-pressed=true]', c); if (s) c.scrollLeft = s.offsetLeft - 20 } }
  if (navDe !== S.yo.nombre) { navDe = S.yo.nombre; $('div', nav).className = 'n' + vistas().length + (cocina() ? ' medio' : ''); $('div', nav).innerHTML = vistas().map((x) => `<a href="#${x[0]}" >${ico(NAV[x[0]])}${x[1]}</a>`).join('') + '<i class="pill" aria-hidden="true"></i>' }
  nav.hidden = false; nav.querySelectorAll('a').forEach((a) => (a.hash === '#' + act ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')))
  { const d = $('div', nav), i = vistas().findIndex((x) => x[0] === act); d.style.setProperty('--i', i); d.style.setProperty('--n', vistas().length); d.classList.toggle('enfotos', act === 'fotos') }
  if (antes !== v) { void main.offsetWidth; const L = vistas().map((x) => x[0]), hija = (x) => ['dia', 'receta', 'semana'].includes(x.split('-')[0]) || /^recetario-/.test(x), lado = hija(v) !== hija(antes) ? (hija(v) ? 1 : -1) : Math.sign(L.indexOf(act) - L.indexOf(actAntes)); main.style.setProperty('--dx', `${lado * 26}px`); main.style.setProperty('--dy', lado ? '0px' : '14px'); main.className = mismo ? 'cambia' : 'entra'; if (!mismo) scrollTo(0, 0); if (k === 'fotos' && res[0]) $(`#post-${CSS.escape(res[0])}`)?.scrollIntoView(); if (v === 'menu-feria') $('.feria')?.parentNode.scrollIntoView() }
  else if (foco && foco.b) { const e = $(`[name=${foco.b}]`, main); if (e) { e.focus({ preventScroll: true }); e.setSelectionRange?.(e.value.length, e.value.length) } }
  else if (foco?.a) main.querySelector(`[data-a="${foco.a}"][data-v="${CSS.escape(foco.v ?? '')}"]`)?.focus({ preventScroll: true })
  if (antes !== v || contar) { cuenta(); contar = false }
  deslizar()
  if (tocado) { main.querySelectorAll(`[data-v="${CSS.escape(tocado)}"][aria-pressed=true]`).forEach((e) => e.classList.add('pop')); tocado = null }
  antes = v; actAntes = act
}
// Me gusta: un corazón grande sobre la foto y varios chicos que suben
function corazones(id) {
  const f = $(`#post-${id} .post-i`), z = $(`#post-${id} [data-a=gusta]`); if (quieto.matches || !f) return
  const R = f.getBoundingClientRect(), B = z.getBoundingClientRect(), pon = (x, y, t, k, o) => { const e = document.createElement('i'); e.className = 'vuela'; e.innerHTML = CORA; e.style.cssText = `left:${x}px;top:${y}px;width:${t}px;height:${t}px`; document.body.append(e); e.animate(k, o).onfinish = () => e.remove() }
  if (R.bottom > 60 && R.top < innerHeight - 90) pon(R.x + R.width / 2, R.y + R.height / 2, 120, [{ transform: 'translate(-50%,-50%) scale(0) rotate(-14deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.15) rotate(4deg)', opacity: 1, offset: 0.28 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: 0.65 }, { transform: 'translate(-50%,-70%) scale(1.3)', opacity: 0 }], { duration: 950, easing: 'cubic-bezier(.2,.9,.3,1)' })
  for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 17 + Math.random() * 10, r = (Math.random() - 0.5) * 50; pon(B.x + B.width / 2, B.y + 8, 15 + Math.random() * 11, [{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${x}px),${-70 - Math.random() * 60}px) scale(1) rotate(${r}deg)`, opacity: 0 }], { duration: 750 + Math.random() * 350, delay: i * 35, easing: 'ease-out', fill: 'backwards' }) }
}
// Doble toque en la foto: me gusta, como en Instagram
let toque = [0, '']
document.addEventListener('click', (e) => { const p = e.target.closest?.('.post-i')?.closest('.post'); if (!p || e.target.closest('.pasaC')) return; const t = Date.now(), id = p.id.slice(5); if (toque[1] === id && t - toque[0] < 330) { toque = [0, '']; meGusta(+id) ? corazones(+id) : A.gusta(id) } else toque = [t, id] })
// Los números del menú y las rachas suben hasta su valor al entrar
const cuenta = () => { if (quieto.matches) return; main.querySelectorAll('.nums b').forEach((e) => { const n = +e.textContent.replace(/\D/g, ''); if (!n) return; const t0 = performance.now(), p = (t) => { if (!e.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / 650)); e.textContent = mil(Math.round(n * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(p) }; requestAnimationFrame(p) }) }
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
  if (todo || !S) { S = { ...(await datos.todo()), habitos: S?.habitos || [], rachas: S?.rachas || [] }; sinEnsalada(S.dias); conCantidad(S.recetas) }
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
const b0 = (k) => { const m = /^(\d{4}-\d\d-\d\d)\|c\|(.+)$/.exec(k); if (m) return R(D(m[1])?.receta)?.tandas.find((t) => t.id === m[2])?.b?.[0]; return k.startsWith('rec') ? recetasTodas().find((r) => 'rec' + r.id === k)?.b?.[0] : 0 }
const ponPorc = (k, base, n) => { if (!(n > 0)) return false; n = Math.min(base * 10, n); n = base >= 100 ? Math.round(n) : Math.max(0.25, Math.round(n * 4) / 4); A.porc(`${n}~${base}~${k}`); return true }
const poner = (id, cant) => { const [fv, tienda] = (viaje || `${hoy()}|super`).split('|'), fecha = $('[name=para]', dlg)?.value || fv; viaje = `${fecha}|${tienda}`; dlg.close(); const ult = S.compras.filter((c) => c.producto === id).pop(); return guardar(null, async () => { S.compras.push(await datos.agrega('compras', { producto: id, fecha, tienda, cantidad: cant ?? ult?.cantidad ?? '1' })); pinta() }, 'Agregado a la lista') }

// Fotos elegidas antes de compartir, en el orden en que se van a ver
const MAXF = 10; let nuevas = []
const TEMAS = { dia: ['Mi día', '¿En qué andas?', 'Ej: por fin viernes'], deporte: ['Deporte', '¿Qué entrenaste?', 'Ej: 5 km corriendo'], comida: ['Comida', '¿Qué comiste o cocinaste?', 'Ej: pan amasado'], paseo: ['Un paseo', '¿Dónde estás?', 'Ej: caminata al cerro'], logro: ['Un logro', '¿Qué lograste?', 'Ej: terminé el curso'], familia: ['Con alguien', '¿Con quién estás?', 'Ej: once con la abuela'] }
function pintaN() {
  const n = nuevas.length; $('#nuevas').innerHTML = nuevas.map((x, i) => `<figure><button type="button" data-a="primeraN" data-v="${i}" aria-label="Foto ${i + 1}${i ? ', tocar para ponerla primera' : ', va primera'}"><img src="${x.u}" alt=""><b>${i + 1}</b></button><button type="button" class="sacaN" data-a="quitaN" data-v="${i}" aria-label="Quitar la foto ${i + 1}">×</button></figure>`).join('')
  const s = $('.sacar', dlg); s.classList.toggle('chico', n > 0); s.hidden = n >= MAXF; $('span', s).textContent = n ? 'Agregar más fotos' : 'Toca para sacar o elegir fotos'
  $('#ayudaN').textContent = n > 1 ? 'Toca una foto para ponerla primera.' : `Puedes elegir hasta ${MAXF} y quedan en una sola publicación.`; $('.err', dlg)?.remove()
}
const sumaN = (F_) => { const T = [...F_].filter((a) => !nuevas.some((x) => x.a.name === a.name && x.a.size === a.size && x.a.lastModified === a.lastModified)); nuevas.push(...T.slice(0, MAXF - nuevas.length).map((a) => ({ a, u: URL.createObjectURL(a) }))); const sobran = nuevas.length === MAXF && T.length > MAXF; pintaN(); if (sobran) $('#ayudaN').textContent = `Quedaron las primeras ${MAXF}. Toca una foto para ponerla primera.` }

nav.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a?.hash === '#fotos' && S && !dlg.open && /^(fotos(-|$)|$)/.test(location.hash.slice(1))) { e.preventDefault(); A.nuevaFoto() } })

const A = {
  semana: (v) => { semana = v; pinta() }, plano: (v) => { plano = v; contar = true; pinta(); main.className = 'cambia' }, parte: (v) => { parte = v; pinta() },
  hecho: (k) => { const x = { clave: k, fecha: k.split('|')[0], por: S.yo.nombre }, on = !hecho(k); tocado = k; const p = guardar(() => (S.hechos = on ? [...S.hechos, x] : S.hechos.filter((y) => y.clave !== k)), () => datos.hecho(x, on)); if (on) celebra(k); return p },
  visto: (k, b) => { const on = !vistos.has(k); on ? vistos.add(k) : vistos.delete(k); b.setAttribute('aria-pressed', on); b.classList.toggle('pop', on) },
  termine: (k) => { const on = !hecho(k), f = k.split('|')[0]; A.hecho(k); if (!on) return; const d = D(f), t = R(d.receta).tandas.find((x) => x.id === k.split('|')[2]), L = mias(d, t.q || d.cocina), s = L.find((x) => !hecho(`${f}|c|${x.id}`)); if (t.cg && S.congelados?.some((x) => x.id === t.cg)) setTimeout(() => A.verC(t.cg), quieto.matches ? 0 : 900); avisar(s ? `Listo. Sigue: ${s.n}` : 'Terminaste de cocinar'); setTimeout(() => { if (!t.cg && location.hash.startsWith(`#receta-${f}-${t.id}`)) location.hash = s ? `receta-${f}-${s.id}` : `cocina-${f}` }, quieto.matches ? 0 : 750) },
  viaje: (v) => { viaje = v; pinta() },
  inv: (v) => { inv = v; if (location.hash !== '#compras') { history.replaceState(null, '', '#compras'); antes = 'compras' } pinta(); main.className = 'cambia' },
  modoA: (v) => { modoA = v; pinta(); main.className = 'cambia' }, irR: (v) => irRiel(v[0], +v.slice(1)),
  pasaR: (v) => irRiel(v[0], Math.min(RIEL[v[0]].length - 1, Math.max(0, enRiel(v[0]) + +v.slice(1)))), sumaR: () => { modoA = 'elegir'; if ([...PAR[0], ...PAR[1]].includes(catR)) catR = 'zapatos'; pinta(); main.className = 'cambia'; scrollTo(0, 0) },
  ropa: (v) => { parteR = v; pinta(); main.className = 'cambia' }, catR: (v) => { catR = v; pinta() }, vaciaL: () => { puesto = []; pinta() },
  ponR: (v) => { const fuera = tapa(ROPA.P[v].k); puesto = puesto.includes(v) ? puesto.filter((x) => x !== v) : [...puesto.filter((x) => !fuera.includes(ROPA.P[x].k)), v]; tocado = v; pinta() },
  guardaL: () => { const L = [...puesto]; if (L.length < 2) return; guardar(null, async () => { const x = await datos.agrega('looks', { prendas: L }); if (!S.looks.some((y) => y.id === x.id)) S.looks.push(x); puesto = []; parteR = 'looks'; filtroL = 'todos'; pinta(); scrollTo(0, 0) }, 'Look guardado') },
  filtroL: (v) => { filtroL = v; pinta(); main.className = 'cambia' }, verL: (v) => { if (!dlg.open || !$('#looksP')) deP = ''; fichaL(v) }, verP: (v) => { const [id, k] = v.split('|'); verPrenda(id, k) }, pasaP: (v) => irP(cualP($('#looksP .rielP')) + +v),
  usoL: async (v) => { const u = usosDe(v).find((x) => x.fecha === hoy()), era = dlg.open; tocado = v
    if (u) { if (!u.id) return; await guardar(() => (S.looks_usados = S.looks_usados.filter((x) => x !== u)), () => datos.borra('looks_usados', u.id), 'Quitado') } else await guardar(() => S.looks_usados.push({ id: 0, look: v, fecha: hoy() }), () => anotaUso(v, hoy()), era ? 'Anotado hoy' : 'Anotado hoy. Toca el look para ver las fechas')
    if (era && dlg.open) { if ($('#looksP')) pintaP(); else fichaL(v) } },
  quitaU: async (v) => { const [id, k] = v.split('|'); await guardar(() => (S.looks_usados = S.looks_usados.filter((x) => x.id != id)), () => datos.borra('looks_usados', +id), 'Fecha quitada'); if (dlg.open) fichaL(k) },
  borraLook: (v) => abrir('¿Borrar este look?', `<p>Se borra solo el look que armaste. Las prendas se quedan.</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siBorraLook" data-v="${v}">Borrar</button></div>`),
  siBorraLook: (v) => { const U = usosDe(`m${v}`).filter((x) => x.id); dlg.close(); guardar(() => { S.looks = S.looks.filter((x) => x.id != v); S.looks_usados = S.looks_usados.filter((x) => x.look !== `m${v}`) }, async () => { for (const u of U) await datos.borra('looks_usados', u.id); await datos.borra('looks', +v) }, 'Look borrado') },
  sumar: (v) => { anota = ''; guardar(null, async () => { S.lista.push(await datos.agrega('lista', { nombre: v, cantidad: '' })); pinta() }, 'Agregado a la lista') },
  compre: (v) => { const x = S.lista.find((y) => y.id == v), n = { comprado: x.comprado ? null : hoy() }; tocado = v; guardar(() => Object.assign(x, n), () => datos.cambia('lista', x.id, n)) },
  editaL: (v) => { const x = S.lista.find((y) => y.id == v); abrir('Editar', `<form data-f="editaL" data-v="${v}" style="display:grid;gap:14px">${campo('nombre', 'Producto', x.nombre, 'maxlength="80" required autocomplete="off"')}${campo('cantidad', 'Cuánto', x.cantidad, 'maxlength="60" autocomplete="off" placeholder="Ej: 2 bolsas"')}<button class="b">Guardar</button><button type="button" class="b r" data-a="borraL" data-v="${v}">Borrar de la lista</button></form>`) },
  borraL: (v) => { dlg.close(); guardar(() => (S.lista = S.lista.filter((x) => x.id != v)), () => datos.borra('lista', +v), 'Borrado') },
  limpiaL: () => abrir('¿Borrar lo que ya compraste?', '<p>Se borra solo la parte de abajo. Lo que falta por comprar se queda.</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siLimpiaL">Borrar</button></div>'),
  siLimpiaL: () => { const L = yaCompre().map((x) => x.id); dlg.close(); guardar(() => (S.lista = S.lista.filter((x) => !L.includes(x.id))), async () => { for (const id of L) await datos.borra('lista', id) }, 'Borrado') },
  pide: (v) => { const [f, t] = v.split('|'), L = S.compras.filter((c) => c.fecha === f && c.tienda === t); abrir(`Lo que pide el menú`, `<p class="m">${t === 'feria' ? 'Feria' : 'Súper'} del ${corta(f)}. Toca lo que quieras sumar a tu lista.</p><div class="lista">${L.map((c) => { const p = P(c.producto), ya = enLista(p.nombre); return `<button class="item" data-a="sumaP" data-v="${c.id}" ${ya ? 'disabled' : ''}>${img(p)}<div><b>${h(p.nombre)}</b><small>${h(c.cantidad)}</small></div><span class="edit" style="display:grid;place-items:center">${ya ? 'En tu lista' : 'Agregar'}</span></button>` }).join('')}</div>`) },
  sumaP: (v, b) => { const c = S.compras.find((x) => x.id == v), p = P(c.producto); b.disabled = true; $('.edit', b).textContent = 'En tu lista'; guardar(null, async () => { S.lista.push(await datos.agrega('lista', { nombre: p.nombre, cantidad: c.cantidad })); pinta() }) },
  // Ingrediente apretado
  ingrediente: (v) => { const [n, g, g0, f, ...K] = v.split('~'), k = K.join('~'), m = /^≈?(\d+(?:,\d+)?) (kg|g|ml)\b/.exec(g || ''), ya = enLista(n), nom = n.replace(/^./, (x) => x.toUpperCase()), pide = m && b0(k); if (!soy('Isi') && !pide) return
    abrir(h(nom), `${soy('Isi') ? `<form data-f="ingL" class="card" style="display:grid;gap:12px"><h3>Agregar a la lista del súper</h3>${ya ? `<p class="m">Ya está en tu lista${ya.cantidad ? ` (${h(ya.cantidad)})` : ''}.</p>` : ''}<input type="hidden" name="nombre" value="${h(nom)}">${campo('cantidad', 'Cuánto', g || '', 'maxlength="60" autocomplete="off"')}<button class="b">${ya ? 'Cambiar la cantidad' : 'Agregar a la lista'}</button></form>` : ''}${pide ? `<form data-f="ingC" data-v="${h(`${g0}~${k}`)}" class="card" style="display:grid;gap:12px"><h3>Quiero usar otra cantidad</h3><p class="m">Escribe cuánto tienes y ajusto toda la receta.</p><div class="fila">${campo('cuanto', 'Cuánto tengo', m[1], 'required inputmode="decimal" autocomplete="off"')}<label>Medida<select name="medida">${(m[2] === 'ml' ? ['ml'] : ['g', 'kg']).map((u) => `<option ${u === m[2] ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div><button class="b s">Ajustar la receta</button></form>` : ''}`) },
  porcEsc: (v) => { const [base, u, n, ...K] = v.split('~'), g = /^(g|ml)$/.test(u); abrir('¿Cuánto quieres hacer?', `<form data-f="porcion" data-v="${h(`${base}~${K.join('~')}`)}" style="display:grid;gap:14px"><div class="fila">${campo('cuanto', 'Cantidad', `${+(+n).toFixed(2)}`.replace('.', ','), 'required inputmode="decimal" autocomplete="off"')}${u === 'g' ? '<label>Medida<select name="medida"><option>g</option><option>kg</option></select></label>' : `<label>Medida<input value="${h(g ? u : palabra(u, 2))}" disabled></label>`}</div><button class="b">Listo</button></form>`); $('[name=cuanto]', dlg).select() },
  // Freezer
  congela: (v) => abreC('¿Qué congelaste?', { nombre: v, tipo: freezer.busca(v)?.k }),
  verC: (v) => { const x = S.congelados.find((y) => y.id == v); if (!x) return; const g = freezer.guia(x.tipo), p = /^(g|ml)$/.test(x.unidad) ? 100 : x.unidad === 'kg' ? 0.5 : 1; abrir(h(x.nombre), `<div class="tope"><small>${g ? quedanC(x) < 0 ? 'Era para comerlo antes del' : 'Cómelo antes del' : 'Congelado el'}</small><strong>${fechaC(g ? venceC(x) : x.fecha)}</strong><small>${h(cantC(x))}${g ? `, congelado el ${fechaC(x.fecha)}` : ''}</small></div>${g && quedanC(x) < 0 ? '<p class="m">Si nunca se descongeló, no hace mal: pierde sabor y textura. Míralo y huélelo antes de cocinarlo.</p>' : ''}${x.nota ? `<p>${h(x.nota)}</p>` : ''}<form data-f="sacaC" data-v="${v}" class="card sacac"><h3>¿Cuánto sacaste?</h3><div class="mm"><button type="button" data-a="menosC" data-v="-${p}" aria-label="Menos">−</button><input name="cuanto" value="${Math.min(p, +x.cantidad)}" data-max="${+x.cantidad}" inputmode="decimal" aria-label="Cuánto sacaste"><button type="button" data-a="menosC" data-v="${p}" aria-label="Más">+</button></div><button class="b">Descontar</button><button type="button" class="edit" data-a="acaboC" data-v="${v}">Se acabó</button></form>${g ? pasosC(g, 'desc') + pasosC(g, 'como') : ''}<button class="b s" data-a="editaC" data-v="${v}">Editar</button>`) },
  menosC: (v, b) => { const i = $('[name=cuanto]', b.closest('form')); i.value = `${Math.max(Math.abs(v), Math.min(+i.dataset.max, numero(i.value) + +v)) || Math.abs(v)}`.replace('.', ',') },
  acaboC: (v) => { dlg.close(); guardar(() => (S.congelados = S.congelados.filter((x) => x.id != v)), () => datos.borra('congelados', +v), 'Sacado del inventario') },
  editaC: (v) => abreC('Editar', S.congelados.find((x) => x.id == v)),
  guiaC: () => abrir('Cómo se congela cada cosa', `<div class="lista guia">${CONGELAR.map((g) => `<details><summary><span class="img">${ART.prod(g.arte)}</span><span><b>${h(g.n)}</b><small>Hasta ${plural(g.meses, 'mes', 'meses')} · ${h(g.en)}</small></span></summary>${pasosC(g)}</details>`).join('')}</div><p class="m">Tiempos para que siga rico, en un freezer a -18 °C. Vienen de las tablas de seguridad de alimentos de Estados Unidos y de sus universidades; los de ñoquis y palta, de guías de cocina.</p>`),
  // Otra comida
  otra: (f) => { const c = motor().cena(f), Z = enFreezer(); if (!c) return; buscaO = ''; const M = f > hoy() && !c.libre && motor().bloque(f, 'C') ? motor().opciones(f, 'C') : null; opc = M?.L || []
    abrir(`${dow(f)} ${F(f).getDate()}, cena`, `<p>${c.libre ? 'No toca nada este día.' : `Toca <b>${h(c.tocaba)}</b>.`} ¿Qué quieres comer?</p>
      <section><h3>Del freezer</h3>${Z.length ? `<div class="lista">${Z.map((x) => `<button class="item" data-a="otraDe" data-v="z|${x.id}"><span class="img">${ART.prod(freezer.guia(x.tipo)?.arte || dibDe(x.nombre))}</span><div><b>${h(x.nombre)}</b><small>${h(cantC(x))}</small></div></button>`).join('')}</div>` : '<p class="m">No hay nada anotado.</p>'}</section>
      ${opc.length ? `<section><h3>Otra del menú</h3><div class="lista">${opc.slice(0, 4).map((x, i) => `<button class="item opc" data-a="verCambio" data-v="${i}"><span class="mini">${platoDe(x.nombre)}</span><div><b>${h(x.nombre)}</b><small>${x.fuente < hoy() ? 'La comieron' : 'Sale en el menú'} el ${corta(x.fuente)}</small></div></button>`).join('')}</div></section>` : ''}
      <section><h3>Una receta</h3><input type="search" name="buscaO" placeholder="Buscar receta o ingrediente" aria-label="Buscar receta o ingrediente" autocomplete="off"><div class="lista" id="resO">${recetasO()}</div></section>`); otraC = { f } },
  otraDe: (v) => { const i = v.indexOf('|'), t = v.slice(0, i), id = v.slice(i + 1), f = otraC.f, c = motor().cena(f); let nuevo
    if (t === 'z') { const x = S.congelados.find((y) => y.id == id), g = freezer.guia(x.tipo); nuevo = { nombre: x.nombre, quien: S.yo.nombre, saca: g?.saca, tanda: { n: x.nombre, m: g?.min || 20, c: cantC(x), b: null, i: [`${x.nombre}|=${cantC(x)}|en el freezer`], pasos: (g?.desc || ['Descongélalo en el refri y caliéntalo hasta que humee.']).map((y) => ({ x: y })), arte: g?.arte || dibDe(x.nombre), cg: x.id } } }
    else { const r = recetasTodas().find((y) => y.id === id); nuevo = { nombre: r.nombre, quien: S.yo.nombre, tanda: { n: r.nombre, m: r.min || 30, c: r.cuanto || '', b: r.b || null, i: r.persona ? r.i.map((y) => y.replace(/\|/g, '/')) : r.i, pasos: r.pasos, ...(r.ptm ? { ptm: r.ptm } : {}), ...(r.v ? { v: r.v } : {}), arte: r.arte } } }
    otraC = { f, nuevo }; const viejo = c.tocaba.toLowerCase(), carneFuera = f === hoy() || c.sacada
    abrir(h(nuevo.nombre), `<form data-f="otra" style="display:grid;gap:16px"><p>Para la cena ${f === hoy() ? 'de hoy' : `del ${dow(f).toLowerCase()} ${F(f).getDate()}`}.</p>${c.otras.length ? `<fieldset class="ops"><legend>${ini(lista(c.otras.map((x) => (x.u[1] === 'A' ? 'el ' : 'la ') + x.t.toLowerCase())))} también ${c.otras.length > 1 ? 'salían' : 'salía'} de ${h(viejo)}</legend>${c.otras.map((x) => `<label class="sino"><input type="checkbox" name="con" value="${x.u}"><span>Que ${x.t.toLowerCase().replace(/^almuerzo/, 'el almuerzo').replace(/^cena/, 'la cena')} también sea ${h(nuevo.nombre.toLowerCase())}</span></label>`).join('')}<small>Si no marcas nada, igual hay que cocinar ${h(viejo)} para ${c.otras.length > 1 ? 'esas comidas' : 'esa comida'}.</small></fieldset>` : ''}
      ${c.libre ? '' : `<fieldset class="ops"><legend>¿Qué hacemos con ${h(viejo)}?</legend>${c.libres.map((x, j) => `<label class="sino"><input type="radio" name="destino" value="${x}" ${j ? '' : 'checked'}><span>Pasarla al ${dow(x).toLowerCase()} ${F(x).getDate()}, que está libre</span></label>`).join('')}<label class="sino"><input type="radio" name="destino" value="" ${c.libres.length ? '' : 'checked'}><span>Saltarla${c.futuro ? `. Ojo: 2 potes iban al freezer para el almuerzo del ${dow(c.futuro.fecha).toLowerCase()} ${F(c.futuro.fecha).getDate()}, que queda libre` : ''}</span></label></fieldset>${carneFuera ? '<p class="ojo2"><b>Si la carne ya está descongelada o cruda en el refri:</b> dura 1 a 2 días. Cocínala, o vuelve a congelarla si se descongeló dentro del refri.</p>' : ''}`}<button class="b">${c.libre ? 'Ponerla este día' : 'Cambiar la cena'}</button></form>`) },
  vuelve: (f) => { const c = motor().volver(f); if (!c) return avisar('Esta comida ya no se puede devolver'); guardar(() => cambios.aplicar(S, c), async () => { await datos.cambio(c); await cargar(true) }, 'Volvió lo que tocaba') },
  tm: (v) => { tm = !!v; pinta() },
  quien: async (v) => { if (datos.demo && v) { datos.persona(v); location.hash = 'fotos'; verDe = ''; await inicio() } else entrar(v) },
  cerrar: () => dlg.close(), salir: async () => { await datos.salir().catch(() => {}); S = null; antes = ''; try { localStorage.removeItem('quien') } catch {} entrar() },
  irMes: (v) => { modo = 'mes'; corre = v; cargar().then(() => scrollTo(0, 0)).catch(() => avisar('Sin conexión')) },
  modo: (v) => { modo = v; corre = hoy(); cargar() }, corre: (v) => { const d = F(corre); if (modo === 'semana') corre = mas(corre, 7 * v); else if (modo === 'ano') corre = `${+corre.slice(0, 4) + +v}-01-01`; else corre = iso(new Date(d.getFullYear(), d.getMonth() + +v, 1)); if (corre > hoy()) corre = hoy(); cargar().catch(() => avisar('Sin conexión')) },
  habito: (k) => { const x = { persona: S.yo.id, fecha: hoy(), habito: k }, i = S.habitos.findIndex((y) => y.persona === x.persona && y.fecha === x.fecha && y.habito === k), on = i < 0; tocado = k; const antes_ = racha(k).n; if (on && METAS.includes(antes_ + 1)) setTimeout(() => logro(k, antes_ + 1), 450); else if (on && habDe(S.yo.id).every((y) => y[0] === k || S.habitos.some((z) => z.persona === x.persona && z.fecha === x.fecha && z.habito === y[0]))) fiesta(innerWidth / 2, innerHeight * 0.45, 30); guardar(() => (on ? S.habitos.push(x) : S.habitos.splice(i, 1)), () => datos.habito(x, on)) },
  comprar: (v) => { const c = S.compras.find((x) => x.id == v), n = c.comprado ? { comprado: null, por: null } : { comprado: hoy(), por: S.yo.nombre }; tocado = v; guardar(() => Object.assign(c, n), () => datos.cambia('compras', c.id, n)) },
  cambiar: (v) => {
    const [f, m] = v.split('|'), o = motor().opciones(f, m); opc = o?.L || []
    abrir('Cambiar por otra comida', !o || o.tarde ? '<p>Esta comida ya no se puede cambiar.</p>' : `<p>Se cambia <b>${h(o.viejo)}</b>: ${h(o.cubre)}.</p>${opc.length ? `<div class="lista">${opc.map((c, i) => `<button class="item opc" data-a="verCambio" data-v="${i}"><span class="mini">${platoDe(c.nombre)}</span><div><b>${h(c.nombre)}</b><small>${c.fuente < hoy() ? 'La comieron' : 'Sale en el menú'} el ${corta(c.fuente)}</small><small>${c.compra.some((x) => /pechuga|carne|posta|lomo|salm|reineta|camar/i.test(x)) ? 'Hay que comprar la carne o el pescado' : 'Usa casi lo mismo'}</small></div></button>`).join('')}</div><p class="m">No aparecen las que se repiten pronto.</p>` : '<div class="card"><b>No hay otra que sirva</b><small>Las parecidas se repiten muy pronto en el menú.</small></div>'}`)
  },
  verCambio: (i) => {
    const c = opc[i], ul = (L) => `<ul class="tips">${L.map((x) => `<li>${h(x)}</li>`).join('')}</ul>`
    abrir(h(c.nombre), `<p>En vez de ${h(c.antes.replace(/^./, (x) => x.toLowerCase()))}.</p>${c.compra.length ? `<div class="card"><b>Para hacerla hay que tener</b>${ul(c.compra)}${soy('Isi') ? '<label class="sino"><input type="checkbox" name="aLista"><span>Agregar esto a mi lista del súper</span></label>' : ''}</div>` : ''}${c.queda.length ? `<div class="card"><b>Ya está comprado y queda en el freezer</b>${ul(c.queda)}</div>` : ''}<p class="m">Se cambian solos el menú de todos, la cocina, lo que hay que sacar del freezer.</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siCambio" data-v="${i}">Cambiar</button></div>`)
  },
  siCambio: (i) => { const c = opc[i], L = $('[name=aLista]', dlg)?.checked ? c.compra.map((x) => x.split(': ')).filter((x) => !enLista(x[0])) : []; dlg.close(); fiesta(innerWidth / 2, innerHeight * 0.4, 26); guardar(() => cambios.aplicar(S, c), async () => { await datos.cambio(c); for (const x of L) await datos.agrega('lista', { nombre: x[0], cantidad: x[1] || '' }); await cargar(true) }, 'Comida cambiada') },
  verDe: (v) => { verDe = verDe === v ? '' : v; pinta() }, irDia: (v) => { diaMenu = v; if (location.hash.startsWith('#dia-')) { history.replaceState(null, '', '#menu'); antes = 'menu' } contar = true; pinta(); main.className = 'cambia' },
  gusta: (v) => { const id = +v, on = !meGusta(id), x = { comida: id, persona: S.yo.id }; tocado = v; if (on) corazones(id); guardar(() => (S.me_gusta = on ? [...(S.me_gusta || []), x] : S.me_gusta.filter((y) => !(y.comida === id && y.persona === x.persona))), () => datos.gusta(id, on)) },
  guarda: (v) => { const id = +v, on = !guarde(id); tocado = v; guardar(() => (S.guardados = on ? [{ comida: id }, ...(S.guardados || [])] : S.guardados.filter((y) => y.comida !== id)), () => datos.guarda(id, on), on ? 'Guardada. Solo tú la ves' : 'Quitada de guardado') },
  verGustos: (v) => abrir('Les gusta a', `<div class="lista">${gustan(+v).map((x) => `<div class="aj">${cara(per(x.persona).nombre)}<b>${h(per(x.persona).nombre)}</b></div>`).join('')}</div>`),
  verFoto: (v) => { const c = S.comidas.find((x) => x.id == v) || S.viejas?.find((x) => x.id == v); if (c) { verDe = ''; if (!S.comidas.includes(c)) S.comidas.push(c); location.hash = `fotos-${c.id}` } },
  editar: (v) => { const c = S.compras.find((x) => x.id == v), p = P(c.producto); abrir(h(p.nombre), `<form data-f="editar" data-v="${c.id}" style="display:grid;gap:14px"><div style="display:grid;place-items:center">${img(p)}</div>${campo('marca', 'Marca', p.marca, 'placeholder="La que compran en la casa"')}${campo('cantidad', 'Cantidad', c.cantidad)}${campo('nota', 'Nota', c.nota)}<label>Foto de referencia<input type="file" name="foto" accept="image/*"></label><button class="b">Guardar</button><button type="button" class="b r" data-a="quitar" data-v="${c.id}">Quitar de esta lista</button></form>`) },
  quitar: (v) => { dlg.close(); guardar(() => (S.compras = S.compras.filter((x) => x.id != v)), () => datos.borra('compras', +v), 'Quitado de la lista') },
  agregar: () => { const f = viaje?.split('|')[0]; abrir('Agregar a la lista', `${campo('para', 'Para el día', f && f >= hoy() ? f : hoy(), 'type="date" required')}${campo('q', 'Buscar', '', 'type="search" placeholder="Huevos, salmón..." autocomplete="off"')}<div id="res" class="lista"></div><button class="b s" data-a="crear">Crear producto nuevo</button>`); buscar() },
  confirmar: (v) => { const p = P(+v), f = $('[name=para]', dlg).value; abrir('Lo compraron hace poco', `<p>${h(p.nombre)}: comprado ${hace(ultima(+v))}. ¿Lo agrego igual?</p><input type="hidden" name="para" value="${h(f)}"><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="poner" data-v="${v}">Agregar igual</button></div>`) },
  poner: (v) => poner(+v),
  crear: () => { const f = $('[name=para]', dlg).value, q = $('[name=q]', dlg).value; abrir('Producto nuevo', `<form data-f="crear" style="display:grid;gap:14px"><input type="hidden" name="para" value="${h(f)}">${campo('nombre', 'Producto', q, 'required')}${campo('marca', 'Marca')}${campo('cantidad', 'Cantidad', '1', 'required')}<label>Foto de referencia<input type="file" name="foto" accept="image/*"></label><button class="b">Crear y agregar</button></form>`) },
  color: (v) => { if (!valido(v, S.yo.nombre)) return; guardar(() => { S.yo.color = v; const p = S.personas.find((x) => x.id === S.yo.id); if (p) p.color = v }, () => datos.color(v), 'Color guardado') },
  editaHabito: (v) => { const x = v && S.habitos_propios.find((y) => y.id == v), t = colorDe(S.yo.nombre); abrir(x ? 'Editar hábito' : 'Agregar hábito', `<form data-f="habitoPropio" data-v="${v}" style="display:grid;gap:16px;--hc:${t};--ht:${encima(t)}">${campo('nombre', 'Nombre', x ? x.nombre : '', 'maxlength="24" required autocomplete="off" placeholder="Ej: leer"')}<fieldset class="iconos"><legend>Ícono</legend>${Object.keys(DIB).map((k) => `<label aria-label="${DIB[k][0]}"><input type="radio" name="icono" value="${k}" ${k === (x ? icoHab(x) : 'estrella') ? 'checked' : ''}><span>${ico(DIB[k][1])}</span></label>`).join('')}</fieldset><button class="b">Guardar</button>${x ? `<button type="button" class="b r" data-a="borraHabito" data-v="${v}">Borrar hábito</button>` : ''}</form>`) },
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
  temaF: (v, b) => { const t = TEMAS[v]; $('.temas', dlg).querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' }); $('#pregunta').textContent = t[1]; $('[name=plato]', dlg).placeholder = t[2] },
  pasaC: (v) => { const [id, d] = v.split('|'), e = $(`#post-${id} .riel`); e.scrollTo({ left: (Math.round(e.scrollLeft / e.clientWidth) + +d) * e.clientWidth, behavior: quieto.matches ? 'instant' : 'smooth' }) },
  quitaN: (v) => { URL.revokeObjectURL(nuevas.splice(+v, 1)[0].u); pintaN() }, primeraN: (v) => { nuevas.unshift(...nuevas.splice(+v, 1)); pintaN() },
  nuevaFoto: () => { nuevas.forEach((x) => URL.revokeObjectURL(x.u)); nuevas = []; abrir('¿Qué quieres compartir?', `<form data-f="comida" class="publica"><p class="m">Tu día, un entrenamiento, algo rico, un paseo. Lo que tú quieras.</p><div id="nuevas"></div><label class="sacar"><span>Toca para sacar o elegir fotos</span><input type="file" name="fotos" accept="image/*" multiple></label><p class="m" id="ayudaN">Puedes elegir hasta ${MAXF} y quedan en una sola publicación.</p><div class="chips temas">${Object.entries(TEMAS).map(([k, t]) => `<button type="button" data-a="temaF" data-v="${k}" aria-pressed="${k === 'dia'}"><b>${t[0]}</b></button>`).join('')}</div><label><span id="pregunta">${TEMAS.dia[1]}</span><textarea name="plato" rows="3" maxlength="300" placeholder="${TEMAS.dia[2]}"></textarea></label>${soy('Paula', 'Mauricio') ? `<p class="quienve">${ico('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>')}<span><b>La van a ver todos menos ${soy('Paula') ? 'Mauricio' : 'Paula'}</b>A Isi, Balti y Cote les llega un aviso.</span></p>` : '<p class="m">La ven todos, y les llega un aviso.</p>'}<button class="b">Compartir</button></form>`) },
  comentar: (v) => { const c = S.comidas.find((x) => x.id == v); if (!c) return; abrir(h(nombreFoto(c)), `<div class="cms">${comentariosDe(c.id).map(coment).join('') || '<p class="m">Todavía no hay comentarios.</p>'}</div><form data-f="comentario" data-v="${c.id}" style="display:grid;gap:14px">${campo('texto', 'Tu comentario', '', 'maxlength="300" required autocomplete="off"')}<button class="b">Comentar</button></form>`) },
  editaFoto: (v) => { const c = S.comidas.find((x) => x.id == v); if (c) abrir(varias(c) ? 'Editar publicación' : 'Editar foto', `<form data-f="editaFoto" data-v="${v}" style="display:grid;gap:14px">${imagen(c.url, nombreFoto(c), 'chica')}<label>Texto<textarea name="plato" rows="2" maxlength="300">${h(c.plato)}</textarea></label><button class="b">Guardar</button><button type="button" class="b r" data-a="borraFoto" data-v="${v}">${varias(c) ? 'Borrar publicación' : 'Borrar foto'}</button></form>`) },
  leido: async (v, b) => { const c = b?.closest('.sabias'); if (c?.classList.contains('sale')) return; if (c && !quieto.matches) { c.style.height = c.offsetHeight + 'px'; void c.offsetHeight; c.classList.add('sale'); await new Promise((r) => setTimeout(r, 380)) } const n = (S.sabias?.leidos || 0) + 1, x = { leidos: n, ultimo: new Date().toISOString() }; tocaSabias = false; guardar(() => (S.sabias = x), () => datos.sabias(x)) },
  borraFoto: (v) => abrir(varias(S.comidas.find((x) => x.id == v) || {}) ? `¿Borrar esta publicación?` : '¿Borrar esta foto?', `<p>${varias(S.comidas.find((x) => x.id == v) || {}) ? `Se borran sus ${S.comidas.find((x) => x.id == v).urls.length} fotos para todos, con los comentarios.` : 'Se borra para todos, con sus comentarios.'}</p><div class="fila"><button class="b s" data-a="cerrar">No</button><button class="b" data-a="siBorraFoto" data-v="${v}">Borrar</button></div>`),
  siBorraFoto: (v) => { const c = S.comidas.find((x) => x.id == v); dlg.close(); guardar(() => (S.comidas = S.comidas.filter((x) => x.id != v)), () => datos.borraComida(c), 'Foto borrada') },
  borraComentario: (v) => { if (dlg.open) dlg.close(); guardar(() => (S.comentarios = S.comentarios.filter((x) => x.id != v)), () => datos.borra('comentarios', +v), 'Comentario borrado') },
  imprimir: (v) => { $('.hoja').innerHTML = v === 'mes' ? hojaMes() : hojaSemana(semana); datos.demo ? avisar('En la web real se abre la impresora') : print() },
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
  otroDia: async (f, v) => { const d = f.fecha.value; if (!d || d > hoy()) throw new Error('fecha'); if (usosDe(v).some((x) => x.fecha === d)) return 'Ese día ya estaba anotado'; await anotaUso(v, d); return `Anotado el ${fechaU(d)}` },
  anota: async (f) => { const n = f.anota.value.trim(); if (!n) throw new Error('vacío'); const ya = enLista(n); if (ya) { anota = ''; return 'Ya estaba en tu lista' } anota = ''; const x = await datos.agrega('lista', { nombre: n.replace(/^./, (c) => c.toUpperCase()), cantidad: '' }); if (!S.lista.some((y) => y.id === x.id)) S.lista.push(x); return 'Agregado a la lista' },
  editaL: async (f, v) => { const n = { nombre: f.nombre.value.trim(), cantidad: f.cantidad.value.trim() }; if (!n.nombre) throw new Error('vacío'); await datos.cambia('lista', +v, n); Object.assign(S.lista.find((x) => x.id == v), n) },
  ingL: async (f) => { const n = f.nombre.value, c = f.cantidad.value.trim(), ya = enLista(n); if (ya) { await datos.cambia('lista', ya.id, { cantidad: c }); ya.cantidad = c } else { const x = await datos.agrega('lista', { nombre: n.slice(0, 80), cantidad: c }); if (!S.lista.some((y) => y.id === x.id)) S.lista.push(x) } return ya ? 'Cantidad cambiada' : `${n} quedó en tu lista` },
  ingC: async (f, v) => { const [g0, ...K] = v.split('~'), m = /^≈?(\d+(?:,\d+)?) (kg|g|ml)\b/.exec(g0), k = K.join('~'), base = b0(k), x = numero(f.cuanto.value) * (f.medida.value === 'kg' ? 1000 : 1), de = m[1].replace(',', '.') * (m[2] === 'kg' ? 1000 : 1); if (!(x > 0)) throw new Error('número'); const e = base * x / de; porc[k] = Math.min(base * 10, e); try { localStorage.porciones = JSON.stringify(Object.fromEntries(Object.entries(porc).slice(-60))) } catch {} return 'Ajusté toda la receta' },
  porcion: async (f, v) => { const [base, ...K] = v.split('~'); if (!ponPorc(K.join('~'), +base, numero(f.cuanto.value) * (f.medida?.value === 'kg' ? 1000 : 1))) throw new Error('número'); return 'Cambié las cantidades' },
  congela: async (f, v) => { const n = { nombre: f.nombre.value.trim().replace(/^./, (c) => c.toUpperCase()), tipo: f.tipo.value, cantidad: numero(f.cantidad.value), unidad: f.unidad.value, fecha: f.fecha.value, nota: f.nota.value.trim() }; if (!n.nombre) throw new Error('vacío'); if (!(n.cantidad > 0)) throw new Error('número'); if (v) { await datos.cambia('congelados', +v, n); Object.assign(S.congelados.find((x) => x.id == v), n) } else { const x = await datos.agrega('congelados', n); if (!S.congelados.some((y) => y.id === x.id)) S.congelados.push(x) } return 'Anotado en el freezer' },
  sacaC: async (f, v) => { const x = S.congelados.find((y) => y.id == v), n = numero(f.cuanto.value); if (!(n > 0)) throw new Error('número'); const q = Math.round((x.cantidad - n) * 100) / 100; if (q <= 0) { await datos.borra('congelados', +v); S.congelados = S.congelados.filter((y) => y.id != v); return 'Se acabó. Lo saqué del inventario' } await datos.cambia('congelados', +v, { cantidad: q }); x.cantidad = q; return `${q > 1 ? "Quedan" : "Queda"} ${cantC(x)}` },
  otra: async (f) => { const con = [...f.querySelectorAll('[name=con]:checked')].map((x) => x.value), c = motor().otra(otraC.f, otraC.nuevo, con, f.querySelector('[name=destino]:checked')?.value || ''); if (!c) throw new Error('tarde'); await datos.cambio(c); await cargar(true); fiesta(innerWidth / 2, innerHeight * 0.4, 26); return 'Cena cambiada' },
  receta: async (f, v) => {
    const n = { nombre: f.nombre.value.trim(), porciones: +f.porciones.value || null, minutos: +f.minutos.value || null, ingredientes: f.ingredientes.value.trim(), pasos: f.pasos.value.trim() }, a = f.foto.files[0], b = a && (await achicar(a, 1080, 0.76)), r = v && S.recetario.find((x) => x.id == v)
    if (!n.nombre) throw new Error('vacío')
    if (f.snack.checked || r?.snack) n.snack = f.snack.checked
    const x = await datos.guardaReceta(r, b, n); if (r) Object.assign(S.recetario.find((y) => y.id == v) || r, x); else { if (!S.recetario.some((y) => y.id === x.id)) S.recetario.unshift(x); try { localStorage.removeItem('borrador') } catch {} }
    location.hash = 'recetario-u' + x.id
  },
  habitoPropio: async (f, v) => { const n = { nombre: f.nombre.value.trim(), icono: f.icono.value }; if (!n.nombre) throw new Error('vacío'); if (v) { await datos.cambia('habitos_propios', +v, n); Object.assign(S.habitos_propios.find((x) => x.id == v), n) } else { const x = await datos.agrega('habitos_propios', n); if (!S.habitos_propios.some((y) => y.id === x.id)) S.habitos_propios.push(x) } },
  comida: async (f) => { if (!nuevas.length) throw new Error('sin foto'); const b = $('.b', f), B = [], n = nuevas.length; f.inert = true
    let c; try { b.textContent = 'Preparando'; for (const x of nuevas) B.push(await achicar(x.a, 1080, 0.76)); c = await datos.subeComida(B, f.plato.value.trim(), (i) => (b.textContent = n > 1 ? `Subiendo ${i} de ${n}` : 'Subiendo')) } finally { f.inert = false; b.textContent = 'Compartir' }
    nuevas.forEach((x) => URL.revokeObjectURL(x.u)); nuevas = []; if (!S.comidas.some((x) => x.id === c.id)) S.comidas.unshift(c); location.hash = 'fotos' },
  editaFoto: async (f, v) => { const n = { plato: f.plato.value.trim() }; await datos.cambia('comidas', +v, n); for (const c of [...S.comidas, ...(S.viejas || [])]) if (c.id == v) Object.assign(c, n) },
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
  if (e.target.name === 'buscaO') { buscaO = e.target.value; $('#resO').innerHTML = recetasO() }
  if (e.target.dataset?.b === 'anota') { anota = e.target.value; $('#sug').innerHTML = sugerencias() }
  mueveC(e)
  if (e.target.name === 'buscaR') { buscaR = e.target.value; $('#recs').innerHTML = tarjetas() }
})
document.addEventListener('change', (e) => { if (e.target.name === 'fotos') { sumaN(e.target.files); e.target.value = ''; return } const a = e.target.name === 'foto' && $('#previa') && e.target.files[0]; if (a) { const u = URL.createObjectURL(a), i = new Image(); i.alt = 'Tu foto'; i.onload = () => URL.revokeObjectURL(u); i.src = u; $('#previa').replaceChildren(i) } })
document.addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target, b = $('.b', f); b.disabled = true
  if (f.dataset.f === 'entrar') { try { await datos.entrar(f.usuario.value, f.clave.value); try { localStorage.quien = f.usuario.value } catch {} history.replaceState(null, '', '#fotos'); antes = ''; await inicio() } catch (x) { console.error(x); $('.err').textContent = x.message === 'casa' ? 'Esta persona no está en la lista de la casa.' : /fetch|network/i.test(x.message) ? 'Sin conexión. Prueba de nuevo.' : /rate|429/i.test(x.message + x.status) ? 'Muchos intentos. Espera unos minutos.' : 'Esa no es tu clave. Prueba de nuevo.' } b.disabled = false; return }
  try { const ok_ = await FORM[f.dataset.f](f, f.dataset.v); dlg.close(); pinta(); avisar(typeof ok_ === 'string' ? ok_ : 'Guardado') } catch (x) { console.error(x); b.disabled = false; $('.err', f)?.remove(); b.insertAdjacentHTML('beforebegin', `<p class="err">${porque(x)}</p>`) }
})
// Mantener apretado un ingrediente
let apr = 0, aprXY = null, aprFue = 0
const sueltaIng = () => { clearTimeout(apr); apr = 0; $('.toca.apr')?.classList.remove('apr') }
document.addEventListener('pointerdown', (e) => { const b = e.target.closest?.('[data-ing]'); sueltaIng(); if (!b || e.button) return; aprXY = [e.clientX, e.clientY]; b.classList.add('apr'); apr = setTimeout(() => { sueltaIng(); aprFue = Date.now(); A.ingrediente(b.dataset.ing) }, 480) })
document.addEventListener('pointermove', (e) => { if (apr && Math.hypot(e.clientX - aprXY[0], e.clientY - aprXY[1]) > 10) sueltaIng() })
for (const x of ['pointerup', 'pointercancel', 'scroll']) document.addEventListener(x, sueltaIng, { capture: true, passive: true })
document.addEventListener('contextmenu', (e) => { const b = e.target.closest?.('[data-ing]'); if (!b) return; e.preventDefault(); if (!dlg.open) { sueltaIng(); aprFue = Date.now(); A.ingrediente(b.dataset.ing) } })
document.addEventListener('click', (e) => { if (aprFue && Date.now() - aprFue < 700 && (e.target.closest?.('[data-ing]') || e.target === dlg)) { e.preventDefault(); e.stopPropagation() } }, true)
addEventListener('hashchange', pinta)
let espera; const refresca = () => { clearTimeout(espera); espera = setTimeout(() => S && cargar(true).catch(() => {}), 400) }
document.addEventListener('visibilitychange', () => { if (document.hidden || !S) return; if (!tocaSabias) miraSabias(); refresca() })

const previo = () => { try { return localStorage.quien === 'Papá' ? 'Mauricio' : localStorage.quien } catch {} }
function entrar(q) {
  dlg.open && cierraYa(); nav.hidden = true; tema(q); main.className = 'entrar entra'
  main.innerHTML = q ? `<button class="volver" data-a="quien" data-v="">‹ No soy ${h(q)}</button><h1>Hola, ${h(q)}</h1><p class="m">Pon tu clave. Este celular la recuerda, así que es solo una vez.</p><form data-f="entrar" class="card" style="display:grid;gap:14px"><input type="text" name="usuario" autocomplete="username" value="${h(q)}" hidden><label>Tu clave<input type="password" name="clave" autocomplete="current-password" required></label><p class="err" role="alert"></p><button class="b">Entrar</button></form>`
    : `<h1>¿Quién eres?</h1><p class="m">Toca tu nombre.</p><div class="quien">${datos.quienes.map((n) => `<button class="card" data-a="quien" data-v="${n}"><span style="background:${colorDe(n)};color:${encima(colorDe(n))}">${n[0]}</span><b>${n}</b></button>`).join('')}</div>`
  if (q) $('[name=clave]').focus()
}
async function inicio() {
  viaje = null; semana = null; parte = ''; vistos.clear(); valores.clear(); buscaR = ''; filtroR = 'todas'; S = null; nav.hidden = true; esqueleto(); await cargar(true); miraSabias(); tm = !soy('Balti', 'Paula'); plano = soy('Mauricio') ? 'dia' : 'semana'; diaMenu = '';  datos.alCambiar(refresca)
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
