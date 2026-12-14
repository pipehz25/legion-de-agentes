# Escenas del cuaderno (El Inspector Billete)

Manual de la plantilla **`cuaderno`**: con ella se hacen **todas** las escenas de los videos con `estilo.tema: "cuaderno"`. No se mezcla con otras plantillas. Todo lo dibuja el código: aquí solo se dice qué se ve y en qué palabra aparece.

```json
"c2-fabrica": { "plantilla": "cuaderno", "datos": { "tipo": "momento", "lugar": "fabrica",
  "cosas": [ { "q": "obrero", "brazos": "arriba", "cara": "risa" }, { "q": "oso", "palabra": "osos", "entra": "cae" } ] } }
```

**Para mirar lo que llevas hecho** (quieto, en segundos, sin montar nada):

```
node animados/herramientas/prepara-cuaderno.mjs --lamina animados/propios/<id>/escenas/c0.json <salida.html>
node animados/herramientas/prepara-cuaderno.mjs --lista     (nombres de dibujos, personajes, lugares, caras y brazos)
```

La `--lamina` también avisa de los errores (un nombre que no existe, un dato que falta). Se captura con Chrome y se mira.

## 1. Reglas

1. **Una idea por escena**, de 3,5 a 5 s (en `c0`, de 2,5 a 3,5 s). Una frase larga se parte con `cortes` en 2 o 3 escenas.
2. **En cada escena pasan 3 cosas o más**: alguien que está desde el principio, algo que entra en su palabra y un cambio más (otra cosa que entra, un gesto, un globo, un sello, billetes que vuelan).
3. **Lo que se ve es lo que se oye.** Si la voz dice «un barco hasta Colombia», se ve el barco o el mapa. Cada cosa entra en su palabra (`"palabra"`), no antes.
4. **Nunca dos escenas seguidas con el mismo `tipo`**, salvo `momento` (la base de todo), y entonces cambian el lugar o los personajes.
5. **El Inspector sale al menos cada 40 s** y cambia de gesto.
6. **Poco texto**: un rótulo de 1 a 5 palabras. Nada de frases enteras de la voz. Un globo, 5 palabras como mucho.
7. **`sello: "NO CUADRA"`** solo en las tres frases que lo dicen.
8. **Humor de dibujo**: el oso asustado, el contador que suda, el billete que se escapa. Nada de sangre, armas ni drogas a la vista.
9. **Nunca se dibuja cómo hacerlo**: ni montos por depósito, ni pasos para partir dinero, ni qué decir en un banco. Las personas reales, sin nombre si no tienen condena, y nunca parecidas a nadie.
10. **Prohibida** la escena de la maleta abierta con «un millón en billetes» (es de la referencia). La maleta cerrada y tachada sí se puede.

11. **Nada de media pantalla vacía.** La plantilla ayuda sola: en `momento`, lo que está solo espera en el centro y se corre cuando entra lo demás (`"centra": false` para apagarlo); en `cadena`, `tablero` y `compara` se ve el puesto de lo que falta. Aun así, lo segundo entra antes de 2,5 s: si la palabra tarda más, parte la frase con un corte.
12. **Un texto necesita tiempo para leerse**: 0,5 s más 0,3 s por palabra antes del cambio de escena. Globos y rótulos entran en una palabra del principio, no en la última.

## 2. Momentos

Casi todo acepta uno de estos (si no, entra en orden, repartido en la escena):

| Dato | Cuándo |
|---|---|
| `"palabra": "osos"` | cuando se dice (puede ser más de una: `"cada día"`). Tiene que oírse **dentro de esa escena** |
| `"en": 0.5` | en esa parte de lo hablado (0 = empieza, 1 = termina) |
| `"seg": 0.2` | en ese segundo de la escena |
| `"hasta": "palabra"` | (cosas de `momento` y rótulos) cuándo se va |

La **primera** cosa de `cosas` sin momento está desde el principio: así la pantalla nunca empieza vacía. No le pongas momento.

## 3. Tipos

