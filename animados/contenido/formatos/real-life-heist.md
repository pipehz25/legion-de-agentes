---
formato: real-life-heist
nombre: Real-Life Heist (robos reales en inglés para EE. UU., estética de atardecer neón; largo)
tipo: largo              # horizontal, como /turno-narrador; de cada uno salen 4 o 5 Shorts con shorts.mjs
orientacion: horizontal
duracion: 10-14 min      # pensado para monetizar: anuncios a mitad de video desde 8 min
palabras: 1600-2000
caracteres_max: 11800    # total de `texto` del guion (inglés: unos 5,9 caracteres por palabra; se mide en el primer video)
voz_velocidad: 1.0
pausa: 0.35              # y pausa_capitulo: 3
voz: ai33 · alternan verdict (elevenlabs_ZmqEPiBIr4itJeB29TyD), maven (elevenlabs_OtHu0lbpdNTqJVqaxDtR) y phil-o (elevenlabs_a6YaeYIc6oXYWy63PGIu), un video cada una y en ese orden, empezando por verdict; cada tema anota la suya en encargos.json (§6)
idioma: en               # inglés de EE. UU. en voz, pantalla, títulos y textos; el motor ya lo soporta desde el 2026-12-09 (§5.0)
musica: robo-suspenso    # provisional; propuesta getaway-synth en §6
nicho: robos
tema_visual: leonida     # en el motor desde el 2026-12-09 (temas.mjs), con HUD, mision, veredicto y minimapa (§5). Sin él no se produce
hereda: robo-con-mecanismo
canal: Getaway Kings (UCR786Gejoa_mVOR23t2_UQw · cuenta gta-us del espacio gta · D-31; paquete en docs/canales/getaway-kings.md)
referencias:
  - sin link propio. Hereda la medida de robo-con-mecanismo, cuya referencia es https://www.youtube.com/watch?v=sDrq7jyjrNw · 516.975 vistas · 1.020 suscriptores · 2026-10-27
creado: 2026-12-09 por santiago
---

# Real-Life Heist: robos reales con huida, en inglés y con estética de atardecer neón (video largo)

## 1. Qué es y por qué funciona

Un robo real y famoso contado como documental de 10 a 14 minutos para el público de EE. UU. Es la receta `robo-con-mecanismo` (El Plano del Golpe) traducida a otro público y a otra piel:
1. el objetivo que parecía imposible;
2. la fachada;
3. cómo vencieron la barrera;
4. el golpe;
5. **la huida** (aquí tiene su propio capítulo, con la ruta en un minimapa);
6. el detalle que los delató, y el veredicto.

Lo nuestro: el **mecanismo dibujado** (heredado) más una capa de juego que cuenta la persecución con hechos: un **medidor de búsqueda** de 0 a 5 estrellas que solo sube cuando la policía de verdad se acerca, la **ruta de escape en un minimapa**, un **cartel de misión** en cada capítulo y un **veredicto** final (BUSTED, UNSOLVED…). Recuerda a un videojuego de mundo abierto sin copiar ninguno (§8).

**Números.** No hay referencia propia (encargo sin link):
- La medida (duración, ritmo y capítulos) sale de `robo-con-mecanismo` §1 y §4. Esa referencia tiene 516.975 vistas en un canal de 1.020 suscriptores: 507 vistas por suscriptor y 207 veces la mediana del canal.
- El caso pesa más que el canal. Por eso se escogen casos con demanda conocida en EE. UU.
- Getaway Kings no tiene nada que perder con el cambio (D-31). Sus Shorts de gameplay medidos son 43: suman 119 vistas, 28 la que más y 19 están en cero (`espacios/gta/datos/publicador/metricas.json`, 2026-12-07). Además, el gameplay ajeno no se monetiza (contenido reutilizado).
- Sin referencia, la demanda en inglés de cada caso no está medida. Si Santiago pasa un link de un video en inglés que funcione, se agrega aquí con `/encargo`.

**Qué se hereda, qué cambia y qué se añade:**

| | Qué |
|---|---|
| **Se hereda** de `robo-con-mecanismo` | La estructura por tramos y la regla de que cada capítulo sea un Short. La línea roja del mecanismo (§3), las cifras con dos fuentes, las personas reales con sus límites, las interacciones y el ritmo (una escena cada 4 a 6 s). La plantilla `plano`. El tono sobrio, con ironía al final. Nada de violencia gráfica. |
| **Cambia para EE. UU.** | El idioma (inglés de EE. UU. en todo). Los casos: primero los de EE. UU., luego los mundiales famosos allá. Las unidades: pies, millas, libras y dólares. Las fechas: «Oct 4, 1997» en pantalla y «October fourth, 1997» en voz. Las fuentes: FBI, DOJ, cortes, AP, PBS y prensa local. Las palabras para lo no probado: «alleged» o «charged». La duración: de 10 a 14 min, no de 12 a 16. El ángulo latinoamericano de El Plano no aplica: aquí el ángulo es la huida y la persecución. |
| **Se añade por la estética** | Tema `leonida`: noche índigo con atardecer neón rosa, naranja y turquesa. El HUD de estrellas (MANHUNT). El minimapa con la ruta de escape. El cartel de misión por capítulo. El veredicto final. La música synth. Todo dibujado con código (§5). |

## 2. El gancho (primeros 5 a 8 s, y el capítulo c0 de 60 a 90 s)

Se hereda la forma de `robo-con-mecanismo` §2:
- tres piezas concretas en la frase 1;
- fecha, lugar y cifra;
- por qué parecía imposible;
- el ángulo en una frase;
- una pregunta que queda abierta hasta c6.

Además:
- **El HUD en el gancho:** desde el cuadro 0 se ve el medidor con las estrellas que el caso llegó a tener, parpadeando, como avance de la persecución. Al empezar c1 vuelve a 0 («Two years earlier…»).
- **La comparación con un videojuego** se dice, como mucho, una vez y solo en c0, cuando es verdad para ese caso (hubo huida y persecución): «It plays like a getaway mission. Except it was real.» El nombre del juego no hace falta. Si alguna vez se nombra, solo así, como comparación, y nunca en la miniatura ni en las etiquetas (§7).

**Moldes** (en inglés; son solo la forma, ninguno es un dato):

| Molde | Forma | Ejemplo de forma |
|---|---|---|
| Three numbers | [cifra + objeto], [cifra + tiempo] y [la promesa] | «Two basements, forty hours, and not a single alarm.» |
| The morning after | Quién abre, qué encuentra | «At 7 a.m., the first guard opened the vault and saw nothing at all.» |
| What gave them away | Lo que les costó y lo pequeño que los hundió | «They planned it for a year. A receipt took them down.» |
| The impossible | Las capas de seguridad y cómo las esquivaron | «Ten layers of security, and they never tripped one.» |
| The getaway | La huida que salió bien… hasta un detalle | «They made it out clean. The problem was the drive home.» |

**Cuadro 0:** un `titular` con `todo_al_inicio: true`, de 2 o 3 líneas en mayúsculas, con la cifra en `acento2` (turquesa) o en amarillo sol, el HUD de estrellas encendido y un dibujo. Es también el primer cuadro del Short del gancho y, si sirve, la miniatura (`miniatura.escena`).

## 3. Estructura por tramos

Para 12 min (con 10 o 14 min, todo se escala). Los títulos de cada misión son propios del video, de 2 a 5 palabras en inglés. Los de la tabla son los tramos, no títulos para copiar. `★` es el nivel del medidor (§5), que siempre sube o baja con un hecho con fuente.

