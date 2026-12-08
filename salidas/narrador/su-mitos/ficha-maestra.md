# FICHA MAESTRA — ¿Qué mitos de supervivencia pueden matarte? 4 consejos de película que los médicos desmienten

## Identificación
- Content ID: su-mitos
- Canal: cuenta `superv-1` de `legion/03-publicador/config.json` (SALIR VIVO; confirmar `canal_id` y que la cuenta esté activa antes de subir)
- Familia: Narrador, nicho `supervivencia`; plantilla de Historia (manual §10.4) con tema de salud; formato «mito o realidad»
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-12-08
- Última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## REVISIÓN DE SALUD (obligatoria, bloqueante)
- **Es un tema de salud (primeros auxilios, mordedura de serpiente, congelación, hipotermia, picadura de medusa). NO se publica sin revisión de una persona con formación en salud** (NARRADOR.md §5). Debe revisar: cada «no» que se dice (no chupar, no cortar, torniquete apretado, no frotar con nieve, no dar alcohol a quien tiene hipotermia, orina en la medusa), la explicación de por qué son falsos y que ningún momento se lea como procedimiento.
- La descripción lleva «No reemplaza la consulta médica», que no es una guía de primeros auxilios y el aviso de llamar al 123 en Colombia o al número de emergencias del país. Lo mismo se dice dentro del video (frases f4 y f34).
- Riesgo de tutorial: el video no da pasos de qué hacer (se dejaron fuera vinagre, agua tibia, posiciones y vendas); la respuesta correcta siempre es atención profesional.
- Friends: se menciona la serie y el año (1997) solo como hecho en la descripción y el guion. Sin nombres de actores ni marcas de Friends en título, etiquetas ni miniatura; no se dibujan personajes ni logo.

## Tema y narrativa
- Tema: cuatro mitos de supervivencia de película (chupar el veneno, frotar con nieve una congelación, un trago contra el frío, orinar sobre una medusa), su origen y por qué son falsos.
- Enfoque: explicación general con fuentes oficiales y médicas (OMS, OPS, CDC/NIOSH, MedlinePlus, Manual MSD, Harvard, Clínica Cleveland, INS), una pregunta, una cifra para adivinar y cuatro rondas de «¿mito o realidad?».
- Título (93 caracteres): «¿Qué mitos de supervivencia pueden matarte? 4 consejos de película que los médicos desmienten».
- Miniatura: «¿MITO O REALIDAD? / 4 CONSEJOS QUE PUEDEN MATARTE» sobre foto de Commons de la serpiente (CC BY 2.0); sin actores ni marcas.
- Descripción: campo `texto` de `youtube.json`.
- Guion: `animados/propios/su-mitos/guion.json` (voz AI33, 92 escenas).

## Decisiones y porqué
- Sin consejos médicos ni procedimientos: solo desmentir el mito y remitir a profesional y a emergencias.
- Hashtags: #supervivencia #mitos #salud.
- Etiquetas: 25 (495 caracteres según `revisar`), sin nombres de actores, de la serie ni «Friends».
- Descripción con 10 fuentes principales; las 25 completas van en el comentario fijado (`comentario-fuentes.txt`).
- Imágenes: Bothrops asper (CC BY 2.0, caspar s) y medusa (CC BY-SA 3.0, Luc Viatour) con crédito en la descripción; grabado de Larrey en dominio público (`creditos-imagenes.md`).
- `restriccion_edad: false`: sin imágenes gráficas (ni heridas ni víctimas); la decisión final la toma una persona en Studio.
- `ia_realista: false` (dibujos con código y fotos de archivo reales; la voz sintética se declara en la descripción); `para_ninos: false`; `promocion_pagada: false`.

## SEO
- Keyword principal: mitos de supervivencia
- Secundarias: mito o realidad, mordedura de serpiente, hipotermia, picadura de medusa, mitos de primeros auxilios
- Categoría e idioma: 27 Educación; español
- Capítulos (`meta.json`): 00:00 Introducción · 00:45 El veneno que nadie saca · 02:13 Nieve sobre el hielo · 03:18 El trago que enfría · 04:28 La medusa de la televisión · 05:47 Lo que sí salva

## Archivos
- MP4 (§7.2): `mitos-supervivencia-consejos-pelicula-salir-vivo-video-largo.mp4` (actual: `salidas/narrador/su-mitos/su-mitos.mp4`)
- SHA-256: `8a0bec91c54a22c6cc511650dbf1ba3698d319de0ff6aa408bf811ceb32b0269` (de `revisar`; cambia si se reexporta)
- Duración: 417 s (6:57), 1920x1080, -14,0 LUFS
- Miniatura: `mitos-supervivencia-consejos-pelicula-salir-vivo-miniatura-largo.jpg` (actual: `miniatura.jpg`)
- Subtítulos: `su-mitos.srt`
- Comentario fijado: `comentario-fuentes.txt`

## Derechos y compliance
- Fuentes: 25 en `fuentes.md` y el comentario fijado; 10 en la descripción.
- Voz sintética AI33 declarada. Música y efectos de la biblioteca propia; sin material de terceros.
- Aviso educativo exacto (`youtube.aviso`), una sola vez, antes de los hashtags.

## Distribución
- `privacidad: private`, `programado: null`; decide el usuario.
- Pantallas finales y tarjetas: pendientes en Studio.

## Por revisar antes de aprobar
1. **Revisión de una persona con formación en salud (bloqueante).**
2. Confirmar canal `superv-1` (`canal_id`, cuenta activa) y renombrar archivos (§7.2).
3. Confirmar la miniatura.
4. Decisión de `restriccion_edad: false`.
