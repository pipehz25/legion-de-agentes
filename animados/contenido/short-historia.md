# Short «historia con mecanismo» (D-25)

Formato de Short vertical para historia (D-25) y para historia económica (dinero, D-26; lo propio de esa línea está en §7): **una historia corta con un mecanismo real escondido**. Alguien hace algo que parece absurdo, los demás se burlan, la cosa escala y al final se descubre que sabía algo que los otros no: una ley de la física, un truco de ingeniería, una trampa de incentivos, una regla del juego. La idea viene del análisis del formato de la «Fábrica de YouTube» de Skilio (revisada el 2026-12-02); las reglas están reescritas para nuestro motor y nuestras líneas, y no se copia nada de ningún canal.

En el guion: `"formato": "historia con mecanismo"`. Con eso, `sonido.mjs` le pone la música `curiosidad-ligera` (salvo que el guion pida otra).

## 1. La historia sirve si tiene las cuatro cosas

1. **Un acto que parece absurdo y se puede dibujar**: un objeto, una acción y una cifra concreta.
2. **Alguien que se ríe o se enfada** (el jefe, el capitán, los vecinos, la corte) y hace lo «sensato»; durante un rato parece que gana.
3. **Un mecanismo real** que lo explica y que se entiende con una comparación de la casa (la sopa que se enfría al soplar, el columpio, el celular que se cae de la mesa).
4. **Un remate con ironía**: el mecanismo actúa al final, casi siempre sobre el que se reía.

Si falta una, se busca otra historia del mismo tema. No sirven la explicación sin personaje ni conflicto, ni la historia triste sin mecanismo, ni lo que dura menos de 45 s.

## 2. El gancho: la primera frase

Una frase de 8 a 16 palabras con un hecho paradójico, dicha sin preparación desde el cuadro 0. Moldes, de mejor a peor (los ejemplos son solo la forma, no hechos):

| Molde | Forma | Ejemplo de forma |
|---|---|---|
| **Él hizo** (el mejor) | «Él» o un rol sin nombre + verbo en pasado + objeto + detalle que lo vuelve absurdo | «Le cobró al rey por un barco que nunca existió.» |
| **Es prohibido, pero** | Una prohibición y su contradicción a la vista | «Estaba prohibido imprimir libros, y había una imprenta en la casa del virrey.» |
| **Hicieron** | Un grupo hace algo raro a alguien o a algo | «Enterraron el oro de la ciudad en mitad de la plaza, a la vista de todos.» |
| **Un oficio hizo** | «Un herrero», «un contador», «un monje» + acto con consecuencias | «Un contador descubrió el fraude contando cuántas cifras empezaban por uno.» |
| **Si tú** | «Si haces X, pasa Y», con Y inesperado | «Si mojas una cuerda de cáñamo, levanta más peso que seca.» |

Prohibido en el gancho: preguntas («¿Sabías que…?»), «hoy te cuento», nombres propios que haya que conocer y fechas al principio. Lo que promete se cumple antes del final.

## 3. La estructura (para 55 a 59 s)

| Tramo | Segundos | Qué pasa | Escenas que sirven | Sonido (`sonido.efectos`) |
|---|---|---|---|---|
| Gancho | 0 a 4 | El acto absurdo | `titulo-pregunta` (está desde el cuadro 0: es la portada) o `personaje-accion` | Golpe automático en el cuadro 0 |
| Situación | 4 a 12 | Quién, dónde y qué se juega, con detalles concretos; abre con «Resulta que» o «Verás,» | `personaje`, `mapa-ruta`, `contador-fecha` | `pasos`, `papel` |
| La burla | 12 a 20 | Alguien se ríe o le grita, con **una frase dicha en personaje** | `personaje-accion` con `bocadillo` (el que se burla) | `risas` en la palabra de la burla |
| Escalada | 20 a 40 | De 3 a 5 golpes, cada uno más grande; el rival hace lo sensato y va ganando | `dato-grande` (con `contar`), `linea-tiempo-v`, `comparacion` | `cifra`, `dinero`, `explosion`… en su palabra |
| La pregunta | 38 a 44 | Un solo hueco: «¿Y entonces?», «¿Cómo es posible?» | `titulo-golpe` con la pregunta | `tension` justo antes |
| El mecanismo | 44 a 56 | La explicación real, con la comparación de la casa | `lupa`, `comparacion`, `lista-pasos` | `revelacion` en la palabra clave |
| Remate | 56 a 59,5 | La consecuencia irónica, corta, y se acaba | `cierre-respuesta` | `golpe` o `ding` en la última palabra |

Dos modos: **historia** (tercera persona, presente; el gancho en pasado) e **imagina** («Imagina que eres el tesorero de…», segunda persona; sirve para leyes raras).

## 4. Cómo se escribe

