---
formato: robo-con-mecanismo
nombre: Así robaron (robo con mecanismo, largo)
tipo: largo              # horizontal, como /turno-narrador; de cada uno salen 4 o 5 Shorts con shorts.mjs
orientacion: horizontal
duracion: 12-16 min
palabras: 1650-2000
caracteres_max: 11600    # total de `texto` del guion
voz_velocidad: 1.0       # medido: la referencia va a 136 palabras por minuto y nuestros largos a 125-136 sin acelerar
pausa: 0.35              # y pausa_capitulo: 3
voz: ai33 · alternan bruno (elevenlabs_nJix9y1re0Qh2RbMD5Lf) y angel (elevenlabs_qMcg3QC5gVYdQWvgdscG), un video cada una, empezando por bruno; cada tema anota la suya en encargos.json (§6)
musica: robo-suspenso    # §6
nicho: robos
tema_visual: expediente  # propio del canal El Plano del Golpe (D-30), desde el 2026-12-08; con la plantilla plano (§5)
referencias:
  - https://www.youtube.com/watch?v=sDrq7jyjrNw · 516.975 vistas · 1.020 suscriptores · 2026-10-27
creado: 2026-12-08 por santiago
---

# Así robaron: robo con mecanismo (video largo)

## 1. Qué es y por qué funciona

Un robo real y famoso contado como documental de 12 a 16 minutos:
1. el lugar que parecía imposible;
2. la fachada;
3. cómo vencieron la barrera;
4. el golpe;
5. el detalle que los delató.

Lo nuestro es el **mecanismo dibujado** (ruta, corte, plano y cifras que cuentan) y un **ángulo propio** en cada caso: la pista que los hizo caer y el caso visto desde Colombia y Latinoamérica. Es «historia con mecanismo» (`short-historia.md`) llevado a largo. Lo absurdo es el golpe. La burla es lo que todos daban por seguro. Y el remate irónico es casi siempre el error.

**La referencia** es «Un TÚNEL de 80 metros para ROBAR 165 MILLONES de un Banco Central», del canal Después de esto:
- 516.975 vistas en 42 días (12.370 al día) en un canal de 1.020 suscriptores;
- 507 vistas por suscriptor y 207 veces la mediana del canal (2.500);
- cumple el criterio de Felipe: más de 10.000 vistas en un canal de menos de 10.000.

**Lo que dicen los números:**
- **El caso pesa más que el canal.** El mismo canal sacó otros casos (sellos, D. B. Cooper, Bre-X, Monopoly) con 1.100 a 3.900 vistas. Y el mismo túnel pasó de 500.000 vistas en otros dos canales chicos (sondeo `docs/investigacion/robos-y-estafas-2026-12-08.md`). Por eso se escogen casos con demanda probada, y la diferencia la ponen el ángulo y el mecanismo.
- **El clic lo cargan el título y la miniatura.** Tiene 1.473 «me gusta» (0,28 % de las vistas) y 64 comentarios: el tráfico viene de sugeridos, no de una comunidad.

## 2. El gancho (primeros 5 a 8 s, y el capítulo c0 de 60 a 90 s)

**La referencia** abre con tres golpes de cifra en 6 s: texto grande en mayúsculas con una palabra en rojo, sobre imágenes que cambian cada 2 s. Siguen la fecha y la cifra total, la escena del descubrimiento (la mañana en que abren la bóveda) y el anuncio de lo que vino después. Cierra el gancho una frase redonda a los 2:15, en un video de 33 min.

**Nuestra forma:**
- **Frase 1** (cuadro 0, de 5 a 8 s): tres piezas concretas, y la última es la promesa. Sin preguntas, sin «hoy te cuento», sin nombres propios y sin la fecha.
- **Frases 2 a 4:** fecha, lugar y cifra total, con la escena del descubrimiento (recreación: no contradice lo comprobado).
- **Frases 5 a 7:** por qué parecía imposible y nuestro ángulo en una frase («no los delató una cámara: los delató…»).
- **Última frase del c0:** deja abierta una pregunta que se responde en el capítulo del error (c5).

**Moldes** (son solo la forma; ninguno es un dato):

