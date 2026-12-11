# FICHA MAESTRA — Museo Isabella Stewart Gardner (Boston, 1990): el caso abierto

## Identificación
- Content ID: en-gk-gardner-1990
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_a6YaeYIc6oXYWy63PGIu`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia (fondo #0f1218, brillo #4a5563)
- Fecha: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo al Museo Isabella Stewart Gardner, Boston, madrugada del 18 de marzo de 1990: 13 obras, valor estimado de 500 millones de dólares, dos hombres con uniforme de policía, 81 minutos dentro. Caso ABIERTO: sin arrestos por el robo y sin obra recuperada; el FBI dijo en 2013 que identificó a los ladrones y nunca los nombró; recompensa de hasta 10 millones. Se cuenta qué pasó y qué se sabe, nunca cómo repetirlo.
- Sensibilidad: no se nombra ni se acusa a nadie; nada sobre el vigilante en la descripción (en el video solo lo que dice el guion: rompió el protocolo según el museo, siempre negó participación y nunca fue sospechoso oficial); sin teléfono ni correo del museo ni del FBI. «Largest property crime in U.S. history» atribuido al FBI; el valor siempre como «an estimated $500 million». Obras solo como marcos vacíos.
- Título (90 caracteres, dentro de 55–90): el del guion, sin cambios.
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: gardner museum heist
- Secundarias: isabella stewart gardner, gardner museum theft, boston art heist, largest art theft, unsolved heist
- Hashtags: #truecrime #heist #gardnermuseum
- 25 etiquetas, 463 caracteres según `revisar`
- Categoría: Educación (27) en la cuenta gta-us de config.json
- Capítulos (de `tiempos.json`: inicio de la primera frase menos 2,5 s, la misma regla que dio los de Hatton en `meta.json`; confirmar con `meta.json` al exportar): 00:00 Introduction · 01:03 The Palace Frozen in Time · 02:20 Two Uniforms · 03:54 Why the Door Opened · 04:49 Eighty-One Minutes · 07:14 The Cold Trail · 09:16 Frames Without Paintings

## Archivos
- MP4: `gardner-museum-heist-boston-1990-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-gardner-1990/en-gk-gardner-1990.mp4`, aún en exportación)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: 677,3 s (11:17) según `tiempos.json`; confirmar con `revisar`
- Miniatura: `gardner-museum-heist-boston-1990-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`: «$500 MILLION / FAKE COPS», sello UNSOLVED; dibujo hecho con IA, sin rostro real)
- Subtítulos: `en-gk-gardner-1990.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` (museo, FBI, PBS, UPI, NPR, Harvard Magazine, ABC/GMA, WBUR, Boston Globe, AP, Guinness, Wikipedia como apoyo) con su sección de verificación.
- Licencias: sin fotos (`creditos-imagenes.md`); mapas de Natural Earth (dominio público); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`.
- IA realista: `false`. Dibujos con código; la miniatura es un dibujo con IA, sin rostro real. La voz sintética sola no obliga (manual §13.8). La descripción aclara que son recreaciones dibujadas.
- Promoción pagada: no.
- Restricción de edad: `false`. Robo sin violencia gráfica ni muertes en pantalla (los guardias quedan esposados).

## Decisiones y su porqué
- Título igual al del guion: «Two Men in Fake Police Uniforms Took $500 MILLION in Art — Why the FBI Still Can't Find It». Es exacto: el robo, el valor estimado y que el FBI no halla las obras (AP, FBI). No afirma que alguien sea culpable.
- La descripción no da por hechos: quién fue, dónde está el arte, cuánto vale con certeza (siempre «estimated»), la cifra de la recompensa (dice «the reward the museum still offers», sin monto; el monto de 10 millones está en el video y en `fuentes.md`), el 81 como cifra exacta (dice «about eighty-one minutes»). Sin «bronze» (el museo dice Napoleonic eagle finial). Dice que «nadie ha sido acusado» y que no se nombra a nadie.
- La pregunta de comentarios cambia «the open door» por «the doorbell» para no apuntar al vigilante.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- Frases del guion con apoyo flojo (detalle en `fuentes.md`, «Script lines the verification does not fully support»): f3 («paintings … Degas», son dibujos), f54 («informants, searches of homes across New England», una sola fuente), f46 (inferencia). Si la voz ya está generada, decidir si se acepta o se regenera.
- Revisar la pronunciación de Gardner, Vermeer, Chaudet y Tortoni al oír el MP4.
- Buscar en YouTube que el título no sea el de otro canal (formato §7).
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- `publicar.ps1 revisar` (2026-12-10, espacio gta): 0 avisos y un solo error: el MP4 aún no existe. Aviso educativo, cuenta, 25 etiquetas (463 caracteres) y decisiones, sin errores.
