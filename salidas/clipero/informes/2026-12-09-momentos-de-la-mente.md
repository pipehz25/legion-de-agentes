# Momentos de la Mente: clips de «Si no tienes amigos…» (encargo del 9 de diciembre de 2026)

## Resumen

Encargo directo del usuario, fuera del ciclo de `/legion` y sin oportunidades de los cazadores. Fuente: [Si NO TIENES AMIGOS, Podrías Tener Estos 5 Rasgos de Personalidad](https://www.youtube.com/watch?v=kdDmnBEDlp0), del canal propio Momentos de la Mente, de 15:27.

- **Lectura:** la transcripción entera (82 líneas de subtítulos de YouTube).
- **Resultado:** **21 clips** verticales de 23 a 48 s (12 min 14 s en total), con gancho, subtítulos quemados, portada y ficha.
- **Revisión de cada clip:** la imagen de cuatro cuadros, más el principio y el final comprobados con whisper y con detección de silencios.
- **Derechos y línea:** `propio`, línea `psicologia`.
- **Ningún clip pasa de 60 s.**
- **Lo que no se tocó:**
  - `salidas/clipero/clips.json` y `datos/clipero/estado.json` (el ciclo de `/legion` no verá este video como fuente suya);
  - `curiosismo/`, `salidas/para-subir/` y `%USERPROFILE%\.legion`.

Los clips están ordenados en [momentos-de-la-mente/01-sin-amigos-rasgos/](../../../momentos-de-la-mente/01-sin-amigos-rasgos/indice.md), con enlaces duros numerados por puntaje. Las entradas con el esquema del contrato están en `momentos-de-la-mente/clips.json`. El índice general es [momentos-de-la-mente/indice.md](../../../momentos-de-la-mente/indice.md).

El video tiene 5 rasgos, y no salió un clip por rasgo sino de 3 a 4 por rasgo, más el arranque y el cierre. Es un guion escrito para narrar, con frases cerradas y pausas limpias entre ellas, y casi cada párrafo se sostiene solo. Lo que se dejó fuera son presentaciones («El segundo rasgo es…»), frases puente, la llamada a la acción y una idea repetida.

## Criterio

- **Inicio con gancho y sin contexto previo.** Cada clip empieza en una frase que se entiende sola: una escena («Imagina que…»), una tesis («Muchas amistades no terminan…») o un retrato («Hay personas que…»). No empieza ninguno con «El segundo rasgo», «Y además», «Sin embargo» ni «Esto también». En tres casos se quitó la muletilla que precedía a la frase porque había una pausa clara entre las dos y whisper confirma que el clip entra limpio:
  - «Además,» en 03-soledad-elegida;
  - «Y recuerda,» en 15-tu-valor;
  - «También existe otro riesgo,» en 17-leer-mal-intenciones (este clip entra en la frase siguiente).
- **Final con la idea cerrada.** Todos terminan en la conclusión o el remate del bloque («Tu silencio», «…perderte la experiencia», «…la diferencia puede ser mucho más importante de lo que imaginas»), nunca en una frase que anuncia lo siguiente.
- **Duración.** De 23 a 48 s, con una media de 35 s. Cuando un bloque pasaba de 55 s se partió en dos clips que se sostienen solos, en vez de estirar uno. El primer bloque del rasgo 1 (escena, nombre del fenómeno y paradoja) son los clips 04 y 12; el del rasgo 4 (escenario y consejo), el 16 y el 18. Los cortes de cada clip están en su ficha.
- **Comprobación del principio y el final.** Después de cortar cada clip, su audio se pasó por dos comprobaciones:
  - **Whisper** (modelo small, en local) confirma que la primera y la última palabra están completas.
  - **silencedetect** (a -38 dB) mide el aire: queda de 0,13 a 0,23 s de silencio antes de la primera palabra y de 0,21 a 0,64 s después de la última.
- **Sin solapes.** Ningún clip comparte segundos con otro. Cuando dos momentos decían lo mismo, se quedó el mejor (ver los descartes).
- **Formato.** 1080x1920 desde una fuente de 1920x1080, con `-Modo desenfoque`: el video completo centrado sobre el mismo fondo desenfocado, el gancho arriba y los subtítulos grandes en mayúsculas.
  - El encargo pedía «marco, como en los clips de CurioSismo», pero CurioSismo usó `desenfoque` (consta en su `meta.json`).
  - En `clipero.ps1`, `marco` escala la fuente a 1350 px de alto y recorta los lados a 1080 px: en un video 16:9 se pierde más de la mitad de la ilustración.
  - `desenfoque` es el modo que conserva el cuadro completo.
- **Puntaje** según `metodologia.md` §3, desglosado en cada ficha:
  - **Relevancia:** la fuente tenía 1.611 vistas a los 5 días en un canal de 26 suscriptores, y el ángulo tiene una demanda probada. En una búsqueda de YouTube del 2026-12-09 salen videos del mismo ángulo con 763.729, 679.440, 509.259, 329.908 y 201.288 vistas.
  - **Frescura:** se descuenta porque ese ángulo está muy explotado.
  - **Selección:** no hay gráfico de repetición ni comentarios con minutos (0 comentarios), así que la selección es editorial.

## Clips producidos

| # | Clip y ficha | Tipo | Puntaje | Duración | Tramo del original | Derechos |
|---|---|---|---:|---:|---|---|
| 01 | [2026-12-09-mdlm-amistades-terminan-lento](../clips/2026-12-09-mdlm-amistades-terminan-lento/ficha.md) | frase | 85 | 40,5 s | 11:23.9–12:04.3 | propio |
| 02 | [2026-12-09-mdlm-lo-que-te-protege](../clips/2026-12-09-mdlm-lo-que-te-protege/ficha.md) | frase | 83 | 33,7 s | 13:08.0–13:41.6 | propio |
| 03 | [2026-12-09-mdlm-soledad-elegida](../clips/2026-12-09-mdlm-soledad-elegida/ficha.md) | frase | 83 | 38,2 s | 12:29.7–13:07.8 | propio |
| 04 | [2026-12-09-mdlm-repasar-conversaciones](../clips/2026-12-09-mdlm-repasar-conversaciones/ficha.md) | revelacion | 82 | 41,3 s | 1:24.5–2:05.7 | propio |
| 05 | [2026-12-09-mdlm-mensaje-sin-responder](../clips/2026-12-09-mdlm-mensaje-sin-responder/ficha.md) | historia | 82 | 31,3 s | 10:13.2–10:44.4 | propio |
| 06 | [2026-12-09-mdlm-sienten-mas-de-lo-que-muestran](../clips/2026-12-09-mdlm-sienten-mas-de-lo-que-muestran/ficha.md) | emotivo | 81 | 27,9 s | 9:45.2–10:13.0 | propio |
| 07 | [2026-12-09-mdlm-siempre-estoy-bien](../clips/2026-12-09-mdlm-siempre-estoy-bien/ficha.md) | frase | 80 | 43,7 s | 6:54.9–7:38.5 | propio |
| 08 | [2026-12-09-mdlm-conversar-agota](../clips/2026-12-09-mdlm-conversar-agota/ficha.md) | revelacion | 79 | 25,2 s | 2:57.5–3:22.7 | propio |
| 09 | [2026-12-09-mdlm-fortalezas-que-alejan](../clips/2026-12-09-mdlm-fortalezas-que-alejan/ficha.md) | revelacion | 78 | 35,0 s | 0:27.2–1:02.1 | propio |
| 10 | [2026-12-09-mdlm-ya-lo-saben](../clips/2026-12-09-mdlm-ya-lo-saben/ficha.md) | revelacion | 78 | 36,9 s | 10:47.0–11:23.8 | propio |
| 11 | [2026-12-09-mdlm-conversaciones-superficiales](../clips/2026-12-09-mdlm-conversaciones-superficiales/ficha.md) | revelacion | 77 | 48,0 s | 3:27.1–4:15.1 | propio |
| 12 | [2026-12-09-mdlm-controlar-impresion](../clips/2026-12-09-mdlm-controlar-impresion/ficha.md) | frase | 77 | 34,7 s | 2:19.3–2:54.0 | propio |
| 13 | [2026-12-09-mdlm-resolverlo-todo-solo](../clips/2026-12-09-mdlm-resolverlo-todo-solo/ficha.md) | revelacion | 76 | 36,9 s | 5:30.0–6:06.9 | propio |
| 14 | [2026-12-09-mdlm-no-ser-extrovertido](../clips/2026-12-09-mdlm-no-ser-extrovertido/ficha.md) | consejo | 75 | 28,7 s | 13:45.9–14:14.5 | propio |
| 15 | [2026-12-09-mdlm-tu-valor](../clips/2026-12-09-mdlm-tu-valor/ficha.md) | emotivo | 74 | 23,2 s | 15:03.8–15:27.0 | propio |
| 16 | [2026-12-09-mdlm-opinion-distinta](../clips/2026-12-09-mdlm-opinion-distinta/ficha.md) | consejo | 73 | 29,7 s | 8:30.4–9:00.0 | propio |
| 17 | [2026-12-09-mdlm-leer-mal-intenciones](../clips/2026-12-09-mdlm-leer-mal-intenciones/ficha.md) | consejo | 72 | 38,4 s | 4:42.2–5:20.6 | propio |
| 18 | [2026-12-09-mdlm-no-fingir-acuerdo](../clips/2026-12-09-mdlm-no-fingir-acuerdo/ficha.md) | consejo | 71 | 35,9 s | 9:00.1–9:36.0 | propio |
| 19 | [2026-12-09-mdlm-no-cambia-de-opinion](../clips/2026-12-09-mdlm-no-cambia-de-opinion/ficha.md) | revelacion | 70 | 42,5 s | 7:42.6–8:25.0 | propio |
| 20 | [2026-12-09-mdlm-semanas-sin-mensaje](../clips/2026-12-09-mdlm-semanas-sin-mensaje/ficha.md) | emotivo | 69 | 24,6 s | 0:00.1–0:24.6 | propio |
| 21 | [2026-12-09-mdlm-amistades-profundas](../clips/2026-12-09-mdlm-amistades-profundas/ficha.md) | revelacion | 68 | 37,2 s | 6:07.1–6:44.2 | propio |

## Antes de publicar

- **09-fortalezas-que-alejan:** la ilustración del original escribe «SINSERIDAD» (sic) en una medalla y en un cartel, entre el segundo 24 y el 31 del clip. No se puede corregir sin tocar la imagen. Hay que decidir si se publica así: `manual-youtube.md` §6.5 pide revisar el texto de los collages.
- **21-amistades-profundas:** escuchar el nombre. La voz lo pronuncia de forma aproximada (whisper oye «Jan-Philippe Lorenzo») y el subtítulo escribe el del autor real, «Laurenceau». El estudio existe y el clip lo resume bien: Laurenceau, Barrett y Pietromonaco (1998), *Journal of Personality and Social Psychology* 74(5), 1238-1251 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/9599440/)).
- **11-conversaciones-superficiales y 20-semanas-sin-mensaje:** el subtítulo corrige una palabra que solo comprobó whisper («conversaciones», que faltaba; «un amigo», no «una amigo»). Conviene una escucha rápida. Las correcciones de 06 («de ellas») y 19 («Exige») las confirma además el subtítulo que el video original lleva incrustado.
- **04-repasar-conversaciones:** el término «rumiación posterior al evento» es real (*post-event processing*), pero los títulos no deben decir «tienes ansiedad social».
- **18 y 19:** llegan a la misma conclusión (la amistad no exige pensar igual): mejor no publicarlos seguidos.
- **Estética:** los clips solo usan las ilustraciones del propio video. El gancho va en la caja negra de siempre del Clipero, no con la identidad del canal: el manual dice que esos matices de Momentos de la Mente están sin recuperar (§2.1 C).
- **Revisión visual:** son cuatro cuadros por clip. No se leyeron todos los textos de las ilustraciones; conviene ver cada clip entero antes de subirlo.

