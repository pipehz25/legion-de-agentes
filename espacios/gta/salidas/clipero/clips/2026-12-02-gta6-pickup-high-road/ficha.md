# 2026-12-02-gta6-pickup-high-road

**PROPUESTO (estado propuesto en clips.json): falta cortar y narrar.** YouTube rechaza las descargas desde las 11:13 del 2026-12-02 con «Sign in to confirm you're not a bot». Lo demás está preparado. Para terminarlo, desde c:\tmp\legion-gta:

1. `clipero.ps1 cortar -Url https://www.youtube.com/watch?v=jLgLCn1vcFc -Inicio 145.65 -Fin 161.6 -Id 2026-12-02-gta6-pickup-high-road -Gancho "POV: the pickup takes the high road" -Subs ninguno -Modo marco -Color negro -Resolucion 1440`
2. `narrar.ps1 -Id 2026-12-02-gta6-pickup-high-road -Guion "<texto de abajo, sin el cierre>" -SinVoz -Cierre "Getaway Kings out." -Logo espacios/gta/salidas/marca/lora/lora-1.png`. Según la fórmula de narrar.ps1, el texto necesita 15.4 s y el tramo dura 15.95 s.
3. Revisar `revision-narrado.jpg` y los fotogramas: que se vea el logo y que el texto no tape la acción.
4. Cambiar `portada.jpg` por el fotograma de `clip.mp4` a unos 6.6 s (la pickup vertical sobre el deportivo).
5. Rellenar las marcas @…@: duración, portada, corte, orden 2 y puntaje 78. Quitar este aviso y pasar el clip a `listo` en clips.json, con `archivo` y `duracion_seg`, y el momento a `cortado` en estado.json. Sube el índice 41 de gta-us.

Texto de la ficha para cuando esté listo:

**Listo (estado listo): el Publicador lo toma; si Santiago lo sube a mano, hay que pasarlo a subido_a_mano. Se sube narrado.mp4 (@DUR@ s, Short de menos de 60 s). Formato texto: el sonido del juego va a volumen normal. Sin diálogos, groserías, radio ni música en el tramo: el espectrograma solo muestra motor (armónicos que suben y bajan con las revoluciones), los golpes, el pitido de la cámara lenta y un claxon; whisper etiqueta «music» sobre el motor, como en otros ciclos, pero no hay melodía ni ritmo. Nadie sale herido: ni peatones ni motoristas en el tramo (un motorista pasa por el borde derecho a 2:27, fuera del marco y sin choque). Portada cambiada a mano por un fotograma de la acción (@PORTADA@).**

| Campo | Valor |
|---|---|
| Cuenta | `gta-us` (Getaway Kings) |
| Serie y tono | sin número de serie (formato texto, gancho «POV:»); caos con un NPC (la pickup que pasa por encima) |
| Formato | texto (narrar.ps1 -SinVoz) |
| Color de franjas | negro |
| Rotación A/B | índice 41 de gta-us (texto+negro) |
| Tipo de momento | humor (físicas locas: una pickup rueda por encima de un deportivo) |
| Duración | @DUR@ s (narrado.mp4); corte @INI@-@FIN@ s (@DURCORTE@ s) |
| Archivo que se sube | `espacios/gta/salidas/clipero/clips/2026-12-02-gta6-pickup-high-road/narrado.mp4` |
| Portada | `portada.jpg`, 1440x2560, @PORTADA@, con el gancho arriba y sin texto encima de la acción |
| Resolución | 1440x2560 a 60 fps |
| Gancho en pantalla | POV: the pickup takes the high road |
| Encaja con | gta-us (todo); gta-funny (choques y físicas locas; apagada); gta-rides (carros; apagada) |
| Spoiler | no (mundo abierto, sin cinemáticas de la historia) |

## Texto en pantalla

> Weaving through traffic flat out. Then a black pickup. His car is too low. It slides right underneath. The pickup rolls over his roof. Physics 10/10. Driving 2/10. Who pays for this one? Getaway Kings out.

Palabras del texto (sin el cierre): 33. narrar.ps1 lo reparte en 9 tramos en la franja de abajo. Sincronía: «Then a black pickup» (0:02.1-0:03.5) cuando la pickup aparece delante (0:03.0-0:03.2), «His car is too low» con el golpe (0:03.7), «It slides right underneath» y «The pickup rolls over his roof» durante la cámara lenta (0:05.3-0:09.3), y la nota y la pregunta con el deportivo destrozado y atravesado en el cruce.

