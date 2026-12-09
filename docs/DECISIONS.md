# Decisiones

Registro de decisiones e hipótesis. Cada una dice qué se decidió, quién, cuándo y por qué. Las **pendientes** llevan las opciones y la recomendación de Claude; las deciden Santiago y Felipe. Se reflejan también en la pestaña *Decisiones* de Mission Control.

## Pendientes

### P-01 · Qué hacer con los clips `sin_verificar` mientras se consiguen permisos
198 de los 202 clips de la raíz son de terceros sin permiso (`ESTRATEGIA.md` §2).
- **A.** Seguir como hoy: borradores automáticos a TikTok y publicación a mano.
- **B.** Solo con aprobación manual, clip por clip, sin cuentas nuevas sobre ese contenido. Las cuentas que crecen usan solo `autorizado` o `propio`.
- **C.** Pausar todo lo `sin_verificar` hasta tener licencias.

**Recomendación: B.** Mantiene viva la audiencia de Legión Urbana mientras se piden los permisos y no multiplica el riesgo. Cambio técnico: quitar `aprobacion_automatica_borradores` para lo `sin_verificar` (hoy va solo a la bandeja de TikTok).

### P-02 · Las 3 marcas del piloto
**Recomendación:** Lalo Ocampo (`autorizado`), Legión Urbana (camino a `autorizado`) y CurioSismo (`propio`). Son 2 nichos: música urbana y curiosidades (`ESTRATEGIA.md` §3).

### P-03 · Qué pasa durante el piloto con Legión de Risas, GTA y las 14 cuentas extra de Lalo
**Recomendación:**
- **Risas:** sigue, pero con aprobación manual y sin cuentas nuevas.
- **GTA:** experimento con fecha de vencimiento; solo contenido con derechos claros.
- **14 cuentas de Lalo:** pasan a la etapa 2 cuando `lalo-music` cumpla los criterios de crecimiento.

### P-04 · Dónde vive Mission Control a partir de la versión 1 (tomada: D-10, Vercel)
- **A.** Seguir en claude.ai: página con base de datos compartida. Sin costo y sin servidores; Claude escribe en ella al final de cada ciclo.
- **B.** App propia (Next.js + Supabase en Vercel), como sugiere el brief. Más control y usuarios propios, pero con cuentas, costos y mantenimiento.

**Recomendación:** A durante el piloto (ya está construida, v0). B cuando haya clientes de la Unidad B que necesiten acceso, o si A se queda corta. B requiere aprobación de gasto.

### P-05 · Compra de la Mac mini (tomada: D-11, M6 de 1 TB)
La M6 existe (Apple la anunció el 2026-08-25) y también la M5 Pro. **Recomendación:** comprar cuando el costo por ciclo y las cargas reales (C4) muestren que las PCs actuales se quedan cortas, o cuando haga falta una máquina siempre encendida. Comparar tres escenarios en `COST_MODEL.md`: equipo actual, Mac y nube. Precio en Colombia por verificar.

### P-12 · Categorías de la ola 1 en YouTube (español)
1. Historia (estilo archivo).
2. Historia de la medicina (estilo laboratorio).
3. Dinero e historia económica (estilo pizarra).
4. Curiosidades, ciencia y misterios: CurioSismo, que ya existe.

Ola 2, cuando la ola 1 tenga datos: hogar y trucos (paga bien, pero necesita dibujos nuevos), inglés para el canal que mejor rinda, y alemán.

**Recomendación:** aprobar la ola 1 tal cual, con 1 canal por categoría.
- Son las 4 categorías que el Narrador ya produce con sus 3 estilos.
- Ninguna da consejos riesgosos.
- Dinero es la que más paga y CurioSismo ya tiene audiencia.

Se mide 4 semanas y se crece a 3, 10, 25 y 50 canales por categoría según la retención. Las opciones de nombre y los pasos para crear los canales están en Mission Control (pestaña Cuentas y tarea F10).

