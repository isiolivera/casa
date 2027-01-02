# Estilo de los looks

## Cómo se ve cada imagen
- Collage de prendas vistas de frente, como puestas sobre una mesa. Sin modelo, sin manos, sin perchas, sin texto, sin logos agregados.
- Vertical 3:4, 900 x 1200 px, JPG.
- Fondo liso color arena, RGB (219, 211, 200), con un degradado muy leve: más claro arriba a la izquierda, más oscuro abajo a la derecha. Grano casi invisible. Siempre el mismo fondo.
- Cada prenda lleva dos sombras café (58, 46, 36) hacia abajo y a la derecha: una amplia y suave (30 %) y una corta de contacto (25 %).
- Escala real entre prendas: 6,45 px por cm. Cada prenda tiene su "alto_cm" en ropa.json.

## Distribución
El lienzo mide 139,5 x 186 cm.
- Columna izquierda, centro en x = 38: la polera o blusa arriba y el pantalón abajo, unidos como si estuvieran puestos. La polera parte entre y = 10 y 24.
- Columna derecha, centro en x = 104: de arriba a abajo, capa, cinturón o pañuelo, bolso y zapatos. Los zapatos siempre al final.
- Deja 3 cm o más entre las piezas de la derecha y 5 cm o más hasta los bordes. Si hay pocas piezas, repártelas con más aire.
- Las columnas no se tapan. La única excepción es el pañuelo amarrado al bolso, que va encima del asa.
- Polera por dentro: se dibuja primero la polera y después el pantalón, que le tapa unos 5 cm.
- Polera o blusa por fuera (peplum, capas, bajo ondulado, corta): se dibuja primero el pantalón y después la blusa.

## Recorte de una prenda nueva
- Usar siempre la foto real. No redibujarla con IA ni cambiarle color, corte, largo, textura o estampado.
- PNG con fondo transparente, hasta 800 px en el lado mayor, borde limpio, sin halo del fondo anterior.
- Sacar modelo, manos, pelo, percha y cualquier otra prenda. Si algo tapa la prenda, avisar y pedir otra foto en vez de inventar la parte que falta.
- Estimar el alto real en cm comparando con una prenda parecida de ropa.json. Referencia: poleras y blusas 50 a 68, pantalones largos 102 a 106, al tobillo 88 a 96, capas 54 a 66, tote 45, hobo 50, cinturón enrollado 17, zapatos 14 a 19.

## Cómo se eligen los looks
- Solo prendas del clóset. Un look lleva 1 polera o blusa, 1 pantalón o jeans y 1 par de zapatos. Puede llevar además 1 capa, 1 bolso y cinturón o pañuelo.
- Una sola prenda protagonista (volantes, rayas, color fuerte, satín). El resto la acompaña.
- Hasta 3 colores principales, y que uno se repita en otra parte del look, por ejemplo en los zapatos o el bolso.
- Silueta clara: si arriba es ancho, abajo recto; si abajo es muy ancho, arriba ajustado o corto.
- Sirve para oficina casual o semiformal en verano, en Santiago. Tiene que funcionar sin la capa. Suéteres, chalecos y la pañoleta tejida son solo para la noche o el aire acondicionado.
- Nunca repetir la misma polera con el mismo pantalón.
- Cada prenda sale idealmente en 3 looks o más.
- No armar looks por cantidad. Si uno se parece mucho a otro o no convence, queda fuera.

## Cuando lleguen prendas nuevas
1. Recortar la prenda y guardarla en la carpeta de su categoría, con el ID que sigue (por ejemplo POL-17). No cambiar los ID que ya existen.
2. Agregarla a "prendas" en ropa.json, con su alto_cm. Aparece en Prendas y en Armar look.
3. Ver si da para looks predeterminados nuevos con estas reglas. Si da, agregarlos a "looks" desde look-62 en adelante, con su "composicion", y generar la imagen con `python3 estilo/componer.py look-62`.
4. Mirar cada imagen antes de subirla: bordes, escala y que nada se tape.
5. No tocar los looks anteriores, las marcas de "Ya lo usé" ni los looks armados en la app.
6. Contar qué looks se agregaron. Si una prenda no da para ninguno bueno, decirlo.
