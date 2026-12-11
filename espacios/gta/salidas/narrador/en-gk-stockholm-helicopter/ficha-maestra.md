# FICHA MAESTRA — Västberga (Estocolmo, 2009): el helicóptero en el techo

## Identificación
- Content ID: en-gk-stockholm-helicopter
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 «phil-o» (`elevenlabs_a6YaeYIc6oXYWy63PGIu`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia azul hielo (fondo #0b1722, brillo #3f7f9c; parecida en matiz a la de Bonnie and Clyde, el orquestador decide si la cambia)
- Fecha: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo al depósito de efectivo G4S de Västberga, sur de Estocolmo, 23 sep 2009: helicóptero robado en Norrtälje, falsas bombas en la base de helicópteros de la policía (Myttinge, Värmdö), pinchos en las calles, choque montado como coartada, unos 39 millones de coronas (unos 5 M de dólares) casi sin recuperar; seis arrestos a los cuatro días, juicio de diez en agosto de 2010, siete condenados y tres absueltos en octubre de 2010, apelación de febrero de 2011. Se cuenta qué pasó y cómo se resolvió, nunca cómo repetirlo.
- Sensibilidad: sin muertes ni heridos. No se nombra a nadie (ni condenados ni absueltos). Armas en una sola frase (f32), nunca en pantalla. Nada de la serie de Netflix ni de la novela.
- Título (87 caracteres): el del guion, sin cambios. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: vastberga helicopter robbery (con stockholm helicopter heist y helicopter heist)
- Secundarias: real life heist, heist documentary, true crime documentary, stolen helicopter, cash depot heist
- Hashtags: #truecrime #heist #stockholm
- 25 etiquetas, 467 caracteres contados como la API
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; `tiempos.json` no existía al escribir el paquete. Regla: inicio de la primera frase del capítulo menos 2,5 s (c0 en 0:00). Capítulos: Introduction · A Depot Full of Cash · Before the Roof · From Above · Twenty Minutes · The Empty Helicopter · What Gave Them Away. Hay que reescribirlos en `youtube.json` y `descripcion.txt` con los tiempos reales de `meta.json` antes de subir.

## Archivos
- MP4: `helicopter-heist-stockholm-2009-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-stockholm-helicopter/en-gk-stockholm-helicopter.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `helicopter-heist-stockholm-2009-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, ya hecha: «$5 MILLION / ROOF LANDING», sello BUSTED, dibujo con IA, sin rostro real)
- Subtítulos: `en-gk-stockholm-helicopter.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (The Local, SVT, AP/CBS/Fox, ABA Journal, The Atavist «Lifted», Wikipedia como apoyo).
- Licencias: sin fotos (`creditos-imagenes.md`); mapas de Natural Earth (dominio público); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la miniatura es un dibujo con IA sin rostro real; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia ni muertes).

## Decisiones y su porqué
- **Título del guion, sin cambios.** «Phone Records Got Them BUSTED» se sostiene: los fiscales dijeron que el análisis de llamadas mostró a los del helicóptero hablando con cómplices en tierra (AP, ago 2010), y The Atavist describe la base de 18.000 números y los teléfonos prepago que solo se llamaban entre sí. El recibo, el ADN y el GPS completan el caso y se dicen en la voz y la descripción; el título no afirma que fueran lo único. `$5 MILLION` coincide con la miniatura y con AP.
- La descripción no da por hecho: la cifra de «mil millones» (no aparece), los nombres, la duración exacta (dice «about twenty minutes»), el número de empleados, qué otro depósito vigilaba la policía, la pena del planificador, el arresto en Canarias o Arlanda, las acusaciones serbias. Lo de una sola fuente se acredita a la fuente.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4 y los tiempos reales de capítulos.
- Frases de la voz con correcciones propuestas: ver «Verificación» en `fuentes.md` (f19, f31, f49, f56, f68, f74, f47).
- Revisar la pronunciación de Västberga, Norrtälje, Myttinge, Värmdö, Arninge, Kanaanbadet y Norsborg al oír el MP4.
- Buscar en YouTube que el título no sea el de otro canal (formato §7).
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- `publicar.ps1 revisar`: ver resultado más abajo si se corrió.
- revisar (2026-12-10, LEGION_ESPACIO=gta): 0 avisos y un solo error, el MP4 aun no existe; aviso, cuenta, 25 etiquetas (467 caracteres) sin errores.