### P-09 · Cuentas de TikTok en EE. UU.
El programa de recompensas de TikTok no está en Colombia (ESTRATEGIA §9).
- **A.** Una persona o empresa con presencia real en EE. UU. maneja y cobra esas cuentas.
- **B.** En TikTok solo se gana con publicidad de marcas y afiliados desde Colombia, y las vistas se monetizan en YouTube.

**Recomendación:** B mientras no haya presencia real. Falsear la ubicación (VPN, datos de otra persona) lleva al bloqueo y lo prohíbe el brief.

### P-10 · Voz de IA de pago para escalar e ir a otros idiomas
Los videos largos y los canales en inglés o alemán no se pueden grabar a mano.

**Recomendación:** probar una voz de pago con 2 o 3 videos, medir costo por video (`COST_MODEL.md`) y decidir con datos. Salud, siempre sin consejos.

### P-11 · Vender canales monetizados
Es posible por transferencia de la cuenta de marca, pero la monetización no pasa sola y AdSense no se transfiere.

**Recomendación:** planearlo cuando haya canales monetizados y revisar antes los términos y la parte tributaria.

### P-06 · Presupuesto mensual
Sin definir. Se necesita para poner alertas y un stop-loss (`COST_MODEL.md`).

### P-07 · Nichos propios
**Recomendación:** curiosidades y ciencia (CurioSismo) primero; negocios e IA (Legión de Agentes) como vitrina de la Unidad B. Medicina queda fuera hasta tener revisión profesional.

### P-08 · Tercer negocio (Unidad C)
Sin definir. Espacio reservado en Mission Control.

## Tomadas

