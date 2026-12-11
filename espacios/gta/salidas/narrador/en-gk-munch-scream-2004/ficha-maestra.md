# FICHA MAESTRA — El grito de Munch (Oslo, 2004): robo a plena luz y un regreso sin explicación

## Identificación
- Content ID: en-gk-munch-scream-2004
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_a6YaeYIc6oXYWy63PGIu`, aún sin generar), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia ciruela y azul de fiordo #1a0f1f / #2b6ea8
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo de «El grito» (versión de 1910) y «Madonna» del Museo Munch de Oslo el domingo 22 de agosto de 2004, con visitantes dentro; dos hombres armados y enmascarados adentro y un tercero al volante; un curioso los fotografió. Ocho meses sin arrestos; juicio de seis en 2006 y tres condenados (2 de mayo) sin que ninguno fuera de los dos que sacaron los cuadros; los cuadros aparecen el 31 de agosto de 2006 y la policía no ha dicho oficialmente cómo. Apelaciones de 2007 y 2008; los cuadros vuelven a las salas en mayo de 2008. Veredicto del canal: BUSTED, con la línea «cómo volvió, nunca explicado».
- Sensibilidad: un policía muerto en el robo de Stavanger (NOKAS) solo como «a deadly robbery», en una frase. Arma solo como «armed»; sin las palabras gun, gunman ni shooting; sin imágenes de armas. No se nombra a nadie (ni condenados, ni absueltos, ni el recluso de NOKAS, ni el oficial). Lo discutido se dice como discusión: hora, valor de la indemnización, la oferta del recluso y la teoría del desvío («none of it has been proven»), los M&M's. No se explica cómo se descolgaron los cuadros. No se muestra ninguna obra (de Munch, dominio público, pero aun así no se reproducen).
- Título (81 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: the scream heist (con munch museum robbery, art heist, stolen paintings y edvard munch)
- Secundarias: real life heist, heist documentary, true crime documentary, art theft
- Hashtags: #truecrime #heist #munchscream
- 25 etiquetas, 439 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · A Scream on the Wall · Four Months Earlier · Broad Daylight · The First Scream · Two Years of Silence · Back Without a Word. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir (el mismo texto en los dos).

## Archivos
- MP4: `the-scream-heist-oslo-2004-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-munch-scream-2004/en-gk-munch-scream-2004.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `the-scream-heist-oslo-2004-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, la hace el orquestador: «THE SCREAM / WALKED OUT», sello BUSTED, 4 estrellas; aún no existe)
- Subtítulos: `en-gk-munch-scream-2004.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (Al Jazeera, NBC, Euronews, MutualArt, Irish Times, AP vía Spokesman-Review, KSL, Adweek, comunicado de Masterfoods, UPI, Trend.az, Ynetnews, Wikipedia).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33). Ninguna obra reproducida ni descrita visualmente.
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (sin violencia gráfica ni armas en pantalla).

## Decisiones y su porqué
- **Título del guion.** «Broad Daylight»: robo a las 11:20 con visitantes dentro. «Police Got It Back and NEVER Said How»: ni la policía ni la fiscalía lo han explicado oficialmente de 2006 a 2009 (AP/KSL 2006; ministro de Justicia, 2009: no conocía los detalles); existen informes de prensa no confirmados (la oferta del recluso, 2006; un acuerdo secreto, TV2, 2009). Por eso la voz (f58) debe decir «not officially». Búsqueda en YouTube: ningún título igual.
- La descripción no da por hecho lo discutido (la hora, el valor, cómo volvieron, la teoría del desvío), no nombra a nadie, no usa «cell phone» (una sola fuente) y solo dice lo que dice el guion actual. Si se adoptan los datos nuevos, hay que revisarla.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura, los tiempos reales de capítulos y la voz.
- Frases de la voz con correcciones propuestas, antes de generarla: ver «Verificación» en `fuentes.md` (f39, f48 y f15, f41, f58, opcional «cell phone» en f3/f28) y los 3 datos nuevos. Cambiar también el rol del personaje `agente` («American art dealer») si se corrige f39.
- Revisar la pronunciación de Munch, Stavanger y kroner al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar: se corre con `LEGION_ESPACIO=gta` cuando exista el MP4; solo ese error se espera (sin MP4 no se ha corrido).