| Molde | Forma | Ejemplo de forma |
|---|---|---|
| Tres cifras | [cifra + objeto], [cifra + tiempo] y [la promesa] | «Dos sótanos, cuarenta horas y ni una sola alarma.» |
| El lunes | Quién abre, qué encuentra | «El lunes, el primero en llegar abrió la bóveda y vio el piso abierto.» |
| Lo delató | Lo que les costó y lo pequeño que los hundió | «Lo planearon un año entero. Los hundió una factura de veinte dólares.» |
| Imposible | Las capas de seguridad y cómo entraron sin tocarlas | «Tenía diez cerraduras y no abrieron ninguna.» |
| Nadie entró | El botín y la ausencia | «Vaciaron cien bancos y ninguno de ellos pisó una sucursal.» |

**Cuadro 0:** un `titular` con `todo_al_inicio: true`, de 2 o 3 líneas en mayúsculas, con la cifra en color de acento y un dibujo. Es también el primer cuadro del Short del gancho.

## 3. Estructura por tramos

Para 14 min. Con 12 o 16 min, todo se escala un 15 %. Los títulos de capítulo son propios de cada video (de 2 a 5 palabras); los nombres de la tabla son los de cada tramo, no títulos para copiar.

| Tramo | Segundos | Qué pasa | Escenas nuestras | Sonido |
|---|---|---|---|---|
| c0 Gancho | 0-75 | Tres cifras, el descubrimiento, lo imposible, el ángulo y el bucle abierto | `titular` (cuadro 0), `cifra`, `mapa` con marca, `fichas` | `golpe` automático, `tension`, `revelacion` |
| c1 El lugar más seguro | 75-195 | Qué era, qué guardaba y por qué nadie creía posible entrar; el país y la época, y la conexión latinoamericana si la hay. **Pregunta** al espectador | `mapa` (del país a la ciudad), `fichas` (capas de seguridad), `cifra`, `recorte` (foto del edificio de Commons) | `papel`, `pop`, `cifra` |
| c2 La fachada | 195-330 | Quiénes, la tapadera, los meses de preparación y lo que nadie sospechó (la «burla» del formato corto: lo que todos daban por seguro) | `personaje` o `dos-personajes` (por rol), `titular` con calendario, `linea-tiempo` | `pasos`, `papel` |
| c3 El mecanismo | 330-495 | Cómo vencieron la barrera, como concepto (qué hicieron, no cómo repetirlo). **Adivina** y **revela-cifra** (metros, horas, toneladas) | `plano` en `vista` (la ruta) y en `corte` (la profundidad), `mapa` con ruta, `cifra` comparada, `fichas`, `cadena` | `tension`, `cifra`, `revelacion` |
| c4 El golpe | 495-615 | El fin de semana o las horas del golpe, hora a hora; cuánto pesaba o cuánto ocupaba el botín. **Mito o realidad** («¿golpe perfecto?», «¿sin armas?») | `linea-tiempo`, `cifra`, `comparacion` o `fichas` con `resalta` | `latido`, `dinero` |
| c5 El detalle que los delató | 615-765 | Nuestro ángulo: el error, la pista y la investigación. Las condenas, según las sentencias; lo no probado, como acusación. Lo robado frente a lo recuperado | `tablero`, `recorte`, `fichas`, `cifra` (dos cifras) | `error`, `revelacion`, `sello` |
| c6 Lo que cambió | 765-840 | Qué cambió en la seguridad o en la ley, el eco en Colombia y Latinoamérica, un **repaso** en cadena y la **pregunta para comentar** | `cadena` o `linea-tiempo`, `mapa`, `titular` (pregunta final) | `ding` |

**Cada capítulo es un Short.** `shorts.mjs` corta hasta 58 s desde el comienzo de cada capítulo (c0 a c4 dan 5 Shorts). Por eso las primeras frases de cada capítulo (55 s como mucho) son un minirrelato que se entiende solo:
- arrancan con un gancho propio (una cifra o una imagen), nunca con «como vimos» o «entonces»;
- cierran una idea antes del segundo 55.

