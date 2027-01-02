// La ropa de Isi. Se genera desde ropa/ropa.json. Prendas: [id, categoría, nombre, color, ancho y alto en cm] y en poleras y blusas [cómo va: 0 por dentro, 1 por fuera salvo con cinturón, 2 siempre por fuera, cm que se montan]. Looks: [id, nombre, prendas].
const ROPA = {
  cats: [["poleras", "Poleras"], ["blusas", "Blusas"], ["pantalones", "Pantalones"], ["jeans", "Jeans"], ["chaquetas", "Chaquetas"], ["sueteres-y-chalecos", "Suéteres y chalecos"], ["zapatos", "Zapatos"], ["zapatillas", "Zapatillas"], ["bolsos", "Bolsos"], ["panuelos", "Pañuelos"], ["cinturones", "Cinturones"]],
  prendas: [
    ["POL-01", "poleras", "Polo tejido manga larga", "Celeste con rayas ciruela y blancas", 59.7, 60, 2, 6],
    ["POL-03", "poleras", "Polera manga corta ancha", "Franjas café muy oscuro con líneas blancas finas", 73.5, 68, 0, 7],
    ["POL-04", "poleras", "Polera básica cuello redondo", "Blanco", 54.9, 60, 0, 4],
    ["POL-05", "poleras", "Polera básica cuello redondo", "Negro", 56.1, 60, 0, 5.0],
    ["POL-06", "poleras", "Polera básica cuello redondo", "Crema", 57.6, 60, 0, 5.5],
    ["POL-10", "poleras", "Top con volantes en los hombros", "Rojo", 47.7, 55, 0, 6],
    ["POL-11", "poleras", "Top con volantes en los hombros", "Café chocolate", 50.9, 50, 0, 6.0],
    ["POL-12", "poleras", "Top halter de cuello alto, hombros descubiertos", "Ciruela", 37.0, 60, 0, 7],
    ["POL-15", "poleras", "Top sin mangas drapeado a un lado, escote bote", "Café oscuro", 43.7, 58, 1, 6.0],
    ["POL-02", "blusas", "Blusa sin mangas, cuello alto con vuelo y botones claros", "Café chocolate", 36.8, 54, 2, 5],
    ["POL-07", "blusas", "Blusa sin mangas con capas de vuelos", "Café oscuro", 41.4, 66, 2, 11],
    ["POL-08", "blusas", "Blusa sin mangas con vuelo en hombros y peplum", "Blanco", 39.2, 54, 2, 6],
    ["POL-09", "blusas", "Blusa con cuello ancho de vuelo y manga mínima", "Blanco", 45.0, 54, 0, 5],
    ["POL-13", "blusas", "Blusa manga larga arremangable, cuello con vuelo", "Blanco", 77.6, 66, 0, 13],
    ["POL-14", "blusas", "Blusa sin mangas con vuelo en hombros y peplum", "Celeste", 42.1, 53, 2, 5],
    ["POL-16", "blusas", "Blusa sin mangas fruncida, con 3 lazos y peplum", "Café con rayas verticales blancas y azuladas", 38.1, 58, 2, 9],
    ["PAN-01", "pantalones", "Pantalón de vestir con pliegue", "Crema", 51.1, 106],
    ["PAN-02", "pantalones", "Pantalón de vestir con pliegue", "Café muy oscuro", 44.0, 106],
    ["PAN-03", "pantalones", "Pantalón de vestir con pliegue", "Negro", 47.3, 106],
    ["PAN-07", "pantalones", "Pantalón con cintura elástica", "Blanco", 46.5, 88],
    ["PAN-08", "pantalones", "Pantalón con botón oscuro y pasadores", "Beige claro", 45.7, 106],
    ["PAN-09", "pantalones", "Pantalón culotte", "Negro", 49.6, 89],
    ["PAN-10", "pantalones", "Pantalón de vestir con pinzas y pliegue", "Café oscuro", 42.6, 103],
    ["PAN-04", "jeans", "Jeans", "Azul medio a oscuro, desgastado", 47.9, 102],
    ["PAN-05", "jeans", "Jeans", "Negro lavado", 43.1, 96],
    ["PAN-06", "jeans", "Jeans, basta gastada", "Azul medio, desgastado", 37.5, 95],
    ["CHA-01", "chaquetas", "Blazer corto, sin botones a la vista", "Negro", 62.3, 64],
    ["CHA-09", "chaquetas", "Chaqueta con cuello camisero", "Café medio", 69.1, 60],
    ["CHA-02", "sueteres-y-chalecos", "Suéter con cuello y medio cierre", "Café chocolate", 51.1, 64],
    ["CHA-03", "sueteres-y-chalecos", "Suéter cuello redondo", "Crema", 49.9, 62],
    ["CHA-04", "sueteres-y-chalecos", "Suéter cuello redondo", "Gris jaspeado", 46.8, 60],
    ["CHA-05", "sueteres-y-chalecos", "Chaleco abierto adelante, con bolsillos", "Café muy oscuro", 45.7, 54],
    ["CHA-06", "sueteres-y-chalecos", "Chaleco tejido cuello en V", "Gris claro jaspeado", 43.7, 60],
    ["CHA-07", "sueteres-y-chalecos", "Cárdigan abotonado cuello redondo", "Café muy oscuro", 49.7, 66],
    ["CHA-08", "sueteres-y-chalecos", "Suéter de cuello alto con botones metálicos", "Verde oliva oscuro", 50.0, 66],
    ["ZAP-01", "zapatos", "Mocasines", "Negro", 29.9, 19],
    ["ZAP-04", "zapatos", "Mocasines", "Café topo, suela negra", 33.0, 18],
    ["ZAP-02", "zapatillas", "Zapatillas Puma Palermo", "Ciruela oscuro y blanco, franja con manchas café, suela caramelo", 32.4, 14.5],
    ["ZAP-03", "zapatillas", "Zapatillas Puma Palermo", "Negro con franja y cordones crema, suela café", 34.4, 14.5],
    ["ACC-01", "bolsos", "Bolso tote grande", "Café muy oscuro", 45.9, 45],
    ["ACC-03", "bolsos", "Bolso de hombro tipo hobo", "Café muy oscuro", 33.6, 50],
    ["ACC-02", "panuelos", "Pañoleta tejida", "Rojo", 35.3, 32],
    ["ACC-04", "panuelos", "Pañuelo", "Flores ciruela, rojo y menta sobre rosa claro, borde terracota", 24.9, 44],
    ["ACC-05", "cinturones", "Cinturón ancho, hebilla dorada envejecida", "Café oscuro", 28.9, 17],
    ["ACC-06", "cinturones", "Cinturón ancho, hebilla plateada envejecida", "Negro", 28.2, 17]
  ],
  looks: [["look-1", "Drapeado en crema", ["POL-15", "PAN-01", "CHA-07", "ACC-05", "ACC-01", "ZAP-04"]], ["look-2", "Celeste y chocolate", ["POL-14", "PAN-10", "ACC-01", "ZAP-04"]], ["look-42", "Blazer negro y chocolate", ["POL-06", "PAN-10", "CHA-01", "ACC-05", "ACC-01", "ZAP-04"]], ["look-10", "Calado blanco, sastre negro", ["POL-08", "PAN-03", "CHA-01", "ZAP-01"]], ["look-44", "Drapeado, negro y gamuza", ["POL-15", "PAN-03", "CHA-09", "ACC-06", "ACC-01", "ZAP-01"]], ["look-38", "Satín chocolate", ["POL-07", "PAN-10", "CHA-05", "ACC-03", "ZAP-04"]], ["look-46", "Cuello ancho sobre beige", ["POL-09", "PAN-08", "CHA-07", "ACC-05", "ACC-01", "ZAP-04"]], ["look-13", "Rojo sobre crema", ["POL-10", "PAN-01", "CHA-09", "ACC-01", "ZAP-04"]], ["look-43", "Halter ciruela y negro", ["POL-12", "PAN-03", "CHA-01", "ACC-06", "ACC-03", "ZAP-01"]], ["look-22", "Lazos sobre crema", ["POL-16", "PAN-01", "CHA-07", "ACC-01", "ZAP-04"]], ["look-39", "Volantes sobre beige", ["POL-11", "PAN-08", "CHA-09", "ACC-05", "ACC-01", "ZAP-04"]], ["look-58", "Satín sobre crema", ["POL-07", "PAN-01", "CHA-03", "ACC-03", "ZAP-04"]], ["look-6", "Crema con cinturón", ["POL-06", "PAN-08", "CHA-09", "ACC-05", "ACC-03", "ZAP-04"]], ["look-54", "Calado blanco y chocolate", ["POL-08", "PAN-02", "CHA-05", "ACC-03", "ZAP-04"]], ["look-12", "Chocolate de pies a cabeza", ["POL-02", "PAN-10", "CHA-07", "ACC-03", "ZAP-04"]], ["look-51", "Negro, chocolate y oliva", ["POL-05", "PAN-10", "CHA-08", "ACC-05", "ACC-01", "ZAP-04"]], ["look-32", "Crema total y oliva", ["POL-06", "PAN-01", "CHA-08", "ACC-01", "ZAP-04"]], ["look-28", "Blanco y negro mínimo", ["POL-04", "PAN-09", "CHA-01", "ZAP-01"]], ["look-52", "Negro, blanco y rojo", ["POL-05", "PAN-07", "CHA-04", "ACC-02", "ACC-03", "ZAP-01"]], ["look-18", "Blanco amplio, chocolate recto", ["POL-13", "PAN-10", "ACC-05", "ACC-01", "ZAP-04"]], ["look-3", "Rojo con pañuelo", ["POL-10", "PAN-02", "CHA-09", "ACC-01", "ACC-04", "ZAP-02"]], ["look-9", "Cuello protagonista", ["POL-09", "PAN-02", "CHA-07", "ACC-01", "ZAP-02"]], ["look-45", "Crema, blanco y pañuelo", ["POL-06", "PAN-07", "ACC-04", "ACC-01", "ZAP-02"]], ["look-31", "Halter ciruela", ["POL-12", "PAN-01", "CHA-03", "ACC-03", "ZAP-02"]], ["look-15", "Rayas café sobre crema", ["POL-03", "PAN-01", "CHA-09", "ACC-01", "ZAP-02"]], ["look-5", "Chocolate sobre blanco", ["POL-02", "PAN-07", "CHA-07", "ACC-01", "ZAP-02"]], ["look-37", "Polo a rayas sobre blanco", ["POL-01", "PAN-07", "CHA-03", "ACC-01", "ZAP-02"]], ["look-61", "Lazos sobre chocolate", ["POL-16", "PAN-02", "CHA-07", "ACC-03", "ZAP-02"]], ["look-19", "Crema, café y flores", ["POL-06", "PAN-02", "CHA-07", "ACC-03", "ACC-04", "ZAP-02"]], ["look-60", "Celeste sobre blanco", ["POL-14", "PAN-07", "CHA-03", "ACC-01", "ZAP-02"]], ["look-7", "Rayas café en columna", ["POL-03", "PAN-02", "CHA-09", "ZAP-02"]], ["look-25", "Rojo y negro", ["POL-10", "PAN-03", "CHA-01", "ZAP-03"]], ["look-11", "Negro con pañuelo", ["POL-05", "PAN-09", "CHA-01", "ACC-04", "ZAP-03"]], ["look-41", "Crema, negro y rojo", ["POL-06", "PAN-09", "CHA-03", "ACC-02", "ZAP-03"]], ["look-47", "Cuello ancho y jeans ancho", ["POL-09", "PAN-04", "ACC-05", "ACC-01", "ZAP-04"]], ["look-33", "Volantes y pierna ancha", ["POL-11", "PAN-04", "CHA-09", "ACC-05", "ACC-01", "ZAP-04"]], ["look-29", "Satín de día", ["POL-07", "PAN-06", "CHA-02", "ACC-03", "ZAP-04"]], ["look-53", "Calado blanco y jeans", ["POL-08", "PAN-06", "CHA-08", "ACC-01", "ZAP-04"]], ["look-4", "Calado blanco y denim negro", ["POL-13", "PAN-05", "CHA-06", "ACC-06", "ZAP-01"]], ["look-24", "Azul sobre azul", ["POL-14", "PAN-06", "ACC-05", "ACC-01", "ZAP-04"]], ["look-57", "Chocolate y jeans", ["POL-02", "PAN-06", "CHA-05", "ACC-01", "ZAP-02"]], ["look-23", "Cuello sobre solapa", ["POL-09", "PAN-05", "CHA-01", "ACC-06", "ZAP-01"]], ["look-59", "Lino blanco, jeans y pañuelo", ["POL-13", "PAN-06", "ACC-05", "ACC-01", "ACC-04", "ZAP-02"]], ["look-16", "Drapeado con denim", ["POL-15", "PAN-06", "CHA-07", "ACC-03", "ZAP-04"]], ["look-49", "Polo a rayas y denim negro", ["POL-01", "PAN-05", "CHA-06", "ACC-03", "ZAP-03"]], ["look-8", "Rayas con lazos y denim", ["POL-16", "PAN-06", "CHA-07", "ACC-01", "ZAP-04"]], ["look-56", "Volantes y denim negro", ["POL-11", "PAN-05", "ACC-06", "ACC-03", "ZAP-01"]], ["look-48", "Cuello ancho, chaleco y jeans", ["POL-09", "PAN-06", "CHA-06", "ACC-06", "ACC-03", "ZAP-03"]], ["look-50", "Polo a rayas y jeans", ["POL-01", "PAN-06", "CHA-02", "ACC-01", "ZAP-02"]], ["look-36", "Ciruela y denim negro", ["POL-12", "PAN-05", "CHA-04", "ACC-06", "ZAP-01"]], ["look-55", "Blanco, jeans ancho y rojo", ["POL-04", "PAN-04", "CHA-04", "ACC-02", "ACC-03", "ZAP-03"]], ["look-40", "Rayas y denim", ["POL-03", "PAN-06", "CHA-09", "ACC-01", "ZAP-02"]], ["look-14", "Blanco, denim y hebilla", ["POL-04", "PAN-06", "CHA-02", "ACC-05", "ZAP-02"]]]
}
// Los looks armados usan las mismas medidas que los 53: un lienzo de 139,5 x 186 cm, lo puesto a la izquierda y el resto a la derecha
ROPA.P = Object.fromEntries(ROPA.prendas.map(([id, k, n, c, w, h, modo, solapa]) => [id, { id, k, n, c, w, h, modo, solapa }]))
ROPA.arma = (ids) => {
  const L = ids.map((x) => ROPA.P[x]).filter(Boolean), de = (...k) => L.find((p) => k.includes(p.k)), out = [], pon = (p, x, y, z) => out.push({ id: p.id, x: ((x - p.w / 2) / 139.5) * 100, y: (y / 186) * 100, w: (p.w / 139.5) * 100, z })
  const abajo = de('pantalones', 'jeans'), ci = de('cinturones'), pa = de('panuelos'), bo = de('bolsos'), za = de('zapatos', 'zapatillas'); let arriba = de('poleras', 'blusas'), capa = de('chaquetas', 'sueteres-y-chalecos')
  if (!arriba && abajo && capa) { arriba = { ...capa, modo: 2, solapa: 10 }; capa = null }
  const fuera = arriba && (arriba.modo === 2 || (arriba.modo === 1 && !ci)), sol = arriba?.solapa ?? 5, tot = arriba && abajo ? arriba.h + abajo.h - sol : 0, y0 = arriba && abajo ? Math.min(24, Math.max(8, (186 - tot) / 2)) : 14
  if (arriba) pon(arriba, 38, y0, fuera ? 3 : 1)
  if (abajo) pon(abajo, 38, arriba ? y0 + arriba.h - sol : 64, 2)
  // El pañuelo va al lado del bolso; sin bolso, solo
  const D = [capa, ci, pa && !bo ? pa : null, bo, za].filter(Boolean), suma = D.reduce((s, p) => s + p.h, 0), n = D.length, g = n > 1 ? Math.max(3, Math.min(n === 2 ? 40 : n === 3 ? 18 : 10, (186 - suma - 16) / (n - 1))) : 0
  let y = Math.max(6, (186 - suma - g * (n - 1)) / 2)
  for (const p of D) { if (p === bo && pa) { pon(bo, 95, y, 1); pon(pa, 121, y - 2, 4) } else pon(p, p.k.startsWith('zap') ? 102 : 104, y, 1); y += p.h + g }
  return out
}
