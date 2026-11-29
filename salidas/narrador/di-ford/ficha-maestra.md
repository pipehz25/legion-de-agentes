# FICHA MAESTRA — ¿Cómo nació Ford? (Así nacieron, parte 3 de 4)

## Identificación
- Content ID: di-ford
- Canal / Channel ID: pendiente. La línea de dinero (historia económica) aún no tiene canal en `legion/03-publicador/config.json`; el envío usa el alias provisional `dinero`, que no existe. Falta que Felipe cree el canal y lo agregue (alias, `canal_id`, `categoria`, `linea`).
- Proyecto / Familia: Narrador, nicho `dinero`, familia «dinero» del manual (§10.4: se usa la plantilla de Historia, sin consejos de inversión)
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-11-28
- Fecha de última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## Tema, narrativa y aprobaciones
- Tema: nacimiento de Ford Motor Company (1903), Modelo T (1908), línea de ensamblaje móvil (1913), día de cinco dólares (1914), disputa Dodge v. Ford (1919) y fin del Modelo T (1927).
- Enfoque aprobado: historia económica y conceptos (producción en serie, costo oculto de la rotación, repartir o reinvertir). Sin consejos de inversión ni promesas de ganancia; sin logos como elemento gráfico.
- Título inicial y definitivo: «¿Cómo nació Ford? Del Modelo T a la línea de ensamblaje (1903-1927)» (67 caracteres)
- Descripción definitiva: en `youtube.json` (campo `texto`, 4.063 caracteres)
- Guion aprobado: `animados/propios/di-ford/guion.json` (voz AI33 Nico, 83 escenas)
- Estado del Short opcional: ninguno
- Aprobaciones y excepciones: ninguna todavía

## SEO
- Keyword principal: cómo nació Ford
- Keywords secundarias: historia de Ford, Henry Ford, Modelo T, línea de ensamblaje, producción en serie, día de cinco dólares, hermanos Dodge, historia económica
- Título público final: ver arriba
- Descripción pública final: ver `youtube.json`
- Tres hashtags: #HistoriaEconomica #Ford #ModeloT
- 25 etiquetas: historia de Ford, cómo nació Ford, Henry Ford, Ford Motor Company, Modelo T, Ford Modelo T, línea de ensamblaje, producción en serie, historia económica, historia de las empresas, así nacieron, cinco dólares al día, Highland Park, hermanos Dodge, Dodge v. Ford, Modelo A, historia del automóvil, primer carro barato, Detroit, revolución industrial, historia de los negocios, cómo se fundó Ford, Henry Ford historia, ensamblaje móvil, empresas famosas
- Conteo técnico de etiquetas: 25 etiquetas, 474 caracteres (`revisar`)
- Categoría e idioma: 27 Educación (la de la línea de historia; confirmar al crear el canal); español
- Capítulos reales: 00:00 Introducción · 00:46 Un lujo para pocos · 01:31 Un carro y una línea · 02:47 Cinco dólares al día · 03:43 El éxito y sus tensiones · 04:57 El carro que se quedó viejo · 05:55 Lo que dejó

