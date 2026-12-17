# Escenas horizontales: catálogo para escribir un video largo

Referencia para diseñar las escenas de un video largo de YouTube (1920×1080, tema `archivo`, `cosmos`, `expedicion`, `mercado`, `expediente` o `leonida`; ver «Temas») sin leer el código. El estilo es el de la muestra aprobada (`animados/propios/hi-panama-muestra`) y de los capítulos c0 y c1 de `animados/propios/hi-panama/guion.json`: míralos como ejemplo completo.

## 1. Cómo va en el guion

```json
{
  "tipo": "largo", "orientacion": "horizontal",
  "personajes": { "roosevelt": { "nombre": "Theodore Roosevelt", "rol": "Presidente de EE. UU.", "barba": "morsa", "gafas": "quevedos" } },
  "capitulos": [
    { "id": "c3", "titulo": "Nicaragua o Panamá",
      "escenas": {
        "comision": { "plantilla": "mapa", "datos": { "...": "..." } },
        "precio": { "plantilla": "cifra", "datos": { "valor": 109, "moneda": "US$", "unidad": "millones", "rotulo": "lo que pedían los franceses", "palabra": "109" } }
      },
      "frases": [
        { "id": "f22", "escena": "comision", "texto": "En 1901, una comisión ...", "cortes": [{ "escena": "precio", "palabra": 7 }] }
      ] }
  ]
}
```

- **El texto de las frases no se toca nunca** (ni una letra): su voz ya está pagada. Tampoco `motor`, `voz`, `modelo_voz` ni `ajustes_voz`. Cambiar escenas, cortes o pausas no gasta nada.
- **Una escena cada 4 a 8 s.** Una frase dura de 7 a 11 s: pártela con `cortes`. `"palabra"` es el número de la palabra (desde 0, contando como en el texto: «1903,» es una palabra), el texto de la palabra (`"Cruzarla"`) o `"fin"` (la escena empieza al terminar la frase). El corte tiene que caer a más de 0,3 s del borde de una escena. Para contar palabras, abre `tiempos.json` del video: cada frase trae sus palabras en orden.
- **Ids de escena:** minúsculas, números y guiones, únicos en todo el video (no repitas `mapa` en dos capítulos: `mapa-nicaragua`). Una escena no puede volver más tarde: si quieres repetirla, cópiala con otro id.
- **La tarjeta del capítulo es automática** (plantilla `capitulo`, «Capítulo III» y el título) y se ve sola en la pausa antes de la primera frase. Para otra, pon `"tarjeta": "<id de una escena tuya>"`; `"tarjeta": false` la quita.
- **Final del capítulo:** la última escena se ve hasta medio segundo después de la última palabra; lo que aparezca con la última palabra casi no se lee. Que lo último entre un par de segundos antes.
- **Frases sin escena:** salen con un titular «Escena pendiente»: sirve para ver el capítulo antes de terminarlo, nunca para publicar.
- **`imagen`** en las frases de c2 a c7 es la foto que usaba el modo viejo. No se dibuja sola: es una pista. Si la quieres, ponla como `foto` en una escena (su nombre de Commons está en `imagenes` del guion).
- **Lo que se ve tiene que estar en las fuentes** del guion, como lo que se dice. Si una escena muestra un dato nuevo (una fecha, una cifra), agrega su fuente a `fuentes`.

### Momentos

Casi todo dato que aparece lleva un momento: `"palabra": "Nashville"` (cuando se dice esa palabra, contando solo desde que empieza la escena; sirve el comienzo de la palabra: `"presum"` encuentra «presumió»), `"en": 0.5` (a la mitad de lo que se habla en la escena) o un número de segundos desde que empieza la escena. Sin momento, cada plantilla tiene un orden por defecto.

### Personajes de la ficha

Cada persona se dibuja con la ficha de `personajes` del guion (rasgos aproximados según sus retratos; nunca su cara real). En los datos se nombra así:

- En un objeto: `{ "personaje": "hay", "pose": "firmar", "expresion": "sonrisa" }`. La ficha entra entera (nombre, rol, bandera, rasgos) y lo que pongas manda encima.
- En la lista `personajes` del `tablero`: basta el id, `["roosevelt", "marroquin", { "personaje": "bunau", "sombrero": "bombin" }]`.
- En `personaje` y `cita`, en la raíz de los datos: `{ "personaje": "lesseps", "anios": "1805-1894", "rol": "..." }`.

Ficha de hi-panama: `roosevelt`, `hay`, `bunau`, `marroquin`, `amador`, `lesseps`, `herran`, `huertas`, `cromwell`, `urrutia`, `thomson`, `torrijos`, `carter`, `soldado` (colombiano, 1903) y `marinero` (estadounidense). Urrutia y Thomson son aproximados (sin retrato comprobado).

Rasgos (para un personaje nuevo o para cambiar algo en una escena): `piel`, `pelo`, `ropa`, `detalle`, `corbata` (colores `#rrggbb`); `peinado`: `corto`, `largo`, `calvo`, `recogido`, `peluca`, `raya`; `barba`: `ninguna`, `bigote`, `completa`, `patillas`, `bigote-encerado`, `morsa`, `candado`, `recortada`; `sombrero`: `ninguno`, `bicornio`, `copa`, `corona`, `bombin`, `ala`, `kepis`, `marinero`, `canotier`; `gafas`: `true` o `"quevedos"`; `expresion`: `neutral`, `sonrisa`, `serio`, `sorprendido`, `enojado`, `pensativo`, `astuto`; `pose` (medio cuerpo): `neutral`, `senalar`, `brazos-cruzados`, `firmar`, `saludar`, `pensar`, `jarras`, `discurso`; `cuello`: `corbata`, `lazo`, `ninguno`; `bata`, `charreteras`: `true`. En la ficha también van `nombre`, `corto` (nombre corto para el tablero), `rol` (24 letras) y `bandera`.

### Fotos de Commons como elemento

Un dato `foto` (o `foto_<algo>`) con el nombre exacto del archivo de Commons: `"foto": "File:Uss Nashville PG-7.jpg"`. Al producir se revisa la licencia (solo dominio público, CC0, CC BY, CC BY-SA) y se baja a `animados/.imagenes-cache/` si no estaba; los créditos salen solos. Las de `imagenes` del guion ya están bajadas y comprobadas: úsalas primero. Las fotos nunca van a pantalla completa: solo `recorte`, `fichas`, `tablero`, `dos-personajes` y `vehiculo` las muestran. La excepción es `lamina` (ilustraciones casi reales y grabados a pantalla completa, para los formatos que lo piden, como `leyes-del-libro`).

### Colores, banderas y dibujos

