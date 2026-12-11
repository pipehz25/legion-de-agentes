# FICHA MAESTRA — Baker Street (Londres, 1971): la radio que oyó el robo

## Identificación
- Content ID: en-gk-baker-street-1971
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_ZmqEPiBIr4itJeB29TyD`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia niebla de Londres (fondo #0c1a1a, brillo #7a5a1e)
- Fecha: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo a la sucursal de Lloyds Bank en Baker Street, Londres, fin de semana del 10 al 12 sep 1971: túnel desde una tienda a dos puertas, un aficionado a la radio (Robert Rowlands) oye a la banda, la policía revisa unos 750 bancos y visita la sucursal sin ver nada, el hallazgo el lunes; el contrato de la tienda a nombre de Wolfe, informantes y vigilancia llevan a cuatro arrestos en octubre de 1971 y cuatro condenas en enero de 1973 (12, 12, 12 y 8 años). Se cuenta qué pasó y cómo se resolvió, nunca cómo repetirlo.
- Sensibilidad: sin muertes ni violencia. Solo se nombra a los cuatro condenados y a Rowlands. Rumores (realeza, espías, D-Notice) solo como rumor sin pruebas, y sin detalle en la descripción. Nada de la película.
- Título (83 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: baker street robbery (con baker street bank heist, lloyds bank 1971 y robert rowlands)
- Secundarias: real life heist, heist documentary, true crime documentary, london bank heist, safe deposit box robbery
- Hashtags: #truecrime #heist #bakerstreet
- 25 etiquetas, 440 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador con `narrador-capitulos.mjs` cuando exista la voz. Regla: inicio de la primera frase del capítulo menos 2,5 s (c0 en 0:00). Capítulos: Introduction · A Quiet Bank · The Leather Shop · Under the Street · The Long Weekend · Needle in a Haystack · The Lease. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir.

## Archivos
- MP4: `baker-street-bank-heist-london-1971-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-baker-street-1971/en-gk-baker-street-1971.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `baker-street-bank-heist-london-1971-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, aún no existe: «750 BANKS / ONE RADIO», sello BUSTED, la hace el orquestador)
- Subtítulos: `en-gk-baker-street-1971.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (Wikipedia como apoyo, History UK, Crime Magazine, Time Out, Flashbak, Camden New Journal).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia ni muertes).

## Decisiones y su porqué
- **Título del guion, sin cambios.** Cada pieza se sostiene: Rowlands oyó a la banda en directo (Wikipedia, History UK, Time Out); la policía revisó unos 750 bancos (Wikipedia; Crime Magazine dice que «planeó revisar», así que es la palabra más débil) y visitó la sucursal sin ver el golpe (Wikipedia, History UK, Flashbak). No dice que la radio los atrapara: la caída vino del contrato y los informantes, y la voz lo dice (f54).
- La descripción no da por hecho: la fecha exacta, el tamaño del botín (rango), lo recuperado (cuentas distintas), las 800 páginas, nombres de otros miembros, ni los rumores sobre las cajas. Dice «about 750 banks» y «anywhere from…».
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura y los tiempos reales de capítulos.
- Frases de la voz con correcciones propuestas, antes de generar la voz: ver «Verificación» en `fuentes.md` (f13, f43, f44, f37, f51, f53, f59).
- Revisar la pronunciación de Wimpole, Marylebone y Rowlands al oír el MP4.
- Buscar en YouTube que el título no sea el de otro canal (formato §7).
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar: ver resultado más abajo si se corrió.