| # | Fecha | Decisión | Quién | Por qué |
|---|---|---|---|---|
| D-31 | 2026-12-09 | **Getaway Kings pasa a ser un canal de robos y atracos reales, en inglés, con estética inspirada en GTA 6** (encargo `enc-getaway-kings`, D-29). Es la receta de El Plano del Golpe (D-30) adaptada a EE. UU.: neón de atardecer, estrellas de búsqueda que suben, ruta de escape en minimapa, carteles de misión y final tipo BUSTED. No lleva logos, tipografías ni arte de Rockstar, no se presenta como GTA y cuenta el caso, nunca cómo repetirlo. Largos horizontales y sus Shorts; lo produce la PC de Santiago y sube a la cuenta `gta-us` del espacio gta. **Desde hoy, Getaway Kings no recibe gameplay:** los Shorts de gameplay de GTA 6 van solo a Getaway Kings Chases (`gta-chases`). La voz en inglés se elige antes de gastar. Primer caso: Bonnie and Clyde | Santiago | Monetizar exige contenido original: el gameplay ajeno, aun con permiso o CC BY, se rechaza como contenido reutilizado. Los Shorts de gameplay suman unas 750 vistas en tres semanas, y la receta de robos ya probó que funciona |
| D-30 | 2026-12-08 | **Canal nuevo de robos y estafas reales: «El Plano del Golpe»** (`@elplanodelgolpe`). Cierra P-13. Largos horizontales de 12 a 16 min con el formato `robo-con-mecanismo` (encargo `enc-robos-famosos`, D-29) y 4 o 5 Shorts de cada uno. Lo produce la PC de Santiago con `/encargo producir enc-robos-famosos`. **Voz:** se alternan dos voces de AI33, Bruno (`elevenlabs_nJix9y1re0Qh2RbMD5Lf`) y Ángel (`elevenlabs_qMcg3QC5gVYdQWvgdscG`), un video cada una, y se mide cuál retiene más. **Imagen:** tema propio `expediente` (azul de plano, carpetas, cinta policial) y la plantilla `plano` (el mecanismo visto desde arriba y en corte), que se programan antes del primer video. Primer caso: el túnel del Banco Central de Fortaleza (2005), y después Valledupar. Se miden 3 videos durante 4 semanas antes de crecer. Felipe crea el canal (D-09) y Santiago lo autoriza (cuenta `robos` del Publicador). Sondeo en `docs/investigacion/robos-y-estafas-2026-12-08.md` | Santiago | Videos de 500.000 a 800.000 vistas en canales de 200 a 3.300 suscriptores con estos mismos casos; el mecanismo dibujado es lo que nadie más hace |
| D-29 | 2026-12-07 | **Encargos al Narrador con `/encargo`**: una persona le pasa el link de un video que está funcionando (el criterio de Felipe: más de 10.000 vistas en un canal de menos de 10.000 suscriptores) y sus instrucciones. `animados/herramientas/referencia.mjs` baja los números del video y del canal, la transcripción, los cuadros y el ritmo. El Narrador escribe la **receta del formato** en `animados/contenido/formatos/<slug>.md`, propone 5 temas propios y espera el visto bueno antes de gastar voz. Después, `/encargo producir <id>` hace los videos con los pasos de `/turno-shorts` o `/turno-narrador`. Cada corrección de la persona queda escrita en la receta: así aprenden los agentes. Se replica la forma (tema, gancho, estructura, ritmo, título), **nunca el contenido** (guion, frases, miniatura, imágenes, música ni identidad del canal). Las reglas están en `formatos/README.md` §1. Los temas de los encargos van en `datos/narrador/encargos.json`, no en `temas.json`, para que los loops no se los lleven. No hace falta otra «mesa de agentes»: cualquier sesión de Claude Code en el proyecto tiene los mismos agentes | Santiago (pedido de Felipe) | Felipe quiere darles órdenes a los agentes con los videos que él ya replica, no solo que trabajen solos con su banco de temas (audios del 2026-12-06); avanza C19 |
| D-28 | 2026-12-07 | La línea de historia (PC de Santiago) deja ElevenLabs y narra con **AI33**, voz «Jose» (`"motor": "ai33"`, `"voz": "elevenlabs_C12mZePhNoo0RoTXhSFV"`), la misma voz de los largos ya hechos. Primer video: galeón San José (5.381 caracteres, 6.010 créditos). Sigue pendiente revisar los términos de AI33 antes de publicar (D-20) | Santiago | Santiago deja de pagar ElevenLabs |
| D-27 | 2026-12-05 | Espacio GTA: un video de gameplay de GTA 6 con la licencia **Creative Commons Attribution (CC BY)** de YouTube cuenta como `autorizado` aunque su descripción no traiga una frase de permiso. La licencia se comprueba en cada video; cada clip lleva el crédito (canal, enlace al video y minuto) y la mención de la licencia, y se respeta cualquier condición que el canal sí escriba. Regla en `espacios/gta/legion/02-clipero/config.json` (`_fuentes_autorizadas`) | Santiago | La CC BY permite reutilizar con atribución, y faltaban persecuciones para gta-chases (H4Community, Nikhil Malankar, Amardeep Arya, Elliot Bradbury) |
| D-26 | 2026-12-03 | La línea de historia económica (Felipe, dinero, D-19) hace también **Shorts «historia con mecanismo»** (D-25): empresas, finanzas y crisis con un acto que parece absurdo, burla, escalada y un mecanismo económico real al final. Método en `animados/contenido/short-historia.md` §7; los produce `/turno-shorts` en la PC de Felipe, con la voz AI33 «Nico» (D-21) a velocidad 1,1 y el tema `mercado`. No aplica el límite de 2 al día de D-25, que era por el saldo de ElevenLabs: AI33 es otra cuenta (unos 1.050 créditos por Short). Primera tanda: 10 Shorts el 2026-12-03 (`/turno-shorts 5` dos veces). Siguen los límites del nicho (sin consejos de inversión ni logos) y el manual de YouTube (D-22): suben privados y se programan repartidos, no todos el mismo día. Mientras no esté la biblioteca de sonido (D-24), salen solo con voz y se mezclan después | Santiago (Felipe lo corre) | Empezar a sacar volumen con un formato medido, en la línea que paga mejor, sin gastar el saldo de ElevenLabs de historia |
| D-25 | 2026-12-02 | La línea de historia (Santiago, D-17) hace también **Shorts «historia con mecanismo»**: alguien hace algo que parece absurdo, se burlan de él, la cosa escala y un mecanismo real lo explica al final (55 a 59,5 s, gancho «Él hizo…», voz rápida, 10 a 14 escenas, 6 a 12 efectos marcados). Método en `animados/contenido/short-historia.md`, sacado del análisis del formato de la «Fábrica de YouTube» de Skilio y reescrito para nosotros (sin copiar su código, que no trae licencia). Narran con la voz sintética de la línea (ElevenLabs «Jose», Flash) y los produce `/turno-shorts`; por el saldo compartido de ElevenLabs, como mucho 2 al día (`/loop 24h /turno-shorts 2`). Dinero (Felipe) puede sumarse si él lo aprueba | Santiago | Un formato de Short medido que encaja con historia, sin montar un VPS ni otra fábrica aparte |
| D-24 | 2026-12-02 | **Música y efectos automáticos** en todos los videos del Narrador (Shorts y largos), con una biblioteca propia generada una sola vez con ElevenLabs (25 efectos y 6 músicas instrumentales, unos 3.900 créditos; aprobado por Santiago) y versionada en `animados/sonidos/`. **Generada el 2026-12-09**, después de pagar la factura pendiente de ElevenLabs y de darle a la clave el permiso de música: 30 efectos y 7 músicas, por 8.273 caracteres. Incluye lo propio de El Plano del Golpe (D-30): la música `robo-suspenso` y los efectos `alarma`, `cerrojo`, `sirena`, `teclado` y `obturador`. Los videos hechos antes se pueden volver a mezclar sin renderizar (`sonido.mjs <carpeta-del-video>`). `sonido.mjs` mezcla solo después del render: música por debajo de la voz, un efecto en cada cambio de escena y en cada palabra que marque el guion, todo a −14 LUFS. Reemplaza el paso manual de CapCut para el Narrador; el Animador sigue igual. No se usan bibliotecas Creative Commons BY-SA (con música sincronizada, el video entero quedaría bajo esa licencia) | Santiago | Era lo que más diferenciaba nuestros videos de los de la fábrica de Skilio y lo que más pesa en la retención; generado por nosotros, sin atribución ni reclamos |
| D-23 | 2026-12-01 | La línea de supervivencia (Juliana, D-18) hace también **Shorts verticales «qué hacer si…»**: prevención y respuesta a emergencias tal como las recomiendan organismos oficiales (Cruz Roja, Defensa Civil, UNGRD), cada consejo con su fuente y siempre con «llama al 123». Siguen prohibidas las técnicas de riesgo; lo de primeros auxilios va marcado (salud) y no se publica sin revisión. Esos Shorts narran con la voz sintética de la línea (AI33, Mateo), no con voz grabada; los produce `/turno-shorts`. Primera tanda: 30 | Juliana (avisar a Santiago) | Más volumen y alcance con contenido útil y seguro, sin depender de grabar la voz |
| D-22 | 2026-11-28 | **Manual de YouTube obligatorio en toda subida** (`legion/03-publicador/manual-youtube.md`, Manual maestro v1.1), en **todos** los canales y espacios, también Urbana, Risas y GTA (con el aviso traducido), por la API o a mano. Lo esencial: aviso educativo exacto antes de los hashtags, 25 etiquetas (como mucho 500 caracteres de API), decisiones expresas de audiencia, IA, promoción y edad, Shorts de 60 s como máximo, miniatura aprobada y canal confirmado por `canal_id`. El video sube siempre privado y se publica o programa con `publicar.ps1 completar` después de revisar. `publicar.ps1` lo hace cumplir (`invalido` si falta algo), y cada cuenta se vuelve a autorizar con el permiso `auth/youtube`. Pendiente: Santiago pone en `espacios/gta` el `aviso` en inglés y el `canal_id` de cada cuenta, y vuelve a autorizar gta-us y gta-chases | Felipe | Reglas que no se pueden dejar de pasar: proteger los canales y la monetización y evitar publicar algo no aprobado, duplicado o en el canal equivocado |
| D-21 | 2026-11-28 | Todos los videos de la línea de dinero de Felipe (D-19) narran con la voz **Nico** de AI33 (`"voz": "elevenlabs_FXn3GKRRt9FCEyTbrkaL"`, «Nico - History & Documentary», español de España, de documental) en vez de Jose, que es la voz de historia (D-17). Incluye los ya hechos: di-avianca (que salió con Jose) se rehace con Nico, y di-juan-valdez y di-ford se vuelven a generar. Antes, ese mismo día, se había elegido a Carlos (`elevenlabs_4PN5DHmrfIgZksvIrawS`) entre 6 muestras (en `Descargas\Narrador-videos\_pruebas-voz\voces-dinero\`, 454 créditos cada una); Felipe lo cambió por Nico, que oyó en la web de AI33. Cierra lo pendiente de D-20 sobre la voz | Felipe | Que el canal de historia económica no suene como el de historia y que todos sus videos tengan la misma voz |
| D-20 | 2026-11-27 | La línea de Felipe (dinero, D-19) narra con **AI33**, voz «Jose» (`"motor": "ai33"`, `"voz": "elevenlabs_C12mZePhNoo0RoTXhSFV"`), no con Deepgram. Prueba del 2026-11-27: AI33 dio 6:59 sin frases con fallos (hi-muralla, 3.010 créditos por los últimos 2.885 caracteres, unos 1,04 por carácter); Deepgram (`aura-2-valerio-es`) dejó 2 de 23 frases casi mudas y se paró en 3.710 caracteres (~0,11 USD). Pendiente: revisar los términos de AI33 antes de publicar (GUIA, «Ojo con los derechos») y si conviene otra voz distinta de la de historia (D-17) | Felipe | Sonó mejor y sin fallos; Deepgram es más barata, pero no confiable sin revisar frase por frase |
| D-19 | 2026-11-27 | La línea de Felipe pasa a **historia económica** (nicho `dinero`): cómo nacieron grandes empresas, historia de las finanzas y crisis famosas, con el tema visual `mercado` (terminal financiera). Sin consejos de inversión ni logos. Cambia D-17 para Felipe; `cosmos` y los temas de ciencia quedan guardados para más adelante | Santiago | Categoría que paga bien en YouTube y distinta de historia y supervivencia |
| D-18 | 2026-11-27 | Tercera línea de videos largos: **Juliana**, en su propia PC conectada al mismo GitHub, hace **supervivencia** (historias reales, la ciencia de cuánto aguanta el cuerpo y mitos peligrosos), con el tema visual `expedicion` y su propia clave de voz. Nunca tutoriales de riesgo; víctimas con respeto (límites en `animados/contenido/nichos.json`). Cada PC aparta sus temas en `temas.json` como en D-15 | Santiago | Más volumen con tres canales que no se parecen entre sí |
| D-17 | 2026-11-27 | Dos líneas de videos largos, una por PC, con categoría, estética y voz distintas, para que los canales no se parezcan. **Santiago:** historia (tema `archivo`, papel antiguo, voz ElevenLabs Flash). **Felipe:** ciencia y misterios para CurioSismo (tema `cosmos`, oscuro tipo espacio, voz AI33 o Deepgram según su prueba). Ambas de 6 a 7 min (D-15). Cada PC lo dice en su `narrador.local.json` y corre `/loop 24h /turno-narrador`. Reemplaza D-16: al pasar Felipe a otra voz, el saldo de ElevenLabs queda para historia | Santiago | Producir más sin repetir estilo ni agotar una sola cuenta de voz. Primera serie de Felipe: «¿Cómo se creó el mundo?» (5 partes) |
| D-16 | 2026-11-26 | Mientras sigamos en el plan actual de ElevenLabs, `/turno-narrador` corre solo en la PC de Felipe, con `/loop 24h /turno-narrador` (un video al día). Santiago no corre el turno hasta que se suba de plan. Matiza D-15 (varias PCs) | Santiago | La cuenta es compartida y le quedan unos 27.000 caracteres este mes (4 o 5 videos); dos loops cada 6 h la agotarían en medio día |
| D-15 | 2026-11-24 | Formato estándar de los largos: 6 a 7 min (máx. 5.800 caracteres), voz ElevenLabs Flash (`eleven_flash_v2_5`), guion y escenas con Sonnet, momentos interactivos (preguntas, adivina, mito o realidad, cifra revelada, repaso, pregunta para comentar) y paleta propia por video. El turno puede correr en varias PCs apartando el tema antes de empezar | Santiago | Bajar el costo hacia 1 USD por video (de ~3,8 a ~1,5) y subir la retención. Probado en Buriticá, Gran Colombia y Policarpa |
| D-14 | 2026-11-20 | Videos largos de YouTube (8 a 10 min) horizontales con escenas diseñadas y animadas con código, voz de ElevenLabs (voz «Jose»), producción diaria con `/turno-narrador`. Reemplaza, solo para los largos, la voz grabada de D-04; avanza P-10 | Santiago | El estilo con diseño es el que funciona; grabar la voz a mano no escala. Primer video: Panamá (9:27) |
| D-11 | 2026-11-19 | Se compra una Mac mini M6 de 1 TB para producir todo el día; la gestiona Felipe. Cierra P-05 | Santiago y Felipe (reunión) | Producir videos sin depender de las PCs de trabajo |
| D-12 | 2026-11-19 | CurioSismo es un canal de Felipe (hecho con CODE ART de Viani Pro). Responde Q-08 | Felipe (reunión) | — |
| D-13 | 2026-11-19 | Contenido propio en YouTube primero, con «legiones de cuentas» por nicho (meta: hasta 50 por nicho), creciendo por etapas según retención. Felipe crea las cuentas de YouTube y de TikTok | Santiago y Felipe (reunión) | YouTube monetiza desde Colombia; TikTok no (ESTRATEGIA §9) |
| D-10 | 2026-11-19 | Mission Control pasa a una app propia en Vercel (Next.js + Postgres de Neon, ambos en plan gratis), con usuario y contraseña: https://legion-mission-control.vercel.app. Cierra P-04. Revisar si el uso comercial exige el plan Pro de Vercel | Santiago | Pedido directo: más sencilla, interactiva y en Vercel |
| D-09 | 2026-11-19 | Roles. **Santiago:** programación y conexiones (APIs, apps de desarrollador, autorizaciones, Mission Control, hardware) y el espacio de Lalo. **Felipe:** crea y gestiona las cuentas (perfiles, identidad, operación diaria de la raíz, bandeja de TikTok y permisos con los creadores). Si una tarea mezcla las dos cosas, Felipe crea la cuenta y Santiago la conecta | Santiago | Pedido directo |
| D-01 | 2026-11-19 | Los socios son Santiago y Felipe Hernández | Santiago | La v0.1 del brief nombraba por error a otra persona |
| D-02 | 2026-11-19 | Hacer lo del brief con dos familias de cuentas: clips de famosos y cuentas propias | Santiago | Pedido directo |
| D-03 | 2026-11-19 | Mission Control v0 en claude.ai, sin costo, mientras se decide P-04 | Claude (revisable) | Funciona hoy, sin gasto ni servidores |
| D-04 | 2026-11-18 | El Animador usa voz grabada por el equipo, no Higgsfield | Santiago | Costo y voz propia |
| D-05 | 2026-11-17 | YouTube con un canal por línea (Legión Urbana y Legión de Risas), con el proyecto de Google Cloud de Felipe | Santiago | Separar audiencias. Desde 2026-06-01, 100 subidas al día por proyecto |
| D-06 | 2026-11-10 | Dos líneas de contenido (urbano y risas) y espacios por PC (raíz en la de Felipe, Lalo en la de Santiago) | Santiago y Felipe | Que las dos PCs no se pisen |
| D-07 | 2026-11-10 | Los borradores de TikTok se envían sin `/publicador aprobar`; nada es público hasta publicarlo desde la app | Usuario | Agilidad. Ver P-01 |
| D-08 | desde el inicio | Solo APIs oficiales; variantes reales; no disfrazar videos ni automatizar cuentas fuera de las APIs | Santiago y Felipe | Normas de las plataformas (CLAUDE.md) |
