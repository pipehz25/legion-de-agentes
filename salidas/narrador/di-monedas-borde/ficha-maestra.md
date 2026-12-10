# FICHA MAESTRA - ¿Por qué las monedas tienen rayitas en el borde?

## Identificación
- Content ID: di-monedas-borde (v1)
- Canal / Channel ID: cuenta `dinero` (canal de historia económica); NO está en `config.json` y no tiene `canal_id`: PENDIENTE (lo da Santiago o Felipe al crearla y autorizarla).
- Proyecto / Familia: Narrador, nicho dinero (historia económica), tema visual `mercado` con paleta propia ciruela #2a0f1c y bronce viejo #a8763a.
- Formato: Largo, 1920x1080
- Fecha de creación: 2026-12-10
- Fecha de última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## Tema, narrativa y aprobaciones
- Tema: el borde estriado de las monedas, los recortadores de plata, la prensa de tornillo, la Gran Reacuñación de 1696, el impuesto a las ventanas y el mito de que fue idea de Newton.
- Enfoque: historia del dinero con mecanismo (qué problema resolvía el borde), con preguntas al espectador, un «¿mito o realidad?» y un repaso de fechas.
- Título definitivo: ¿Por qué las monedas tienen rayitas en el borde? La guerra contra los recortadores de plata (91 caracteres)
- Descripción definitiva: en `youtube.json` (campo `texto`, 4.607 bytes, aviso educativo una sola vez).
- Guion: animados/propios/di-monedas-borde/guion.json
- Short opcional: no se pidió.
- Aprobaciones y excepciones: ninguna aprobación registrada. Excepción de miniatura: se rehízo con la paleta del video (ver Archivos).

## SEO
- Keyword principal: por qué las monedas tienen rayitas en el borde
- Keywords secundarias: canto estriado, recortadores de monedas, Isaac Newton y la Casa de la Moneda, Gran Reacuñación de 1696, decus et tutamen, ley de Gresham.
- Hashtags: #HistoriaEconomica #Monedas #IsaacNewton
- 25 etiquetas: rayitas en las monedas, borde de las monedas, canto estriado, historia de la moneda, Isaac Newton, recortadores, Gran Reacuñación, ley de Gresham, decus et tutamen, Pierre Blondeau, William Chaloner, impuesto a las ventanas, monedas de plata, Casa de la Moneda, Carlos II, historia del dinero, historia económica, falsificadores, monedas a martillo, prensa de tornillo, moneda recortada, Newton y las monedas, curiosidades del dinero, mito o realidad, por qué tienen rayitas
- Conteo técnico de etiquetas: 25 etiquetas, 496 caracteres contados como la API (máximo 500).
- Categoría e idioma: 27 Educación (valor de la plataforma y de las cuentas), español.
- Capítulos reales (de meta.json, duraciones medidas del video final): 00:00 Introducción, 00:35 Monedas a martillazos, 01:11 Los recortadores, 01:52 El borde que delata, 03:01 La Gran Reacuñación, 04:23 El mito de Newton, 05:03 Las rayitas hoy.

## Archivos
- MP4: salidas/narrador/di-monedas-borde/di-monedas-borde.mp4. Nombre canónico (manual 7.2): monedas-rayitas-borde-recortadores-plata-dinero-video-largo.mp4
- SHA-256 del MP4: b04e9090d722959394c8443ab9e30c8a16ade22e28776b72507d12e07eb024dc
- Duración y resolución: 386,3 s (06:26), 1920x1080, H.264 + AAC; música mercado-pulso y 59 efectos; sonoridad -14 LUFS.
- Miniatura: salidas/narrador/di-monedas-borde/miniatura.jpg. Nombre canónico: monedas-rayitas-borde-recortadores-plata-dinero-miniatura-largo.jpg
- Dimensiones y hash de la miniatura: 1280x720, 240 KB, SHA-256 9dbd64e7d6bae27c06ae6858cfdb98ccede6134a543b12018bf7c04da8e2578d (ver decisiones)
- Subtítulos: salidas/narrador/di-monedas-borde/di-monedas-borde.srt (nombre canónico: monedas-rayitas-borde-recortadores-plata-dinero-subtitulos-es.srt)
- Almacenamiento original: esta PC; los MP4 no viajan por GitHub.