- **Colores** por nombre: `acento` (rojo lacre; cian en `cosmos`; rojo alarma en `expediente`), `acento2` (oro viejo; ámbar en `cosmos`; amarillo de cinta policial en `expediente`), `tinta`, `alerta`, `bien`, o un `#rrggbb`. En `plano`, además, `ruta` (el color de las rutas del tema: cian en `expediente`; en los otros temas, `acento`).
- **Banderas:** `colombia`, `panama`, `eeuu`, `francia`, `espana`.
- **Dibujos** (`dibujo` en `mapa` > `fichas`, `fichas`, `cifra` y `titular`): `calendario`, `canon`, `pluma`, `sello`, `ancla`, `tren`, `mosquito`, `lluvia`, `derrumbe`, `cruz`, `moneda`, `esclusa`, `barco`, `volcan`, `documento`, `draga`, `montana`, `bandera`, `balanza`, `reloj`.

### Temas: `archivo`, `cosmos`, `expedicion`, `mercado`, `expediente` y `leonida`

Las plantillas horizontales toman todos sus colores y letras del tema (`estilo.tema` del guion; `herramientas/temas.mjs`):

- **`archivo`** (historia): papel envejecido, tinta sepia, rojo lacre y oro viejo; Playfair Display y EB Garamond. Es el de los videos de historia; `estilo.fondo` y `estilo.brillo` (tonos claros) varían el papel.
- **`cosmos`** (ciencia y misterios, canal CurioSismo): azul noche casi negro con estrellas y nebulosas fijas (siempre las mismas), hojas de vidrio oscuro con borde de luz, tinta clara, `acento` cian, `acento2` ámbar y `alerta` magenta, con resplandor; títulos y cifras en Exo 2, texto en Inter. El mapa sale como un mapa nocturno (tierra azul oscuro, costas cian) y los personajes llevan un contorno de luz. Pide `"estilo": { "tema": "cosmos" }`; si cambias `fondo`/`brillo`, que sean tonos oscuros. Resalta países con `acento` (cian): con `acento2` quedan grises.
- **`expedicion`** (supervivencia, canal de Juliana): cuaderno de campo sobre un mapa topográfico. Verde oliva oscuro con curvas de nivel y retícula fijas, tarjetas de lona con borde claro y cinta amarilla, tinta clara, `acento` naranja de rescate (`#ff6a1a`), `acento2` amarillo de señal (`#ffd23f`), `alerta` rojo y `bien` verde musgo; sombras duras en vez de resplandor. Títulos en Oswald, texto en Barlow y cifras de estarcido (Big Shoulders Stencil Display), que en `cifra`, `fichas` y el calendario del `titular` dan el tono urgente. El mapa sale topográfico (tierra oliva con curvas de nivel, agua verde petróleo, costa clara). Pide `"estilo": { "tema": "expedicion" }`.
- **`mercado`** (dinero, canal de Felipe: historia económica, empresas, finanzas y crisis): terminal financiera e informe económico. Azul petróleo casi negro con cuadrícula de gráfico y tres líneas de cotización tenues fijas (una dorada con su área, una verde y una roja), paneles de terminal con borde fino, tinta clara, `acento` dorado (`#e3b341`), `acento2` y `bien` verde alza (`#22c55e`), `alerta` rojo baja (`#ef4444`). Títulos en Fraunces, texto en IBM Plex Sans y **cifras en IBM Plex Mono** (tabulares, como precios: `cifra`, años de `linea-tiempo`, calendario del `titular`). La roseta de `cifra` sale verde, como un billete; el mapa, como un gráfico (tierra petróleo, costa dorada, cuadrícula). Para una caída usa `alerta` en los colores de las escenas (rojo) y para una subida `bien` (verde). Pide `"estilo": { "tema": "mercado" }`.
- **`expediente`** (robos famosos, canal El Plano del Golpe): plano técnico y expediente policial. Azul de plano (`#0d2238`/`#16314f`) con retícula fina, cotas de adorno sin números, marcas de registro y una rosa de orientación fijas (sin estrellas), paneles azules de borde claro, tinta blanca, `acento` y `alerta` rojo alarma (`#ff3b30`), `acento2` amarillo de cinta policial (`#ffc400`), `bien` verde (lo recuperado) y rutas cian suave (`#5fd4ff`, solo en `plano`). Títulos en mayúscula condensada (Bebas Neue), texto en Archivo y **cifras en Share Tech Mono** (números de cámara de seguridad: `cifra`, contadores de `plano`, calendario del `titular`). Las hojas de `recorte`, `tablero` y `cita` salen en papel crema de carpeta con tinta oscura (y la de `cita`, con sello rojo de «Expediente»). Es el tema de la plantilla `plano`. Pide `"estilo": { "tema": "expediente" }`; si cambias `fondo`/`brillo`, que sean azules oscuros.
- **`leonida`** (robos reales en inglés, canal Getaway Kings, D-31; el nombre es interno y nunca sale en pantalla ni en textos): Miami al anochecer con estética de juego de mundo abierto, sin nada de Rockstar ni de GTA. Morado noche (`#0d0a24`) con una franja de atardecer abajo, ciudad art déco y palmeras en silueta fijas, paneles de vidrio oscuro con borde turquesa, tinta clara, `acento` rosa neón (`#ff2e88`), `acento2` turquesa (`#2de2e6`), `alerta` rojo sirena (`#ff3b5c`), `bien` verde (`#46f29a`) y rutas naranja (`#ff8a3d`). Títulos en Anton, texto en Outfit y **cifras en Chakra Petch**. Trae el **medidor de búsqueda** (HUD, «MANHUNT» con 0 a 5 estrellas; ver abajo) y cambia la tarjeta del capítulo por `mision`. Sus plantillas propias: `minimapa`, `mision` y `veredicto` (también funcionan con otros temas, pero están pensadas para este). En `plano`, la nota va abajo a la izquierda. Pide `"estilo": { "tema": "leonida" }` y, para el inglés, `"idioma": "en"` (ver «Idioma»).

Los colores por nombre (`acento`, `acento2`, `alerta`, `bien`, `tinta`) cambian solos con el tema: escribe nombres y no `#rrggbb`, o el color quedará fijo en los dos. Las banderas, las fotos y el paisaje de `vehiculo` conservan sus colores reales en cualquier tema (el paisaje de `vehiculo` se pasa por un filtro del tema: noche azul en `cosmos`, campo oliva en `expedicion`; la máquina lleva un contorno para despegarse).

Para un color nuevo en una plantilla horizontal: agrégalo como variable en `HORIZONTAL_PAPEL` de `temas.mjs` (con el valor de `archivo`) y su versión en `cosmos`; en CSS se usa `var(--x)` y en un atributo de SVG escrito en JS, `colorTema("--x", "#respaldo")` (de `_escena-h-js.html`), porque `fill="var(--x)"` no siempre se resuelve.

### Idioma: videos en inglés

`"idioma": "en"` en la raíz del guion (o, si el guion nombra su receta con `"formato": "real-life-heist"`, la línea `idioma: en` de la cabecera de esa receta) hace todo en inglés: whisper transcribe en inglés, las cifras salen con formato inglés (`$17.3 million`, `3.5 tons`, `1,120 mi`) y los textos fijos del motor cambian («Chapter», «Mission 02», «Schematic map», «Introduction» en los capítulos de YouTube, la descripción y los Shorts). Sin `idioma`, todo sigue igual que siempre, en español. Lo que escribes en los datos de las escenas se ve tal cual: escríbelo en inglés.

