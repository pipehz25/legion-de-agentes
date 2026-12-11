# FICHA MAESTRA — La Mona Lisa robada del Louvre (París, 1911): la carta a Florencia

## Identificación
- Content ID: en-gk-mona-lisa-1911
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 «verdict» (`elevenlabs_ZmqEPiBIr4itJeB29TyD`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia «Wine and copper» (fondo #1b0d0c, brillo #63301f)
- Fecha: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo de la Mona Lisa del Louvre el lunes 21 de agosto de 1911 por Vincenzo Peruggia (pintor de casas que había trabajado en el museo): unas 26 horas sin que nadie lo notara, falsos sospechosos (Apollinaire arrestado el 7 de septiembre, Picasso interrogado), dos años en un baúl en París, la carta de finales de 1913 al anticuario Alfredo Geri de Florencia, el arresto en un hotel de Florencia en diciembre de 1913, el regreso al Louvre el 4 de enero de 1914 y la condena (un año y 15 días, reducida a unos siete meses). Ángulo: la huida que no sale de París y el error que lo delata (intentar vender). Se cuenta qué pasó y cómo se resolvió, nunca cómo repetirlo (concepto: día cerrado + blusa de empleado + sala vacía; sin vitrina, puerta ni herramientas).
- Sensibilidad: sin muertes, violencia ni armas. Solo Peruggia es condenado; Apollinaire y Picasso se dicen como interrogados y liberados. Geri y Poggi son quienes avisaron a las autoridades. Al plomero no se le nombra.
- Título (88 caracteres), el del guion y el que pidió el encargo. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: mona lisa stolen
- Secundarias: vincenzo peruggia, louvre heist, mona lisa heist, real life heist, heist documentary
- Hashtags: #truecrime #heist #monalisa
- 25 etiquetas, 429 caracteres según `revisar`
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar
- Capítulos (de `tiempos.json`, escenas de respaldo, regla «inicio de la primera frase del capítulo menos 2,5 s»; confirmar con `meta.json` al exportar): 00:00 Introduction · 01:00 A Quiet Monday · 02:20 The Workman · 03:40 Hiding in Plain Sight · 04:56 Twenty-Six Hours · 06:22 Two Years in a Trunk · 08:08 The Letter

## Archivos
- MP4: `mona-lisa-heist-paris-1911-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-mona-lisa-1911/en-gk-mona-lisa-1911.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: 631,0 s (10:31) según `tiempos.json`; confirmar con `revisar`
- Miniatura: `mona-lisa-heist-paris-1911-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, ya hecha: «MONA LISA / GONE 2 YEARS», sello BUSTED, dibujo hecho con IA, sin rostro real)
- Subtítulos: `en-gk-mona-lisa-1911.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` (con verificación al final) y descripción (The Week, History Hit, Smithsonian, NPR, TIME, NZ Herald, The Collector x2, Sortiraparis, Slate, Louvre, Britannica y Wikipedia como apoyo). Smithsonian, History.com y Britannica no se pudieron abrir enteros (403): solo titulares y resúmenes.
- Licencias: sin fotos (`creditos-imagenes.md`); mapas de Natural Earth (dominio público); el cuadro solo como marco o silueta; música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`.
- IA realista: `false`. Dibujos con código; la miniatura es un dibujo con IA, sin rostro real. La voz sintética sola no obliga (manual §13.8). La descripción aclara que son recreaciones dibujadas.
- Promoción pagada: no.
- Restricción de edad: `false`. Robo sin violencia ni muertes.

## Decisiones y su porqué
- **Título conservado** (88 caracteres, dentro de 55–90): «The Mona Lisa Vanished for 2+ YEARS — a Letter to a Florence Dealer Got the Thief BUSTED». «2+ YEARS» es exacto (de agosto de 1911 a diciembre de 1913, unos 27 meses). «a Letter to a Florence Dealer» es exacto (Alfredo Geri). El sello BUSTED vale: Peruggia fue arrestado y condenado. Búsqueda en YouTube del 2026-12-10: ningún título igual.
- La descripción no da por hechos: cómo entró (7 a. m. por la puerta de personal o escondido toda la noche), Londres (una sola fuente fiable), Valfierno y las copias (un artículo de 1932; se dice como leyenda), el patriotismo como motivo único (el fiscal dijo lucro), la fecha exacta del arresto (10 a 12 de diciembre), la sentencia exacta (6, 7 u 8 meses según la fuente) ni el valor en dólares de las 500.000 liras. Las 26 horas van con «about».
- La huella se menciona solo en la voz, no en la descripción.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- **Correcciones propuestas a frases de la voz** (todavía a tiempo de regrabar), detalle en `fuentes.md`, «Verificación para el paquete de YouTube»: f44 («twice in September» → «in September»), f41 («On August twenty-third, The New York Times» → «Within days, The New York Times») y, opcional, f62 («mid-December» → «in December»).
- Revisar la pronunciación de Béroud, Apollinaire, Dumenza, Peruggia, Geri, Poggi, Uffizi, La Santé y Salon Carré al oír el MP4.
- Los capítulos se recalculan con `meta.json` al exportar; si cambian, rehacer `descripcion.txt` y `youtube.json` (no rehacer con `producir.mjs` después del paquete: reescribe `descripcion.txt` y `fuentes.md`, y borra `creditos-imagenes.md`).
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- `publicar.ps1 revisar` (2026-12-10, espacio gta): 0 avisos y un solo error: el MP4 aún no existe. Aviso educativo, cuenta, 25 etiquetas (429 caracteres) y decisiones, sin errores.