**Aporte propio:** la nota (física 10/10, conducción 2/10) y la pregunta para los comentarios, que el video solo no da. Lo que dice el texto se ve en el clip: el deportivo plateado con franjas zigzaguea entre camiones a toda velocidad (2:25.7-2:29.3), alcanza por detrás a una pickup negra (2:29.35), se mete debajo (la rueda trasera de la pickup sube al capó, 2:29.5-2:30.5) y la pickup pasa por encima del techo, gira en el aire y cae detrás (2:30.5-2:36); el deportivo acaba atravesado en el cruce, con el frontal destrozado y las ruedas echando humo (2:36-2:41.6); el conductor no sale del coche.

## YouTube Shorts

- Title: POV: the pickup takes the high road in GTA 6 (right over his car) #shorts
- Description: Weaving through traffic flat out in a low sports car, then a black pickup. The car slides underneath and the pickup rolls right over the roof. Physics 10/10. Driving 2/10. Who pays for this one?
- Credit: Gameplay credit: Dope Gameplays (https://www.youtube.com/channel/UCbVQhpMxL5uSoL3Qh5Mc1_A) - https://www.youtube.com/watch?v=jLgLCn1vcFc&t=145s
- Text and edit: Getaway Kings
- Hashtags: #GTA6 #GTAVI #GrandTheftAuto6 #GTA6Funny #GTA6Crash #Shorts
- D-22 (manual de YouTube): el Publicador añade el aviso de `youtube.aviso` una sola vez antes de los hashtags, las 25 etiquetas y las decisiones de audiencia; sube en privado primero.
- TikTok: archivo limpio; sin voz de IA en este formato (no hace falta la etiqueta de IA). Instagram y TikTok: sin marcas de agua de otras redes.

## Fuente, crédito y derechos

- Canal: **Dope Gameplays**, «GTA 6 CRAZY CAR CRASHES ▸ Part 1 | No Commentary | GTA 6 No Copyright Gameplay 4K 60fps» (subido el 2026-11-30 a las 23:23, hora del este; 213 vistas a las 35 h, al comprobarlo hoy). Recopilación de choques editada por el creador, sin comentario.
- Enlace con el minuto: https://www.youtube.com/watch?v=jLgLCn1vcFc&t=145s (0:02:25).
- Derechos: **autorizado**. Licencia «Creative Commons Attribution license (reuse allowed)» y aviso de la descripción, comprobados el 2026-12-01 con yt-dlp: "If you use any part of this gameplay in your own videos, please: Give proper credit to this channel. Follow YouTube's copyright and reused content policies. Do not re-upload or claim the footage as your own." Se cumple: crédito en la descripción, texto y edición propios.
- El tramo empieza en el corte de escena de la fuente (2:25.62) y acaba antes del siguiente (2:41.65). En la fuente el plano lento de la pickup es una cámara cinemática del creador (franjas oscuras arriba y abajo).
- Orden en la fuente: @ORDEN@.

## Por qué ahora

Los choques con físicas absurdas son de lo que mejor funciona en gta-us (lane-closure-crash, jaywalk-tanker, wheelie-intersection). La idea es nueva en las cuentas: ningún clip anterior tiene un coche que pasa por encima de otro. Fuente de 36 h con 213 vistas: nadie ha recortado el momento.

- Ventana estimada: 2026-12-09
- Plataforma y hora sugeridas: YouTube Shorts de gta-us, en el hueco libre del 3-dic (21:00, hora del este). Ese día gta-us ya lleva jaywalk-tanker (9:00, misma fuente) y tent-search-brawl (15:00): son ideas distintas.

## Puntaje: @PUNTAJE@

| Componente | Puntos | Evidencia |
|---|---|---|
| Fuerza del momento | 21 | La pickup sube por el capó, pasa por encima del techo y cae detrás, en cámara lenta |
| Autonomía | 17 | Se entiende sin contexto; el texto pone el chiste |
| Gancho | 12 | Zigzag entre camiones desde el primer segundo; el golpe llega a los 3,7 s |
| Relevancia ahora | 15 | Físicas y choques de GTA 6, lo que más se comparte del juego estas semanas; fuente del 30-nov |
| Frescura del clip | 13 | Fuente de 36 h con 213 vistas; sin recortes del momento |

## Políticas

Solo gameplay (sin streamers, podcasts ni reacciones). Sin contenido sexual, sin heridos y sin escenas de la historia. Sin radio ni música. El aporte propio es el texto y la edición; crédito al canal del gameplay en la descripción. Nada de material oficial de Rockstar.
