# FICHA MAESTRA — Brussels Airport (2013): policías falsos y 50 millones en diamantes

## Identificación
- Content ID: en-gk-brussels-airport-2013
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_a6YaeYIc6oXYWy63PGIu`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia noche de aeropuerto verde petróleo (fondo #04201f, brillo #0f8f86)
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo del 18 feb 2013 en Brussels Airport: ocho hombres con ropa de estilo policial y dos autos negros con luces azules cruzan la valla perimetral, llegan al avión de Helvetic a Zúrich y se llevan unos 120 paquetes de diamantes (unos 38 millones de euros, unos 50 millones de dólares) en unos cinco minutos según la fiscalía. Furgoneta quemada, redadas del 7-8 mayo 2013 (31 detenidos en 3 países), diamantes hallados en Ginebra, 18 absoluciones (2018), un condenado a cinco años (jun 2019) y 4 absoluciones finales en apelación (8 mar 2023). Veredicto: UNSOLVED.
- Se cuenta qué pasó y qué halló el tribunal, nunca cómo repetirlo: sin cómo se abrió la valla ni cómo se consiguieron uniformes o luces; armas mencionadas una sola vez, sin disparos ni heridos.
- Sensibilidad: no se nombra a nadie (absueltos, sospechosos, intermediarios ni el condenado, «a Frenchman»). La descripción tampoco.
- Título (93 caracteres): el del guion (`titulo`). `publicacion.titulo_youtube` del guion es una versión anterior más corta; se usa la del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: brussels airport diamond heist (con diamond heist, antwerp diamonds, airport heist, fake police)
- Secundarias: real life heist, heist documentary, true crime documentary, unsolved heist, diamond robbery
- Hashtags: #truecrime #heist #brusselsairport
- 25 etiquetas, 438 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador con `narrador-capitulos.mjs` cuando exista la voz (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · The Diamond Run · The Disguise · The Window · The Hold · The Trail · The Verdict. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir.

## Archivos
- MP4: `brussels-airport-diamond-heist-2013-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-brussels-airport-2013/en-gk-brussels-airport-2013.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `brussels-airport-diamond-heist-2013-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, aún no existe: «$50 MILLION / FAKE POLICE», sello UNSOLVED, la hace el orquestador)
- Subtítulos: `en-gk-brussels-airport-2013.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (swissinfo, AP, NBC News, NPR, KSL/AP, Brussels Times, Fox News/AP, The Week; Wikipedia como apoyo).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia ni heridos; armas en una sola frase).

## Decisiones y su porqué
- **Título del guion.** «Fake Cops»: ocho hombres con ropa de estilo policial que, según la fiscalía, intentaron hacerse pasar por policías (así lo titula The Week). «$50 MILLION»: unos 50 millones de dólares en 2013 (AP, NBC; 37,9 millones de euros en las sentencias). «Off a Plane»: salieron de la bodega del avión. «in Minutes»: cinco según la fiscalía, tres en otras versiones. «18 of 19 Suspects Walked FREE»: 19 acusados en Bélgica, 18 absueltos (14 en 2018 sin apelación y 4 en apelación en 2023), un condenado; ninguna fuente da otra condena en ese caso. Búsqueda del título exacto: ningún video ni artículo lo usa.
- La descripción no da por hecho lo discutido: la duración (dice «about five minutes... some accounts say three»), el número de paquetes («roughly 120»), el valor («about 38 million euros, around 50 million dollars»); no dice que hubo cómplice interno ni nombra a nadie.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura y los tiempos reales de capítulos.
- Frases de la voz con correcciones propuestas, antes de generar la voz: ver «Verificación del guion» en `fuentes.md` (f54, f58, f72).
- Revisar la pronunciación de Zaventem/Brussels y nombres de lugares al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar: pendiente (sin MP4); correr desde el espacio gta con el MP4 terminado.
