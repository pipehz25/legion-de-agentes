# FICHA MAESTRA — Carbanak, el robo a bancos de hasta US$1,000 millones (2013-2018)

## Identificación
- Content ID: en-gk-carbanak
- Canal / Channel ID: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Proyecto / Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: Largo (horizontal 1920x1080), inglés (EE. UU.), voz AI33 maven (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`), paleta Teal night (`#06161c` / `#0f3b44`)
- Fecha de creación: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Ciberrobo a bancos de la banda que Kaspersky llamó Carbanak: un correo dirigido a un empleado, meses dentro de la red del banco (2 a 4 meses por golpe), tres formas de sacar el dinero (transferencias, saldos inflados, cajeros que pagan a una hora fija), la cifra de 2015 (pruebas de unos US$300 millones, hasta US$1,000 millones) frente a la de Europol en 2018 (más de 1,000 millones de euros), y el arresto en Alicante, el 26 de marzo de 2018, del presunto líder, sin condena reportada en las fuentes.
- Se cuenta qué pasó y qué encontraron, nunca cómo repetirlo: nada de herramientas, programas ni de cómo se envía o se controla un cajero. La prevención es la de CISA. Sin violencia ni muertes. Todo acusado va como «alleged»; sin nombre completo («Denis K» solo como texto en pantalla, de fuentes) ni retrato.
- Título (92 caracteres): `Carbanak Hackers Took Up to $1 BILLION From Banks — Then Spain Arrested Their Alleged Leader`. Aceptado por `revisar`; sin «GTA».
- Descripción: campo `texto` de `youtube.json` (aviso una sola vez, antes de los hashtags).
- Guion: `animados/propios/en-gk-carbanak/guion.json`.

## SEO
- Keyword principal: carbanak
- Secundarias: carbanak hackers, carbanak gang, carbanak arrest, cyber bank robbery, bank hackers, kaspersky carbanak, europol carbanak, real life heist
- Hashtags: #truecrime #heist #carbanak
- 25 etiquetas, 449 caracteres según `revisar`; sin nombres de sospechosos y sin «GTA»
- Categoría: Educación (27); el config del espacio gta pone 20, que es la del gameplay
- Capítulos (de `meta.json`): 00:00 Introduction · 01:16 The Target · 02:44 The Email · 04:22 The Waiting Game · 05:57 The Cash-Out · 07:38 The Getaway · 09:08 Alicante (todos de más de 10 s). Si el re-render de un capítulo cambia su duración, hay que repetirlos con el `meta.json` nuevo.

## Archivos
- MP4: `carbanak-bank-hackers-arrest-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-carbanak/en-gk-carbanak.mp4`)
- SHA-256 (revisar, 2026-12-10 14:37, antes del re-render): `02fb36038d088454670236e990d0c216139b3e79c2eb4e1e0833f4216d37ec1c`; vuelve a calcularse cuando el MP4 se reemplace.
- Duración: 680,4 s (11:20), 1920x1080, -14 LUFS
- Miniatura: `carbanak-bank-hackers-arrest-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, ya hecha y aprobada por el encargo: «UP TO $1B / ONE EMAIL» con sello ARRESTED)
- Subtítulos: `en-gk-carbanak.srt`

## Derechos y compliance
- Fuentes: Kaspersky (nota de prensa y Securelist), Al Jazeera, SecurityWeek, PCWorld, Insurance Journal, Europol (titular), Help Net Security, INCIBE-CERT y CISA. Están en `fuentes.md` y en la descripción. La página de Europol no abrió: se confirmó con Help Net Security, SecurityWeek e INCIBE.
- Licencias: sin fotos (`creditos-imagenes.md`); mapas de Natural Earth (dominio público); música y efectos propios (`robo-suspenso`); voz sintética (AI33).
- Audiencia: no es para niños (`para_ninos: false`).
- IA realista: `false`. Escenas dibujadas con código, personajes ilustrados, sin fotos ni imágenes generadas que pasen por reales. La voz sintética sola no obliga (manual §13.8). La descripción aclara que son recreaciones dibujadas y que no hay imágenes de juego.
- Promoción pagada: no.
- Restricción de edad: `false`. Delito informático sin violencia, armas ni muertes.
- Personas reales: solo el arrestado por la policía española, siempre como «alleged leader», sin nombre completo ni cara; el director de la Interpol (cita de Al Jazeera). Sin condena en las fuentes.
- Contenido 100 % propio; sin gameplay.

## Decisiones y su porqué
- **Título del guion, sin cambios:** `revisar` no lo rechaza. En el guion se comprobó en YouTube que no hay uno casi igual. «Up to $1 BILLION»: Kaspersky 2015 (hasta US$1,000 millones) y Europol 2018 (más de 1,000 millones de euros); «alleged leader»: el arresto no tiene condena en las fuentes.
- **La descripción no nombra al arrestado ni dice cómo se hace nada;** da los datos de 2015 y de 2018 por separado, con su año.
- **Pregunta para comentar** sobre la señal de alerta del primer correo: educativa, no acusa a nadie.
- Cuenta `gta-us`, categoría 27, privado y sin hora (la visibilidad y la hora las decide el usuario).

## Pendiente
- Que el MP4 re-renderizado se reemplace y se repita `revisar` (hash y duración) y se confirmen los capítulos con `meta.json`.
- **Rótulo roto en c5-in2018:** la segunda ficha dice «Over  million» (falta «$100»). Corregir la escena y re-renderizar c5, o aceptarlo.
- **Cargo de Sanjay Virmani (c5-virmani y voz de f45):** pantalla y voz dicen «cybercrime director»; Al Jazeera dice «director of Interpol's Digital Crime Centre». Corregir la tarjeta; la voz no se cambia sin pagar.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar`.

## Seguimiento
- `publicar.ps1 revisar` (2026-12-10 14:37, con la copia gta): ok, 0 errores y 0 avisos.
