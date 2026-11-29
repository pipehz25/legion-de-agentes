# FICHA MAESTRA — ¿Cómo nació Apple? (Así nacieron, parte 4 de 4)

## Identificación
- Content ID: di-apple
- Canal / Channel ID: pendiente. La línea de dinero (historia económica) aún no tiene canal en `legion/03-publicador/config.json`; el envío usa el alias provisional `dinero`, que no existe. Falta que Felipe cree el canal y lo agregue (alias, `canal_id`, `categoria`, `linea`).
- Proyecto / Familia: Narrador, nicho `dinero`, familia «dinero» del manual (§10.4: plantilla de Historia, sin consejos de inversión)
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-11-29
- Fecha de última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## Tema, narrativa y aprobaciones
- Tema: nacimiento de Apple (1976), Apple II (1977), salida de Jobs (1985), compra de NeXT (1996-1997), inversión de Microsoft (1997), iMac (1998) e iPod (2001). Última parte de la serie.
- Enfoque: historia de la empresa, contada de forma independiente. No es contenido oficial de Apple (la descripción lo dice), sin logos ni la manzana, sin fotos de productos ni tiendas; los personajes son dibujos, no retratos. Sin consejos de inversión, sin valor de acciones, sin salida a bolsa.
- Título definitivo: «¿Cómo nació Apple? De Jobs y Wozniak a casi quebrar (1976-1997)» (66 caracteres)
- Descripción definitiva: en `youtube.json` (campo `texto`, 3.341 caracteres)
- Guion: `animados/propios/di-apple/guion.json` (voz AI33 Nico, 81 escenas)
- Aprobaciones y excepciones: ninguna todavía

## SEO
- Keyword principal: cómo nació Apple
- Keywords secundarias: historia de Apple, Steve Jobs, Steve Wozniak, Apple II, NeXT, Microsoft invierte en Apple, historia económica
- Tres hashtags: #HistoriaEconomica #Apple #SteveJobs
- 25 etiquetas: historia de Apple, cómo nació Apple, Apple historia, Steve Jobs, Steve Wozniak, Ronald Wayne, Apple II, NeXT, Microsoft invierte en Apple, iMac, iPod, historia económica, historia de las empresas, así nacieron, fundación de Apple, Apple casi quebró, Apple 1997, Jobs regresa a Apple, John Sculley, Homebrew Computer Club, historia de la computación, historia de los negocios, empresas famosas, Apple en un garaje, mito del garaje
- Conteo técnico: 25 etiquetas, 449 caracteres (`revisar`)
- Categoría e idioma: 27 Educación (confirmar al crear el canal); español
- Capítulos reales: 00:00 Introducción · 00:48 Dos amigos y un computador · 01:43 El primer gran éxito · 02:43 La salida de Jobs · 03:41 El regreso · 04:53 Del borde a lo nuevo · 05:44 Lo que dejó

## Archivos
- Nombre del MP4 (§7.2): `como-nacio-apple-historia-economica-dinero-video-largo.mp4` (el canal en el nombre es provisional). Archivo actual: `salidas/narrador/di-apple/di-apple.mp4` (copia en `%USERPROFILE%\Downloads\Narrador-videos\di-apple\`)
- Hash SHA-256: `cebdc2635a13148653623ad9a42f00514538b1d54c7799e816aa794b31713909` (de `revisar`; cambia si se vuelve a exportar)
- Duración y resolución: 403,1 s (6:43), 1920x1080, -14,0 LUFS
- Nombre de miniatura: `como-nacio-apple-historia-economica-dinero-miniatura-largo.jpg` (actual: `salidas/narrador/di-apple/miniatura.jpg`)
- Miniatura: 1280x720, JPG de unos 200 KB, SHA-256 `88C1F3C92B6B39F6602A08DA26EF6B747444AFCD108386995E63CB92BA2F694C`
- Subtítulos: `salidas/narrador/di-apple/di-apple.srt` (nombre §7.2: `...-subtitulos-es.srt`)

## Derechos y compliance
- Fuentes: 8 fuentes textuales más la ficha de Commons (Wikipedia, Computer History Museum, EBSCO, Mental Floss, Neowin, Apple Newsroom); lista completa en `fuentes.md`. Dos fuentes por dato.
- Licencias: 1 foto de Wikimedia Commons como elemento (invitación al Homebrew Computer Club, 1975; autor Gotanero, CC BY-SA 3.0, con crédito en la descripción). Créditos en `creditos-imagenes.md`. Voz sintética AI33 «Nico»; sin música ni material de terceros.
- Marca: Apple es una marca registrada de un tercero; el video es una historia independiente, sin logo, sin productos con marca en imagen y con aviso de «no oficial» en la descripción.
- Audiencia: `para_ninos: false`
- IA sintética/alterada: `ia_realista: false` (dibujos con código y una foto de archivo real; la voz sintética sola no lo obliga, §13.8)
- Promoción pagada: `false`
- Restricciones: `restriccion_edad: false`. Límites de dinero: solo historia y conceptos; el aviso educativo exacto va una vez, antes de los hashtags.
- Revisión de contenido reutilizado: contenido 100 % propio.

## Distribución
- Playlist: serie «Así nacieron» (partes 1 a 3: Avianca, Juan Valdez, Ford). Con esta cierra la serie. Playlist por crear en el canal.
- Visibilidad: `private`, `programado: null`. La decide el usuario.

## Puntos por revisar antes de aprobar
1. **Canal de dinero sin crear (bloqueante).** `revisar` da un único error: «La cuenta 'dinero' no esta en config.json». Pendiente de Felipe: crear el canal, autorizarlo y agregarlo a `config.json` con su `canal_id`. Después, cambiar `cuenta` en `youtube.json` por el alias real. «Suscríbete a este canal» ya no nombra ningún canal.
2. Usos de la marca: revisar que el usuario esté cómodo con nombrar a Apple en título, etiquetas y miniatura (texto «APPLE | ASÍ NACIÓ», sin logo). Es historia de la empresa, no contenido oficial.
3. Elegir el nombre definitivo de archivos (§7.2) con el nombre real del canal y confirmar la categoría 27.

## Decisiones y porqué
- `ia_realista: false`: no hay imágenes generadas que parezcan reales.
- Plantilla de Historia (§10.4): pregunta de entrada, contexto, qué se reconstruye, nota de recreaciones y de «no oficial», pregunta para comentar con suscripción genérica, capítulos, fuentes, créditos, aviso exacto y 3 hashtags.
- Datos discutidos (garaje, precio de NeXT, fecha de Wayne, fecha del iMac) se dicen como discusión o se dejan fuera, igual que en el guion; el «garaje» se presenta como mito/realidad.
- Sin consejos de inversión (NARRADOR.md §5): no hay valor de acciones, salida a bolsa ni recomendaciones. Se aclara en la descripción que no se habla de acciones como inversión.