| Tramo | Segundos | Qué pasa | Escenas nuestras | Sonido | ★ |
|---|---|---|---|---|---|
| c0 Hook | 0-75 | Tres piezas, el descubrimiento, lo imposible, el ángulo y el bucle abierto | `titular` (cuadro 0) con HUD de avance, `cifra`, `minimapa` (vista previa de la ruta), `fichas` | `golpe`, `tension`, `sirena` (corta) | avance |
| c1 MISSION 01: el objetivo | 75-175 | Qué era, qué guardaba y por qué nadie creía posible entrar; la época en EE. UU. **Pregunta** | `mision`, `minimapa` o `mapa` (del país a la ciudad), `fichas` (capas de seguridad), `cifra`, `recorte` | `papel`, `pop` | 0 |
| c2 MISSION 02: la fachada | 175-280 | Quiénes eran, la tapadera, la preparación y lo que nadie sospechó | `personaje` o `dos-personajes` (por rol), `linea-tiempo`, `titular` con calendario | `pasos`, `papel` | 0 |
| c3 MISSION 03: la barrera | 280-395 | Cómo vencieron la barrera, como concepto (qué hicieron, no cómo repetirlo). **Adivina** y **revela-cifra** | `plano` (`vista` o `corte`), `cifra` comparada, `fichas`, `cadena` | `tension`, `cerrojo`, `revelacion` | 0 |
| c4 MISSION 04: el golpe | 395-500 | Las horas del golpe, cuánto se llevaron y cuánto pesaba. **Mito o realidad**. Al descubrirse, suben las estrellas | `linea-tiempo`, `cifra`, `fichas` con `resalta` | `latido`, `dinero`, `alarma` | 0→1 o 2 |
| c5 MISSION 05: la huida | 500-610 | La ruta de escape en el minimapa; cada paso de la policía con fuente sube una estrella; si el rastro se enfría, bajan | `minimapa` (2 o 3 escenas), `vehiculo` (propuesta), `tablero` | `sirena`, `estrella` (propuesta), `motor` (propuesta) | 2→4 |
| c6 MISSION 06: lo que los delató | 610-720 | El error, la pista y la captura; las condenas según las sentencias; lo robado frente a lo recuperado; **veredicto**; qué cambió; **repaso** y **pregunta para comentar** | `tablero`, `recorte`, `cifra` (dos cifras), `veredicto`, `cadena`, `titular` (pregunta final) | `error`, `revelacion`, `sirena` + `sello` (BUSTED), `ding` | 5 o lo que toque |

**Cada capítulo es un Short.** Las primeras frases de cada capítulo (55 s como mucho) son un minirrelato que se entiende solo: arrancan con un gancho propio y cierran la idea antes del segundo 55. Los mejores Shorts de este formato suelen ser c5 (la huida) y c6 (lo que los delató). Mientras `shorts.mjs` no deje escoger capítulos (propuesta 5 de `robo-con-mecanismo` §5), se escribe para que c0 a c4 también funcionen.

**Línea roja** (heredada, `robo-con-mecanismo` §3), más lo propio de esta piel:
- El cartel de misión nombra el capítulo, nunca una tarea del ladrón: nada de «OBJECTIVE: crack the vault». La línea de abajo es lugar y fecha.
- El minimapa va a escala de ciudad o de región, con la ruta documentada. Nunca las calles alrededor de un edificio que sigue en uso, y los tramos que no se conocen van en discontinua con «?».
- La huida se cuenta como hecho, nunca como lección de cómo esquivar a la policía: nada de «tips», rutas recomendadas ni horarios de patrullas.
- **Nada de juego sobre una muerte:** ni «WASTED», ni contador de bajas, ni puntos. Si el caso terminó con muertes (Bonnie and Clyde), el HUD se apaga y el final es una tarjeta sobria (veredicto `closed`, §5). Las víctimas, los policías caídos y los rehenes se nombran con respeto y en una frase.

## 4. Ritmo y medidas

- **Escenas:** una nueva cada 4 a 6 s (5 s de media como mucho), o sea de 125 a 180 en 12 min. Algo entra o se mueve cada 2 o 3 s, y en el gancho hay una escena cada 2 a 4 s. Nunca dos escenas seguidas con la misma plantilla. El cartel de misión no cuenta como escena.
- **Voz:** velocidad 1,0, `pausa` 0,35 y `pausa_capitulo` 3. En inglés, estas voces suelen ir de 150 a 160 palabras por minuto. Se mide con la voz elegida en su muestra y en el primer video, y el dato queda aquí.
- **Largo:** de 1.600 a 2.000 palabras (de 11 a 14 min con las pausas) y como mucho 11.800 caracteres de `texto`. El objetivo es unas 1.800 palabras para 12 min. Se cuentan con un comando.
- **Frases:** de 1 a 3 oraciones (de 7 a 11 s), unas 75 a 95 en total. El `c0` dura de 60 a 90 s y le siguen 6 misiones de 1:30 a 2:10.
- **Cifras:** de 8 a 14, cada una con dos fuentes. En dólares de la época y, si ayuda, «about $X today», con la calculadora del IPC del BLS como fuente. La cifra discutida va como rango o con «about».
- **Medidor de búsqueda:** de 5 a 10 cambios por video, cada uno atado a una palabra y a un hecho con fuente (§5).
- **Efectos:** de 15 a 25 en `sonido.efectos`, cada uno en su palabra.
- **Interacciones** (al menos una de cada tipo, una cada 2 o 3 min, con 2 o 3 s de pausa después de la pregunta):
  - `pregunta`: «Quick question before we go on:…»;
  - `adivina`: «Guess before I tell you:…»;
  - `mito-realidad`: «Myth or reality?»;
  - `revela-cifra`;
  - `repaso`;
  - `comentar`: «Which mistake would you have spotted first? Tell me in the comments.»

  Nunca «How would you pull it off?».

## 5. Imagen: cómo se traduce a nuestro motor

### 5.0 Bloque 0: inglés en el motor (hecho el 2026-12-09)

El motor ya respeta el inglés: lo pide la cabecera de esta receta (`idioma: en`, si el guion dice `"formato": "real-life-heist"`) o `"idioma": "en"` en el guion; sin ninguno, todo sale en español, como siempre. Los textos fijos de cada idioma están en `animados/herramientas/idioma.mjs`. Qué cambia con `en`:

| Dónde | Qué cambia con `en` |
|---|---|
| `voz.mjs` (líneas 442 y 540) | whisper con `-l en` (en español sigue `-l es`) |
| `_escena-h-js.html` (líneas 29-30) | números a la inglesa: `1,234.5` (en español sigue `1.234,5`) |
| `largo.mjs` (249, 1119, 1129) | tarjeta de capítulo: con `leonida` es la plantilla `mision`; si no, «Chapter III» |
| `largo.mjs` (897-921) | descripción: CHAPTERS, SOURCES, «IMAGES (Wikimedia Commons)», «Plus N public-domain or CC0 image(s).», «Full list of sources in the pinned comment.» y «Sources for this video:» |
| `plano.html` (334) | nota «Diagram, not to scale» |
| `shorts.mjs` (65) | «Full video on the channel» |
| `largo.mjs` (1028) y `montaje.mjs` (393) | `<html lang="en">` |
| `equilibra` en `largo.mjs` | trae `the`, `of`, `and`, `to`, `in`, `a`, `an`, `on`, `for`, `with`, `at` y `by` |

### 5.1 Tema `leonida` (para `animados/herramientas/temas.mjs`)

`leonida` es solo el nombre interno, en el código. **Nunca va en un título, una descripción, una etiqueta ni en pantalla** (Leonida es el estado ficticio del juego, §8).

**Idea:** Miami al anochecer con luz de neón. El fondo es una noche índigo con una franja de atardecer abajo y siluetas fijas de edificios art déco y dos palmeras. Los paneles son de vidrio oscuro con borde de neón rosa. Los acentos son rosa, turquesa, naranja de atardecer y amarillo sol, con resplandor. Los títulos van en mayúscula condensada, el texto en una sans geométrica y las cifras en una tipografía de pantalla de juego (HUD).

**Paleta:**