### `momento`: personajes y dibujos en un lugar (6 de cada 10 escenas)
- `lugar`: `papel` (por defecto si solo hay dibujos), `piso` (por defecto si hay personajes), `tienda`, `oficina`, `juzgado`, `calle`, `puerto`, `banco`, `bodega`, `casa`, `fabrica`, `noche`, `carcel` (con barras).
- `cosas`: de 1 a 4. Cada una:
  - `q`: un personaje o un dibujo (§4).
  - `pos`: `"izq"`, `"centro"`, `"der"`, una x de 0 a 1920, o `"estrado"` (el juez, en `juzgado`). Sin `pos`, se reparten solas.
  - `tam`: 1 por defecto (0,5 la mitad; 1,4 más grande). `y`: solo si hace falta (los pies de un personaje; el centro de un dibujo).
  - `entra`: `salto`, `izq`, `der`, `abajo`, `cae`, `aparece`. `hace` (dibujos): `mece` (por defecto), `flota`, `late`, `gira`, `tiembla`, `quieto`.
  - Personajes: `cara`, `brazos`, `mira` (`izq` / `der`), `lleva` (en la mano derecha de la pantalla) y `lleva_izq`: `lupa`, `puntero` o cualquier dibujo. `caras`: cambios de cara, `[{ "cara": "sorpresa", "palabra": "ocho" }]`.
  - `arriba: true`: un dibujo en el aire. `sobre: "mostrador"`: encima del mostrador. `voltea: true`: al revés.
- `mostrador: true`: un mostrador delante (tienda, banco, oficina). Para uno más chico: `[x, ancho]`, por ejemplo `[520, 620]`.
- `globo`: `{ "t": "¿Y este oso?", "de": 1 }` (`de` = puesto del personaje en `cosas`). Hasta 2, en lista.
- `rotulo`: `"DINERO SUCIO"` o `{ "t", "palabra", "pos": "arriba" | "abajo" }`.
- `vuelan`: `"billete"` o cualquier dibujo (salen de la primera cosa), o `{ "q": "oso", "de": 1, "palabra": "..." }`.
- `sello`: `"NO CUADRA"` o `{ "t", "palabra", "x", "y", "tam" }`.
- `letrero` (en `tienda`): lo que dice el aviso (por defecto «TIENDA»). `estante`: dibujos del estante. `producto` (en `fabrica`): lo que va en la banda (por defecto, cajas).

### `tablero`: el Inspector explica en un tablero blanco
`titulo` (28 letras), `pasos` de 1 a 4: `{ "dibujo", "t" (22 letras), "palabra", "nota"?, "marca": "chulo" | "equis"? }`. `cara`, `quien` (otro personaje), `lado: "der"`, `flechas: false`.

### `hoja`: un papel grande que se llena, con lupa y sello
- `clase`: `cuentas` (por defecto), `factura`, `recibo`, `carta`, `expediente`, `periodico`, `calendario`, `celular`.
- `titulo` (22 letras). `renglones`: `["Osos de peluche", ["Total", "8.000.000", "rojo"]]` (texto solo, o izquierda, derecha y color). Hasta 5. `momentos`: lista con el momento de cada renglón, `[{ "palabra": "factura" }, ...]`.
- `lupa`: `{ "renglon": 2, "t": "900", "t2": "carros", "palabra" }` o `{ "dibujo": "huella" }`.
- `sello`, `firma: { "palabra" }`, `globo`. `quien`: quién lo mira (por defecto el Inspector; `false`, nadie). `cara`, `brazos`, `lado: "der"`.
- `periodico`: `titulo` (el titular), `dibujo` (la foto), `nombre`. `calendario`: `titulo` (el mes), `tachar` (días). `celular`: renglones `"texto"` (ajeno) o `["", "texto"]` (propio), hasta 4.

### `cifra`: un número enorme que cuenta
`valor` ("8.000.000", "37", "45"), `unidad`, `antes`, `nota`, `color` (rojo por defecto), `palabra` (cuándo sale). `dibujo`: qué hay al lado (por defecto el Inspector asustado; `inspector: false`, nada), `cara`, `vuelan`.