- **Hablado.** Frases que se dicen de un tirón, una idea por frase, sin subordinadas que obliguen a volver atrás. Español neutro de Latinoamérica: «ustedes», «celular», «el tipo», «resulta que».
- **Presente** para contar; pretérito simple, nunca el compuesto.
- **Concreto.** «82 agujeros», «un traje blanco», «15 minutos»: de una a tres cifras por video, todas con fuente.
- **Pocos nombres.** «Él», «su jefe», «el capitán». Un nombre propio solo si es la gracia o si el video es de esa persona.
- **La burla, en personaje.** Dos o tres frases cortas dichas por alguien de la historia; es donde va el chiste. **Nunca se le inventa una cita a una persona real con nombre**: la burla la dice un personaje genérico («un oficial», «los vecinos») y suena verosímil, o es una cita comprobada.
- **Uno o dos chistes de exageración**, y nunca se explica el remate ni se describe lo que ya se ve.
- **Verdad.** El hecho central, las cifras y el mecanismo, en dos fuentes (`fuentes`). Lo dramatizado (quién se ríe, la escena) puede ser recreación, pero no contradice lo comprobado y no se presenta como dato histórico.

## 5. Medidas

- **Voz rápida y sin huecos**, como pide el formato: en el guion, `"ajustes_voz": { "speed": 1.1 }` con ElevenLabs (acepta de 0,7 a 1,2) o `"velocidad": 1.1` con AI33 (`ajustes_voz` no le llega), y `"pausa": 0.12` (segundos entre frases; por defecto 0,22). Nuestra voz a velocidad normal va a unas 2,6 palabras por segundo (medido en hi-policarpa-s1 y hi-boyaca); así sube a unas 2,9.
- **De 155 a 170 palabras** (como máximo 1.000 caracteres de `texto`), contadas con un comando. Eso da de 54 a 59 s.
- **Tope de 59,5 s** (Shorts de 60 s como máximo, D-22). Después de generar la voz se mira `duracion` en `tiempos.json`: si pasa de 59,5 s, se quitan palabras y se vuelve a generar solo lo que cambió (`voz.mjs` cobra solo las frases nuevas).
- **De 10 a 14 escenas**, de 3 a 6 s cada una, y `cortes` dentro de las frases largas: una imagen nueva cada 2 a 4 s. Nada quieto más de 3 s.
- **De 6 a 12 efectos en `sonido.efectos`**, cada uno en la palabra de lo que pasa; con los barridos automáticos de cada cambio de escena quedan de 15 a 25. Los ids están en `node animados/herramientas/sonido.mjs --catalogo`.
- El video **acaba en la última palabra** más el respiro del cierre (2 s).

## 6. Antes de darlo por bueno

- [ ] El gancho es una frase, se entiende sin contexto y se ve en el cuadro 0.
- [ ] Hay burla, escalada, pregunta, mecanismo con comparación de la casa y remate.
- [ ] Cada cifra y el hecho central tienen fuente; ninguna cita inventada a una persona real.
- [ ] De 155 a 170 palabras, con la voz a 1,1 y pausas de 0,12 s, y como máximo 59,5 s.
- [ ] De 10 a 14 escenas, sin nada quieto más de 3 s; `sonido.efectos` con 6 a 12 efectos en su palabra.
- [ ] Capturas revisadas y, al final, el MP4 escuchado una vez por una persona antes de publicar.

## 7. Historia económica (dinero, D-26)

El mismo formato, con lo propio de la línea de Felipe:

- **El mecanismo es económico:** un incentivo, un precio, el crédito, la escasez, un monopolio, el efecto red o un modelo de negocio (regalar una cosa para vender otra). La comparación de la casa sale de la plata de todos los días: la tienda que fía, la rifa del barrio, el que revende boletas, la vaca y la leche.
- **Personajes:** «el dueño», «el banquero», «los accionistas», «la competencia». Se puede nombrar la empresa cuando el video es de ella, pero no se dibujan logos ni marcas (D-19): un frasco, una llanta o un billete genéricos.
- **Límites del nicho** (`nichos.json`): nunca consejos de inversión, promesas de rentabilidad ni criptomonedas para ganar, y los textos llevan «Contenido educativo, no es asesoría financiera.».
- **Producción:** tema visual `mercado` con paleta propia por Short, voz AI33 «Nico» (D-21) con `"velocidad": 1.1` y la música del formato (`curiosidad-ligera`).
- **Historias para empezar** (son pistas, no hechos: cada una se verifica con dos fuentes y se descarta si no tiene las cuatro cosas de §1): una fábrica de llantas que publica una guía de restaurantes; un fabricante de carros que dobla el sueldo de sus obreros; los derechos para embotellar una gaseosa vendidos por un dólar; un videoclub que se ríe de la oferta de una empresa que alquilaba por correo; la máquina de afeitar casi regalada para vender las cuchillas.