## Derechos y compliance
- Fuentes: `fuentes.md` (dos fuentes por dato) y comentario fijado en `comentario-fuentes.txt`.
- Licencias: 5 fotos de Commons CC BY / CC BY-SA con crédito en la descripción y 1 de dominio público (`creditos-imagenes.md`). La miniatura usa un recorte circular de la foto «Corona de Carlos II (1663)» (York Museums Trust, Rebecca Griffiths, CC BY-SA 2.0), ya acreditada. Música y efectos: biblioteca propia.
- Audiencia: no está hecho para niños (para_ninos false).
- IA sintética/alterada: false. Dibujos hechos con código y fotos de archivo reales; la voz sintética sola no obliga (manual 13.8). Las escenas se declaran como recreaciones dibujadas en la descripción.
- Promoción pagada: false.
- Restricción de edad: no. Revisado el SRT: la ejecución de Chaloner se nombra sin detalle y no hay violencia gráfica.
- Dinero: sin consejos de inversión, sin logos de bancos ni de marcas.
- Revisión de contenido reutilizado: contenido propio; no reutiliza material de terceros.

## Decisiones y porqué
- Miniatura rehecha: la anterior (vasija con recortes, texto carbón y dorado) no seguía la paleta ciruela y bronce del video; la nueva lleva la moneda de 1663 con su borde estriado visible, fondo ciruela-bronce y el texto «¿Para qué sirven las rayitas?», que es la pregunta del video. La anterior queda como `miniatura-anterior-carbon.jpg`. El `guion.json` aún apunta a la vasija: si se vuelve a producir con `largo-escenas.mjs` se regenera la anterior, así que hay que cambiar `miniatura` en el guion antes.
- Descripción sin emojis, con pregunta de entrada, nota de recreaciones, fuentes confirmadas y créditos de imagen. La lista de fuentes se recortó para caber en 5.000 bytes; la completa está en el comentario fijado.
- Cuenta: `dinero` por el patrón de los demás videos del nicho; **pendiente de crearla en config.json con su canal_id**. Un solo error de `publicar.ps1 revisar`, y es ese.
- privacidad private y programado null: la visibilidad y la hora las decide el usuario.

## Fuentes que no se pudieron abrir (pendientes de confirmar)
- usmint.gov, «Coin Specifications» (403): las 118 estrías de la moneda de diez centavos y las 119 de la de veinticinco salen de Wikipedia («Quarter (United States coin)») y Mental Floss.
- The National Archives, «Window tax» (403): el impuesto a las ventanas de 1696 y Guillermo III salen de UNC Tax Center, Oates y Schwab y Wikipedia. No va en la lista de la descripción.
- Banco de España, «Monedas en euros» (PDF no abierto): las siete muescas de la moneda de 20 céntimos las dice también el BCE. No va en la descripción.
- Royal Mint, notas para profesores (PDF ilegible).
- Datos en pantalla por confirmar: el impuesto de 2 frente a 6 chelines con diez ventanas (transcripción MINT00260), «marzo de 1699» para Chaloner (Wikipedia y MINT01534) y «enero de 1696» para la ley del Parlamento (Newton and the Mint y MINT01097).

## Distribución
- Playlist: ninguna aprobada.
- Pantallas finales y tarjetas: pendientes de hacer a mano en Studio (no están en la API).
- Comentario fijado: `comentario-fuentes.txt`.

## Postpublicación
- Enlace, hora y resultado: pendientes (no se ha subido nada).