### `muchos`: el mismo dibujo muchas veces
`dibujo` (o una lista que se alterna), `n` (hasta 60), `t` (rótulo), `desde` (cuántos están desde el principio).

### `cadena`: de 2 a 5 dibujos con flechas
`titulo`, `pasos`: `{ "dibujo", "t" (18 letras), "palabra", "color"?, "marca"? }`, `numeros: true`, `circulo: true`, `sello`.

### `compara`: la hoja partida en dos
`izq` y `der`: `{ "titulo" (14 letras), "dibujo", "t" (34 letras), "color", "palabra", "marca": "equis" | "chulo", "cara"? }`.

### `mapa`: un mapa a tinta
`centro`: `[longitud, latitud]`, `ancho`: grados que se ven (230 el Pacífico entero de China a Colombia con centro `[-170, 20]`; 60 un continente; 20 un país). `puntos`: `{ "t", "lugar": [lon, lat], "lado": "arriba" | "abajo" | "izq" | "der", "palabra", "dibujo"? }`. `rutas`: `{ "de": 0, "a": 1, "dibujo": "barco_osos", "palabra", "curva"? }`. `titulo`.

### `linea`: una línea de tiempo
`titulo`, `puntos` de 2 a 5: `{ "fecha", "t" (30 letras), "dibujo"?, "palabra" }`.

### `ciudad`: la ciudad desde arriba con un acercamiento
`foco`: `{ "dibujo": "parqueadero" | "jugueteria" | ..., "letrero", "palabra"? }`, `acerca`: momento, `modo`: `"acerca"` (por defecto), `"aleja"`, `"quieta"`, `zoom` (2,3), `circulo`: momento (círculo rojo), `tarjeta`: `{ "l1", "l2" (en rojo), "palabra" }`, `rotulo`, `sello`. Como mucho 3 en todo el video (es la más pesada).

### `pregunta`: una pregunta grande, con la cuenta atrás en la pausa
`etiqueta` ("Adivina", "¿Mito o realidad?"), `t` (60 letras), `opciones` (hasta 3), `correcta` (puesto; se encierra en rojo en `respuesta`: momento), `cuenta: true` (el 3-2-1, en la frase que lleva pausa), `cara`, `dibujo`.

### `titulo`: la tarjeta de un capítulo
`numero` ("Capítulo 2"), `t` (el título), `dibujo` (por defecto el Inspector). Va en `"tarjeta"` del archivo del capítulo (§5).

### `primer_plano`: la cara grande
`quien` (el Inspector), `cara`, `caras`, `brazos`, `t` (4 a 8 palabras al lado), `palabra`, `lado: "izq"`, `sello`.

## 4. Nombres

Personajes: `inspector` (solo él lleva sombrero y bigote), `jefe`, `capo`, `duena`, `socia`, `cajera`, `cajero_banco`, `tendero`, `vendedora`, `juez`, `jueza`, `fiscal`, `policia`, `agente`, `contador`, `banquero`, `senora`, `senor`, `joven`, `muchacha`, `nina`, `empleado`, `obrero`, `ladron`, `mensajero`, `abogado`, `periodista`. El mismo personaje hace siempre de la misma persona en todo el video.

