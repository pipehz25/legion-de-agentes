# FICHA MAESTRA — Enron: la empresa más admirada de EE. UU. que se hundió en semanas (caso real)

## Identificación
- Content ID: di-enron
- Canal / Channel ID: pendiente. La línea de dinero (historia económica) aún no tiene canal en `legion/03-publicador/config.json`; el envío usa el alias provisional `dinero`, que no existe. Falta que Felipe cree el canal, lo autorice y lo agregue (alias, `canal_id`, `categoria`, `linea`).
- Proyecto / Familia: Narrador, nicho `dinero`, plantilla de Historia (§10.4) con límites de dinero (sin consejos de inversión)
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-12-08
- Fecha de última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## Tema, narrativa y aprobaciones
- Tema: caída de Enron (quiebra del 2 de diciembre de 2001): contabilidad a valor de mercado, sociedades fuera de balance, las siete semanas de 2001, lo que decidieron los tribunales (Arthur Andersen, Fastow, Skilling, Lay) y la ley Sarbanes-Oxley.
- Enfoque: caso judicial real. Solo hechos probados y condenas firmes, dichas con precisión: la condena de Arthur Andersen se anuló en 2005 (Corte Suprema); Fastow se declaró culpable; Skilling fue condenado y su pena se redujo en 2013; la condena de Kenneth Lay se anuló por su muerte antes de apelar, así que ante la ley no quedó condenado. En título, descripción y etiquetas no se llama «condenado» a Lay (solo aparece su nombre como etiqueta).
- Título inicial y definitivo: el de `meta.json`, sin cambios (79 caracteres).
- Descripción definitiva: en `youtube.json` (campo `texto`, 4.142 bytes; tope 5.000)
- Guion aprobado: `animados/propios/di-enron/guion.json` (voz AI33, 69 escenas)
- Estado del Short opcional: ninguno
- Aprobaciones y excepciones: ninguna todavía. Excepción técnica: el MP4 no lleva música ni efectos porque falta la biblioteca de sonido en esta PC.

## SEO
- Keyword principal: Enron
- Keywords secundarias: quiebra de Enron, Arthur Andersen, Sarbanes-Oxley, historia económica, fraude contable
- Título público final: Enron: la empresa más admirada de EE. UU. que se hundió en semanas (caso real)
- Descripción pública final: ver `youtube.json`
- Tres hashtags: #HistoriaEconomica #Enron #Empresas
- 25 etiquetas: Enron, caída de Enron, quiebra de Enron, escándalo de Enron, Enron 2001, historia económica, historia del dinero, historia financiera, Arthur Andersen, Sarbanes-Oxley, ley Sarbanes-Oxley, Jeffrey Skilling, Kenneth Lay, Andrew Fastow, contabilidad a valor de mercado, fraude contable, empresas que quebraron, Wall Street, Houston Texas, crisis corporativa, mito o realidad, por qué quebró Enron, historia de las empresas, 2001, diciembre de 2001
- Conteo técnico: 25 etiquetas, 464 caracteres computados (máximo 500). Sin nombres de canales.
- Categoría e idioma: 27 Educación (confirmar al crear el canal); español
- Capítulos reales (de `meta.json`): 00:00 Introducción · 00:40 La empresa más admirada · 01:29 Cuentas que nadie entendía · 02:39 Menos de siete semanas · 04:05 La auditora y los tribunales · 05:12 La ley que vino después

## Archivos
- Nombre del MP4 (§7.2): `enron-quiebra-caida-dinero-video-largo.mp4` (el canal en el nombre es provisional). Archivo actual: `salidas/narrador/di-enron/di-enron.mp4`
- SHA-256 del MP4: `38f2ca488e9f5008632f9b689a39adb7a8516fab5bd4773df777cfece1416e39`; duración 374,6 s (6:14), 1920x1080, -14,0 LUFS (según `revisar` y `meta.json`)
- Nombre de miniatura: `enron-quiebra-caida-dinero-miniatura-largo.jpg` (actual: `salidas/narrador/di-enron/miniatura.jpg`, 1280x720, 115.574 bytes, SHA-256 `B3C641DD75A1C4964A414B0F80EC96B3344366F113F521404557577A58B02539`).
- Revisión de la miniatura: texto «DE 90 DÓLARES A 26 CENTAVOS» (blanco y dorado) sobre la comparación de dos tarjetas. La cifra 0,26 (30 de noviembre de 2001) queda libre y legible a la derecha; el texto tapa la mitad de la tarjeta de la izquierda, pero el «90» ya está en el propio titular, así que no se pierde ninguna cifra. Buen contraste, una sola idea, sin logos. No se cambió.
- Subtítulos: `salidas/narrador/di-enron/di-enron.srt` (nombre §7.2: `...-subtitulos-es.srt`)
- Almacenamiento original: PC de Felipe; el MP4 no viaja por GitHub.

## Derechos y compliance
- Fuentes: ver `fuentes.md` (con URLs) y la lista en la descripción (15 enlaces) y el comentario fijado (`comentario-fuentes.txt`).
- Licencias: 3 imágenes de Wikimedia Commons como elemento: Corte Suprema (Joe Ravi, CC BY-SA 3.0, acreditada con autor, licencia y enlace en la descripción); Houston (Carol M. Highsmith) y firma de la Sarbanes-Oxley (The Bush White House), dominio público. Voz sintética AI33; sin música ni material de terceros.
- Audiencia: `para_ninos: false`
- IA sintética/alterada: `ia_realista: false` (dibujos con código y fotos de archivo reales; la voz sintética sola no lo obliga, §13.8)
- Promoción pagada: `false`
- Restricciones (`restriccion_edad`): `false`. Tema económico y judicial sin violencia gráfica.
- Revisión de contenido reutilizado: contenido 100 % propio.

## Distribución
- Playlist: ninguna (por crear: historia del dinero).
- Visibilidad: `private`, `programado: null`. La decide el usuario.

## Puntos por revisar antes de aprobar
1. **Canal de dinero sin crear (bloqueante).** `revisar` da un único error: «La cuenta 'dinero' no esta en config.json». «Suscríbete a este canal» no nombra ningún canal.
2. **Sin música ni efectos:** el MP4 salió sin sonido de biblioteca; decidir si se rehace con sonido en una PC que la tenga antes de subirlo.
3. Con el canal creado, confirmar categoría 27 y renombrar los archivos con el canal real.
4. Las fuentes de la descripción son 15 de las 20 del comentario fijado (por el tope de 5.000 bytes); las demás siguen en `comentario-fuentes.txt`.

## Decisiones y porqué
- Descripción reescrita desde `descripcion.txt` a la estructura §10.2/§10.4: pregunta, contexto, qué se reconstruye (con la precisión de qué condenas quedaron en firme y cuáles se anularon), nota de recreaciones dibujadas, «Contenido educativo, no es asesoría financiera.» en el cuerpo, pregunta para comentar con «suscríbete a este canal», capítulos de `meta.json`, fuentes con enlaces, créditos de Commons, aviso exacto una sola vez y 3 hashtags. Se quitó «las fuentes están en el primer comentario» porque van en la descripción.
- Sin nombrar a Lay como condenado en ningún campo público de metadatos; en el video se explica que su condena se anuló.
- Sin consejos de inversión (NARRADOR.md §5).