### Medidor de búsqueda (HUD): solo con `leonida`

No es una escena: es una capa encima de todas (debajo de los subtítulos), arriba a la derecha. Se declara una vez, en la raíz del guion, y cada cambio va atado a una palabra de una frase; el nivel se mantiene entre escenas y capítulos hasta el siguiente cambio. Al subir, la estrella entra con un destello y el borde parpadea en rojo y azul de sirena (y suena un golpe corto); al bajar, late y la estrella de arriba se apaga.
- `estrellas`: [{ `frase`, `palabra` (texto o número desde 0; sin ella, al empezar la frase), `nivel` (0 a 5), `motivo` (obligatorio: el hecho con fuente que lo mueve) }].
- `avance` (opcional): { `nivel` }: esas estrellas parpadean durante el gancho (c0) y en c1 el medidor vuelve a lo que digan los cambios.
- `"hud": false` en la raíz lo quita del video; `"hud": false` en los datos de una escena lo oculta en esa escena. En `mision` y `veredicto` no sale (lo dibujan por dentro) y después de un veredicto `closed` no vuelve.
```json
"hud": { "avance": { "nivel": 5 }, "estrellas": [
  { "frase": "f12", "palabra": "alarm", "nivel": 1, "motivo": "The vault alarm goes off" },
  { "frase": "f20", "palabra": "FBI", "nivel": 3, "motivo": "The FBI takes the case" },
  { "frase": "f31", "palabra": "trail", "nivel": 2, "motivo": "The trail goes cold for weeks" } ] }
```

### Probar un capítulo

```powershell
node animados/herramientas/producir.mjs animados/propios/hi-panama --capitulos c3 --sin-render --capturas
```

Arma y revisa solo c3 (sin render, unos 20 s) y deja capturas en `animados/propios/hi-panama/largo/capitulos/c3/snapshots/` (`at-<segundo>s.png`, dos por escena). **Mira las capturas**: que la revisión pase no dice cómo se ve. Los errores de la revisión (textos que se pisan, cosas fuera del cuadro) detienen la producción: corrígelos.

## 2. Plantillas

Todas reservan la franja de subtítulos (de 952 a 1040 px de alto) y ajustan solas el tamaño de la letra dentro de los largos indicados.

### `titular` — 3 a 5 s
Texto grande que entra palabra por palabra al decirse, con una hoja de calendario o un medallón con dibujo al lado. Para una fecha clave, una pregunta o una idea fuerte.
Datos: `lineas` (2 o 3, de 14 letras; caben 18), `resalta` (número de línea en rojo; por defecto la última), `insignia` (40 letras), `todo_al_inicio` (`true`: completo desde el cuadro 0), `calendario` { `arriba`, `numero` (1 o 2 cifras: un día), `abajo`, `lado`, `palabra`|`en`, `sello`, `palabra_sello`, `tachar` (palabra en que se tacha la hoja) } o `dibujo` (sin calendario), `lado_dibujo`, `palabra_dibujo`.
```json
{ "plantilla": "titular", "datos": { "lineas": ["¿Cómo pudo", "pasar?"], "resalta": 1, "calendario": { "arriba": "Cosa de", "numero": "1", "abajo": "día", "lado": "derecha", "palabra": "No", "tachar": "cosa" } } }
{ "plantilla": "titular", "datos": { "lineas": ["El gran sueño", "era un canal"], "resalta": 1, "dibujo": "barco", "palabra_dibujo": "canal" } }
```

### `mapa` — 4 a 8 s (con 2 o 3 vistas)
Mapa ilustrado de las Américas (de México al cabo de Hornos, con el Caribe) con cámara que viaja entre vistas, países que se encienden, un país que se separa, rutas que se dibujan (con un barco o un tren que las recorre), ríos, lagos, el canal con sus esclusas, montañas, ciudades, rótulos, banderas, una cartela arriba a la izquierda y fichas abajo. No llega a Estados Unidos (termina en el norte de México): para «hacia Washington», una flecha que sale por arriba.
Datos (todo opcional salvo `vistas`):
- `vistas`: [{ `caja`: [lonOeste, latNorte, lonEste, latSur] o `centro`: [lon, lat] + `ancho` (grados), `palabra`|`en` (cuándo llega; la primera está desde el cuadro 0), `dur` (s) }]. Vistas que ya funcionan: Colombia y Panamá `centro [-80, 4.5]`, `ancho 34`; istmo `caja [-83.4, 10.5, -76.6, 6.2]`; zona del canal `caja [-80.25, 9.62, -79.25, 8.78]`; Nicaragua y Panamá `centro [-82.5, 10.6]`, `ancho 14`; Caribe `centro [-76, 13]`, `ancho 44`; continente `centro [-102, -27]`, `ancho 165`.
- `paises`: [{ `id`: `colombia`|`panama`|`venezuela`|`ecuador`|`nicaragua`, `color`, `opacidad` (0,6), `palabra`|`en`, `hasta` }].
- `separa`: { `pais`: `"panama"`, `palabra`|`en`, `hacia`: [dx, dy], `color` }.
- `rutas`: [{ `puntos`: [[lon, lat], …] o `"ferrocarril"`, `"canal"` (el de 1914), `"culebra"` (el corte), `"ruta_nicaragua"`; `estilo`: `linea`, `discontinua`, `tren`, `flecha`, `canal` (cauce de agua), `resalte` (franja ancha translúcida: la zona del canal, el corte Culebra); `color`, `grosor`, `palabra`|`en`, `dur`, `movil`: `barco`|`tren`, `hasta` }].
- `rios`: [{ `id`: `chagres`|`san_juan`, `palabra`|`en`, `rotulo`, `rotulo_lugar`, `rotulo_tam` }]. El Chagres va como era antes de la represa.
- `lagos`: [{ `id`: `gatun` (aparece; existe desde 1913) | `nicaragua` | `managua` (siempre están; se resaltan), `palabra`|`en`, `rotulo` }].
- `esclusas`: [{ `id`: `gatun`|`pedro_miguel`|`miraflores`, `texto` (por defecto su nombre), `lado`, `palabra`|`en` }].
- `montes`: { `puntos`: `"culebra"` o [[lon, lat], …], `tam`, `palabra`|`en` }.
- `marcas` (ciudades): [{ `texto`, `lugar`, `lado`: `derecha`|`izquierda`|`arriba`|`abajo`, `tam`, `palabra`|`en`, `hasta` }].
- `rotulos`: [{ `texto`, `lugar`, `estilo`: `mar`|`pais`|`titulo`|`rio`, `tam`, `giro`, `palabra`|`en`, `hasta` }].
- `banderas`: [{ `pais`, `lugar`, `tam`, `palabra`|`en`, `hasta` }].
- `cartela`: { `titulo` (28 letras), `sub` (40), `palabra`|`en` }.
- `fichas` (abajo; hasta 2): [{ `titulo` ("3", "1821"), `texto` (16 letras), `dibujo`, `tachar`, `marcas` (rayitas), `contar`, `lugar`: `abajo-izquierda`|`abajo-derecha`|`abajo-centro`|`arriba-derecha`, `palabra`|`en`, `hasta` }] o { `tipo`: `"anios"`, `de`, `a`, `texto`, `lugar`, `palabra` }.
- **Lugares con nombre:** `colon`, `panama`, `bogota`, `cartagena`, `caracas`, `quito`, `cabo_hornos`, `darien`, `gatun`, `pedro_miguel`, `miraflores`, `gamboa`, `culebra`, `balboa`, `cristobal`, `chagres`, `managua`, `granada`, `san_carlos`, `san_juan_del_norte`, `san_juan_del_sur`, `momotombo`, `martinica`, `saint_pierre`, `bahia_panama`, `lago_nicaragua`, `lago_gatun`; o [lon, lat].
- Cuidado: los rótulos no van en el tercio de abajo (los tapan los subtítulos y las fichas) ni debajo de la cartela. Un rótulo de mar va en el agua: mira la captura. Pedro Miguel y Miraflores están a 3 km: en la vista de todo el canal sus medallones se tocan (dales `"tam": 56` o acércate). Dos textos que se pisan son un error de la revisión.
```json
{ "plantilla": "mapa", "datos": {
  "vistas": [{ "caja": [-80.15, 9.45, -79.45, 8.88] }],
  "paises": [{ "id": "panama", "color": "acento2", "opacidad": 0.25, "en": 0 }],
  "lagos": [{ "id": "gatun", "en": 0.02, "rotulo": "Lago Gatún" }],
  "montes": { "puntos": "culebra", "palabra": "cordillera" },
  "rutas": [{ "puntos": "canal", "estilo": "canal", "en": 0.03, "dur": 1.4 }, { "puntos": "culebra", "estilo": "resalte", "palabra": "Culebra" }],
  "esclusas": [{ "id": "gatun", "palabra": "Gatún", "lado": "izquierda" }, { "id": "pedro_miguel", "palabra": "Pedro" }, { "id": "miraflores", "palabra": "Miraflores", "lado": "izquierda" }],
  "rotulos": [{ "texto": "Corte Culebra", "lugar": [-79.6, 9.1], "estilo": "titulo", "tam": 34, "palabra": "Culebra" }],
  "cartela": { "titulo": "El canal de 1914", "sub": "Esclusas, un lago y un corte en la montaña" } } }
```

