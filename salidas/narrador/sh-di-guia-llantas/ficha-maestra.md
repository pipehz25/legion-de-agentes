# FICHA MAESTRA - ¿Por qué una fábrica de llantas regaló una guía de restaurantes?

## Identificación
- Content ID: sh-di-guia-llantas
- Canal: cuenta `dinero` (historia económica, línea de Felipe, D-19 y D-26). Esa cuenta aún no existe en `legion/03-publicador/config.json`: falta crearla con su `canal_id` y confirmar el canal; hasta entonces no se sube nada.
- Proyecto / Familia: Narrador, nicho dinero, formato «historia con mecanismo» (D-25, D-26)
- Formato: Short (vertical 1080x1920, 56.8 s)
- Fecha de creación: 2026-12-03
- Estado actual: **pendiente de aprobación del usuario**

## Tema y decisiones
- Título definitivo: «¿Por qué una fábrica de llantas regaló una guía de restaurantes?» (64 caracteres)
- Mecanismo que explica: bienes complementarios (regalar la guía para vender más llantas)
- Descripción: campo `texto` de `youtube.json`: gancho, explicación, nota de voz sintética y recreaciones, pregunta para comentar con suscripción, FUENTES, «Contenido educativo, no es asesoría financiera.», el aviso educativo exacto en su propio párrafo y 3 hashtags.
- Guion: `animados/propios/sh-di-guia-llantas/guion.json` (voz AI33 ya generada; el texto de las frases no se cambió; solo se ajustaron escenas y textos en pantalla).
- Alcance y límites: historia y concepto, sin consejos de inversión ni promesas de rentabilidad (NARRADOR.md §5). La burla de los distribuidores es una recreación genérica, no un dato histórico; no se usa la historia de la guía como calza de una mesa (una sola fuente).
- Sin logos ni marcas dibujadas (D-19): personajes y objetos genéricos.
- No se añadió #Shorts a los hashtags (el formato lo decide la duración y el video vertical).

## SEO
- Keyword principal: bienes complementarios
- 25 etiquetas: ver `youtube.json`. Idioma: español; categoría 27 (o la de la cuenta).

## Archivos
- MP4: `salidas/narrador/sh-di-guia-llantas/sh-di-guia-llantas.mp4`; nombre §7.2: `guia-llantas-bienes-complementarios-dinero-short.mp4`
- Duración medida: 56.800 s (límite 60 s)
- SHA-256: `7f412579ad4560a920d3756be2417a3ae9864b71d624ba168376ca85fb078587`
- Miniatura: `salidas/narrador/sh-di-guia-llantas/portada.jpg` (cuadro 0); nombre §7.2: `guia-llantas-bienes-complementarios-dinero-miniatura-short.jpg`
- Sonido: sin música ni efectos (la biblioteca animados/sonidos/ no está en esta PC); solo voz nivelada.

## Derechos y compliance
- Contenido 100 % propio: dibujos con código, sin material de terceros.
- Voz sintética (AI33) declarada en la descripción. `ia_realista: false`.
- `para_ninos: false`, `promocion_pagada: false`, `restriccion_edad: false`.
- Aviso educativo exacto una sola vez.
- `privacidad: private`, `programado: null`.

## Por revisar antes de aprobar
1. Crear/activar la cuenta `dinero` con su canal_id y confirmar que este Short va a ese canal.
2. Aprobar la miniatura (cuadro 0 del video) o pedir otra.
3. Si se hace git pull y llega la biblioteca de sonidos, volver a correr producir.mjs para que el video salga con música y efectos.