**Línea roja del mecanismo** (YouTube no permite instrucciones para cometer delitos, y nuestro nicho tampoco):
- **Sí se cuenta:**
  - qué hicieron, a grandes rasgos: un túnel de tantos metros desde una casa alquilada, cortaron la puerta de la bóveda, un correo infectado, la huida por un desagüe;
  - cuánto tardaron y cuánto se llevaron;
  - por qué falló la seguridad, en general: alguien de adentro, una vigilancia que no revisó;
  - y sobre todo, cómo los atraparon y qué cambió.
- **No se cuenta:**
  - medidas, herramientas, materiales o pasos útiles para repetirlo (cómo apuntalar o ventilar, con qué y cómo se corta un blindaje, cómo se burla un sensor concreto);
  - el código o la técnica de un ataque informático;
  - cómo se lava el dinero;
  - el plano real de un edificio que sigue en uso.

  El dibujo es esquemático, nunca un plano de obra.

## 4. Ritmo y medidas

**Referencia** (los primeros 15 min de 33:27):
- 13,5 cortes por minuto (un plano cada 4,4 s, contando los textos que entran);
- 136 palabras por minuto, con música;
- capítulos de 4,5 a 5,5 min y un gancho de 2:15.

**Nosotros:**
- **Escenas:** una nueva cada 4 a 6 s (5 s de media como mucho), es decir, de 150 a 200 escenas en 14 min. Dentro de cada escena, algo entra o se mueve cada 2 a 3 s. En el gancho, una escena cada 2 a 4 s. Nunca dos escenas seguidas con la misma plantilla.
- **Voz:** velocidad 1,0, `pausa` 0,35 y `pausa_capitulo` 3. Con Jose, nuestra voz da de 125 a 136 palabras por minuto (medido en 31 largos terminados), lo mismo que la referencia: no se acelera. **Bruno es más rápido:** 1.704 palabras le dieron 10:52, unas 157 por minuto (medido en `en-tunel-fortaleza`, 2026-12-08). Para pasar de 12 min con Bruno, el guion lleva de 1.900 a 2.000 palabras. Ángel está por medir.
- **Largo:** de 1.650 a 2.000 palabras (de 12:40 a 15:20 min) y como mucho 11.600 caracteres de `texto` (5,8 caracteres por palabra, medido en esos largos). Se cuentan con un comando.
- **Frases:** de 1 a 3 oraciones (de 7 a 11 s), unas 70 a 95 en total. El `c0` dura de 60 a 90 s y le siguen 6 capítulos de 1:45 a 2:45.
- **Cifras:** de 8 a 14 en todo el video, cada una con dos fuentes. Si una cifra se discute, se da el rango o se dice «unos».
- **Efectos:** de 15 a 25 en `sonido.efectos`, cada uno en su palabra.
- **Interacciones:** al menos una de cada tipo (`pregunta`, `adivina`, `mito-realidad`, `revela-cifra`, `repaso` y `comentar`) y una cada 2 o 3 min, con 2 o 3 s de pausa después de la pregunta. Las preguntas tratan del error, de la investigación o de las cifras; **nunca** «¿cómo lo harías tú?».

## 5. Imagen: cómo se traduce a nuestro motor

**Lo que usa la referencia:**
- recreaciones fotorrealistas: el túnel, oficinas, una calle de noche, montones de billetes, personas;
- un mapa satelital con un círculo rojo en la casa y la ruta en rojo hasta el banco;
- planos de papel con una regla, un plano estilizado de manzanas en naranja y azul, y el plano de la bóveda;
- un marco de cámara (REC) sobre caras, un televisor viejo que escribe a máquina el título del capítulo, un reloj y el agujero en el piso;
- texto en mayúsculas con una palabra en rojo.

**Nuestra traducción, con las plantillas que ya existen:**

