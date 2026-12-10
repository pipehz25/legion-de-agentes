# FICHA MAESTRA — D. B. Cooper, Northwest Orient Flight 305 (EE. UU., 1971)

## Identificación
- Content ID: en-gk-db-cooper
- Canal / Channel ID: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Proyecto / Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: Largo (horizontal 1920x1080), inglés (EE. UU.), voz AI33 maven (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`), paleta Neon magenta (`#160822` / `#3d1446`)
- Fecha de creación: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- El secuestro del vuelo 305 de Northwest Orient (Portland a Seattle, 24 de noviembre de 1971): un pasajero con un boleto a nombre de «Dan Cooper», la nota con la amenaza de bomba, US$200,000 en billetes de 20 y cuatro paracaídas a cambio de los 36 pasajeros, el rumbo a Ciudad de México, el salto por la escalera de cola poco después de las 8 p. m., la búsqueda en el suroeste de Washington, más de 800 sospechosos en cinco años, la acusación a «John Doe» en 1976, los US$5,800 que encontró un niño en Tena Bar en 1980, la «Cooper vane» y el fin de la investigación activa en julio de 2016. Veredicto UNSOLVED (nunca BUSTED ni ESCAPED: no se sabe si sobrevivió).
- Se cuenta qué pasó y qué encontraron, nunca cómo repetirlo: la amenaza de bomba va solo como hecho, sin artefacto, sin técnica de salto ni cómo abrir la escalera. No se nombra a ningún sospechoso ni a la tripulación. Sin muertes ni violencia.
- Título: `The FBI Hunted Him for 45 YEARS — How D. B. Cooper Vanished From a Jet With $200,000` (84 caracteres, sin «GTA», sin «killed» ni «shot»).
- Descripción: campo `texto` de `youtube.json` (4.261 caracteres; el aviso va una sola vez, antes de los hashtags).
- Guion: `animados/propios/en-gk-db-cooper/guion.json` (ya con el título nuevo, la descripción y las fuentes revisadas; las frases y las escenas no se tocaron).

## SEO
- Keyword principal: db cooper
- Secundarias: d.b. cooper, dan cooper, northwest orient flight 305, db cooper mystery, unsolved hijacking, tena bar, cooper vane, real life heist
- Hashtags: #truecrime #heist #dbcooper
- 25 etiquetas, 440 caracteres según `revisar`; sin nombres de sospechosos y sin «GTA»
- Categoría: Educación (27); el config del espacio gta pone 20, que es la del gameplay
- Capítulos reales (de `meta.json`): 00:00 Introduction · 01:10 The Flight · 02:51 The Name · 04:05 The Back Door · 05:14 The Jump · 06:38 The Hunt · 07:55 The Riverbank (todos de más de 10 s)

## Archivos
- MP4: `db-cooper-hijacking-flight-305-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-db-cooper/en-gk-db-cooper.mp4`)
- SHA-256: `e53a3190dcea70603cdba4ad611a386b237dba107e455b0a93aa3e7223c8abd9`
- Duración: 615,3 s (10:15), 1920x1080, -14 LUFS
- Miniatura: `db-cooper-hijacking-flight-305-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, que hace el orquestador con la plantilla del canal y el dibujo del protagonista). Todavía no existe.
- Subtítulos: `en-gk-db-cooper.srt`

## Derechos y compliance
- Fuentes: HistoryLink, UPI, TIME, Archivos Nacionales (Seattle), NPR, KOMO, Mental Floss, Offbeat Oregon, AeroCorner, History.com, The Mountain News y Wikipedia solo como apoyo. Están en `fuentes.md` y en la descripción, con los datos de pantalla revisados escena por escena. Las páginas del FBI dan 403 a WebFetch: lo que dicen se confirmó en las fuentes que las citan y no van en la descripción.
- Licencias: una foto de Commons de dominio público (`creditos-imagenes.md`), acreditada en la descripción; mapas de Natural Earth (dominio público); música y efectos propios (`robo-suspenso`); voz sintética (AI33).
- Audiencia: no es para niños (`para_ninos: false`).
- IA realista: `false`. Las escenas están dibujadas con código y la única foto es real, de archivo, y lleva su pie («not the hijacked jet»). La voz sintética sola no obliga (manual §13.8), y la miniatura es un dibujo, no una foto. La descripción aclara que las escenas son recreaciones dibujadas y que no hay imágenes de juego.
- Promoción pagada: no.
- Restricción de edad: `false`. No hay muertes, heridos, armas ni violencia; la amenaza de bomba se dice como hecho, en una frase.
- Personas reales: solo se nombra a Brian Ingram, el niño del hallazgo (lo nombran HistoryLink y Wikipedia), y al «John Doe» de la acusación. Ningún sospechoso tiene nombre ni retrato.
- Contenido 100 % propio; sin gameplay.

## Decisiones y su porqué
- **Título nuevo:** el del guion («He Jumped Out of a Jet With $200,000 — and the FBI Never Found Him») tenía los datos bien, pero era casi igual a un video que ya está en YouTube: «He Jumped Out of a Plane With $200,000 and Was Never Found (D.B. Cooper)». El nuevo cambia la estructura, conserva la tensión (45 años de búsqueda, $200,000, un jet) y suma el nombre del caso, que es lo que se busca. «45 YEARS»: UPI, TIME e HistoryLink. Se cambió también en `meta.json`, `publicacion.txt`, `descripcion.txt`, `guion.json`, `encargos.json`, `salidas/narrador/videos.json` y la tabla del formato §7, antes de cortar los Shorts.
- **La descripción no dice** «the biggest manhunt of its time» (sin fuente: NPR dice «one of the biggest»), «the first clue» (en 1978 ya había aparecido la placa de una escalera de 727), que el FBI corrigió el nombre al día siguiente ni lo de la retroexcavadora (una sola fuente cada uno).
- **La descripción no lleva citas:** la paráfrasis de c6-longest no aparece como frase literal del FBI.
- **Fuentes de la descripción:** solo las páginas abiertas el 2026-12-10, más History.com, que ya estaba en el guion y cuyo dato se confirmó con el buscador. Las del FBI (403) quedan en `fuentes.md`.
- **Pregunta para comentar** de caso sin resolver: qué pista habría seguido primero el espectador (la del cierre del video, f51), no quién fue.
- Miniatura con la plantilla del canal y el dibujo del protagonista (formato §7), con el sello UNSOLVED y sin repetir el título.
- Cuenta `gta-us`, categoría 27, privado y sin hora (la visibilidad y la hora las decide el usuario).

## Pendiente
- Que el orquestador haga `miniatura-gk.jpg` (con `&arte=`) y que Santiago la apruebe. Sin ella, `revisar` da un solo error: «No existe la miniatura».
- Decidir sobre lo que se ve o se oye sin fuente o con atribución imprecisa (`fuentes.md`): «The biggest manhunt of its time» (c5-five y f39) y el rótulo «FBI statement, 2016» de c4-quote, cuya frase es del FBI de 2006. Para corregirlos hay que volver a renderizar esas escenas; la voz de f39 no se puede cambiar sin pagar voz.
- Lo de una sola fuente o suavizado: «FBI FIXES IT» (c2-error, f18), «AGENTS BRING A BACKHOE» (c6-clue, f41), «THE FIRST CLUE SINCE THE JUMP» (c6-clue, f6, f41) y los buzos de 1972 (c5-cold, c5-merwin, f33).
- Shorts: el del capítulo The Hunt (c5) no debería usar «biggest manhunt» en su título ni en su texto.

## Seguimiento
- `publicar.ps1 revisar` (2026-12-10 10:01, con `LEGION_ESPACIO=gta`): 1 error, la miniatura que falta. La misma revisión con la portada `miniatura.jpg` en lugar de `miniatura-gk.jpg` da ok: 0 errores y 0 avisos.