### `tratado` — 5 a 8 s
Dos hojas de calendario con una flecha (el tiempo que pasó), un documento que se escribe solo, un mapa chico del istmo con la franja del canal y un sello con bandera, o una franja roja de rechazo.
Datos: `titulo` (16 letras), `sub` (40), `desde` y `hasta` { `arriba`: "Nov", `numero`: "3" } (opcionales: sin ellos, el mapa sube), `lapso` (18), `franja` (rótulo del mapa, 34), `sello` (8 letras; mejor 4 a 6), `bandera`, `rechazado` (`true`), `texto_rechazo` ("En quiebra", 12 letras), `palabras` { `lapso`, `documento`, `sello`, `franja` }.
```json
{ "plantilla": "tratado", "datos": { "titulo": "Tratado", "sub": "Herrán-Hay, enero de 1903", "desde": { "arriba": "Ene", "numero": "22" }, "hasta": { "arriba": "Ago", "numero": "12" }, "lapso": "siete meses", "franja": "Zona de unos 10 km", "rechazado": true, "palabras": { "lapso": "acuerdo", "documento": "Senado", "sello": "rechazó", "franja": "agosto" } } }
```

### `dos-personajes` — 5 a 8 s
Dos personas de medio cuerpo frente a frente detrás de una mesa, con placas y banderas; una firma el documento. Puede llevar una foto real con cinta arriba al centro. Para una negociación, una firma o un enfrentamiento.
Datos: `izquierda`, `derecha`: { `personaje` o `nombre` (22 letras), `rol` (34), `bandera`, `palabra_bandera`, rasgos, `pose`, `expresion` }, `firma`: `"izquierda"`|`"derecha"`, `palabra_firma`, `foto`, `foto_pie` (40), `palabra_foto`.
```json
{ "plantilla": "dos-personajes", "datos": { "izquierda": { "personaje": "hay", "expresion": "sonrisa" }, "derecha": { "personaje": "bunau", "bandera": "panama", "palabra_bandera": "Panamá" }, "firma": "derecha", "palabra_firma": "firmó", "foto": "File:Portrait of Philippe-Jean Bunau-Varilla.jpg", "foto_pie": "Bunau-Varilla (foto anterior a 1904)", "palabra_foto": "nombre" } }
```

### `personaje` — 4 a 6 s
Retrato dibujado en un medallón a la izquierda; nombre, años y rol a la derecha. Para presentar a alguien.
Datos: `personaje` (o `nombre`, 20 letras, y rasgos), `anios` ("1805-1894", 12), `rol` (44, dos renglones), `palabra_anios`, `palabra_rol`, `pose` (con pose, medio cuerpo). El nombre aparece cuando se dice su primera palabra.
```json
{ "plantilla": "personaje", "datos": { "personaje": "lesseps", "anios": "1805-1894", "rol": "El francés que construyó el canal de Suez", "palabra_anios": "Lesseps", "palabra_rol": "francés" } }
```

### `cita` — 5 a 8 s
Una frase entre comillas en una hoja de papel; a la izquierda, el medallón del personaje con su rol; debajo, autor y fuente. Las palabras se encienden al paso de la voz. Solo citas comprobadas (si se citan con distintas palabras, dilo en la fuente: «traducción», «según…»).
Datos: `texto` (150 letras, sin comillas), `personaje` (o rasgos; sin él, la hoja sola en el centro), `autor` (por defecto el nombre de la ficha, 30), `fuente` (50), `rol` (30, bajo el medallón), `medallon: false`, `subraya` (opcional: una palabra del texto, o varias seguidas, que se subraya en rojo con un trazo a mano y se pone roja cuando la voz la dice; si la voz no la dice, a mitad de lo hablado).
```json
{ "plantilla": "cita", "datos": { "personaje": "roosevelt", "expresion": "astuto", "texto": "Tomé el istmo, empecé el canal y dejé al Congreso debatiendo", "fuente": "Discurso en Berkeley, 1911 (traducción)" } }
{ "plantilla": "cita", "datos": { "texto": "En vez de condenar a la gente, tratemos de comprenderla", "autor": "Dale Carnegie", "fuente": "Cómo ganar amigos, parte 1, capítulo 1", "subraya": "comprenderla" } }
```