| Momento | Plantilla | Cómo |
|---|---|---|
| País, ciudad y huida | `mapa` | Sudamérica cabe entera (Fortaleza, Buenos Aires, Valledupar, Montevideo). Rutas con `flecha` o `discontinua` y marcas con [lon, lat]. Solo se encienden Colombia, Panamá, Venezuela, Ecuador y Nicaragua: Brasil y Argentina van con marca y rótulo |
| Botín, metros, horas, toneladas | `cifra` | Una cifra que cuenta o dos comparadas (robado y recuperado) |
| Capas de seguridad, pistas, pruebas | `fichas` | Con los dibujos que hay (`reloj`, `documento`, `moneda`, `balanza`, `calendario`); nunca herramientas en detalle |
| Protagonistas y pruebas | `tablero` | Personajes dibujados por su rol («el negociador», «el de adentro»), recortes de prensa de Commons si los hay e hilo rojo |
| Hora a hora | `linea-tiempo` | Cierre del viernes, entrada, salida y descubrimiento |
| Fecha clave y preguntas | `titular` | Con calendario (del viernes al lunes) o con dibujo |
| Mito o realidad | `fichas` con `resalta` o `comparacion` | `comparacion` es vertical y deja los lados vacíos: mejor `fichas` |
| Repaso | `cadena` | Eslabones: fachada, túnel, botín, error |
| Una persona con nombre | `personaje`, `dos-personajes` | Rasgos genéricos, nunca su cara real |
| El edificio o la ciudad | `recorte` | Foto de Commons con licencia libre, como elemento (Agência Brasil publica con CC BY 3.0 BR: buscar ahí antes que en otro lado) |

**Ya existen (2026-12-08, D-30):**
- **Tema `expediente`:** azul de plano con cuadrícula técnica y cotas, sin estrellas. Las hojas de carpeta crema con sello son para `recorte`, `tablero` y `cita`. Usa tinta blanca, rojo de alarma, amarillo de cinta policial, verde para lo recuperado y el color `ruta` para las rutas. Los títulos van en Bebas Neue, el texto en Archivo y las cifras en Share Tech Mono. Cada video lleva una paleta propia (`fondo` y `brillo` en tonos de azul de plano), distinta de la del anterior.
- **Plantilla `plano`** (campos en `escenas-horizontales.md` §2), siempre esquemática y con la nota «Esquema, no a escala»:
  - **`vista`:** desde arriba, de 2 a 4 lugares con su dibujo y una ruta (`subterranea`, `solida` o `discontinua`) que se dibuja mientras cuenta la cifra, con marcas de alarma o X;
  - **`corte`:** la calle con carros y personas, el subsuelo y el túnel o el tubo que avanza hasta la bóveda, con la profundidad y la cifra.

  Es el diferenciador: el mecanismo de cada caso pasa por al menos un `plano` en c3.

**Propuestas.** No existen: no se fuerzan. Van en orden de prioridad.
1. **Mapa de Europa y del mundo** (`mapa-mundo`) para Amberes, Carbanak y todo caso fuera de las Américas: países que se encienden y puntos que se prenden por decenas («100 bancos en 30 países»).
2. **Plantilla `boveda`:** una pared de cajas de seguridad o de contenedores que se abren con contador («123 cajas», «145 cajas»).
3. **Plantilla `pantalla`:** un monitor con un correo que llega, una cámara de seguridad con REC y hora, o un cajero que entrega billetes a una hora fija (para los robos informáticos y los momentos de cámara).
4. **Ampliaciones:**
   - **`vehiculo`:** tipos `camion` (también `cegonha`, la que lleva carros), `camioneta` y `gomon`.
   - **`mapa`:** `movil: camion`, y los países `brasil`, `argentina` y `uruguay`.
   - **Banderas:** `brasil`, `argentina`, `uruguay`, `belgica` e `italia`.
   - **Dibujos:** `diamante`, `fajo`, `candado`, `llave`, `camara`, `celular`, `huella`, `correo`, `cajero` y `pala`.
5. **`shorts.mjs --capitulos c0,c3,c5`:** que se puedan escoger los capítulos. Hoy toma los cinco primeros, y el del error (c5), que suele ser el mejor Short, se queda fuera.

## 6. Voz, música y sonido

