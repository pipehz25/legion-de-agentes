# FICHA MAESTRA — Kunsthal de Róterdam (2012): siete obras, una estufa y un «Picasso» falso

## Identificación
- Content ID: en-gk-kunsthal-2012
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`, aún sin generar), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia ladrillo y carbón #221014 / #a8323f
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo de siete obras en el Kunsthal de Róterdam, hacia las 3 a. m. del 16 de octubre de 2012: 2 min 48 s dentro según la fiscalía; arrestos en Rumanía en enero de 2013; cenizas de una estufa (al menos tres óleos, sin vínculo probado con los robados); condenas de 2013 y 2014 y unos 18 millones de euros que los condenados deben reembolsar a los aseguradores; el «Picasso» enterrado de 2018 resultó ser una falsificación de un grupo de teatro belga. Veredicto del canal: BUSTED, con las obras sin aparecer. Se cuenta qué pasó y qué dijeron fiscales y tribunales, nunca cómo se entró.
- Sensibilidad: sin violencia ni armas. No se nombra a nadie (ni a los condenados, ni a la madre, ni al cuarto hombre, ni a los no condenados): «the ringleader», «his mother», «the prosecutor», «the museum director». Lo discutido se dice como discusión: tiempo dentro, valor, cómo los atraparon, la estufa («Unproven»). Sin estereotipos de Rumanía: solo como lugar. No se muestra ninguna obra: solo autor y título en texto y marcos vacíos.
- Título (85 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: kunsthal heist (con art heist, museum heist, stolen paintings y stolen picasso)
- Secundarias: real life heist, heist documentary, true crime documentary, art theft
- Hashtags: #truecrime #heist #kunsthal
- 25 etiquetas, 422 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · A Museum After Dark · Three in the Morning · Under Three Minutes · The Road East · The Stove · What the Ash Can't Say. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir (el mismo texto en los dos).

## Archivos
- MP4: `kunsthal-heist-rotterdam-2012-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-kunsthal-2012/en-gk-kunsthal-2012.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `kunsthal-heist-rotterdam-2012-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, la hace el orquestador: «7 MASTERPIECES / IN THE STOVE?», sello BUSTED; aún no existe)
- Subtítulos: `en-gk-kunsthal-2012.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (UPI, The Art Newspaper, CBS, Irish Times, DutchNews, AP, NBC, NPR, NL Times, RTÉ, Interpol).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33). Ninguna obra reproducida ni descrita visualmente.
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia).

## Decisiones y su porqué
- **Título del guion.** «Under 3 Minutes»: 2:48 (fiscalía). «Then a Mother Said She BURNED Them All»: es lo que ella declaró (la maleta con las obras) y luego retiró; la voz lo aclara como «Unproven». Opcional más prudente: «…Then a Mother Said She BURNED Them» (82). Búsqueda en YouTube: ningún título igual.
- La descripción no da por hecho lo discutido (la estufa, el tiempo exacto, cómo los atraparon, el valor), no nombra a nadie y no dice nada que no diga el guion; la madre es «one woman».
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura, los tiempos reales de capítulos y la voz.
- Frases de la voz con correcciones propuestas, antes de generarla: ver «Verificación» en `fuentes.md` (f47-f48, f62, f32, f41, f44) y los 3 datos nuevos.
- Revisar la pronunciación de Kunsthal, Tulcea, Meijer de Haan y Moldova al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar (2026-12-11, sin MP4, con `LEGION_ESPACIO=gta`): el único error es que el MP4 no existe; sin avisos; 25 etiquetas, 422 caracteres. Repetir con el MP4.
