# FICHA MAESTRA — El pánico de 1907: la noche que J. P. Morgan encerró a los banqueros en su biblioteca

## Identificación
- Content ID: di-panico-1907 (v1)
- Canal / Channel ID: PENDIENTE. Cuenta provisional `dinero` (línea de dinero, historia económica, PC de Felipe); aún no existe en `legion/03-publicador/config.json` ni tiene `canal_id`.
- Proyecto / Familia: Narrador (agente 06), línea dinero. Familia de descripción del manual §10.4: Historia (con nota de recreaciones); sin consejos de inversión.
- Formato: Largo (horizontal 1920x1080)
- Fecha de creación: 2026-12-11
- Fecha de última aprobación: ninguna
- Estado actual: pendiente de aprobación del usuario

## Tema, narrativa y aprobaciones
- Tema: el pánico bancario de octubre de 1907 en Estados Unidos contado en tres pasos (el cobre, la corrida, la biblioteca) y su camino hacia la Reserva Federal.
- Enfoque: historia económica con preguntas al espectador (pregunta, adivina, mito o realidad, revela-cifra, repaso, comentar). Sin consejos de inversión, sin comparaciones con crisis de hoy, sin logos ni marcas. La reunión con llave se cuenta «según varios relatos» y sin fecha exacta, porque las fuentes no coinciden (la Reserva Federal y Garraty difieren en noche y cifra).
- Título definitivo: El pánico de 1907: la noche que J. P. Morgan encerró a los banqueros en su biblioteca (85 caracteres)
- Descripción definitiva: ver `youtube.json` (campo `texto`; 4.153 caracteres, 4.233 bytes; máx. 5.000).
- Guion: `animados/propios/di-panico-1907/guion.json`
- Short opcional: no.
- Aprobaciones y excepciones: ninguna todavía. Voz sintética AI33 (por sí sola no obliga a declarar IA, §13.8).

## SEO
- Keyword principal: pánico de 1907
- Keywords secundarias: J. P. Morgan, Knickerbocker Trust, origen de la Reserva Federal, corrida bancaria, historia del dinero
- Hashtags: #HistoriaEconomica #PanicoDe1907 #WallStreet
- 25 etiquetas: ver `youtube.json` (468 caracteres contados como la API; máx. 500)
- Categoría e idioma: 27 Educación; español
- Capítulos reales (de `meta.json`): 00:00 Introducción · 00:37 Un país sin banco central · 01:32 Paso uno: el cobre · 02:18 Paso dos: la corrida · 04:03 Paso tres: la biblioteca · 05:04 Lo que dejó el pánico

## Archivos
- Nombre del MP4 (manual §7.2) al subir: `panico-1907-morgan-biblioteca-dinero-video-largo.mp4` (el original `di-panico-1907.mp4` no se toca)
- SHA-256 del MP4: 1e7a5dd599639f681c60fdb4d6da64560179efcbbebff3cadbfa6231ed8a6cde
- Duración y resolución: 385,4 s (6:25), 1920x1080; volumen -14,0 LUFS
- Miniatura: `panico-1907-morgan-biblioteca-dinero-miniatura-largo.jpg` (original `miniatura.jpg`), 1280x720, 97 KB, SHA-256 d2b8f65b9bded0ec0479d352fbcf47b96c780a2cd6a21576e8087580324c014b: «LOS ENCERRÓ / CON LLAVE» sobre el retrato de J. P. Morgan por Edward Steichen (1903, Biblioteca del Congreso, dominio público); sin logos. Paleta propia del video: fondo verde billete viejo #142010 (velo en tono verde) y brillo latón #8a7f4e en la barra y en «CON LLAVE».
- Subtítulos: `di-panico-1907.srt` (de `panico-1907-morgan-biblioteca-dinero-subtitulos-es.srt` al subir)
- Almacenamiento original: `salidas/narrador/di-panico-1907/`

## Derechos y compliance
- Fuentes: ver `fuentes.md` y la sección FUENTES de la descripción (11 fuentes con enlace, todas incluidas).
- Licencias: imágenes de Wikimedia Commons como elemento, listadas en `creditos-imagenes.md`. Una es CC BY-SA 3.0 (club de la isla de Jekyll, Ebyabe) y lleva crédito en la descripción (sección IMÁGENES); el resto, dominio público. Sin música ni material de terceros (música y efectos de nuestra biblioteca).
- Audiencia: no para niños (`para_ninos: false`).
- IA sintética/alterada: `ia_realista: false`; dibujos con código y archivo real, sin escenas realistas generadas; la descripción avisa de las recreaciones.
- Promoción pagada: no.
- Restricción de edad: no (sin violencia gráfica).
- Contenido reutilizado: no; guion, gráficos y voz propios.
- Dinero: sin consejos de inversión; el aviso educativo exacto cubre lo financiero.

## Distribución
- Playlist: PENDIENTE (a decidir por el usuario en el canal de dinero).
- Pantallas finales / tarjetas: manual en Studio.
- Publicación: subir PRIVADO; la visibilidad y la hora las decide el usuario (`privacidad: private`, `programado: null`).

## YouTube (resultado real)
- Video ID / URL / Channel ID confirmado / fecha / procesamiento / miniatura verificada / subtítulos / copyright / visibilidad final: PENDIENTE (no se ha subido nada).

## Decisiones y porqué
- Cuenta `dinero` provisional: `publicar.ps1 revisar` da ese único error, que no depende del Narrador. Todo lo demás pasa.
- Título: el de `meta.json` (el de `publicacion.txt` y de `fuentes.md` es otro: «cómo un banquero cerró con llave su biblioteca»; no se usa).
- Descripción: se rehízo la de `descripcion.txt` (faltaban el aviso exacto de `youtube.aviso`, los hashtags a 3 y sobraba «las fuentes están en el primer comentario»); la frase corta «Contenido educativo, no es asesoría financiera» no se repite, porque el aviso exacto ya cubre lo financiero y el cuerpo dice «aquí no hay consejos de inversión». La invitación a suscribirse es «a este canal» porque no hay nombre.
- Datos discutidos: la noche de la reunión en la biblioteca, sin fecha; la puerta con llave, «según varios relatos» (Morgan Library y Boston Fed); no se usan el 150 % de EBSCO ni el 36 % de depósitos.

## Seguimiento
- Errores y soluciones: 0 salvo la cuenta `dinero` sin `canal_id`.
- Miniatura hecha aparte: la que dejó `producir.mjs` salía en carbón y dorado (plantilla `mercado`). Se rehízo sobre una copia del mismo HTML (`animados/propios/di-panico-1907/largo/miniatura/index.html`), cambiando `#e3b341` por `#8a7f4e` y el velo/contorno pardo por verde oscuro, capturada con HyperFrames en el scratchpad; `animados/propios` no se tocó. Si se vuelve a producir, `producir.mjs` regenerará la dorada: hay que cambiar antes `miniatura` en el guion.
