# FICHA MAESTRA — De condenado a muerte a ministro de Francia: John Law y la burbuja del Misisipi

## Identificación
- Content ID: di-burbuja-mississippi (v1)
- Canal / Channel ID: PENDIENTE. Cuenta provisional `dinero` (línea de dinero, historia económica, PC de Felipe); aún no existe en `legion/03-publicador/config.json` ni tiene `canal_id`.
- Proyecto / Familia: Narrador (agente 06), línea dinero. Familia de descripción del manual §10.4: Historia (con nota de recreaciones); sin consejos de inversión.
- Formato: Largo (horizontal 1920x1080)
- Fecha de creación: 2026-12-10
- Fecha de última aprobación: ninguna
- Estado actual: pendiente de aprobación del usuario

## Tema, narrativa y aprobaciones
- Tema: John Law y la burbuja del Misisipi (1716-1720) en tres pasos: el papel, la compañía y el pánico.
- Enfoque: historia económica con preguntas al espectador (pregunta, adivina, mito o realidad, revela-cifra, repaso, comentar). Sin consejos de inversión, sin logos, sin comparar con inversiones actuales. Si fue burbuja o mala política monetaria se cuenta como discusión (Garber 1990; Velde 2003; Murphy).
- Título inicial y definitivo: De condenado a muerte a ministro de Francia: John Law y la burbuja del Misisipi (79 caracteres)
- Descripción definitiva: ver `youtube.json` (campo `texto`).
- Guion: `animados/propios/di-burbuja-mississippi/guion.json`
- Short opcional: no.
- Aprobaciones y excepciones: ninguna todavía. Voz sintética AI33 «Nico» (por sí sola no obliga a declarar IA, §13.8).

## SEO
- Keyword principal: burbuja del Misisipi
- Keywords secundarias: John Law, Compañía del Misisipi, calle Quincampoix, historia del dinero, primeras burbujas financieras
- Hashtags: #HistoriaEconomica #JohnLaw #BurbujaDelMisisipi
- 25 etiquetas: ver `youtube.json` (481 caracteres contados como la API; máx. 500)
- Categoría e idioma: 27 Educación (cuenta, no 24 por defecto); español
- Capítulos reales (de `meta.json`): 00:00 Introducción · 00:33 El jugador escocés · 01:29 Paso uno: el papel · 02:28 Paso dos: la compañía · 03:44 La fiebre de las acciones · 04:34 Paso tres: el pánico · 05:43 Lo que dejó la burbuja

## Archivos
- Nombre del MP4 (manual §7.2) al subir: `burbuja-misisipi-john-law-dinero-video-largo.mp4` (el original `di-burbuja-mississippi.mp4` no se toca)
- SHA-256 del MP4: 106107DAE8BFAEB2185EE7D5C815E545FC8ABCD231CA65D3F530BB1CA9340D2D
- Duración y resolución: 400,5 s (6:40), 1920x1080; volumen -14,0 LUFS; música mercado-pulso y 61 efectos
- Miniatura: `burbuja-misisipi-john-law-dinero-miniatura-largo.jpg` (original `miniatura.jpg`), 1280x720, SHA-256 C5009B821630CACB3C27D33F89CF9E9B3EDC79DE81DB8236004F856828E9580F
- Subtítulos: `di-burbuja-mississippi.srt` (de `burbuja-misisipi-john-law-dinero-subtitulos-es.srt` al subir)
- Almacenamiento original: `salidas/narrador/di-burbuja-mississippi/`

## Derechos y compliance
- Fuentes: ver `fuentes.md` y la sección FUENTES de la descripción (15 fuentes; la del CNRTL, usada solo para descartar un dato, no se lista).
- Licencias: 6 imágenes de Wikimedia Commons como elemento (dominio público y CC0, sin atribución obligatoria), listadas en `creditos-imagenes.md`. Sin música ni material de terceros (música y efectos de nuestra biblioteca).
- Audiencia: no para niños (`para_ninos: false`).
- IA sintética/alterada: `ia_realista: false`; dibujos con código y archivo real, sin escenas realistas generadas; la descripción avisa de las recreaciones.
- Promoción pagada: no.
- Restricción de edad: no (sin violencia gráfica; los presos y africanos esclavizados de Luisiana se tratan sin escenas de violencia).
- Contenido reutilizado: no; guion, gráficos y voz propios.
- Dinero: sin consejos de inversión; el aviso educativo cubre lo financiero.

## Distribución
- Playlist: PENDIENTE (a decidir por el usuario en el canal de dinero).
- Pantallas finales / tarjetas: manual en Studio.
- Publicación: subir PRIVADO; la visibilidad y la hora las decide el usuario (`privacidad: private`, `programado: null`).

## YouTube (resultado real)
- Video ID / URL / Channel ID confirmado / fecha / procesamiento / miniatura verificada / subtítulos / copyright / visibilidad final: PENDIENTE (no se ha subido nada).

## Decisiones y porqué
- Cuenta `dinero` provisional: `publicar.ps1 revisar` da ese único error, que no depende del Narrador. Todo lo demás pasa.
- Miniatura hecha aparte del guion: la que dejó `producir.mjs` salía en carbón y dorado (los colores de la plantilla `mercado`), no en la paleta del video. Se rehízo sobre el mismo HTML de la miniatura, con fondo pizarra azulada #1a222b y azul río #3d8db5 (texto «DE CONDENADO / A MINISTRO» con el retrato de Law, Commons, dominio público). Si se vuelve a producir, `producir.mjs` regenerará la oscura: hay que cambiar antes `miniatura` en el guion (o volver a pasar el recoloreado). El retrato queda en marco ovalado sobre fondo crema; se probó mantenerlo en lugar de un cuadro del video.
- Título: se conserva el de `meta.json` (corregido el texto mal codificado de `meta.json`); el guion trae uno más largo, no se usa.
- Descripción: se rehízo la de `descripcion.txt` (faltaba el aviso exacto de `youtube.aviso`, la mención de la discusión y los hashtags a 3); la invitación a suscribirse es «a este canal» porque no hay nombre.
- Fechas discutidas: el video dice la versión segura (Banco Real a fines de 1718; 500 libras en mayo de 1719; «unas diez mil» a fines de 1719).

## Fuentes que no se pudieron abrir (pendientes de comprobar por una persona)
- Britannica, Etymonline, la BnF (Gallica), History Today, los National Archives del Reino Unido, el NBER y McMaster.
- De Garber (JEP 1990) solo se leyó el resumen.
- Discrepancias anotadas: precio de 500 libras en mayo de 1719 (Velde 2007) frente a enero de 1719 (MDAH); la página de la BnF sobre Nueva Orleans fecha mal la huida de Law (1722), por eso solo se usa para la fundación en 1718 y los primeros pobladores.

## Seguimiento
- Errores y soluciones: etiquetas en 515 caracteres (recortadas a 481). Pendiente: canal de dinero sin `canal_id`.
- Observaciones editoriales: «estafador o economista adelantado» es una pregunta al espectador, no un juicio del video.
