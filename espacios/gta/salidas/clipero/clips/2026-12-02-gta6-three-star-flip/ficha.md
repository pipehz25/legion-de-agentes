# 2026-12-02-gta6-three-star-flip

**PROPUESTO (estado propuesto en clips.json): falta cortar y narrar.** YouTube rechaza las descargas desde las 11:13 del 2026-12-02 con «Sign in to confirm you're not a bot» (reintentos a las 11:23, 11:36, 11:50 y 12:17). Lo demás está preparado. Para terminarlo, desde c:\tmp\legion-gta:

1. `clipero.ps1 cortar -Url https://www.youtube.com/watch?v=jLgLCn1vcFc -Inicio 554.9 -Fin 572.2 -Id 2026-12-02-gta6-three-star-flip -Gancho "Getaway Files #19: the roadwork didn't stop him" -Subs ninguno -Modo marco -Color atardecer -Resolucion 1440`
2. `narrar.ps1 -Id 2026-12-02-gta6-three-star-flip -Guion "<guion de abajo>" -Voz am_fenrir -Velocidad 1.05 -Cierre "Getaway Kings out." -Logo espacios/gta/salidas/marca/lora/lora-1.png`. Con 53 palabras más el cierre, la voz debería durar unos 15 s, y el tramo dura 17.3 s.
3. Revisar `revision-narrado.jpg` y los fotogramas: que los subtítulos coincidan con el guion, que se vea el logo y que el texto no tape la acción.
4. Cambiar `portada.jpg` por el fotograma de `clip.mp4` a unos 6.1 s (el coche boca abajo en el aire, centrado).
5. Rellenar las marcas @…@: duración, portada, corte, orden 1, puntaje 86 y velocidad. Quitar este aviso y pasar el clip a `listo` en clips.json, con `archivo` y `duracion_seg`, y el momento a `cortado` en estado.json. Sube el índice 36 de gta-chases y `ultimo_numero` pasa a 19.

Texto de la ficha para cuando esté listo:

**Listo (estado listo): el Publicador lo toma; si Santiago lo sube a mano, hay que pasarlo a subido_a_mano. Se sube narrado.mp4 (@DUR@ s, Short de menos de 60 s). En el tramo solo se oyen el motor, los golpes, el pitido de la cámara lenta y la radio de la policía del juego («All units, the suspect is still at large. Be on the lookout.»); sin groserías, sin radio de música ni música (espectrograma y whisper). El juego queda al 15 % bajo la voz. Portada cambiada a mano por un fotograma de la acción (@PORTADA@).**

| Campo | Valor |
|---|---|
| Cuenta | `gta-chases` (Getaway Kings Chases) |
| Serie y tono | Getaway Files, explica cómo se escapó, con tensión |
| Formato | voz (voz am_fenrir, velocidad @VEL@) |
| Color de franjas | atardecer |
| Rotación A/B | índice 36 de gta-chases (voz+atardecer) |
| Serie | Getaway Files #19 |
| Tipo de momento | persecución (huida con tres estrellas que acaba en un vuelo sobre una obra y en las estrellas apagándose) |
| Duración | @DUR@ s (narrado.mp4); corte @INI@-@FIN@ s (@DURCORTE@ s) |
| Archivo que se sube | `espacios/gta/salidas/clipero/clips/2026-12-02-gta6-three-star-flip/narrado.mp4` |
| Portada | `portada.jpg`, 1440x2560, @PORTADA@, con el gancho arriba y sin texto encima de la acción |
| Resolución | 1440x2560 a 60 fps |
| Gancho en pantalla | Getaway Files #19: the roadwork didn't stop him |
| Encaja con | gta-chases (estrellas de búsqueda y huida); gta-funny (choques y físicas; apagada); gta-us (todo) |
| Spoiler | no (mundo abierto, sin cinemáticas de la historia) |

## Guion

> Roadwork ahead. He's got three stars on his tail and zero plans to brake. He clips a dump truck and goes flying past the excavator. Flashing stars mean you've slipped out of the search radius. He lands on the roof, the stars flash, and he rolls back onto four wheels. Skill or luck? Getaway Kings out.

Palabras del guion: 53, más 3 del cierre. Sincronía prevista (unas 3,7 palabras/s): «He clips a dump truck» llega con el golpe contra el volquete (0:04.7); la frase de las estrellas parpadeantes va durante la cámara lenta (0:06-0:10); «He lands on the roof, the stars flash» coincide con la caída (0:10.9) y el parpadeo (0:11.2-0:11.9); y «rolls back onto four wheels», con 0:13.3. El guion no abre con «N stars», como bail-out, phoenix, four-star-plane y coquette: así varía la estructura de la serie.

