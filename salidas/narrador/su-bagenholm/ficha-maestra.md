# FICHA MAESTRA — Su cuerpo llegó a 13,7 grados y volvió a la vida: el caso de Anna Bågenholm

## Identificación
- Content ID: su-bagenholm
- Canal: cuenta `superv-1` de `legion/03-publicador/config.json` (SALIR VIVO). `revisar` no marcó error; confirmar el `canal_id` antes de subir.
- Familia: Narrador, nicho `supervivencia`; plantilla de Historia (manual §10.4) con tema de salud
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-12-09
- Última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## REVISIÓN DE SALUD (obligatoria, bloqueante)
- **NO se publica (ni el largo ni sus Shorts) sin revisión de una persona con formación en salud** (NARRADOR.md §5). Siempre privado primero (D-22).
- Tema de salud: hipotermia y reanimación. La revisora debe confirmar: (1) la frase f25 («una máquina que hace el trabajo del corazón y los pulmones, y su temperatura subió muy despacio»); (2) las señales de hipotermia de f18 (NHS y MedlinePlus); (3) el mito de f31 a f34 y que no invite a hacer nada en casa; (4) la llamada al 123 de f35; (5) que la analogía del carro (f20) y «cada grado menos, necesita menos oxígeno» (f21) estén bien dichas.
- Límites cumplidos: ningún procedimiento paso a paso; no se nombra la reanimación cardiopulmonar ni el recalentamiento; sin cifras ni tiempos de tratamiento. La descripción lleva «Contenido educativo, no reemplaza la consulta médica; en una emergencia en Colombia llama al 123» y el aviso educativo exacto.
- **Personas vivas** (Anna Bågenholm y Mads Gilbert): solo hechos con fuente; ninguna cita inventada ni atribuida; nada de vida privada, compañeros de esquí por nombre, familia ni lo que sintió. Personajes dibujados genéricos, sin retratos ni fotos de personas. Si ella o su entorno lo pidieran, retirar.

## Tema y narrativa
- Tema: el caso de Anna Bågenholm (Noruega, 1999): 80 minutos bajo el hielo, 13,7 °C, primer latido a las 22:15, unas nueve horas de trabajo médico, recuperación; qué es la hipotermia y por qué el frío frena el cuerpo; mito de «caliente y muerto».
- Título (75 caracteres): «Su cuerpo llegó a 13,7 grados y volvió a la vida: el caso de Anna Bågenholm».
- Descripción: campo `texto` de `youtube.json` (estructura §10.2, con capítulos de `meta.json`, 8 fuentes principales y 5 imágenes acreditadas).
- Guion: `animados/propios/su-bagenholm/guion.json` (voz AI33, 77 escenas, 6:46).

## Decisiones y porqué
- Aviso de salud y del 123 en un párrafo propio, antes de la nota de recreaciones; aviso educativo exacto una sola vez, antes de los hashtags.
- Discrepancias dichas de forma segura (ver `nota` del guion): días hasta despertar, hora del primer latido (22:15), 80 minutos, profesión en 1999, récord «en su momento».
- Etiqueta «13.7 grados» con punto: el validador rechaza comas en etiquetas (§11.2).
- Hashtags: #supervivencia #hipotermia #HistoriaReal.
- `restriccion_edad: false`: sin imágenes gráficas; la decisión final la toma una persona en Studio.
- `ia_realista: false`: dibujos con código y fotos de archivo reales; la voz sintética se declara en la descripción.

## SEO
- Keyword principal: Anna Bågenholm
- Secundarias: hipotermia, qué es la hipotermia, temperatura corporal más baja, nadie está muerto hasta que está caliente y muerto, historias de supervivencia
- 25 etiquetas (446 caracteres según `revisar`), en `youtube.json`
- Categoría e idioma: 27 Educación; español
- Capítulos (`meta.json`): 00:00 Introducción · 00:42 El arroyo helado · 01:31 13,7 grados · 02:24 Por qué el frío protege · 03:29 Nueve horas · 04:25 Caliente y muerto · 05:21 La vuelta

## Archivos
- MP4 (§7.2): `anna-bagenholm-hipotermia-salir-vivo-video-largo.mp4` (canal provisional). Actual: `salidas/narrador/su-bagenholm/su-bagenholm.mp4`
- SHA-256: `81fefa0557521e25362ece02a223694864c7f0e6152445a3bb9000e37bd53487` (de `revisar`; cambia si se reexporta)
- Duración: 406,2 s (6:46), 1920x1080, -14,0 LUFS
- Miniatura: `anna-bagenholm-hipotermia-salir-vivo-miniatura-largo.jpg` (actual: `miniatura.jpg`, texto «13,7 °C Y VOLVIÓ»)
- Subtítulos: `su-bagenholm.srt`

## Derechos y compliance
- Fuentes: 14 en `fuentes.md`; 8 en la descripción; lista completa para el comentario fijado.
- Licencias (`creditos-imagenes.md`): CC0 (hospital 2022), CC BY 3.0 (hospital 2010), CC BY-SA 3.0 (Sildviktind), CC BY 2.0 (cascada), CC BY-SA 2.0 (Sea King); todas acreditadas en la descripción y rotuladas como ilustrativas.
- Voz sintética AI33 declarada. Música y efectos de la biblioteca propia; sin material de terceros.
- `para_ninos: false`; `promocion_pagada: false`

## Distribución
- `privacidad: private`, `programado: null`; decide el usuario.
- Pantallas finales y tarjetas: pendientes en Studio.

## Por revisar antes de aprobar
1. **Revisión de una persona con formación en salud (bloqueante; también para los Shorts).**
2. Confirmar canal `superv-1` (`canal_id`) y renombrar archivos (§7.2).
3. Confirmar la miniatura (`miniatura.jpg`).
4. Decisión de `restriccion_edad: false`.
5. Crear el comentario fijado con las fuentes completas (`fuentes.md`); no existe aún `comentario-fuentes.txt`.