| Papel | Hex | Uso |
|---|---|---|
| Fondo noche | `#0d0a24` | `fondo` por defecto |
| Brillo violeta | `#2b1555` | `brillo` por defecto (centro) |
| Rosa neón | `#ff2e88` | `--acento`, `--linea`, bordes y resplandor |
| Turquesa | `#2de2e6` | `--acento2`, `--marco`, costas del mapa, etiquetas del HUD |
| Naranja atardecer | `#ff8a3d` | `--ruta` (rutas de escape en `plano` y `minimapa`), `--perilla` |
| Amarillo sol | `#ffd166` | palabra clave de los subtítulos, cifras del botín, estrellas encendidas (brillo) |
| Rojo sirena | `#ff3b5c` | `--alerta`, sirena, BUSTED |
| Azul sirena | `#3d7bff` | sirena (alterna con el rojo) |
| Verde | `#46f29a` | `--bien` (lo recuperado) |
| Tinta | `#fff4fb` / suave `#c8b6e2` | texto |
| Atardecer (degradado) | `#2b1555` → `#7a1f6b` → `#ff4f6d` → `#ff8a3d` | franja del fondo, cartel de misión, cielo del banner |

**Paletas por video** (`estilo.fondo` y `estilo.brillo`; cada video, distinta de la del anterior):

| Paleta | `fondo` | `brillo` |
|---|---|---|
| Miami dusk | `#0d0a24` | `#2b1555` |
| Highway midnight | `#071226` | `#113a5c` |
| Neon magenta | `#160822` | `#3d1446` |
| Teal night | `#06161c` | `#0f3b44` |
| Ember | `#1a0a14` | `#4a1a2a` |

**Tipografías** (Google Fonts, todas con licencia SIL OFL; ninguna de Rockstar, y nada de Pricedown):
- títulos: **Anton** 400;
- texto y subtítulos: **Outfit** 500 a 800;
- cifras y HUD: **Chakra Petch** 600 y 700;
- solo en el logo y el banner: **Monoton** (rótulo de neón).

`google: "https://fonts.googleapis.com/css2?family=Anton&family=Outfit:wght@500;600;700;800&family=Chakra+Petch:wght@600;700&family=Monoton&display=swap"`

**Fondo: `texturaLeonida()`.** Va en un lienzo de 1920×1080 sin repetir, siempre igual (con la fórmula `h(i)` de las otras texturas, sin azar):
1. Una franja de atardecer de `y` 700 a 1080: un degradado vertical de transparente a `#ff4f6d` (0,10) y a `#ff8a3d` (0,14).
2. Un skyline art déco genérico: de 14 a 18 torres de 60 a 180 px de ancho y de 120 a 330 px de alto, con remates escalonados, en `#120a2a` a 0,55, entre `y` 760 y 1080. Llevan unas 60 ventanas encendidas de 4×6 px en `#ffd166` a 0,12, en posiciones fijas.
3. Dos palmeras en silueta (tronco curvo con 7 u 8 hojas en arco), en `#0a0618` a 0,6: una en `x` 70 con 520 px de alto y otra en `x` 1850 con 440 px.
4. Una retícula de neón en perspectiva, solo de `y` 1000 a 1080: líneas turquesa a 0,05 que fugan al centro.

Nada de sol a franjas, de logo ni de texto. Los subtítulos tienen su caja (`--sub-fondo`).

```js
fondoCss: (p) => `
  radial-gradient(ellipse 125% 95% at 50% 45%, rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.5) 100%),
  ${texturaLeonida()},
  radial-gradient(ellipse 45% 35% at 12% 88%, rgba(255, 46, 136, 0.10) 0%, rgba(255, 46, 136, 0) 100%),
  radial-gradient(ellipse 40% 30% at 88% 12%, rgba(45, 226, 230, 0.07) 0%, rgba(45, 226, 230, 0) 100%),
  radial-gradient(ellipse 72% 50% at 50% 40%, ${p.brillo} 0%, ${p.brilloFin} 100%),
  ${p.fondo}`,
```

**Variables.** Son las mismas claves que `expediente`, con estos valores (se copia el bloque y se cambian):

```js
leonida: {
  fondo: "#0d0a24", brillo: "#2b1555",
  google: "<la de arriba>",
  anchos: { anchoTitulo: 0.48, anchoTexto: 0.54, anchoCifra: 0.6 }, // medir con una captura y ajustar
  vars: {
    "--tinta": "#fff4fb", "--tinta-suave": "#c8b6e2", "--acento": "#ff2e88", "--acento2": "#2de2e6",
    "--alerta": "#ff3b5c", "--bien": "#46f29a", "--sobre-acento": "#12051f",
    "--tarjeta": "rgba(28, 16, 58, 0.9)", "--borde-tarjeta": "2px solid rgba(255, 46, 136, 0.55)",
    "--sombra": "0 0 26px rgba(255, 46, 136, 0.22), 0 14px 30px rgba(0, 0, 0, 0.45)", "--radio": "14px",
    "--linea": "#ff2e88", "--riel": "rgba(200, 182, 226, 0.24)",
    "--resplandor": "0 0 18px rgba(255, 46, 136, 0.6), 0 0 4px rgba(255, 46, 136, 0.85)",
    "--resplandor-tinta": "0 0 20px rgba(255, 150, 210, 0.3)",
    "--il-filtro": "drop-shadow(0 0 16px rgba(255, 46, 136, 0.35))",
    "--marco": "#2de2e6",
    "--marco-sombra": "0 0 0 5px #160c33, 0 0 0 8px rgba(45, 226, 230, 0.6), 0 0 30px rgba(45, 226, 230, 0.35)",
    "--ins-fondo": "#ff2e88", "--ins-tinta": "#12051f", "--ins-borde": "0 solid transparent",
    "--ins-sombra": "0 0 18px rgba(255, 46, 136, 0.55)", "--lupa-aro": "#2de2e6", "--lupa-mango": "#ff8a3d",
    "--fuente-titulo": '"Anton", "Oswald", sans-serif', "--peso-titulo": "400", "--espaciado-titulo": "0.01em",
    "--fuente-texto": '"Outfit", sans-serif', "--peso-texto": "600",
    "--fuente-cifra": '"Chakra Petch", "Share Tech Mono", monospace',
    "--fuente-sub": '"Outfit", sans-serif', "--peso-sub": "800",
    "--sub-tinta": "#ffffff", "--sub-clave": "#ffd166", "--sub-fondo": "rgba(13, 8, 32, 0.8)",
    "--sub-borde": "2px solid rgba(45, 226, 230, 0.5)", "--sub-caja": "0 0 22px rgba(255, 46, 136, 0.2)",
    "--sub-sombra": "0 0 12px rgba(255, 120, 200, 0.35)",
    ...HORIZONTAL_PAPEL,
    "--hoja": "#1f1245", "--hoja-fin": "#150c33", "--hoja-alta": "#26175a", "--hoja-baja": "#180e3a",
    "--hoja-baja2": "#180e3a", "--hoja-media": "#1a0f3d", "--hoja-tablero": "#1f1245", "--hoja-foto": "#120a2a",
    "--hoja-tinta": "#ffffff", "--cinta": "rgba(45, 226, 230, 0.8)",
    "--sombra-rgb": "0, 0, 0", "--sombra2-rgb": "0, 0, 0", "--borde-rgb": "255, 46, 136", "--mancha-rgb": "0, 0, 0",
    "--hoja-rgb": "21, 12, 51", "--halo": "#150c33", "--halo-rgb": "21, 12, 51", "--icono-papel": "#1f1245",
    "--trazo": "#fff4fb", "--trazo-suave": "#c8b6e2", "--varilla": "#3b2a6e", "--varilla-luz": "#c8b6e2",
    "--perilla": "#ff8a3d", "--roseta": "#2de2e6",
    "--mar": "#0a1838", "--mar-fin": "#070f26", "--mar-raya-rgb": "45, 226, 230", "--tierra": "#22164a",
    "--mar-chico": "#0a1838", "--costa": "#2de2e6", "--mar-halo": "rgba(45, 226, 230, 0.14)",
    "--txt-mar": "#7fd8e6", "--txt-mar2": "#7fd8e6", "--txt-rio": "#9ff0f2", "--lago": "#0d1d44",
    "--canal-agua": "#2aa6c9", "--rio": "#3fd0e0", "--luz-ventana": "#ffd166", "--cabina": "#2a1a5c",
    "--acero-1": "#e6dcff", "--acero-2": "#8a7ab8", "--acero-3": "#33275e", "--acero-brillo": "#ffffff",
    "--hilo": "#ff2e88", "--pin": "#ff3b5c", "--pin-luz": "#ffc2d6",
    "--mesa": "#2a1a52", "--mesa-luz": "#3d2a72", "--mesa-frente": "#1c1240", "--mesa-oscura": "#140c30",
    "--firma": "#2de2e6", "--pais-k": "0.55",
    "--mapa-textura": "linear-gradient(rgba(45, 226, 230, 0.06) 1px, rgba(45, 226, 230, 0) 1px) 0 0 / 48px 48px, linear-gradient(90deg, rgba(45, 226, 230, 0.06) 1px, rgba(45, 226, 230, 0) 1px) 0 0 / 48px 48px",
    "--figura-filtro": "drop-shadow(0 0 1.5px rgba(255, 244, 251, 0.75)) drop-shadow(0 0 14px rgba(255, 46, 136, 0.3))",
    "--paisaje-filtro": "hue-rotate(250deg) saturate(1.1) brightness(0.5)",
    "--vehiculo-filtro": "drop-shadow(0 0 2px rgba(255, 244, 251, 0.7)) drop-shadow(0 0 18px rgba(45, 226, 230, 0.3))",
    // Como en expediente: rutas y hojas de recorte, tablero y cita («case file» lavanda).
    "--ruta": "#ff8a3d",
    "--carpeta": "#f6f0ff", "--carpeta-fin": "#e6dcf5", "--carpeta-tinta": "#1a1033", "--carpeta-suave": "#5b4f78",
    "--carpeta-acento": "#d81b72", "--carpeta-resplandor": "none", "--carpeta-sello": selloLeonida(),
    // Nuevas, solo de este tema (las plantillas nuevas las leen con respaldo):
    "--hud-estrella": "#fff4c2", "--hud-estrella-brillo": "rgba(255, 209, 102, 0.85)", "--hud-vacia": "rgba(200, 182, 226, 0.35)",
    "--hud-vidrio": "rgba(13, 8, 32, 0.72)", "--sirena-roja": "#ff3b5c", "--sirena-azul": "#3d7bff",
    "--neon-sol": "#ffd166", "--neon-naranja": "#ff8a3d",
    "--atardecer": "linear-gradient(180deg, #2b1555 0%, #7a1f6b 45%, #ff4f6d 75%, #ff8a3d 100%)",
  },
  fondoCss: /* el de arriba */,
},
```

