# FICHA MAESTRA — Dunbar Armored (Los Angeles, 1997): la pila de billetes

## Identificación
- Content ID: en-gk-dunbar-1997
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`, caso `dunbar-1997`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 «maven» (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia «magenta de atardecer de Los Ángeles» (fondo #1c0718, brillo #6b1450)
- Fecha: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo a un depósito de Dunbar Armored en el centro de Los Ángeles, viernes de septiembre de 1997: unos 18,9 millones de dólares en efectivo, seis hombres, un inspector despedido el día antes (Allen Pace III), la lente rota de una luz trasera que apunta a un camión U-Haul, dos años sin arrestos, la pila de billetes de Eugene Hill, la confesión y las sentencias de 2001 (Pace 24 años, Boyd unos 17, otros cuatro de 8 a 10). Se cuenta qué pasó y cómo se resolvió, nunca cómo repetirlo (a nivel de concepto: conocimiento interno, llaves, el viernes; sin pasos, herramientas ni cómo evitar cámaras ni cómo lavar el dinero).
- Sensibilidad: sin muertes. Empleados atados con cinta, sin imagen; las armas, una sola frase y nunca en pantalla. Solo se nombran condenados (Pace, Hill, Boyd, McCrary, Brown, T. Johnson, Matsumoto, Bin y Philip Johnson, el de Jacksonville). El corredor de bienes raíces y el padre de un condenado no se nombran.
- Título (74 caracteres): el del guion y la miniatura, sin cambios. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: dunbar armored robbery
- Secundarias: dunbar heist, allen pace, real life heist, heist documentary, true crime documentary
- Hashtags: #truecrime #heist #dunbarheist
- 25 etiquetas, 447 caracteres según `revisar`
- Categoría: Educación (27); `gta-us` ya la lleva en el config del espacio, pero la general dice 20: confirmar al completar
- Capítulos: **pendientes**. `tiempos.json` aún no existe (la voz se está generando), así que `descripcion.txt` y `youtube.json` tienen los 7 capítulos en 00:00. Regla: inicio de la primera frase de cada capítulo menos 2,5 s (c0 en 00:00); confirmar con `meta.json` al exportar. Nombres: Introduction · The Depot · The Inspector · The Open Vault · The Morning After · The Quiet Years · The Stack of Cash

## Archivos
- MP4: `dunbar-armored-robbery-los-angeles-1997-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-dunbar-1997/en-gk-dunbar-1997.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente; confirmar con `revisar`
- Miniatura: `dunbar-armored-robbery-los-angeles-1997-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, ya hecha: «$18.9 MILLION / ONE MISTAKE», sello BUSTED, 5 estrellas, «LOS ANGELES · 1997», dibujo representativo hecho con IA, sin rostro real)
- Subtítulos: `en-gk-dunbar-1997.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (State Bar of California, Fortune, SFV News Portal, History Collection, Law Office of Greg Tsioros, News4Jax, Greenlight/BEP, Wikipedia como apoyo). No se pudo abrir el Los Angeles Times ni hay sentencia ni nota del Departamento de Justicia: lo que solo está en Wikipedia y sus repeticiones se marca en `fuentes.md`.
- Licencias: sin fotos (`creditos-imagenes.md`); mapas de Natural Earth (dominio público); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`.
- IA realista: `false`. Dibujos con código; la miniatura es un dibujo con IA, sin rostro real. La voz sintética sola no obliga (manual §13.8). La descripción aclara que son recreaciones dibujadas.
- Promoción pagada: no.
- Restricción de edad: `false`. Robo sin muertes ni violencia gráfica.

## Decisiones y su porqué
- **Título sin cambios:** «They Stole $18.9 MILLION in 30 Minutes — One Stack of Cash Got Them BUSTED». La pila de billetes que el corredor llevó a la policía proviene de una sola línea de fuentes (Wikipedia, que cita al LA Times, repetida por un pódcast y una línea de tiempo); la voz lo dice «according to published accounts» y la descripción también. Si alguien lo confirma con el LA Times o con la sentencia, queda firme. El nombre del caso, «Dunbar», no va en el título (ni en la miniatura; sí en etiquetas y descripción); si se quiere, alternativa: «The $18.9 MILLION Dunbar Heist — One Stack of Cash Got Them BUSTED».
- La descripción no da por hecho: la fecha exacta (12 o 13 de septiembre; dice «a Friday in September»), el motivo del despido (no lo dice), las fajas bancarias ni el corredor (solo «a stack of cash» y «published accounts»), el año 1999, las fechas de las sentencias, lo recuperado (se dice como discusión), cuánto falta, ni el total de Sylmar. «No one fired a shot» está en la voz.
- Récord: «Federal authorities called it the largest…» (State Bar) y «until a 2024 burglary in Sylmar topped it»; nunca en presente.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- Todo lo que bloquea `revisar`: el MP4 (`en-gk-dunbar-1997.mp4`) y los tiempos reales de los capítulos.
- Correcciones propuestas a frases de la voz (f32, f38, f63-f64, f73): detalle en `fuentes.md`, «Second check».
- Revisar la pronunciación de Dunbar, Mateo, Bellflower, Buena Park, Arleta y Sylmar al oír el MP4.
- Buscar en YouTube que el título no sea el de otro canal (formato §7); el guion anota que no hay ninguno con «BUSTED».
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (categoría 27).

## Seguimiento
- `publicar.ps1 revisar` (2026-12-10 20:23, espacio gta): 0 avisos y un solo error: el MP4 aún no existe. Aviso educativo, cuenta, 25 etiquetas (447 caracteres) y decisiones, sin errores.