**Datos comprobados y sus fuentes:**
- «Three stars on his tail»: el propio juego, en la fuente. El HUD (arriba a la derecha) muestra seis estrellas con tres llenas en gris y los tres iconos rojos de la policía (ropa, cara y coche) de 9:14.9 a 9:19.6; en 9:26.1-9:26.8 las tres estrellas parpadean y en 9:26.9 desaparecen y no vuelven hasta el final del video (comprobado fotograma a fotograma, cada 0,25 s, a 720p). El encuadre marco recorta esa esquina, así que lo cuenta la voz. Guía de referencia del sistema de estrellas: GTABase, «GTA 6 Wanted Level & Heat Guide: How to Lose the Cops» (actualizada el 1-dic-2026; https://www.gtabase.com/articles/gta-6/gta-6-wanted-level-explained-police-system-guide).
- «Flashing stars mean you've slipped out of the search radius»: la misma guía de GTABase (comprobada otra vez el 2-dic): "If you leave their search radius without being spotted, your Wanted Stars flash and you'll eventually lose them." Es lo que pasa en el clip: las estrellas parpadean y desaparecen.
- Bajo la voz (juego al 15 %) se oye la radio de la policía del juego (9:26.6-9:31): "All units, the suspect is still at large. Be on the lookout." (whisper en dos pasadas, con y sin filtro de banda; la frase sale igual las dos veces). El guion no la cita, para que la voz quepa en el tramo.
- Lo demás se ve en el clip: el sedán gris pasa bajo un puente junto a un camión, entra en la obra a toda velocidad (se lleva unos conos), sube por el volquete «Goliath Global» (9:19.65, chispas), sale volando boca abajo, la cámara lenta lo sigue por detrás de una excavadora (9:21-9:25), cae boca abajo en la hierba junto a una gasolinera (9:25.4-9:26), vuelve a quedar sobre las cuatro ruedas (9:28.2) y se va por la carretera (9:30-9:32).

## YouTube Shorts

- Title: Getaway Files #19: the roadwork didn't stop him (three stars, one dump truck) in GTA 6 #shorts
- Description: Three stars out of six. He takes the roadwork flat out, clips a dump truck and flips through the air past an excavator. He lands on the roof, the stars flash and disappear, and he drives off on four wheels. Skill or luck?
- Credit: Gameplay credit: Dope Gameplays (https://www.youtube.com/channel/UCbVQhpMxL5uSoL3Qh5Mc1_A) - https://www.youtube.com/watch?v=jLgLCn1vcFc&t=554s
- Narration/script and edit: Getaway Kings
- Hashtags: #GTA6 #GTAVI #GrandTheftAuto6 #GTA6Chase #GTA6Police #Shorts
- D-22 (manual de YouTube): el Publicador añade el aviso de `youtube.aviso` una sola vez antes de los hashtags, las 25 etiquetas y las decisiones de audiencia; sube en privado primero.
- TikTok: activar «AI-generated content» (la voz es de IA). Instagram y TikTok: archivo limpio, sin marcas de agua de otras redes.

## Fuente, crédito y derechos

- Canal: **Dope Gameplays**, «GTA 6 CRAZY CAR CRASHES ▸ Part 1 | No Commentary | GTA 6 No Copyright Gameplay 4K 60fps» (subido el 2026-11-30 a las 23:23, hora del este; 213 vistas a las 35 h, al comprobarlo hoy). Recopilación de choques editada por el creador, sin comentario.
- Enlace con el minuto: https://www.youtube.com/watch?v=jLgLCn1vcFc&t=554s (0:09:14).
- Derechos: **autorizado**. Licencia «Creative Commons Attribution license (reuse allowed)» y aviso de la descripción, comprobados el 2026-12-01 con yt-dlp: "If you use any part of this gameplay in your own videos, please: Give proper credit to this channel. Follow YouTube's copyright and reused content policies. Do not re-upload or claim the footage as your own." Se cumple: crédito en la descripción, narración y edición propias.
- Revisado para las reglas del espacio: el corte empieza en el cambio de plano de 9:14.87, después de que el coche atropelle a un motorista (9:12.9-9:14.4, fuera del corte) y de un cartel con doble sentido («Is your man not satisfying you?», 9:13.9-9:14.4, también fuera). En la obra (9:19.3-9:19.5) el coche pasa al lado de un obrero de chaleco verde que se agacha detrás de una caja de madera: no lo golpea (comprobado fotograma a fotograma a 60 fps) y queda casi en el borde derecho del marco. El video se funde a negro a partir de 9:32.3: el corte acaba antes.
- Orden en la fuente: @ORDEN@.

## Por qué ahora

Las huidas con estrellas son la línea de la cuenta y lo que mejor funciona en gta-chases (four-star-plane, coquette-pileup, bridge-smash). Cómo perder a la policía sigue siendo tema vivo del juego: GTABase actualizó su guía de estrellas el 1-dic. Fuente de 36 h con 213 vistas: nadie ha recortado el momento. No repite el final de coquette-pileup ni de jaywalk-tanker: aquí no se baja del coche ni hay fuego; vuelve a la carretera.

- Ventana estimada: 2026-12-09
- Plataforma y hora sugeridas: YouTube Shorts de gta-chases, en un hueco libre del 3-dic (16:00 o 22:00, hora del este), separado de bridge-smash (10:00).

## Puntaje: @PUNTAJE@

| Componente | Puntos | Evidencia |
|---|---|---|
| Fuerza del momento | 23 | Vuelo boca abajo tras el volquete, cámara lenta junto a la excavadora, cae de techo, vuelve a sus ruedas y las estrellas se apagan |
| Autonomía | 17 | La voz da el contexto de las estrellas, que el marco recorta |
| Gancho | 12 | Coche lanzado hacia la obra desde el primer segundo; el golpe llega a los 4,7 s |
| Relevancia ahora | 20 | Huida con tres estrellas, la línea de la cuenta; cómo perder a la policía (guía de GTABase actualizada el 1-dic) |
| Frescura del clip | 14 | Fuente de 36 h con 213 vistas; sin recortes |

## Políticas

Solo gameplay (sin streamers, podcasts ni reacciones). Sin contenido sexual, sin heridos en el tramo y sin escenas de la historia. Sin radio de música. El aporte propio es el guion, la voz y la edición; crédito al canal del gameplay en la descripción. Nada de material oficial de Rockstar.