- `selloLeonida()`: igual que `selloExpediente()`, con el texto «CASE FILE» en `#d81b72`.
- En `largo.mjs`: `MINI.leonida = ["#ffffff", "#ffd166"]` (miniatura: texto blanco y la línea resaltada en amarillo sol, con el contorno oscuro de siempre).
- En `escenas-horizontales.md` («Temas»): agregar `leonida`.

### 5.2 Lo que se dibuja con código (nuevo)

**A. Medidor de búsqueda (HUD de estrellas).** Es una capa encima de todas las escenas, como los subtítulos (`montaje.mjs` y `largo-escenas.mjs`), y solo existe con `leonida`.
- **Dónde:** arriba a la derecha, en una píldora de 330×56 px (`x` 1560-1890, `y` 28-84) de vidrio (`--hud-vidrio`), con borde de 2 px en `--tinta-suave` a 0,35. Lleva la etiqueta «MANHUNT» (Chakra Petch, 20 px, espaciado 0,18 em, turquesa) y 5 estrellas de 34 px con 8 px entre ellas.
- **La estrella es nuestra:** cinco puntas con las esquinas redondeadas (`stroke-linejoin: round`, radio interior 0,5). Encendida va rellena de `--hud-estrella` con resplandor `--hud-estrella-brillo`; apagada, solo contorno de 2 px en `--hud-vacia`.
- **Esa esquina queda ocupada:** la revisión la trata como un texto, así que lo que caiga ahí es un error que se corrige. La nota de `plano` («Diagram, not to scale») pasa abajo a la izquierda con este tema (`--nota-lugar`).
- **Datos** (raíz del guion):
  ```json
  "hud": { "estrellas": [{ "frase": "f41", "palabra": "FBI", "nivel": 3, "motivo": "El FBI entra al caso" }], "avance": { "nivel": 5 } }
  ```
  `nivel` va de 0 a 5. El nivel se mantiene entre escenas y capítulos hasta el siguiente evento. `motivo` es obligatorio y tiene que estar en `fuentes`. `avance` es el parpadeo del gancho: se ve en c0 y vuelve a 0 en c1.
- **Cuándo sube** (solo con hechos documentados):
  - 1: descubren el golpe o suena la alarma;
  - 2: la policía identifica a un sospechoso, un carro o una pista;
  - 3: entra el FBI o la búsqueda cruza estados o países;
  - 4: carteles de búsqueda, noticia nacional o un casi-arresto;
  - 5: el operativo final.

  Nunca sube por un tiroteo para dar espectáculo.
- **Cómo sube:** la estrella entra de 0 a 1,25 y vuelve a 1 en 0,45 s (`back.out`), con un destello. El borde de la píldora alterna rojo y azul de sirena 4 veces en 1,2 s. Efecto `estrella` (propuesto; mientras tanto, `pop`).
- **Cuándo y cómo baja:** cuando el rastro se enfría (semanas, meses o años sin pistas, con fuente). Las estrellas encendidas laten (opacidad de 1 a 0,35, con un ciclo de 1,2 s) durante 3 o 4 s. Luego la de arriba se apaga en 0,6 s. Puede bajar hasta 0 (D. B. Cooper).
- **Dónde no sale:** en `veredicto` y en `mision` sale dentro de la tarjeta. Con `"hud": false` en una escena, se oculta en esa escena.

**B. Plantilla `minimapa` (de 4 a 8 s): la ruta de escape.**
- **Pantalla:** una «pantalla de GPS» de 1400×760 px centrada (`y` 90-850), con esquinas de 40 px, vidrio oscuro y borde turquesa.
- **Mapa:** tierra `--tierra`, agua `--mar`, costas `--costa` y fronteras de estados y países en `--tinta-suave` a 0,3. Las carreteras van como líneas finas turquesa a 0,35, y opcionales.
- **Ruta:** se dibuja en `--ruta` mientras un móvil la recorre: un ícono visto desde arriba, blanco con resplandor rosa (`carro`, `furgon`, `camion`, `avion` o `ninguno`). Un `avion` traza un arco. La cámara sigue al móvil entre `vistas`, como en `mapa`.
- **Policía:** puntos que laten y alternan rojo y azul con un anillo.
- **Panel:** a la izquierda, con hasta 3 filas (origen, destino, distancia o tiempo). Su cifra cuenta en Chakra Petch.
- **Datos:**
  - `vistas`: [{ `centro` [lon, lat], `ancho` (grados), `palabra`|`en`, `dur` }];
  - `ruta`: { `puntos` [[lon, lat]…], `estilo` (`solida`|`discontinua`|`aerea`), `movil`, `color`, `palabra`|`en`, `hasta` };
  - `lugares` (hasta 5): [{ `texto` (22), `lugar`, `tipo` (`origen`|`destino`|`punto`|`x`), `palabra` }];
  - `policia` (hasta 4): [{ `lugar`, `texto` (18), `palabra` }];
  - `panel`: { `titulo` (20), `filas`: [{ `etiqueta` (14), `valor` (16), `palabra` }] };
  - `nota` (por defecto «Schematic map»).
- **Mapa base:** Natural Earth, de dominio público: países y lagos en 1:50m, y estados y provincias de la capa admin-1 (la de 1:50m trae EE. UU.; si un país no viene, se usa la de 1:10m). Va en `animados/plantillas/geo/mundo.json` (tierra, lagos, países, estados de EE. UU. y otros países grandes, y 1.251 ciudades), aparte de `_geo-americas.html`; `animados/herramientas/prepara-minimapa.mjs` lo recorta y lo proyecta para cada escena. Las carreteras (capa 1:10m) todavía no están. Con esto quedan resueltos EE. UU., Europa y Brasil, y no hace falta el `mapa-mundo` de `robo-con-mecanismo` §5.
- **Proyección:** equirectangular, con x multiplicada por cos(latitud del centro).
- **Línea roja:** escala de ciudad o región como mucho (§3).

