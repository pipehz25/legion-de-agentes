# FICHA MAESTRA - Sismo mientras conduces: qué hacer paso a paso

## Identificación
- Content ID: sh-su-sismo-carro
- Canal: cuenta `superv-1` de `legion/03-publicador/config.json` (canal SALIR VIVO, categoría 27). Si la cuenta sigue `activa: false`, no se sube nada hasta activarla.
- Proyecto / Familia: Narrador, nicho supervivencia, formato «qué hacer si…» (D-23, línea de Juliana)
- Formato: Short (vertical 1080x1920, 52.1 s)
- Fecha de creación: 2026-12-08
- Estado actual: **pendiente de aprobación del usuario**

## Tema y decisiones
- Título definitivo: «Sismo mientras conduces: qué hacer paso a paso» (46 caracteres)
- Descripción: campo `texto` de `youtube.json`, con gancho, explicación, nota de voz sintética, pregunta para comentar con suscripción a SALIR VIVO, FUENTES, aviso educativo exacto en su propio párrafo y 3 hashtags.
- Guion: `animados/propios/sh-su-sismo-carro/guion.json` (voz sintética AI33, ya generada).
- Alcance y límites: ver la nota del guion; sin guía oficial colombiana accesible, las recomendaciones salen de las fuentes citadas y lo colombiano es solo el 123. La descripción lo dice. Sin técnicas de riesgo ni primeros auxilios.
- Comparación Evita/Haz: «Evita» a la izquierda con equis y «Haz» a la derecha con visto, para que ningún visual sugiera lo contrario del consejo.
- Sin enlace a video largo relacionado. No se añadió #Shorts a los hashtags.

## SEO
- Keyword principal: qué hacer si te agarra un sismo en el carro
- 25 etiquetas: ver `youtube.json`. Idioma: español; categoría 27.

## Archivos
- MP4: `salidas/narrador/sh-su-sismo-carro/sh-su-sismo-carro.mp4`; nombre §7.2: `sismo-carro-que-hacer-salir-vivo-short.mp4`
- SHA-256: `16913e6d517f17e12c1b1369ca0a5289f3806da82999dcd7735b00a31ff1700c`
- Miniatura: `salidas/narrador/sh-su-sismo-carro/portada.jpg`; nombre §7.2: `sismo-carro-que-hacer-salir-vivo-miniatura-short.jpg`

## Derechos y compliance
- Contenido 100 % propio: dibujos con código, sin material de terceros. Este video salió SOLO CON VOZ: la biblioteca de sonido (`animados/sonidos/`) no está en esta PC (falta bajar con git pull).
- Voz sintética (AI33) declarada en la descripción. `ia_realista: false`.
- `para_ninos: false`, `promocion_pagada: false`, `restriccion_edad: false`.
- Salud/seguridad: contenido informativo basado en recomendaciones oficiales; aviso educativo exacto una sola vez.
- `privacidad: private`, `programado: null`.

## Por revisar antes de aprobar
1. Activar la cuenta superv-1 y confirmar que este Short va a SALIR VIVO.
2. Revisar el alcance y los límites de fuentes.
3. Decidir si se re-renderiza con música y efectos cuando exista la biblioteca de sonido.