### `cifra` — 4 a 6 s
Un número grande que cuenta desde 0, con moneda, unidad y rótulo, sobre una tarjeta con marco de documento; o 2 o 3 cifras comparadas, cada una con su barra.
Datos (una): `valor` (número: sale «20.000») o `cifra` (texto, no cuenta), `moneda` ("US$"), `unidad` ("millones", 14 letras), `antes` ("unas", 24), `rotulo` (44), `dibujo`, `contar: false`, `decimales`, `palabra`|`en`, `palabra_rotulo`.
Datos (comparar): `cifras`: [{ `valor`, `moneda`, `unidad`, `rotulo` (30), `palabra`|`en`, `resalta: true` }], `titulo` (40), `barras` (por defecto solo si todas tienen la misma unidad).
**Con una sola cifra, la tarjeta queda vacía hasta su `palabra`.** Úsala solo si esa palabra se dice en el primer segundo de la escena (o pon el corte justo antes de ella); si no, quita `palabra` y la cifra sale al empezar. En di-bolsa-amsterdam quedaron tarjetas vacías de 4 y 5 s y hubo que rehacer dos capítulos. Si la cifra debe esperar (una adivinanza), deja un `titular` hasta el corte y que la `cifra` entre justo con su palabra.
```json
{ "plantilla": "cifra", "datos": { "valor": 20000, "antes": "unas", "rotulo": "personas murieron, quizá más", "dibujo": "cruz", "palabra": "veinte", "palabra_rotulo": "personas" } }
{ "plantilla": "cifra", "datos": { "titulo": "El precio de los derechos franceses", "cifras": [{ "valor": 109, "moneda": "US$", "unidad": "millones", "rotulo": "Primer precio", "en": 0.02 }, { "valor": 40, "moneda": "US$", "unidad": "millones", "rotulo": "Nuevo precio", "palabra": "40", "resalta": true }] } }
```

### `linea-tiempo` — 5 a 8 s
De 3 a 7 hitos de izquierda a derecha sobre un riel; cada uno con su año y su texto en una tarjeta. El hito `actual` (el momento de la historia) se resalta con una flecha y el riel se enciende hasta él; los que vienen después quedan tenues.
Datos: `hitos`: [{ `anio` (9 caracteres), `texto` (60 letras con 3 hitos, 48 con 5, 36 con 7), `palabra` (opcional: sin ella, todos entran al empezar) }], `actual` (número desde 0 o el año), `palabra_actual` (si no, cuando se dice su año), `titulo` (40).
```json
{ "plantilla": "linea-tiempo", "datos": { "titulo": "La Guerra de los Mil Días", "actual": 1, "palabra_actual": "estalló", "hitos": [{ "anio": "1886", "texto": "Una Constitución centraliza el poder" }, { "anio": "1899", "texto": "Estalla la guerra entre liberales y conservadores" }, { "anio": "1902", "texto": "Paz firmada en la bahía de Panamá" }, { "anio": "1903", "texto": "Panamá se separa de Colombia" }] } }
```

### `recorte` — 4 a 8 s
Un documento o una foto real (caricatura, portada, estampilla, acta) como pieza central, con cinta y pie; la cámara se acerca despacio y un círculo de tinta roja puede marcar un detalle. Al lado, insignia, título y nota.
Datos: `foto` (obligatoria), `pie` (50), `insignia` ("Puck, 1903", 24), `titulo` (34), `texto` (90), `lado` (`izquierda`: la foto a la izquierda; o `derecha`), `marca` { `x`, `y` (de 0 a 1 sobre la foto), `r` (radio, fracción del ancho), `palabra`|`en` }, `palabras` { `foto`, `titulo`, `texto` }. Sin título ni texto, la foto va sola y grande.
```json
{ "plantilla": "recorte", "datos": { "foto": "File:Momotombo 1900 Edition Stamp.jpg", "pie": "Estampilla de Nicaragua (1900)", "insignia": "Nicaragua, 1900", "titulo": "La estampilla del volcán", "texto": "Enviada a los senadores en 1902", "marca": { "x": 0.5, "y": 0.42, "r": 0.3, "palabra": "volcán" }, "palabras": { "titulo": "estampilla", "texto": "senadores" } } }
```

### `fichas` — 5 a 8 s
De 2 a 4 tarjetas con dibujo y rótulo que entran al paso de la voz (causas, peligros, condiciones, órdenes). La que va `resalta` queda en rojo y su dibujo se mueve (el mosquito zumba). Con `foto`, la foto a la izquierda y las tarjetas en columna; sin ella, en fila.
Datos: `fichas`: [{ `texto` (26 letras), `dibujo`, `palabra`|`en`, `resalta` }], `titulo` (40), `foto`, `foto_pie` (40).
```json
{ "plantilla": "fichas", "datos": { "titulo": "No era el desierto egipcio", "foto": "File:125-French method of excavation in Culebra Cut.jpg", "foto_pie": "Excavación francesa en el corte Culebra (1896)", "fichas": [{ "texto": "Derrumbes", "dibujo": "derrumbe", "palabra": "derrumbes" }, { "texto": "Lluvias sin fin", "dibujo": "lluvia", "palabra": "lluvias" }, { "texto": "Fiebre amarilla y malaria", "dibujo": "mosquito", "palabra": "fiebre", "resalta": true }] } }
```

### `vehiculo` — 4 a 7 s
Un tren de vapor (selva y montañas), un barco (mar) o una draga (pala de vapor en el fondo de una excavación con terrazas) que entra a la escena, con sello del año, título, dato y foto opcional.
Datos: `tipo`: `tren`|`barco`|`draga`, `guerra: true` (barco: buque de guerra blanco con cañones), `quieta: true` (draga: abandonada, oxidada, con maleza), `anio`, `rotulo` (24 letras), `detalle` (32), `bandera` (barco), `foto`, `foto_pie` (40), `palabras` { `anio`, `entra`, `rotulo`, `detalle`, `foto` }.
```json
{ "plantilla": "vehiculo", "datos": { "tipo": "barco", "guerra": true, "bandera": "eeuu", "anio": "1903", "rotulo": "USS Nashville", "detalle": "Cañonero de EE. UU. en Colón", "foto": "File:Uss Nashville PG-7.jpg", "foto_pie": "El Nashville (foto de época)", "palabras": { "anio": "noviembre", "entra": "llegó", "rotulo": "cañonero", "detalle": "Colón" } } }
{ "plantilla": "vehiculo", "datos": { "tipo": "draga", "anio": "1904", "rotulo": "Empiezan las obras", "detalle": "Esta vez, con esclusas", "palabras": { "anio": "1904", "entra": "Estados", "rotulo": "empezó", "detalle": "vez" } } }
```