**C. Plantilla `mision`: el cartel de misión.** Con `leonida`, reemplaza sola a la tarjeta `capitulo` en la pausa del capítulo (unos 3 s). c0 no lleva.
- **Fondo:** el del tema, más una franja de atardecer (`--atardecer`) de 1920×220 en `y` 430-650, a 0,85, con un barrido de luz de izquierda a derecha (0,9 s).
- **Textos:**
  - arriba de la franja, «MISSION 03» (Chakra Petch, 34 px, espaciado 0,3 em, turquesa);
  - el título en Anton (hasta 132 px, 26 letras, se ajusta solo), **blanco** con resplandor rosa: el degradado va en la franja y nunca dentro de las letras (§8);
  - 0,4 s después, la línea `sub`: lugar y fecha, en Outfit de 30 px (`--tinta-suave`, 44 letras);
  - un subrayado de neón que se dibuja en 0,5 s;
  - la píldora chica con el nivel actual de estrellas.
- **Salida:** un barrido de 0,3 s.
- **Datos:** `numero`, `titulo`, `sub`, `kicker` (por defecto «MISSION %02d»).
- **En el guion:** cada capítulo puede llevar `"sub"` («Charlotte, North Carolina · October 1997»). `largo.mjs` arma la tarjeta con `{ plantilla: "mision", datos: { numero, titulo, sub } }` cuando el tema es `leonida`.
- **Sonido:** `capitulo`.

**D. Plantilla `veredicto` (de 5 a 7 s): el sello final.** Es la última escena de c6, antes de la pregunta para comentar. `tipo` define cómo se ve:

| `tipo` | Cuándo | Cómo se ve | Sonido |
|---|---|---|---|
| `busted` | Detenidos y condenados | «BUSTED» en Anton de 220 px, relleno blanco con doble contorno rojo y azul que alternan su resplandor, girado −6°. Entra de 1,8 a 1 en 0,25 s y tiembla 3 px durante 0,3 s; detrás, destellos de sirena. Las 5 estrellas parpadean y se quedan | `sirena` + `sello` |
| `escaped` | Solo si las fuentes dicen que huyeron y nunca los atraparon | «ESCAPED» turquesa, sin sirena; las estrellas se apagan despacio | `tension` |
| `unsolved` | No se sabe quién fue ni qué pasó | «UNSOLVED» blanco con resplandor turquesa y un «?» que titila; las estrellas se apagan una a una | `tension` |
| `closed` | El caso terminó con muertes | **Sin sello ni nada de juego:** el HUD se apaga, los colores bajan (saturación 0,6) y queda una tarjeta sobria en Outfit con la fecha y una línea («MAY 23, 1934 · END OF THE ROAD») | ninguno; la música se apaga |

- **Debajo del sello:** hasta 3 líneas de hechos en Chakra Petch de 34 px (36 letras cada una): «ARRESTED · MARCH 1998 · MEXICO», «SENTENCE · 7½ YEARS». Cada línea con su fuente.
- **Opcional:** `botin` { `robado`, `recuperado`, `moneda`, `unidad` } dibuja dos barras, rosa (lo robado) y verde (lo recuperado). `personajes` pone siluetas de la ficha, atenuadas, detrás del sello.
- **Línea secundaria:** si el botín nunca apareció, «LOOT · NEVER FOUND».

### 5.3 Plantillas que ya sirven y las que faltan

**Sirven tal cual con `leonida`:** `titular`, `cifra`, `fichas`, `linea-tiempo`, `cadena`, `tablero` y `recorte` (con hojas «case file» lavanda), `personaje`, `dos-personajes`, `cita` y `plano` (`vista` y `corte`, ruta naranja).
- `mapa` sirve solo para Latinoamérica y México (Fortaleza, Cozumel): no llega a EE. UU.
- Fotos de Commons, solo como elemento. En los casos de EE. UU. hay mucho de dominio público por ser obra del gobierno federal, como los retratos hablados y los carteles del FBI. Nunca fotos con armas en primer plano ni de cuerpos o de la escena de una muerte.

**No sirven:** `tratado` (siempre dibuja Panamá), `vehiculo` tal como está (tren, barco y draga) y `comparacion` (vertical).

**Hechos el 2026-12-09** (con capturas revisadas en `Descargas\Getaway-Kings-canal\muestras\` y su uso en `animados/contenido/escenas-horizontales.md`):
0. Inglés en el motor (§5.0).
1. El tema `leonida`, el HUD de estrellas, `mision` y `veredicto`.
2. `minimapa`, con el mapa base mundial de Natural Earth.

**Faltan.** Van en orden; sin el punto 3 no se produce el primer video:
3. `vehiculo`, con los tipos `carro-1930` (sedán de los años treinta, de perfil), `furgon` (blindado o de carga), `jet-727` (con la escalera trasera abierta) y `camion-cegonha` (camión de carros). Paisaje: autopista de noche con palmeras y paralaje.
4. Ropa de época para los personajes: `sombrero: boina` y `fedora`, gafas oscuras y traje de los años setenta. Sin caras reales.
5. `cartel-buscado` (cartel de «WANTED» dibujado, con el personaje de la ficha). Es opcional.
6. El overlay de minimapa chico durante c5 (fase 2). Primero va la plantilla de pantalla completa.

## 6. Voz, música y sonido

- **Persona:** narrador en tercera persona, en inglés de EE. UU. El relato va en presente («At 2 a.m., the van pulls out») y el contexto en pasado. Al espectador se le habla de «you» solo en las interacciones. Ortografía estadounidense.
- **Tono:** documental de true crime, sobrio y con tensión, con ironía al final. Nada de «mastermind», «legend», «genius» ni «kings» para los ladrones: el nombre del canal es la marca, no un elogio. «The perfect heist», solo para desmentirlo. A víctimas, policías y empleados, con respeto.
- **Voz:** AI33, a velocidad 1,0 y sin `modelo_voz`. **Se usan las tres y se alternan** (Santiago, 2026-12-09): un video cada una, en el orden verdict → maven → phil-o y otra vez desde verdict. Cada tema anota su voz en `encargos.json` al apartarlo (la siguiente a la del último tema apartado o hecho). Los Shorts de un video usan la voz de su largo. Después de 3 videos con cada voz se compara la retención en Studio y se decide si alguna sale de la rotación. Las tres son `en-US` y se comprobaron en el catálogo de AI33 el 2026-12-09 (`voz.mjs --voces-ai33`, una consulta que no gasta):
  - **Verdict, True Crime Narration** (`elevenlabs_ZmqEPiBIr4itJeB29TyD`): hombre de mediana edad, hecho para true crime.
  - **Maven, True Crime & Mystery Narrator** (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`): mujer de mediana edad, hecha para true crime y misterio. Es la que más separa al canal de El Plano (Bruno y Ángel) y del gameplay de antes.
  - **Phil O, Deep, Gritty Cinematic Narrator** (`elevenlabs_a6YaeYIc6oXYWy63PGIu`): hombre de mediana edad, grave y de cine. Va con la huida y el neón.

  Se descartan las voces de fábrica de ElevenLabs (Brian, Adam): suenan a canal automático. Nunca Jose, Nico, Bruno ni Ángel (D-17).
- **Costo:** AI33 cobra lo mismo por carácter con cualquier voz de ElevenLabs: 1,12 créditos (104.975 créditos por 93.998 caracteres este mes en esta PC). Un video de 12 min son unos 10.600 caracteres, o unos **11.900 créditos**. Con 10 min son unos 10.000 y con el tope de 11.800 caracteres, unos 13.200. Cada muestra de prueba cuesta unos 450 créditos (D-21). Los Shorts no gastan voz.
- **Música:** `robo-suspenso` mientras no exista `getaway-synth`. La propuesta para `getaway-synth`: synthwave nocturno de 100 a 110 BPM, un bajo pulsante y pads, sin melodía reconocible. La genera una persona con `--biblioteca`.
- **Efectos que ya existen:**

  | Efecto | Dónde va |
  |---|---|
  | `golpe` | El cuadro 0 |
  | `tension` | Antes de cada pregunta |
  | `revelacion` | El mecanismo y el error |
  | `cifra` | Cada cifra que cuenta |
  | `dinero` | El botín |
  | `alarma` | Descubren el golpe |
  | `cerrojo` | La bóveda |
  | `sirena` | La policía y BUSTED |
  | `pasos` | La entrada |
  | `latido` | Las horas del golpe |
  | `error` | La pista |
  | `sello` | La condena |
  | `papel` | Documentos |
  | `ding` | La pregunta final |