- **Persona:** narrador en tercera persona. El relato va en presente («el lunes abren la bóveda») y el contexto en pretérito simple. Al espectador se le habla de tú, y solo en las interacciones. Español neutro de Latinoamérica: «carro», «celular»; nada de «imaginadlo».
- **Tono:** sobrio y con tensión, con ironía al final y nunca admiración por los ladrones. Nada de «genios» ni «héroes», y «el golpe perfecto» solo para desmentirlo. A los rehenes, las víctimas y los empleados, con respeto.
- **Voz:** dos voces de AI33 que se alternan, decidido por Santiago el 2026-12-08:
  - **Bruno** (`elevenlabs_nJix9y1re0Qh2RbMD5Lf`), suspenso;
  - **Ángel** (`elevenlabs_qMcg3QC5gVYdQWvgdscG`), grave.

  Un video lleva una y el siguiente la otra, empezando por Bruno. La voz se escoge al apartar el tema (la contraria de la del último tema apartado o hecho del encargo) y queda en el campo `voz` del tema en `encargos.json`. Los Shorts de un largo llevan su misma voz. Así se puede medir qué voz retiene más. Se usan sin `modelo_voz` (el de AI33 por defecto) y a velocidad 1,0. Nunca la voz de historia (Jose) ni la de dinero (Nico): D-17.
- **Música:** `robo-suspenso`: un pulso grave tipo reloj con cuerdas bajas, sin melodía. Es la que toma por defecto el tema `expediente` (`animados/sonidos/catalogo.json`).
- **Efectos del catálogo:**

  | Efecto | Dónde va |
  |---|---|
  | `golpe` | El cuadro 0 |
  | `tension` | Antes de cada pregunta y de cada revelación |
  | `revelacion` | El mecanismo y el error |
  | `cifra` | Cada cifra que cuenta |
  | `dinero` | El botín |
  | `papel` | Documentos y facturas |
  | `pasos` | La entrada |
  | `latido` | Las horas del golpe |
  | `error` | La pista que los delata |
  | `sello` | La condena |
  | `ding` | La pregunta final |
  | `alarma` | El descubrimiento del golpe |
  | `cerrojo` | La puerta de la bóveda, una celda |
  | `sirena` | La policía, la captura |
  | `teclado` | Hackeos, correos y transferencias |
  | `obturador` | Una foto de evidencia, una cámara de seguridad |

  Los cinco últimos son propios del canal y se agregaron al catálogo el 2026-12-09. Como todos, suenan cuando la biblioteca está generada (`sonido.mjs --biblioteca`); si falta, el video sale solo con voz.

## 7. Título, miniatura y textos

**Título:**
- La forma: «Así ROBARON» + el lugar más seguro + el país + la cifra.
- Dos o tres palabras en mayúsculas, de 55 a 80 caracteres y, si cabe, el ángulo al final («… y los delató un camión»).
- Variantes que funcionaron (solo la forma): objeto, cifra y ROBAR; «Los [quiénes] que ROBARON [cifra]»; «entraron sin abrir la puerta».
- La cifra va en la moneda del caso y, si ayuda, en dólares, siempre con fuente. Si es una estimación, el video lo dice.
- Antes de cerrarlo, se busca en YouTube: nunca el título exacto de otro canal.

**Miniatura (desde el 2026-12-10, D-36):** los protagonistas dibujados con IA y la plantilla del canal, como en Getaway Kings («sube con la foto de portada buena como ya las estamos sacando»). La de una escena (`miniatura.escena`) queda solo de repuesto.
- **Textos:** `miniatura.texto` de `guion.json` («L1 | L2»): la cifra o el gancho en blanco y 2 o 3 palabras en amarillo, sin repetir el título. Además:
  - `dato`, el lugar y el año («FORTALEZA · 2005»);
  - `sello`, solo si es verdad según las fuentes del guion: «CAPTURADOS» si hubo condenas, «PRÓFUGOS» o «SIN RESOLVER». Sin sello si el caso no está cerrado (Carbanak: un detenido «presunto líder», sin sentencia).
- **El dibujo** (con el conector de Canva, incluido en el plan y sin gasto aparte):
  1. `generate-image` con el molde de abajo y `aspectRatio: SQUARE_1_1`. Devuelve un `jobId`, y `get-generate-image-job` da la vista previa y el `media id`.
  2. `create-design` con `references: [<media id>]`, formato «Instagram Post (Square)» y el brief «A single full-bleed image: only the referenced illustration, filling the entire square page edge to edge. Absolutely no text of any kind: no quotes, no words, no slogans, no titles, no logos, no shapes or decorations added. The page must contain nothing except that one image.».
  3. `export-design` en jpg de 1440x1440 y se baja con curl a `salidas/narrador/<id>/arte-miniatura.jpg` (no va a GitHub).
