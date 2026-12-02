# Escenas verticales con cámara (Shorts de 1080x1920)

Cinco plantillas para Shorts con motion graphics: texto que golpea palabra por palabra, cifras que cuentan, líneas de tiempo con cámara, mapas con ruta y personajes con acción. Viven en `animados/plantillas/` y se piden en el guion como cualquier otra (`"plantilla": "titulo-golpe"`). Todas necesitan `estilo.tema`, son solo verticales y comparten `_vertical-css.html` y `_vertical-js.html` (fondo con parallax, zoom lento del escenario y las ayudas `fondoV`, `zoomLento`). Muestra: `animados/propios/prueba-plantillas-v/`.

**Reglas comunes**
- Nada queda quieto: fondo con parallax y zoom lento en toda la escena (en `mapa-ruta`, la cámara del mapa).
- Contenido principal entre 250 y 1100 px; los subtítulos del motor ocupan 1150 a 1280 px, así que lo secundario (puntos de avance, barra o minimapa) va debajo, hacia 1330 a 1480 px.
- Texto de 70 px como mínimo. La frase que ya está escrita en pantalla lleva `"subtitulos": false` para que el subtítulo no la repita.
- Cada cosa entra cuando la voz dice su palabra (`palabra`, `palabra_*`); si no se dice, cae en una parte fija de la escena.
- Una idea nueva cada 3 a 4 s: una escena por idea, de 2 a 5 s.

| Plantilla | Qué muestra | Datos (opcionales entre paréntesis) |
|---|---|---|
| `titulo-golpe` | Título enorme, palabra por palabra con rebote; palabra clave en acento con subrayado que se dibuja | `texto` (2 a 9 palabras, 45 letras), (`clave` palabra, lista o número desde 0, `subrayado`, `posicion` "centro" o "arriba", `ilustracion` con "arriba", `contador` "1/5", `mayusculas`, `palabra`, `sincro`) |
| `contador-fecha` | Un año o cifra que sube rápido de `desde` a `hasta`, evento debajo y barra de línea de tiempo con marcador | `desde`, `hasta` (enteros), `evento` (40 letras), (`etiqueta`, `sufijo`, `palabra_hasta`, `ilustracion`) |
| `linea-tiempo-v` | 3 a 5 hitos en línea horizontal que se dibuja de izquierda a derecha; la cámara se desplaza al hito activo; minimapa abajo | `hitos` [{`anio`, `texto` (36 letras), (`palabra`)}], (`titulo`) |
| `mapa-ruta` | Mapa de pantalla completa (geografía de `_geo-americas.html`: México a Tierra del Fuego), ruta que se dibuja entre 2 y 4 puntos, marcadores con nombre y zoom hacia el destino | `puntos` [{`nombre` (12 letras), `lugar` (clave o [lon, lat]), (`palabra`, `lado`)}], (`pais`, `titulo`, `zoom`, `caja`, `giro`) |
| `personaje-accion` | Personaje de cuerpo entero (el dibujo de `personaje` más cinturón, piernas y zapatos) que entra caminando, hace un gesto y dice una línea; objeto de apoyo opcional | (`personaje` y rasgos, `pose`, `bocadillo` (30 letras), `entrada`, `gesto` "salta", "sorpresa", "asiente", "saluda" o "ninguno", `lado`, `ilustracion_objeto`, `pantalon`, `zapatos`, `palabra_bocadillo`, `palabra_gesto`, `palabra_objeto`) |

En `personaje-accion`, el objeto se pide con `"ilustracion_objeto": "espada"` (nombre de `ilustraciones.json`).

**Formato sugerido (Short de 20 a 25 s):** `titulo-golpe` (gancho, `contador` "1/5") → `contador-fecha` (cuándo) → `linea-tiempo-v` (qué pasó) → `mapa-ruta` (dónde) → `personaje-accion` (quién) → `titulo-golpe` de cierre (`posicion` "arriba" con ilustración, `contador` "5/5").

**Pendiente de pulir:** `titulo-golpe` no tiene nada en el cuadro 0 (la portada hay que sacarla de otro cuadro); el mapa solo cubre América Latina; en `mapa-ruta` los rótulos de puntos muy cercanos se retiran al llegar el siguiente, pero un punto del mismo tramo puede quedar tapado un instante.