## Momentos propuestos sin cortar

| Tramo | Momento | Puntaje | Motivo |
|---|---|---:|---|
| 4:15.4–4:35.0 | «Las personas no suelen revelar inmediatamente sus inseguridades… La confianza necesita tiempo, pero si interpretas cualquier conversación ligera como una pérdida de tiempo, podrías estar cerrando la puerta antes de descubrir quién se encuentra realmente detrás de ella» | 66 | Se sostiene solo y la frase final es buena, pero repite la idea del final del clip 11 (hablar del clima es la manera de empezar a conocernos) y del 17 (vínculos que necesitan tiempo). Es la primera opción si se quiere uno más. |

## Momentos descartados

- **0:24.6–0:27.2**, «Pero hay algo que pocas veces se dice»: solo anticipa. El clip 20 termina antes y el 09 empieza después.
- **1:02.1–1:24.5**, «Hoy descubrirás cinco rasgos…», «Y presta especial atención al último…» y «El primer rasgo es…»: presentan el video y remiten a la lista.
- **2:05.7–2:19.3**, «Una revisión sistemática publicada en 2024 encontró una asociación… con los síntomas de ansiedad social» (≈62). Añadirlo al clip 04 lo llevaba a 53 s y lo cerraba con un término clínico. Además, no se contrastó la revisión. El clip 04 termina en el nombre del fenómeno, que es su remate.
- **2:54.0–2:57.5**, «Algo semejante puede ocurrir con tus relaciones»: frase puente, remite a la metáfora.
- **3:22.7–3:27.1, 5:20.6–5:30.0, 7:38.5–7:42.6 y 9:36.0–9:45.2**: presentaciones de cada rasgo («El segundo rasgo es…», «El tercer rasgo… Este es uno de los más difíciles de reconocer…», «El cuarto rasgo…», «Y ahora llegamos al quinto rasgo…»).
- **4:35.0–4:42.2**, «También existe otro riesgo, creer que puedes identificar con absoluta precisión las intenciones de los demás»: empieza con un conector. El clip 17 entra directamente en el primer ejemplo.
- **6:44.2–6:54.9**, «Sin embargo, cuando alguien se acostumbra a resolverlo todo individualmente…»: empieza con «Sin embargo» y llevaba el clip 07 a 54 s. El gancho de arriba ya dice de quién se habla.
- **8:25.0–8:30.4**, «Y aquí es donde la independencia de pensamiento puede convertirse en rigidez»: frase puente. Como final del clip 19, lo cerraba con un anuncio.
- **10:44.4–10:47.0**, «Esto también sucede con las emociones»: frase puente.
- **12:04.3–12:29.7**, «Ahora bien… No tener amigos no significa necesariamente que tengas estos cinco rasgos. La ausencia de amistades también puede estar relacionada con cambios de ciudad…» (≈60): la aclaración vale, pero remite a «estos cinco rasgos» y no tiene gancho. Se usa como nota de alcance en la descripción de todas las fichas.
- **13:41.6–13:45.9**, «Pero comprender estos patrones también te ofrece una oportunidad»: remite al video.
- **14:14.5–15:03.8**, preguntas al público, «Cuéntanos en los comentarios» y suscripción: llamada a la acción. Las preguntas repiten el clip 02.