- **Molde del pedido** (en inglés, con la paleta del tema `expediente`, distinta del atardecer neón de Getaway Kings): «Graphic-novel noir crime cover illustration, not a photo. <quiénes: época, ropa, gesto; "representative people, not real portraits" si no hay retrato conocido> <dónde: el objeto del golpe y el lugar, con el detalle del ángulo>. Deep blueprint-navy night, cold cyan light, one red alarm glow and warm amber highlights on the faces. Bold clean ink outlines, cel shading, saturated colors, slightly exaggerated caricature features, three-quarter view facing left, faces large in frame, subjects in the center-right of the frame. No weapons, no text, no letters, no numbers, no logos, no watermark.»
- **Armarla:** `node animados/herramientas/miniatura-canal.mjs <id> --canal=plano-del-golpe --dato="<LUGAR · AÑO>" [--sello=CAPTURADOS]`. Deja `miniatura-plano.jpg` y la pone en `youtube.json`. Si el video ya está en YouTube (privado o programado), la miniatura se cambia con `publicar.ps1 completar ... -NuevaMiniatura`.
- **Mírala siempre armada antes de subirla:** que el dibujo no traiga texto metido y que el sello no tape caras.
- **Nunca:** foto real ni estilo fotorrealista, armas en la mano, sangre, cintas de luto ni texto dentro del dibujo. Personas poco conocidas, representativas por oficio, época y ropa; famosas, con sus rasgos conocidos.
- **Los primeros (2026-12-10):** Fortaleza (tres excavadores con overol naranja y linterna en el túnel, con sacos de billetes), Valledupar, Banco Río (el bote inflable en el desagüe), Carbanak (el hacker de capucha y el cajero que escupe billetes), Amberes (el ladrón de gafas con los diamantes y el sándwich en la basura) y Loomis Fargo (el guardia sudando al volante, con la playa de México en la ventana). Todos salieron bien al primer intento.

**Textos:**
- **Paquete de YouTube:** `youtube <id>` siguiendo el manual. El manual no tiene familia «robos»: se usa la plantilla de Historia (§10.4) con la pregunta sobre el golpe. La propuesta de familia «Robos» va para el Publicador.
- **La descripción lleva:**
  - que las escenas son recreaciones dibujadas;
  - las fuentes;
  - el aviso educativo.
- **`restriccion_edad`** se revisa en cada video: sin violencia gráfica, `false`.
- **Estafas de inversión o pirámides:** además, «Contenido educativo, no es asesoría financiera.».
- **Shorts:** título propio de 60 caracteres o menos, con la fórmula corta, y el video completo enlazado con «Video relacionado».

## 8. Qué NO se copia de esta referencia

- **Sus frases y su orden.** Ni el gancho de las tres cifras con sus palabras, ni «hay robos que terminan cuando desaparece el dinero…», ni «sin disparar un solo tiro». Tampoco el orden en que suelta los datos (dirección de la casa, empresa de grama, arriendo, vecinos, tierra, túnel, herramientas).
- **Sus títulos de capítulo:** «Una casa cualquiera», «80 m bajo tierra» y «El fin de semana perfecto».
- **Su ángulo:** las consecuencias violentas (secuestros, asesinatos y «el precio del robo»). El nuestro es el rastro y el error. La violencia posterior, si se menciona, va en una frase y sin detalles.
- **Su estética:**
  - las recreaciones fotorrealistas de personas y lugares, y el marco de cámara con REC sobre caras;
  - el televisor viejo que escribe a máquina y el icono de rebobinar;
  - los mapas satelitales;
  - la miniatura con cara en blanco y negro y cinta de luto.
- **Su voz y su español de España, su música, su nombre y las frases de su descripción** («Porque algunas historias…»).
- **Sus etiquetas tal cual.** Se arma una lista propia de 25.

## 9. Antes de darlo por bueno