### `tablero` — 5 a 8 s
Tablero de investigación: hasta 3 retratos dibujados, hasta 2 recortes reales con su pie e hilo rojo entre ellos, y un título abajo. Para presentar a los protagonistas y las pruebas.
Datos: `personajes` (ids de la ficha u objetos; el nombre corto va solo), `papeles`: [{ `foto`, `pie` (40) }], `titulo` (30), `palabras` { `personajes`, `papeles`, `hilos`, `titulo` }.
```json
{ "plantilla": "tablero", "datos": { "personajes": ["roosevelt", "marroquin", { "personaje": "bunau", "sombrero": "bombin" }], "papeles": [{ "foto": "File:Panama canal cartoon 1903.jpg", "pie": "Caricatura estadounidense de 1903" }, { "foto": "File:Panam2.JPG", "pie": "«The News Reaches Bogotá», 1903" }], "titulo": "Lo que dicen los documentos", "palabras": { "personajes": "Esta", "papeles": "contada", "hilos": "documentos", "titulo": "contada" } } }
```

### `cadena` — 5 a 7 s
Una cadena de hierro con 2 o 3 placas que cuelgan al decirse sus palabras; al final la cámara se corre hacia atrás hasta los años de donde viene.
Datos: `eslabones`: [{ `texto` (12 letras), `palabra` }], `anios` (hasta 4), `palabra_atras`, `rotulo_atras` (24).
```json
{ "plantilla": "cadena", "datos": { "eslabones": [{ "texto": "errores" }, { "texto": "cálculos" }, { "texto": "intereses" }], "anios": ["1821", "1855", "1880"], "palabra_atras": "que", "rotulo_atras": "Viene de muy atrás" } }
```

### `plano` — 4 a 8 s
El mecanismo de un golpe dibujado como un esquema (pensada para el tema `expediente`; con los otros temas también funciona). Dos modos:
- **`vista`** (desde arriba): manzanas esquemáticas con una avenida ancha en medio, de 2 a 4 lugares con su rótulo, una ruta que se dibuja (subterránea, sólida o discontinua) mientras un contador sube, y marcas que se encienden. Para «desde la casa alquilada hasta el banco», una huida por un desagüe, un recorrido por la ciudad o el camino hasta la bóveda dentro de un edificio.
- **`corte`** (sección del suelo): la calle arriba con carros y personas que pasan, las capas del subsuelo, el túnel (o un tubo, para una huida por un desagüe) que avanza de un lado al otro, la bóveda en el destino, la cota de profundidad y la cifra de longitud que cuenta mientras avanza.

**Línea roja** (`formatos/robo-con-mecanismo.md` §3): solo la idea, de dónde a dónde, cuántos metros y a qué profundidad aproximada. Nunca medidas de obra, herramientas, apuntalamiento, ventilación ni pasos para repetirlo, y nunca el plano real de un edificio: las manzanas y las fachadas son siempre las mismas figuras genéricas, y arriba a la derecha sale «Esquema, no a escala».

Datos comunes (todos opcionales): `modo` (`vista`, por defecto, o `corte`), `titulo` (30 letras) y `sub` (44) de la cartela, `cifra` { `valor`, `unidad` ("m"), `antes` ("unos", 14), `rotulo` (24), `decimales` } (cuenta de 0 al valor mientras se dibuja la ruta o avanza el túnel), `nota` (por defecto «Esquema, no a escala»; `false` la quita).

Datos de `vista`:
- `lugares`: [{ `texto` (22 letras), `dibujo`: `casa`|`banco`|`edificio`|`boveda`|`alcantarilla`|`carro`|`punto`, `x`, `y` (de 0 a 1; la avenida cruza en `y` 0,5), `tam`, `color`, `lado` (del rótulo), `exacto` (sin él, casa, banco y edificio se acomodan en la manzana más cercana), `palabra`|`en` }] (de 2 a 4; el primero es el origen y el último el destino).
- `ruta`: { `de`, `a` (número del lugar), `por` ([[x, y], …] puntos de paso), `forma`: `recta`|`calles`|`curva`, `estilo`: `subterranea`|`solida`|`discontinua`, `color`, `palabra`|`en` (empieza), `hasta` (termina; sin `hasta`, si el destino entra después con su palabra, la ruta llega justo cuando se nombra) }.
- `marcas` (hasta 4): [{ `x`, `y` o `lugar` (número), `tipo`: `punto`|`alarma`|`x`|`rotulo`, `texto` (24), `color`, `giro` (en `rotulo`), `palabra`|`en` }]. Sobre un lugar, la equis lo tacha por el centro; el punto y la alarma van en su esquina.

Datos de `corte`:
- `origen` (izquierda) y `destino` (derecha): { `texto` (22), `dibujo`: `casa`|`banco`|`edificio`|`alcantarilla`|`ninguno`, `boveda`: `true` o su rótulo (18), `color`, `palabra`|`en` }. Por defecto, una casa sin bóveda y un banco con bóveda (en el destino, si no lo dices, solo un banco lleva bóveda); sin bóveda, un pozo une la calle con el túnel.
- `tunel`: { `estilo`: `tunel`|`tubo`|`discontinua`, `nivel` (de 0, justo bajo la calle, a 1, lo más hondo; 0,25), `color`, `texto` (22), `palabra`|`en` (empieza), `hasta` (termina; sin `hasta`, si el destino entra después con su palabra, el túnel llega justo entonces) }.
- `profundidad`: { `valor`, `unidad` ("m"), `antes` ("unos"), `palabra`|`en` }: cota junto al pozo del origen.
- `calle`: { `texto` (22), `carros` (0 a 2; 1), `personas` (0 a 3; 2) }: pasan por detrás de las fachadas durante toda la escena.
- `capas`: hasta 3 rótulos de 14 letras (["Relleno", "Tierra", "Arcilla"]). El asfalto ya está dibujado: no lo nombres como capa.

Algo entra o se mueve cada 2 o 3 s (los lugares con su palabra, la ruta o el túnel, el contador, las marcas, los carros), así que no pide más relleno. Pon la `palabra` de la ruta o del túnel donde la voz empieza a contar el recorrido y la del destino donde lo nombra.
```json
{ "plantilla": "plano", "datos": { "modo": "vista", "titulo": "Desde la casa alquilada", "sub": "Un túnel por debajo de la avenida", "lugares": [{ "texto": "La casa alquilada", "dibujo": "casa", "x": 0.25, "y": 0.72, "palabra": "casa" }, { "texto": "El banco", "dibujo": "banco", "x": 0.62, "y": 0.3, "palabra": "banco" }], "ruta": { "estilo": "subterranea", "palabra": "túnel" }, "cifra": { "valor": 80, "unidad": "m", "antes": "unos", "rotulo": "de túnel" }, "marcas": [{ "tipo": "rotulo", "texto": "Avenida", "x": 0.3, "y": 0.5, "palabra": "avenida" }, { "tipo": "alarma", "lugar": 1, "texto": "La bóveda" }] } }
{ "plantilla": "plano", "datos": { "modo": "corte", "titulo": "Cuatro metros bajo la calle", "origen": { "texto": "La casa", "dibujo": "casa", "palabra": "calle" }, "destino": { "texto": "El banco", "dibujo": "banco", "boveda": "La bóveda", "palabra": "bóveda" }, "tunel": { "estilo": "tunel", "texto": "El túnel", "palabra": "túnel" }, "profundidad": { "valor": 4, "unidad": "m", "antes": "unos", "palabra": "cuatro" }, "calle": { "texto": "La avenida", "carros": 2, "personas": 2 }, "capas": ["Relleno", "Tierra", "Arcilla"], "cifra": { "valor": 78, "unidad": "m", "rotulo": "en línea recta" } } }
{ "plantilla": "plano", "datos": { "modo": "corte", "titulo": "La huida por el desagüe", "origen": { "texto": "El banco", "dibujo": "banco", "boveda": true }, "destino": { "texto": "La salida", "dibujo": "alcantarilla" }, "tunel": { "estilo": "tubo", "nivel": 0.5, "palabra": "desagüe" }, "calle": { "carros": 1, "personas": 0 } } }
```