## Archivos
- Nombre del MP4 (manual §7.2): `como-nacio-ford-modelo-t-historia-economica-dinero-video-largo.mp4` (el canal en el nombre es provisional: cambiar `dinero` por el nombre del canal cuando exista). Archivo actual: `salidas/narrador/di-ford/di-ford.mp4`
- Hash SHA-256: `e4f537740e52769254d1e11d247cd93ff835483de1cb8c145909e10a71fde98b` (de `revisar`; cambia si se vuelve a exportar)
- Duración y resolución: 404,6 s (6:44), 1920x1080, -14,0 LUFS
- Nombre de miniatura: `como-nacio-ford-modelo-t-historia-economica-dinero-miniatura-largo.jpg` (archivo actual: `salidas/narrador/di-ford/miniatura.jpg`)
- Dimensiones y hash: 1280x720, JPG de unos 150 KB, SHA-256 `E61CEF68E8E7D46712D5E336848493081D94725C4A1A228C5A41CDD8EFDC2E45`
- Subtítulos: `salidas/narrador/di-ford/di-ford.srt` (nombre §7.2: `...-subtitulos-es.srt`)
- Almacenamiento original: `salidas/narrador/di-ford/` y copia en `%USERPROFILE%\Downloads\Narrador-videos\di-ford\` (los MP4 no viajan por GitHub)

## Derechos y compliance
- Fuentes: 13 fuentes no gráficas en la descripción (Wikipedia, Ford Motor Company, History.com, Automotive History, Hagley, EBSCO, The Henry Ford, Casebriefs, Google Arts & Culture, Cambridge Core); lista completa en `fuentes.md`. Dos fuentes por dato.
- Licencias: 4 fotos de Wikimedia Commons como elemento del diseño: 2 de dominio público (Library of Congress; Detroit Publishing Company), 1 CC0 (Dorevabelfiore) y 1 CC BY 2.0 (GPS 56 from New Zealand, con crédito en la descripción y en pantalla). Créditos en `creditos-imagenes.md`. Voz sintética AI33 «Nico»; sin música ni material de terceros.
- Audiencia: `para_ninos: false`
- IA sintética/alterada: `ia_realista: false`. Dibujos hechos con código y fotos de archivo reales, sin escenas realistas generadas; la voz sintética sola no lo obliga (§13.8). La descripción dice que las escenas son recreaciones dibujadas.
- Promoción pagada: `false`
- Restricciones: `restriccion_edad: false` (sin violencia gráfica ni temas sensibles). Límites de dinero: solo historia y conceptos; el aviso educativo exacto va una vez, antes de los hashtags.
- Revisión de contenido reutilizado: contenido 100 % propio.

## Distribución
- Playlist: serie «Así nacieron» (partes 1 y 2: ver `datos/narrador/temas.json`; parte 4: Apple, pendiente). Playlist por crear en el canal.
- Visibilidad: `private`, `programado: null`. La visibilidad final y la hora las decide el usuario.

## Puntos por revisar antes de aprobar
1. **Canal de dinero sin crear (bloqueante).** `revisar` da un único error: «La cuenta 'dinero' no esta en config.json». Pendiente de Felipe: crear el canal, autorizarlo y agregarlo a `config.json` con su `canal_id`. Al hacerlo, cambiar `cuenta` en `youtube.json` por el alias real, y el CTA «suscríbete a este canal» de la descripción por el nombre correcto del canal.
2. **Fotos del Modelo T con «Ford» legible en el carro.** En tres escenas (`c2-modelo-t`, `c4-quince` y `c5-viejo`) se ven fotos de Commons del Modelo T donde se lee «Ford» en el carro. Está pendiente que el usuario decida si se cambian (el guion pedía evitar logos y marcas como protagonista). Si se cambian y el MP4 se vuelve a exportar, solo cambian el SHA-256 y la duración: volver a correr `revisar` y actualizar esta ficha.
3. Elegir el nombre definitivo de archivos (§7.2) con el nombre real del canal.
4. Confirmar que la categoría 27 sirve para la línea de dinero.

## Decisiones y porqué
- `ia_realista: false`: no hay imágenes generadas que parezcan reales.
- Plantilla de Historia (§10.4) con pregunta de entrada, contexto, qué se reconstruye, nota de recreaciones, pregunta para comentar y suscripción, capítulos, fuentes, créditos de imágenes, aviso exacto y 3 hashtags. Se dejaron fuera las dos fotos que no son fuente textual para ahorrar espacio (siguen en la sección de imágenes).
- Se dice «spoiler: es un mito» sobre que Ford inventó el automóvil porque el video lo resuelve (Benz, 1886; dos fuentes en `fuentes`).
- Datos discutidos (fecha de fundación, número de inversionistas, precios exactos, año de la demanda, motivos del día de cinco dólares) se dicen como discusión o se dejan fuera, igual que en el guion.
- Sin consejos de inversión (NARRADOR.md §5): la descripción no recomienda comprar ni vender nada.
- La miniatura se envía como JPG (`miniatura.jpg`): `revisar` no puso reparos.
