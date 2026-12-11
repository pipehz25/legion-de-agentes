# FICHA MAESTRA — La reserva de jarabe de arce de Quebec (2012): 9.500 barriles, un año y un auditor

## Identificación
- Content ID: en-gk-maple-syrup-2012
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`, aún sin generar), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia ámbar de jarabe #1f1206 / #d98a1f
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo de unos 9.500 barriles (seis millones de libras, casi 3.000 toneladas, unos 18 millones de dólares canadienses) de la reserva estratégica de la Federación de Productores de Jarabe de Arce de Quebec, en una bodega alquilada en Saint-Louis-de-Blandford, de agosto de 2011 a julio de 2012; el auditor lo descubre en julio de 2012; registro en Kedgwick (Nuevo Brunswick) en septiembre; arrestos en diciembre de 2012; juicio de 2016; penas de 2017; fallo de la Corte Suprema de Canadá en 2022 (2022 SCC 10). Veredicto del canal: BUSTED. Se cuenta qué pasó y qué dijeron fiscales y tribunales, nunca cómo repetirlo.
- Sensibilidad: sin violencia ni armas. No se nombra a nadie (ni condenados, ni absuelto, ni compradores, ni policías): «the ringleader», «the insider», «the exporter», «the auditor». Lo discutido se dice como discusión (número de barriles, valor, fecha, cuántos arrestados, agua en los barriles). Mecanismo solo como concepto. Sin estereotipos de Quebec.
- Título (87 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: maple syrup heist (con great canadian maple syrup heist, quebec, the sticky true story, strange heists)
- Secundarias: real life heist, heist documentary, true crime documentary, maple syrup theft
- Hashtags: #truecrime #heist #maplesyrupheist
- 25 etiquetas, 448 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · A Reserve of Syrup · The Quiet Inside Job · The Empty Barrel · Sticky Headlines · Following the Barrels · Sweet Justice. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir (el mismo texto en los dos).

## Archivos
- MP4: `maple-syrup-heist-quebec-2012-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-maple-syrup-2012/en-gk-maple-syrup-2012.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `maple-syrup-heist-quebec-2012-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, la hace el orquestador: «C$18 MILLION / OF SYRUP», sello BUSTED, 5 estrellas; aún no existe)
- Subtítulos: `en-gk-maple-syrup-2012.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` (con la verificación del 2026-12-11) y descripción (NYT vía NBC, CP vía Global News, ABC, AP, Bloomberg Businessweek, Mental Floss, CBC, Corte Suprema de Canadá, NPR, Cottage Life, Wikipedia).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33). Sin material de terceros.
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia).

## Decisiones y su porqué
- **Título del guion.** «$18 MILLION» son dólares canadienses; la descripción lo aclara y la miniatura dice «C$18 MILLION». «Canada's Maple Syrup Reserve»: la reserva es de la Federación de Quebec; la prensa la llama «Canada's», pero «Quebec's» es más exacto (opción: «Thieves Quietly Drained C$18 MILLION From Quebec's Maple Syrup Reserve — Then Got BUSTED», 87 caracteres). Búsqueda en YouTube: ningún título igual (hay «$18M Maple Syrup STOLEN», «Canada's $18M Maple Syrup Theft» y otros distintos).
- La descripción no da por hecho lo discutido (barriles, valor, agua), no nombra a nadie y no dice nada que no diga el guion; el infiltrado, el cabecilla y el exportador van por su papel.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura, los tiempos reales de capítulos y la voz.
- Frases de la voz con correcciones propuestas antes de generarla: ver «Verificación frase por frase» en `fuentes.md` (f4, f16, f19, f21, f26/f59, f27, f35, f40, f42, f51, f53, f55) y los 3 datos nuevos. Si f19, f35, f51 o f55 cambian, ajustar la descripción solo si afecta a algo que ella diga (hoy no dice nada de eso).
- Revisar la pronunciación de Saint-Louis-de-Blandford, Kedgwick y Trois-Rivières al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar (2026-12-11, sin MP4, con `LEGION_ESPACIO=gta`): el único error es que el MP4 no existe; sin avisos; 25 etiquetas, 448 caracteres. Repetir con el MP4.