### `minimapa` — 4 a 8 s
La ruta de escape en una pantalla de GPS (1400×760, borde turquesa), sobre el mapa mundial real (Natural Earth 1:50m, dominio público: tierra, lagos, fronteras de países y de estados), recortado y proyectado solo para la zona. La ruta se dibuja mientras un móvil visto desde arriba la recorre, los puntos de policía laten en rojo y azul, un panel a la izquierda cuenta sus cifras y la cámara viaja entre vistas como en `mapa`. Las marcas, los rótulos y el móvil quedan del mismo tamaño en pantalla aunque la cámara se acerque o se aleje; el último móvil se desvanece al llegar a un lugar marcado. Pensada para `leonida`.
**Línea roja** (`formatos/real-life-heist.md`): escala de ciudad o región como mucho y solo rutas documentadas; nunca las calles alrededor de un edificio que sigue en uso. Lo que no se sabe va `discontinua` (lleva un «?»).
Datos:
- `vistas`: [{ `centro`: [lon, lat], `ancho` (grados de longitud que se ven, de 0,5 a 30), `palabra`|`en` (la primera está desde el cuadro 0), `dur` }].
- `ruta`: { `puntos`: [[lon, lat], …], `estilo`: `solida` | `discontinua` | `aerea` (un arco), `movil`: `carro` | `furgon` | `camion` | `avion` | `ninguno`, `color`, `palabra`|`en` (arranca), `hasta` (palabra en que llega) o `dur` }, o una lista de hasta 3 tramos así (cada uno arranca cuando acaba el anterior).
- `lugares` (hasta 5): [{ `texto` (22 letras), `lugar`: [lon, lat] (lo recomendado) o el nombre de una ciudad grande (`"Miami"`, `"Portland, Oregon"`), `tipo`: `origen` | `destino` | `punto` | `x`, `lado` (del rótulo; sin él, a la derecha, o a la izquierda si queda pegado al borde), `palabra`|`en`, `hasta` }].
- `policia` (hasta 4): [{ `lugar`, `texto` (18 letras), `palabra`|`en`, `hasta` }].
- `panel` (opcional): { `titulo` (20), `filas`: [{ `etiqueta` (14), `valor` (16: `"245 mi"`, `"4 h"`, `"$17.3M"`; su número cuenta), `palabra`|`en` }] } (hasta 3 filas).
- `nota`: por defecto «Schematic map» (en inglés) o «Mapa esquemático»; `""` la quita.
```json
{ "plantilla": "minimapa", "datos": {
  "vistas": [{ "centro": [-80.85, 35.22], "ancho": 2.4 }, { "centro": [-83.2, 33.6], "ancho": 9, "palabra": "south" }],
  "ruta": { "puntos": [[-80.84, 35.23], [-81.2, 34.9], [-82.0, 34.5], [-83.4, 33.9], [-84.39, 33.75]], "movil": "furgon", "palabra": "van", "hasta": "Atlanta" },
  "lugares": [{ "texto": "Charlotte", "lugar": [-80.84, 35.23], "tipo": "origen" }, { "texto": "Atlanta", "lugar": [-84.39, 33.75], "tipo": "destino", "palabra": "Atlanta" }],
  "policia": [{ "lugar": [-81.6, 34.75], "texto": "Roadblock", "palabra": "police" }],
  "panel": { "titulo": "Getaway", "filas": [{ "etiqueta": "Distance", "valor": "245 mi" }, { "etiqueta": "Time", "valor": "4 h" }, { "etiqueta": "Loot", "valor": "$17.3M" }] } } }
```

### `mision` — la pausa antes del capítulo, con `leonida`
Cartel de misión: franja de atardecer con un barrido de luz, «MISSION 03» en turquesa, el título en Anton blanco con resplandor rosa, la línea de lugar y fecha, un subrayado de neón y la píldora chica con las estrellas de ese momento. Con `leonida` **es automática** en lugar de `capitulo` (el gancho no lleva); para darle su línea de lugar y fecha, pon `"sub"` en el capítulo. También se puede pedir como escena. Nombra el capítulo, nunca una tarea del ladrón (nada de «OBJECTIVE: crack the vault»).
Datos: `numero` (el capítulo), `titulo` (26 letras, de 2 a 5 palabras), `sub` (44), `kicker` (otro texto arriba: «FINAL MISSION»).
```json
{ "id": "c2", "titulo": "The Inside Man", "sub": "Charlotte, North Carolina · October 1997", "escenas": { "...": "..." }, "frases": [ "..." ] }
{ "plantilla": "mision", "datos": { "numero": 6, "titulo": "The Last Run", "kicker": "FINAL MISSION" } }
```

### `veredicto` — 5 a 7 s
El sello final del caso, la última escena de c6. `tipo`:
- `busted` (por defecto): «BUSTED» blanco con doble contorno rojo y azul, sirena detrás, las 5 estrellas parpadean y se quedan.
- `escaped`: «ESCAPED» turquesa, sin sirena; las estrellas se apagan despacio. Solo si las fuentes dicen que nunca los atraparon.
- `unsolved`: «UNSOLVED» con un «?» que titila; las estrellas se apagan una a una.
- `closed`: el caso terminó con muertes. Sin sello ni nada de juego: los colores bajan y queda una tarjeta sobria con `fecha` (20 letras) y `linea` (36); el medidor no vuelve.

Datos: `lineas` (hasta 3, de 36 letras, o { `texto`, `palabra` }), `botin` { `robado`, `recuperado` (0 o null: «LOOT · NEVER FOUND»), `moneda` ("$"), `etiqueta_robado`, `etiqueta_recuperado`, `palabra` } (dos barras con cifras cortas: $17.3M, $200K), `sello` (otro texto, 12 letras), `palabra` (en que cae el sello), `personajes` (hasta 3 ids de la ficha, atenuados detrás). En español, los sellos dicen CAPTURADOS, PRÓFUGOS y SIN RESOLVER.
```json
{ "plantilla": "veredicto", "datos": { "tipo": "busted", "lineas": ["ARRESTED · MARCH 1998 · MEXICO", "SENTENCE · 7½ YEARS"], "botin": { "robado": 17300000, "recuperado": 15300000 } } }
{ "plantilla": "veredicto", "datos": { "tipo": "closed", "fecha": "MAY 23, 1934", "linea": "END OF THE ROAD", "lineas": ["Bienville Parish, Louisiana"] } }
```