- **Efectos propuestos:**
  - `estrella`: un pitido corto y brillante cuando sube una estrella;
  - `estrella-baja`: un pitido que se apaga;
  - `motor`: un carro que arranca y acelera;
  - `radio-policia`: estática de radio, sin voces reales.

## 7. Título, miniatura y textos

**Título** (inglés, de 55 a 90 caracteres y como mucho 100):
- **Fórmula:** [el golpe en una acción + cifra] + «—» + [el detalle pequeño] + **Got Them BUSTED**, o una pregunta de persecución («Why Police Couldn't Catch…»).
- **Mayúsculas:** una o dos palabras, nunca todo el título (manual §9.1).
- **Antes de cerrarlo**, se busca en YouTube que no sea el título de otro canal.

| Caso | Título propuesto |
|---|---|
| Loomis Fargo, 1997 | He Drove $17 MILLION Out of the Vault in One Night — a $635,000 House Got Them BUSTED |
| Bonnie and Clyde | Bonnie and Clyde's REAL Getaway: Why Police Couldn't Catch Them for Two Years |
| Amberes, 2003 | They Emptied 100+ Boxes in a Diamond Vault — and a Half-Eaten Sandwich Got Them BUSTED |
| Fortaleza, 2005 | They Tunneled Into Brazil's Central Bank for 3.5 TONS of Cash — a Truck Got Them BUSTED |
| D. B. Cooper | The FBI Hunted Him for 45 YEARS — How D. B. Cooper Vanished From a Jet With $200,000 (el 2026-12-10; el primero, «He Jumped Out of a Jet With $200,000 — and the FBI Never Found Him», era casi igual a un video de otro canal: «He Jumped Out of a Plane With $200,000 and Was Never Found (D.B. Cooper)») |
| Carbanak | Carbanak Hackers Took Up to $1 BILLION From Banks — Then Spain Arrested Their Alleged Leader (sin condena en las fuentes: «alleged» y sello ARRESTED, no BUSTED) |
| Banco Río, 2006 | Surrounded by 200+ Cops, They Vanished Through a SEWER — One Phone Call Got Them BUSTED |
| Valledupar, 1994 | They Drove Off With $30 MILLION From Colombia's Central Bank — But Most of the Cash Was Marked (el propuesto, «…Then the Cash Became WORTHLESS», exageraba: los billetes marcados se siguieron vendiendo) |
| Brink's, 1950 | They Took $2.7 MILLION From Brink's in Boston — and Were Days From Getting Away With It (voz y titulares con «up to then» / «at the time»: el récord de 1950 ya se rompió) |
| Great Train Robbery, 1963 | The Great Train Robbery: 120 Sacks of Cash, £2.6 MILLION — and a Board Game Helped BUST Them (el propuesto, «…a Monopoly Board Got Them BUSTED», exageraba: las huellas del tablero ayudaron, y un hombre con huellas en él fue absuelto) |
| Hatton Garden, 2015 | Pensioners Stole £14 MILLION From a London Vault — a White Mercedes Got Them BUSTED (el pase de bus solo pesó contra uno; el juez llamó al Mercedes «an important clue») |

**Aprendido en la tanda del 2026-12-10 (Carbanak, Banco Río, Valledupar):**
- **No se vuelve a renderizar después del paquete de YouTube:** `producir.mjs` reescribe `descripcion.txt` y `fuentes.md` y borra `creditos-imagenes.md`. Si hay que corregir una escena, se corrige y se renderiza antes de lanzar el paquete. Si ya pasó, `descripcion.txt` se rehace con el `titulo` y el `texto` de `youtube.json`, que no se toca.
- **Mito-realidad:** la afirmación que se pone a prueba va en pantalla como pregunta («Investigators proved $1 billion?»), nunca como titular afirmativo.
- **JSON con `$`:** las escenas se escriben con node o con la herramienta de edición; un «$100» dentro de comillas dobles de PowerShell se pierde («Over  million»).
- **Paneles del minimapa:** un año suelto en una fila lo cuenta el motor como número («Since 2013» salió «1,827»).
- **Efectos de sonido:** la `palabra` tiene que coincidir con la narración («Spain's», «twenty-one», «Twenty-four» no casaron y el motor los omitió sin avisar).
- **Récords que ya se rompieron:** «el mayor robo de la historia» se dice con «at the time» o «up to then» cuando otro lo superó después. Brink's (1950) decía en presente «the biggest cash robbery in American history», y Loomis Fargo (1997), que salió en este mismo canal, fue mayor. Se corrigió antes del render, pagando solo las dos frases. Vale para la voz, los titulares, el título y la descripción (2026-12-10).
- **Pantallas vacías (2026-12-11):** las líneas de un `titular` salen cuando la voz dice su primera palabra; si tarda más de 1,2 s, la pantalla queda vacía y hay que ponerle `todo_al_inicio: true`. Los eslabones de `cadena`, de 16 letras como mucho. Antes de exportar se corre `node animados/herramientas/revisa-pantallas.mjs <id>`; después, con `--vacio <segundo vacío>`, que lista los tramos de 1,5 s o más sin nada en pantalla.
- **Contadores cortados (2026-12-11):** un número que cuenta (fila de `panel`, `cifra`) y empieza menos de 2 s antes de un `corte` se queda a medio contar y muestra un dato falso («WORKS 1» en vez de 7). Esa cifra va en la escena siguiente o no va.
- **Sello del veredicto:** necesita al menos 4 s. Si la frase es corta, la frase siguiente repite la misma escena (`escena`) y cambia con un corte; un corte no puede llevar a una escena que otra frase ya usa.
- **Paleta propia de verdad:** los guiones hechos en paralelo eligieron tres verdes casi iguales para videos que salen en días seguidos. El orquestador compara `estilo.fondo` y `estilo.brillo` con los de los demás `en-gk-*` antes de la voz y cambia los que se parezcan.

**«GTA» y la marca del juego:**
- Por defecto, la palabra no va en el título.
- Nunca va en la miniatura, las etiquetas ni los hashtags.
- Nunca se insinúa que hay gameplay.
- La evocación honesta va con palabras propias: «Real-Life Getaway», «manhunt», «getaway mission».
- **Única excepción:** si Santiago quiere probarla, la forma «…Like a Real-Life GTA Mission», en un solo video cuyo gancho diga en los primeros 10 s que es un caso real. Primero se mide sin ella.

Razones:
- es la marca de otro y no describe el contenido (manual §9.1: nombres de terceros sin relevancia real);
- trae a gente que busca gameplay y se va enseguida, y eso hunde la retención;
- un metadato engañoso es motivo de `HOLD_MISLEADING_METADATA` (§14.4).

**Miniatura (desde el 2026-12-09):** se hace con la plantilla del canal, no con `miniatura.escena`. La miniatura sacada de una escena salió floja en Loomis Fargo: el texto quedaba encima de la cifra de la escena y competía con ella.
- **Plantilla:** `animados/marca/canal.html?canal=getaway-kings&pieza=miniatura&l1=…&l2=…&sello=…&estrellas=…&dato=…`, con Chrome sin ventana a 1280×720 (`animados/GUIA.md`, «Piezas de la marca»).
- **Archivo:** se guarda como `miniatura-gk.jpg` y `youtube.json` apunta a ese archivo.
- **Textos:** `l1` es la cifra (blanco neón), `l2` son 2 o 3 palabras (dorado), y van con el sello del veredicto y la píldora del lugar y el año. Complementa el título: no lo repite.
- **Ejemplo (Loomis Fargo):** «$17 MILLION / ONE NIGHT» con el sello BUSTED, 5 estrellas y «CHARLOTTE · 1997».
- **Los protagonistas dibujados (desde el 2026-12-09, pedido de Santiago):** la miniatura lleva a las personas del caso en un dibujo hecho con IA, ilustrado o en caricatura, a la derecha (`&arte=`). La plantilla lo funde con el fondo, baja el medidor bajo el texto y achica el sello abajo a la derecha para no tapar las caras.
  - **Cómo se hace (desde el 2026-12-10, con Canva):** con el conector de Canva, incluido en su plan y sin gasto aparte.
    1. `generate-image` con el molde de abajo y `aspectRatio: SQUARE_1_1`. Devuelve un `jobId`, y `get-generate-image-job` da la vista previa (200 px) y el `media id`.
    2. El original es de 2048 px, pero su enlace no se puede bajar. Por eso se hace un `create-design` con `references: [<media id>]`, formato «Instagram Post (Square)» y el brief «only the referenced illustration, full bleed, no text…».
    3. `export-design` en jpg de 1440x1440, y se baja con curl.
    4. Se guarda como `salidas/narrador/<id>/arte-miniatura.jpg`, que no va a GitHub.
    - La primera vez (Fortaleza, Antwerp y Cooper) salió bien al primer intento.
    - **Mira siempre la miniatura armada antes de subirla:** en Carbanak (2026-12-10), `create-design` le metió encima al dibujo una frase de plantilla («DISCIPLINE BUILDS FREEDOM»). Se rehace el `create-design` con un brief más tajante: «a single full-bleed image… absolutely no text of any kind: no quotes, no words, no slogans… the page must contain nothing except that one image».
    - Antes se usaba `GEMINI_GENERATE_IMAGE` de Composio (unos US$0,035 por imagen), que queda de repuesto cuando la billetera tiene saldo.
  - **Molde del pedido** (en inglés): «Graphic-novel crime thriller cover illustration, not a photo. <quién: época, ropa, pelo, gesto> <dónde: el objeto del golpe y el lugar>, hot pink and orange sunset rim light, deep purple sky. Bold clean ink outlines, cel shading, saturated colors, slightly exaggerated caricature features, three-quarter view facing left, faces large in frame. No weapons, no text, no letters, no logos, no watermark.»
  - **Nunca:** foto real, estilo fotorrealista, el nombre ni el arte del juego en el pedido, armas en la mano, ni texto dentro del dibujo (una placa con «FORD V8» descartó una versión de Bonnie and Clyde).
  - **Personas poco conocidas:** si no hay retrato conocido (Ghantt, la banda de Fortaleza), el dibujo es representativo, por oficio, época y ropa, y no pretende ser su cara.
  - **Personas famosas:** si sí lo hay (Bonnie and Clyde, el retrato hablado de D. B. Cooper), se describen sus rasgos conocidos: la boina, el sombrero, las gafas oscuras.
  - **Ejemplos:** Loomis Fargo, con el guardia sudando al volante y la plata atrás; Bonnie and Clyde, con la pareja junto al Ford al atardecer.

Lo que sigue vale para el contenido de la miniatura, con cualquiera de las dos formas:
- **Fondo:** noche neón con la franja de atardecer.
- **A un lado**, los protagonistas dibujados (ver arriba; nunca una foto real) o, si no hay dibujo, el objeto del golpe: el furgón, la bóveda, la escalera del jet.
- **Arriba a la derecha**, el medidor con las estrellas que llegó a tener el caso.
- **La cifra o el botín**, enorme, en amarillo sol: «$17,000,000».
- **De 2 a 4 palabras** en Anton, con una en rosa: «ONE VAN», «1 SANDWICH», «NEVER FOUND».
- **Sello:** con BUSTED, en una esquina, pequeño y torcido; con UNSOLVED, el «?».
- **Nada de** armas en primer plano, sangre, el auto de una muerte ni el logo o el arte del juego.

**Textos:**
- **Paquete de YouTube:** `youtube <id>` con el manual (D-22). La estructura es la del §10.2 en inglés y la plantilla, la de Historia (§10.4), traducida, con la pregunta sobre la persecución. Lleva:
  - el aviso en inglés exacto de `espacios/gta/legion/03-publicador/config.json` (`youtube.aviso`), una vez y antes de los hashtags;
  - 25 etiquetas propias en inglés;
  - 3 hashtags (#truecrime #heist y el del caso).
- **Ajustes:**
  - `categoria` 27 (Educación); la del espacio gta dice 20 (Gaming), que es la del gameplay;
  - `privacidad: "private"`;
  - `para_ninos: false`;
  - `ia_realista: false` (dibujos hechos con código);
  - `restriccion_edad`, revisada en cada video: Bonnie and Clyde se revisa con cuidado, y sin violencia gráfica va `false`.
- **La descripción dice:** «All scenes are drawn and animated reconstructions; no game footage is used.» Además, las fuentes.
- **Subida:** el canal es la cuenta `gta-us` del espacio gta. El paquete se revisa y se sube desde la copia de GTA (`c:\tmp\legion-gta`) o a mano en Studio, siempre privado primero.
- **Shorts:** título propio de 60 caracteres o menos («The $635,000 House That Got Them BUSTED») y el largo enlazado con «Related video».
- **Para que quepan anuncios**, en el título y la miniatura no van «killed», «massacre», «shot» ni nada parecido. La violencia, si hace falta, va en la narración y en una frase.

## 8. Qué NO se copia

- **De `robo-con-mecanismo` y su referencia:** todo lo de su §8. Además, nada de los guiones de El Plano del Golpe: Amberes y Fortaleza se escriben de cero, en inglés y con el ángulo de la huida, nunca traducidos (manual §2.4 y §14.1).
- **Del juego y de su empresa:**
  - logos, nombres e íconos del juego;
  - la tipografía Pricedown (o parecidas), el arte de las pantallas de carga (ilustración posterizada de personajes) y el degradado rosa y naranja dentro de un número romano;
  - los personajes, los lugares y los nombres del juego («Leonida», «Vice City»…);
  - las radios parodia y la música;
  - la pantalla «WASTED»;
  - la disposición exacta de su HUD: nuestra píldora dice «MANHUNT», con estrellas redondeadas y borde de sirena, y nuestro minimapa es una pantalla de GPS.

  Se toma la idea (huida, búsqueda, misión), nunca el arte.
- **De películas y series sobre los casos** (Bonnie and Clyde, 1967; The Highwaymen, 2019; Masterminds, 2016, y documentales): ni clips, ni fotos fijas, ni carteles, ni música, ni diálogos. Se pueden nombrar como hecho, en una frase.
- **De otros canales de true crime:** sus frases, su orden de datos, sus miniaturas y sus etiquetas tal cual.

## 9. Antes de darlo por bueno

- [x] Existen el bloque 0 (inglés), el tema `leonida`, el HUD, `mision`, `veredicto` y `minimapa` (§5.3, puntos 0 a 2), y hay una captura de cada uno revisada (2026-12-09, `Descargas\Getaway-Kings-canal\muestras\`).
- [ ] El caso tiene demanda en EE. UU. y un ángulo propio. El título no es el de otro canal, y «GTA» no está en la miniatura, las etiquetas ni los hashtags (§7).
- [ ] Cada cifra, fecha y nombre tiene dos fuentes. Lo no probado va como «alleged» o «charged», y los absueltos, como inocentes.
- [ ] Cada cambio del medidor tiene su `motivo` en `fuentes`, y la ruta del minimapa es la documentada.
- [ ] Ni un paso copiable, sin violencia gráfica, sin juego sobre una muerte (`closed`) y sin glorificar.
- [ ] De 1.600 a 2.000 palabras y 11.800 caracteres o menos, contados con un comando; el gancho dura de 60 a 90 s.
- [ ] Las primeras frases de c0 a c4 (y de c5 y c6) se entienden solas en 55 s.
- [ ] Hay una interacción de cada tipo y ninguna invita a imaginar el delito.
- [ ] Hay una escena nueva cada 4 a 6 s, de 15 a 25 efectos, y la paleta es distinta de la del video anterior del canal.
- [ ] Las capturas están revisadas y una persona oye el MP4 (también la pronunciación en inglés) antes del paquete `youtube <id>`.

**Aprendido con los dos primeros (Loomis Fargo y Bonnie and Clyde, 2026-12-09):**
- **Fuentes de lo que se ve:** los agentes de escenas ponen en pantalla datos que la voz no dice, como fechas, pueblos, edades o «$1,500 per job». El guion trae en `fuentes` desde el principio cada lugar, fecha y cifra que pueda salir en un minimapa o una ficha. Lo que se agregue en escenas se anota en el informe, y el paquete de YouTube le busca fuente.
- **Efectos:** `sonido.efectos` solo lleva ids de `animados/sonidos/catalogo.json`. «motor» no existe, y se omitía sin avisar.
- **Muertes:** en las escenas de muertes va `hud: false` (sin medidor ni estrellas), sin armas ni cuerpos. No se sube una estrella en una frase con el HUD apagado, porque no se ve.
- **Minimapa:** con zoom cerrado (un condado o un pueblo), el fondo casi no muestra tierra. Hay que preferir la vista de estado o de región con el pin, o subir el contraste de la tierra en la plantilla (pendiente).
- **Disco:** cada largo necesita unos 3 GB libres en C: para los renders de prueba y el final. Con menos, los renders abortan (ENOSPC). Antes de un lote se borran las copias `-tmp-*` y el historial de HyperFrames de esas copias (`~/.cache/hyperframes/history`, carpetas cuyo `project.json` apunta a una copia que ya no existe).
- **Cifras del título (Antwerp, 2026-12-10):** si las fuentes no coinciden en una cifra (109 o 123 cajas), el título y la miniatura usan la que vale con todas («100+ Boxes»). El título se cambia antes de cortar los Shorts, porque `shorts.mjs` escribe el de `meta.json` encima del primero. Y se cambia también en `guion.json`, en `encargos.json` y en la tabla del §7, para que no vuelva al regenerar.
- **Título casi igual al de otro canal (D. B. Cooper, 2026-12-10):** no basta con que no sea idéntico. Se busca con WebSearch limitado a `youtube.com` y, si otro video ya dice casi lo mismo (allí, «He Jumped Out of a Plane With $200,000 and Was Never Found»), se cambia la estructura, no solo una palabra. Conviene que el nombre conocido del caso vaya en el título.
- **Citas en pantalla (D. B. Cooper):** una `cita` lleva el año y el documento de donde sale de verdad. «A dangerous proposition for a seasoned pro…» es del «Byte Out of History» del FBI de 2006 que UPI repitió en 2016, no del comunicado de 2016. Las páginas de fbi.gov dan 403 a WebFetch: sus frases se confirman en UPI, TIME o HistoryLink, que las citan.
- **revisar y subir:** desde la copia gta (su espacio es `gta`, el único que tiene `gta-us` y `youtube.aviso`). Desde el repo principal hace falta `$env:LEGION_ESPACIO='gta'`.
- **Subida:** `publicar.ps1` solo sube archivos de su espacio. El MP4 va a `espacios/gta/salidas/narrador/<id>/` de la copia gta como enlace duro (no ocupa disco), y el envío, a `espacios/gta/datos/publicador/envios/<id>__youtube.json`. Ese envío es el `youtube.json` con `archivo` y `miniatura` relativos a la copia. Después se corre `subir` y luego `completar`, que pone la miniatura cuando YouTube termina de procesar. Queda privado hasta el visto bueno de Santiago.
- **Shorts, paso fijo de cada video (pedido de Santiago, 2026-12-10):** antes de borrar el MP4 se cortan 4 o 5 Shorts con `node animados/herramientas/shorts.mjs <id> --max 5`. Cada uno se sube a `gta-us` privado primero, con su envío según el manual: título de 60 caracteres o menos, 25 etiquetas, el aviso una vez y el largo enlazado como «Related video». Se programan solo con el visto bueno de Santiago, como mucho unas 8 subidas al día por canal. Si el MP4 ya se borró, se vuelve a renderizar en una copia `<id>-tmp-shorts`: la voz está en caché y no se paga. Así no se pisa el paquete de YouTube.
- **Después de subir (pedido de Santiago, 2026-12-09):** apenas `completar` deja el video privado con su miniatura, y ya cortados sus Shorts, se borran de la PC sus tres copias del MP4 (en `salidas/`, en la copia gta y en Descargas) y su caché `animados/propios/<id>/largo/`. Se guardan la voz (`assets/`, que costó créditos), el guion, las escenas, los textos y la miniatura. `completar` y la programación no necesitan el MP4, y si hubiera que corregir algo se vuelve a renderizar desde el guion.

## 10. Instrucciones recibidas

| Fecha | De | Instrucción (literal) | Dónde quedó |
|---|---|---|---|
| 2026-12-09 | santiago | «podemos hacer estos canales como los de robos y atracos famosos de la historia y logrando como ponerlo similar a gta 6 / si por favor empieza y subámoslo con la estrategia que ya tenemos en github, paso a paso, creando títulos llamativos, creando banners llamativos también» | §1, §5, §7 y `docs/canales/getaway-kings.md` |
| 2026-12-09 | santiago | «El canal Getaway Kings pasa a ser un canal de robos y atracos reales famosos, en inglés para EE. UU., con estética inspirada en GTA 6 (D-31). Misma receta que enc-robos-famosos (robo-con-mecanismo: el lugar imposible, la fachada, cómo vencieron la barrera, el golpe, la huida y el detalle que los delató), adaptada al público de EE. UU. y a la estética: neón de atardecer de Miami, contador de estrellas de búsqueda que sube cuando la policía se acerca, ruta de escape en un minimapa, carteles de misión por capítulo y un final tipo BUSTED cuando los atrapan. Nada de logos, tipografías ni arte de Rockstar; no se dice que es GTA (la comparación solo como gancho honesto); se cuenta qué pasó y cómo los atraparon, nunca cómo repetirlo. Largos horizontales y 4 o 5 Shorts de cada uno. Títulos y miniaturas llamativos, y logo y banner del canal llamativos, dibujados con nuestro motor. Primer caso propuesto: Bonnie and Clyde; después Amberes 2003, Loomis Fargo 1997, Fortaleza 2005 y D. B. Cooper. La voz en inglés se elige con Santiago antes de gastar.» | Cabecera, §1, §2 (comparación honesta), §3 (estructura y línea roja), §5 (tema `leonida`, HUD, minimapa, misión, veredicto), §6 (voz por elegir), §7, §8, y los temas de `enc-getaway-kings` |
| 2026-12-09 | santiago | «usas las tres y combinalas» | Cabecera (`voz`) y §6: se alternan verdict, maven y phil-o, un video cada una |
| 2026-12-09 | santiago | «empieza a hacer todos los videos, por ejemplo si hacemos 5 videos, subamos uno por día» | Se producen los 5 temas seguidos. Cada uno se sube privado en cuanto está listo, y se programan de a uno por día, después del visto bueno (§9, «Subida») |
| 2026-12-09 | santiago | «necesito que las miniaturas sean las personas de la historia, así como en foto no real o en caricatura o algo» | §7: la miniatura lleva a los protagonistas dibujados (`&arte=` en la plantilla). Se cambiaron las de Loomis Fargo y Bonnie and Clyde, que siguen privados |
| 2026-12-09 | santiago | «exacto así me gusta, me aparece bien» / «de ahora en adelante así con personajes» | §7: es la miniatura fija del canal. Todo video nuevo lleva a sus protagonistas dibujados |
| 2026-12-09 | orquestador de /encargo | «Duración y medidas: pensadas para monetizar, de 10 a 14 min, con capítulos de misión. […] Puede usar la palabra «GTA» solo si es una comparación honesta, y nunca como clickbait engañoso (manual de YouTube §9). […] Lo que nunca se hace: nada de Rockstar, nada de enseñar a robar y nada de violencia gráfica.» | Cabecera (`duracion`), §3, §7 («GTA»), §8 |