## Fuentes analizadas

| Fuente | Canal | Publicado | Duración | Vistas al analizar | Líneas leídas | Clips |
|---|---|---|---:|---:|---:|---:|
| [Si NO TIENES AMIGOS, Podrías Tener Estos 5 Rasgos de Personalidad](https://www.youtube.com/watch?v=kdDmnBEDlp0) | Momentos de la Mente (26 suscriptores) | 2026-12-04 | 15:27 | 1.611 | 82 | 21 |

- **Subtítulos:** los de la plataforma, en español, con buena puntuación.
- **Señales del público:** sin picos de repetición, sin capítulos y sin comentarios.
- **Búsquedas:** una de YouTube («personas sin amigos rasgos de personalidad psicologia») para medir la demanda y la saturación del ángulo, y una web para contrastar el estudio de 1998.

## Problemas

- **El corte alargaba el final hasta la frase siguiente.** `clipero.ps1 cortar` extiende el final a 0,7 s después del inicio de la última palabra que empieza antes de `Fin` + 0,5 s.
  - **Efecto:** con las pausas de esta narración (unos 0,6 s), el primer corte del clip 01 quedó con 0,00 s de aire al final, y en otros habría entrado la primera sílaba de la frase siguiente.
  - **Solución, sin tocar el script:** cada clip usa su propio archivo de palabras (`palabras-rev-NN.json`, en `datos/clipero/fuentes/kdDmnBEDlp0/`), con solo las palabras del tramo. Los textos y los tiempos son los mismos de `palabras-rev.json`.
  - **Pendiente:** conviene que Santiago revise esa regla, por ejemplo para que se detenga antes de la primera palabra siguiente.
- **Subtítulos de YouTube con palabras desordenadas o que faltaban.** Se corrigieron solo el orden y la ortografía, sin tocar los tiempos:
  - «de una amigo» → «de un amigo»;
  - «a sus logros en silencio, celebrar» → «a celebrar sus logros en silencio»;
  - «llegar reconstruir a» → «llegar a reconstruir»;
  - «la Algo experiencia» → «la experiencia»;
  - «no todas las superficiales» → «no todas las conversaciones superficiales»;
  - «alguien a que ha aprendido a prácticamente todo resolver» → «a alguien que ha aprendido a resolver prácticamente todo»;
  - «Laranzou» → «Laurenceau»;
  - «frente la a» → «frente a la»;
  - «encontrar suficientes espacios» → «Exige encontrar…»;
  - «idéntico a También nosotros» → «idéntico a nosotros. También»;
  - «Pero fuera de otras personas» → «Pero fuera de ellas, otras personas».

  Las palabras que faltaban se añadieron solo cuando whisper las oía en el audio del propio clip.
- **Whisper también se equivoca** («Usa algunas» por «Quizá algunas», «puedes surgir» por «puede surgir», el nombre del investigador). Se usó para comprobar los bordes y las palabras dudosas, nunca como fuente de los subtítulos.
- **Recortes repetidos:** 27 cortes para 21 clips.
  - 06, 11, 19 y 20: para meter la palabra corregida.
  - 18: para dejar más aire al final (de 0,18 s a 0,28 s).
  - 01-amistades-terminan-lento: el primero se hizo antes de cambiar el método de los finales.

  Todos los cortes salieron a la primera, uno a la vez y en primer plano. Ninguno falló ni quedó esperando el candado de forma apreciable, aunque el render del Narrador seguía corriendo.
- **Archivos auxiliares:** quedan `datos/clipero/busquedas/2026-12-09_235019.jsonl` (sin versionar) y la caché de la fuente en `datos/clipero/fuentes/kdDmnBEDlp0/` (ignorada por Git). Ninguno registra la fuente en `estado.json`.

## Próximo paso

1. Ver los 21 clips enteros y resolver los avisos de «Antes de publicar», sobre todo el cartel «SINSERIDAD» del clip 09 y el nombre del clip 21.
2. Decidir dónde se publican. No están en `salidas/clipero/clips.json`, porque el Publicador las mandaría a `urbano` o `risas`. Si se suben a YouTube, se sigue `manual-youtube.md`: privado primero, `canal_id` confirmado, 25 etiquetas y aviso educativo.
3. Orden sugerido, sin dos clips del mismo rasgo seguidos: 01 → 04 → 03 → 07 → 05 → 11 → 02 → 08 → 06 → 13 → 09 → 16 → 10 → 12 → 14 → 17 → 19 → 15 → 21 → 20 → 18.