### `lamina` — 5 a 7 s
Una ilustración casi real (hecha con IA) o un grabado, pintura o foto de Commons **a pantalla completa**, que se mueve despacio toda la escena (acercamiento o paneo lineal, sin saltos), con viñeta suave y grano fino (así las imágenes de distinto origen se ven de la misma familia) y, si se pide, un efecto discreto hecho con código. El texto va solo en los momentos clave: un rótulo corto, una cita en una tarjeta de papel con la palabra clave subrayada en rojo cuando se dice, o un refrán grande que entra palabra por palabra sobre la imagen oscurecida. Entre dos láminas seguidas hay un fundido corto (la anterior sigue moviéndose debajo y su texto se va antes); después de otra plantilla, entra con un fundido desde el fondo del tema. Es la plantilla de `leyes-del-libro` desde el cambio del 2026-12-17.
Datos:
- **La imagen** (una de las dos): `img`, imagen propia del video, relativa a su carpeta (`"ilustraciones/c1-03.jpg"`, en `animados/propios/<id>/ilustraciones/`; .jpg, .png o .webp, mejor de 1920×1080 o más), o `foto`, un archivo de Commons (`"File:...jpg"`; se baja y se revisa su licencia como las demás, y sale en los créditos).
- `mov`: `acerca` (zoom de 1 a 1,12), `aleja` (de 1,12 a 1), `izquierda`, `derecha`, `sube`, `baja` (paneo con zoom 1,08; la cámara va hacia ese lado). Sin `mov`, las láminas alternan `acerca`, `derecha`, `aleja`, `izquierda` según su puesto.
- `foco`: [x, y] de 0 a 1, lo importante de la imagen (la cara, la vela): no se recorta y hacia allí va el zoom. Por defecto, el centro.
- `efecto`: `lluvia` (gotas finas inclinadas, y la imagen un poco más fría), `polvo` (motas de luz que flotan y suben), `vela` (luz cálida que parpadea en un punto y penumbra alrededor; el punto en `vela`: { `x`, `y`, `radio` } de 0 a 1 sobre el cuadro, por defecto 0,5 / 0,55 / 0,45), `niebla` (bancos de bruma que se deslizan), o una lista: `["vela", "polvo"]`. Siempre iguales en cada render (sin azar).
- `rotulo` (40 letras): arriba a la izquierda. Lo de antes del «·» va en la etiqueta roja: `"Ley 3 · Sonríe"`. `palabra_rotulo`: cuándo entra (por defecto, al empezar).
- `cita`: { `texto` (170 letras, sin comillas), `autor` (30), `fuente` (50, el libro con su parte y capítulo), `subraya` (palabra o palabras seguidas del texto), `lado`: `abajo` (por defecto) | `izquierda` | `derecha`, `palabra`|`en` (cuándo entra) }. Sin `palabra`, la tarjeta entra medio segundo antes de que la voz empiece la cita, las palabras se encienden a su paso y la palabra de `subraya` se subraya en rojo justo cuando se dice. Si la voz no dice la cita, entra al empezar la escena.
- `refran`: un texto (110 letras) o { `texto`, `resalta` (palabras en oro), `fuente` (40, en cursiva debajo), `palabra`|`en` }. Entra palabra por palabra al paso de la voz (si la voz lo dice; si no, una palabra cada 0,2 s) entre dos filetes dorados, sobre la imagen oscurecida.
- `tono: "natural"` quita el viraje cálido suave de la imagen; `oscuro` (0 a 0,6) la oscurece toda la escena; `fundido` (s, 0,5 por defecto) es el fundido desde la lámina anterior.

Reglas:
- **Una lámina cada 5 a 7 s**, partiendo las frases con `cortes`. La cita y el refrán no van en la misma lámina (se tapan): pártela con un corte.
- **Texto solo en los momentos clave** (la cita del libro, el refrán o la frase de cierre de cada ley, el número y nombre de la ley, el repaso final). El resto del tiempo, la imagen sola.
- La tarjeta de la cita (`abajo`) llega hasta los 930 px de alto (con dos renglones empieza hacia los 630): pon `foco` arriba o `lado: "izquierda"`/`"derecha"` si tapa lo importante. En la frase de la cita, `"subtitulos": false` evita leer dos veces lo mismo.
- Las imágenes propias (`img`) viven en la carpeta del video y no viajan por GitHub (la carpeta del video solo versiona `guion.json` y `escenas/`): guárdalas aparte. `une-escenas.mjs` y `producir.mjs` revisan antes de empezar que existan y que los datos estén bien. Si cambias una imagen, el capítulo se vuelve a renderizar solo.
- Las personas de las ilustraciones: el autor, a partir de retratos de dominio público; las de los ejemplos de hoy, inventadas (`leyes-del-libro`, recuadro del 2026-12-17).
```json
{ "plantilla": "lamina", "datos": { "img": "ilustraciones/c1-01.jpg", "mov": "acerca", "foco": [0.5, 0.42], "efecto": "polvo", "rotulo": "Ley 1 · No critiques", "refran": { "texto": "No critiques, no condenes y no te quejes", "resalta": "no te quejes", "fuente": "Dale Carnegie, 1936" } } }
{ "plantilla": "lamina", "datos": { "foto": "File:Gustave Caillebotte - Paris Street; Rainy Day - Google Art Project.jpg", "mov": "izquierda", "efecto": "lluvia" } }
{ "plantilla": "lamina", "datos": { "foto": "File:Wright of Derby, The Orrery.jpg", "mov": "aleja", "efecto": "vela", "vela": { "x": 0.47, "y": 0.52, "radio": 0.42 }, "cita": { "texto": "En vez de condenar a la gente, tratemos de comprenderla", "autor": "Dale Carnegie", "fuente": "Cómo ganar amigos, parte 1, cap. 1", "subraya": "comprenderla" } } }
{ "plantilla": "lamina", "datos": { "img": "ilustraciones/c2-04.jpg", "mov": "sube", "efecto": "niebla" } }
```
La prueba con las cuatro variantes es `animados/propios/prueba-lamina` (c0: polvo con rótulo y refrán, lluvia, vela con cita; c1: `cita` con `subraya` y una lámina con imagen propia y niebla).

### `capitulo` — la pausa antes del capítulo
Tarjeta de capítulo (marco doble, «Capítulo II» y el título; «Chapter II» en inglés). Normalmente no se escribe: es automática (con `leonida`, en su lugar va `mision`). Datos: `numero` ("Capítulo II", 20 letras), `titulo` (26).

### Plantillas verticales en horizontal
Las de los Shorts (`dato-grande`, `lupa`, `comparacion`, `lista-pasos`…) también funcionan, pero dibujadas en vertical en el centro, con los lados vacíos. En un video largo, usa las de esta lista.