- [ ] El caso tiene demanda probada (sondeo o referencia) y un ángulo propio que no es el de los videos que ya existen; el título no es el de otro canal.
- [ ] Cada cifra, fecha y nombre tiene dos fuentes; la cifra discutida va como rango o con «unos».
- [ ] Personas reales:
  - los condenados, según las sentencias o la prensa;
  - los acusados no condenados, «acusado» o «según la Fiscalía»;
  - los absueltos, como inocentes;
  - las familias, sin nombre.
- [ ] Ni un paso copiable (§3, línea roja), sin violencia gráfica y sin glorificar.
- [ ] De 1.650 a 2.000 palabras y 11.600 caracteres o menos, contados con un comando; el gancho dura de 60 a 90 s.
- [ ] Las primeras frases de los capítulos c0 a c4 se entienden solas en 55 s (son los Shorts).
- [ ] Hay una interacción de cada tipo, una cada 2 o 3 min, y ninguna pregunta invita a imaginar el delito.
- [ ] Hay una escena nueva cada 4 a 6 s, nada quieto más de 3 s, y de 15 a 25 efectos.
- [ ] La paleta es distinta de la del video anterior del canal.
- [ ] Las capturas están revisadas y una persona escucha el MP4 antes del paquete `youtube <id>`.

## 10. Instrucciones recibidas

| Fecha | De | Instrucción (literal) | Dónde quedó |
|---|---|---|---|
| 2026-12-08 | santiago | «córrelo, empieza a hacer esos videos que ya gustaron pero con nuestro diferenciador y empezamos a crear el canal» | §1, y los temas de `enc-robos-famosos` |
| 2026-12-08 | santiago | «Canal nuevo de robos y estafas reales (P-13; sondeo en docs/investigacion/robos-y-estafas-2026-12-08.md, léelo: trae los videos que explotaron, los canales y la fórmula de título). Largos horizontales de 12 a 16 min, y de cada uno 4 o 5 Shorts. Hacer los casos que ya probaron que gustan (túnel del Banco Central de Fortaleza 2005, Banco Río de Acassuso 2006, Banco de la República de Valledupar 1994, Carbanak, diamantes de Amberes 2003) con nuestro diferenciador: el mecanismo del golpe explicado con mapas, planos y cifras animadas (formato «historia con mecanismo», animados/contenido/short-historia.md, adaptado a largo), un ángulo propio en cada uno (el detalle que los delató, el caso contado desde Colombia y Latinoamérica) y nada copiado de los otros canales. Título con la fórmula que funciona (Así ROBARON + lugar más seguro + país + cifra), con nuestras palabras. Nicho nuevo «robos»: agrégalo a animados/contenido/nichos.json (tienes permiso para ese archivo) con sus límites: contar el caso, nunca enseñar a robar ni dar pasos que se puedan copiar; sin violencia gráfica; personas reales solo con hechos con fuente y lo no probado como acusación; estafas a gente común contadas como prevención, sin consejos financieros. Santiago aprueba producir.» | Cabecera (duración y nicho), §1, §3 (estructura y línea roja), §5 (mapas y planos), §7 (título), §8, `nichos.json` (nicho `robos`) |
| 2026-12-08 | orquestador de /encargo | «esa voz y ese tema son los del canal de historia; el canal nuevo debe verse y sonar distinto (D-17). En la cabecera del formato pon el tema visual existente que mejor sirva […] y, si haría falta uno nuevo (por ejemplo, de planos o expediente), proponlo en §5. La voz déjala como pregunta para Santiago en la ficha.» | Cabecera (`tema_visual`, `voz`), §5 (tema `expediente`), §6 |
| 2026-12-08 | santiago | «combinen bruno y angel, en algunos videos bruno y en otros angel» | Cabecera (`voz`), §6 (alternancia y campo `voz` de cada tema) |
| 2026-12-10 | santiago | «no me preguntes, solo empieza a subir lo que creas que claramente quede bien, súbelo con la foto de portada buena como ya las estamos sacando, y solo sube y sube videos nuevos» (D-36) | §7: miniatura con los protagonistas dibujados (Canva) y la plantilla `canal.html?canal=plano-del-golpe`, armada con `miniatura-canal.mjs`. Se cambiaron las de los 6 largos hechos (5 ya programados, con `completar -NuevaMiniatura`) |