Dibujos: `oso`, `oso_roto`, `osos`, `oso_etiqueta`, `billete`, `billetes`, `fajo`, `fajos`, `monedas`, `moneda`, `pesos`, `dolar`, `bolsa`, `bolsa_sucia`, `maleta`, `maletin`, `caja_fuerte`, `alcancia`, `cajero`, `registradora`, `contadora` (máquina de contar billetes), `contenedor`, `barco`, `barco_osos`, `avion`, `camion`, `carro`, `patrulla`, `parqueadero`, `casa`, `tienda`, `jugueteria`, `peluqueria`, `banco`, `edificio`, `fabrica`, `bodega`, `caja`, `cajas`, `caja_osos`, `paquete`, `celular`, `telefono`, `computador`, `television`, `carta`, `documento`, `ley`, `libreta`, `recibo`, `factura`, `facturas`, `periodico`, `calculadora`, `lupa`, `sello`, `martillo`, `balanza`, `esposas`, `celda`, `placa`, `reloj`, `calendario`, `grafica_sube`, `grafica_baja`, `grafica_pareja` (línea recta), `grafica_real` (sube y baja), `etiqueta`, `etiqueta_barata`, `bombilla`, `candado`, `llave`, `tragamonedas`, `ruleta`, `ficha`, `dado`, `balota` (dice 13), `balota_lisa` (sin número: para varias), `tombola`, `cerebro`, `imprenta`, `camara`, `mundo`, `piramide`, `lingote`, `lingotes`, `anillo`, `mina`, `arbol`, `arboles`, `caja_leche`, `vaca`, `abrigo` (en su gancho), `pan`, `panes`, `autobus`, `billete_ceros` (el de 100 billones), `tarjeta` (banda), `tarjeta_chip`, `teclado`, `cocina`, `puente`, `grua`, `casco`, `carretera`, `presa`, `balde` (roto), `termometro`, `gaseosas`, `silla`, `tijeras`, `pregunta`, `alerta`, `chulo`, `equis`, `huella`, `oreja`, `regalo`, `persona`, `gente`, `fila`.

Caras: `neutral`, `sorpresa`, `sospecha`, `habla`, `listo`, `enojo`, `triste`, `risa`, `miedo`, `codicia`. Brazos: `normal`, `abre`, `arriba`, `susto`, `piensa`, `cadera`, `senala_der`, `senala_izq`, `saluda`, `lleva`, `lleva_izq`, `frente`, `secreto`.

Si falta un dibujo, usa el más parecido. No se inventan nombres: la escena no se monta.

## 5. El archivo de cada capítulo (`escenas/c1.json`)

```json
{ "capitulo": "c1",
  "tarjeta": "c1-tarjeta",
  "escenas": { "c1-tarjeta": { "plantilla": "cuaderno", "datos": { "tipo": "titulo", "numero": "Capítulo 1", "t": "El parqueadero" } },
               "c1-minutos": { "plantilla": "cuaderno", "datos": { } } },
  "frases": [ { "id": "f6", "escena": "c1-minutos", "cortes": [ { "escena": "c1-cupo", "palabra": "Cada" } ] } ] }
```

- Todas las frases del capítulo, en orden, cada una con la escena en la que **empieza**. Una escena puede seguir en la frase siguiente.
- `cortes`: `"palabra"` es el puesto (0 es la primera) o el texto de la palabra donde empieza la escena nueva; `"fin"`, al terminar la frase (para la pausa).
- La palabra de un corte es **una sola** y se busca exacta en la frase.
- **Antes de montar:** `node animados/herramientas/revisa-cuaderno.mjs animados/propios/<id> <todos los c*.json>`. Cero errores.
- `c0` no lleva tarjeta (`"tarjeta": false`). El id de una escena no se repite en el video.
- **El corte estrena escena:** la escena a la que lleva un corte no puede ser, además, la inicial de otra frase (ni aparecer en otro corte). Si la frase siguiente sigue en ella, dale una escena nueva o quita el corte. Si no, el montaje se detiene.

## 6. Errores ya corregidos (no los repitas)

- **Cifras:** solo las que dice la frase. Ni porcentajes ni números de serie inventados (para un ejemplo, «12345»).
- **Arriba:** los rótulos y el título del mapa ocupan el 15 % de arriba: nada con `arriba: true` debajo de un rótulo, y los puntos del mapa van lejos del borde (sube `ancho` o mueve `centro`).
- **Abajo:** un rótulo de abajo no tapa lo importante (el candado, el signo, la cara).
- **Sello:** no tapa la cara de nadie (`"y": 850`, o sobre la hoja).
- **Juzgado:** nadie delante del estrado (pos 430 o 1520).
- **Dibujos grandes:** no se pisan: 700 px de separación o menos `tam`.
- **`celda`:** muestra a una mujer; para un hombre, lugar `carcel` con el personaje.
- **`calendario`:** el título es una sola palabra.
