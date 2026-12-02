# Pendientes de aprobación: Publicador, espacio gta

Actualizado: 2026-12-01T22:03:36-05:00 (ciclo 13)

## Lo que tiene que hacer Santiago

La autorización ya está hecha: `estado` (21:59) da `token: valido` en `gta-us` (Getaway Kings) y `gta-chases` (Getaway Kings Chases), sin aviso de permiso y con el `canal_id` de `config.json` igual al del token. `revisar` da los 7 envíos sin errores. Solo falta aprobar:

1. **Aprobar el paquete completo de los 7 Shorts** (manual §3.3 y §17.2). Al decir «súbelos», Santiago aprueba todo lo que va en cada bloque:
   - título, descripción y las 25 etiquetas;
   - **las cuatro decisiones**, que son una propuesta del Publicador;
   - **la miniatura propuesta** (la `portada.jpg` de cada clip);
   - la hora.

   Si cambia algo, el envío vuelve a quedar pendiente.
2. **Aprobar antes de las 08:00 del 2-dic** para que `tent-search-brawl` llegue a su hora (09:00): cada video se sube al menos una hora antes de su hora. Si la aprobación llega más tarde, la hora de los que no lleguen se corre al siguiente hueco libre del mismo canal.
3. **Confirmar la traducción del aviso educativo** que puso el orquestador en `config.json` (`youtube.aviso`). Va igual en las 7 descripciones.
4. **Escuchar antes de aprobar** dos detalles que siguen en pie:
   - `tent-search-brawl`: los 3 primeros segundos, por si hay música;
   - `wheelie-intersection`: que la voz diga «light».

**Igual en los 7:** sin `#shorts` en el título ni `#Shorts` en la descripción (manual §11.4: solo si se aprueba como estrategia), con 3 hashtags: `#GTA6` y dos del tema. Son verticales y duran menos de 60 s, así que YouTube los trata como Shorts igual (§23.11). Si Santiago quiere `#shorts` como estrategia, que lo diga: los 7 títulos siguen por debajo de 100 caracteres con él.

**Calendario propuesto: 3 por canal y día.** El video sube siempre privado y `completar` lo programa después, cuando YouTube termina de procesarlo y tiene puesta la miniatura.

| Canal | 2-dic | 3-dic |
|---|---|---|
| `gta-us` (Getaway Kings), 09:00, 15:00 y 21:00 | 3/3: `tent-search-brawl` (09:00), `wheelie-intersection` (15:00) y `parrot-snitch` (21:00) | 1/3: `jaywalk-tanker` (09:00). Libres: 15:00 y 21:00 |
| `gta-chases` (Getaway Kings Chases), 10:00, 16:00 y 22:00 | 3/3: `bridge-smash` (10:00), `unfinished-highway-jump` (16:00) y `coquette-pileup` (22:00) | 0/3 |

`coquette-pileup` y `jaywalk-tanker` acaban igual (el protagonista se aleja de un coche en llamas), así que van en días distintos. Los 3 nuevos salen del mismo video de Dope Gameplays.

**Las cuatro decisiones (manual §13.6 a §13.9).** Son propuesta del Publicador, iguales en los 7, revisadas en cada clip con los fotogramas del video final (`revision.jpg`, `revision-narrado.jpg` y `portada.jpg`):

| Decisión | Valor propuesto | Por qué |
|---|---|---|
| `para_ninos` | `false` | Gameplay de GTA VI, un juego para adultos. No está hecho para niños |
| `ia_realista` | `false` | **Lo que se ve:** gameplay grabado de un videojuego. No está generado con IA, no altera imágenes reales y no muestra personas ni sucesos reales. **Lo que se oye:** cuatro van en formato texto, sin voz. `wheelie-intersection`, `coquette-pileup` y `jaywalk-tanker` llevan una voz sintética genérica que no imita a nadie, y el §13.8 dice que eso, por sí solo, no obliga a declarar. En sus descripciones se dice igual («AI voice-over») |
| `promocion_pagada` | `false` | No hay patrocinio, producto pagado ni relación comercial. El crédito al canal fuente es una atribución, no un pago |
| `restriccion_edad` | `false` | **Lo que hay:** choques de coches; en `tent-search-brawl`, una pelea a puñetazos entre adultos; en `jaywalk-tanker`, el personaje del jugador atropellado dos veces y con llamas en las piernas tras una explosión. No hay sangre, armas en uso, gore, groserías ni contenido sexual. **Por qué no se restringe:** violencia de videojuego, sin detalle gráfico, que no llega a lo que pide restringir el §13.7. **Si Santiago prefiere `true`:** ese ajuste solo se pone en YouTube Studio, así que el video no se podría subir por la API |

---

## 2026-11-27-gta6-tent-search-brawl · gta-us · 2-dic 09:00

- **Gancho:** POV: you searched their tents
- **Puntaje:** 80 · **Derechos:** autorizado (Fox - No Copyright Gameplay, Creative Commons, comprobado el 2026-11-27) · **Ventana hasta:** 2026-12-04
- **Video:** [narrado.mp4](../clipero/clips/2026-11-27-gta6-tent-search-brawl/narrado.mp4) (16,4 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-11-27-gta6-tent-search-brawl/ficha.md)
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 392 caracteres contados como la API; SHA-256 `71cbcacd8249e43f520a0db4d0f27b9da2a5fbe119280888c3ff25ef720a43c0`.

> **Revisar antes de aprobar:**
> - **Escuchar los 3 primeros segundos.** whisper marca música ahí («[MUSIC PLAYING]»).
>   - Parece el pitido del localizador del juego: un pitido regular cada 0,6 s durante todo el tramo, que coincide con la actividad de búsqueda de Jason. No suena como una canción ni como la radio.
>   - Hay que comprobarlo de oído: si fuera música, podría traer una reclamación de Content ID.
> - **Frases de los NPC:** «Fine, man.», «Got you now!» y «Come here, boy!». Sin groserías ni nada sexual.
> - **La pelea:** a puñetazos, entre dos hombres adultos y sin armas.
> - **El título repite «two on one»,** que ya usó «Leonida Fails #6: round three, two on one» (26-nov). Es otro campamento y otra pelea.

**YouTube, cuenta `gta-us` (Getaway Kings).** Formato: `short`.

Título (65 caracteres):

```
POV: you searched their tents at a GTA 6 beach camp... two on one
```

Descripción:

```
He went through their tents at a GTA 6 beach camp. The campers noticed.

Round one goes to the ground. Round two: his buddy, two on one, fists only. Never search their tents. Would you have risked it? Tell us in the comments.

Gameplay: Fox - No Copyright Gameplay (free to use, CC BY) - https://www.youtube.com/watch?v=x1yHFDLgY_M&t=3120s
Used under the creator's terms: "This gameplay footage is under Creative Commons — you're free to repost or use it in your content, even without heavy edits or commentary."
Text and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Funny #GTA6NPC
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, GTA 6 fight, GTA 6 fist fight, GTA 6 brawl, GTA 6 beach fight, GTA 6 beach camp, GTA 6 campers, GTA 6 tents, GTA 6 NPC, GTA 6 NPC reactions, GTA 6 funny, GTA 6 funny moments, GTA 6 two on one, GTA 6 melee combat, GTA 6 Jason, Jason Duval, Leonida, GTA 6 beach, GTA 6 open world, GTA 6 gameplay, Getaway Kings
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false; `promocion_pagada` false; `restriccion_edad` false (la pelea no tiene sangre, armas ni heridas).
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-27-gta6-tent-search-brawl/portada.jpg), de 1440x2560 (9:16). Muestra el agarrón en la arena con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T09:00:00-05:00**, cuando sale público. Tiene que subirse antes de las 08:00; si no, la hora se corre.

---

## 2026-11-27-gta6-bridge-smash · gta-chases · 2-dic 10:00

- **Gancho:** POV: the cops know your car
- **Puntaje:** 84 · **Derechos:** autorizado (GTA 6 No Copyright Gameplay, CC BY y reglas de uso, comprobado el 2026-11-27) · **Ventana hasta:** 2026-12-04
- **Video:** [narrado.mp4](../clipero/clips/2026-11-27-gta6-bridge-smash/narrado.mp4) (17,6 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-11-27-gta6-bridge-smash/ficha.md)
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 422 caracteres contados como la API; SHA-256 `49139bc22a1267ccc749b78489457558d3b9205246391eef956b050617b56e0a`.

> **Para tener en cuenta:**
> - Según la ficha, no hay música, groserías ni peatones: solo motor, chirridos y golpes contra coches y guardarraíles.
> - La descripción enumera lo que se ve: la barrera, un guardarraíl, el muro, una camioneta y un sedán.
> - Las reglas del canal fuente piden suscribirse y activar las notificaciones. Lo tiene pendiente Santiago.

**YouTube, cuenta `gta-chases` (Getaway Kings Chases).** Formato: `short`.

Título (73 caracteres):

```
POV: the cops know your car in GTA 6... so you keep it and hit everything
```

Descripción:

```
The game says the cops know your outfit, your face and your car. Switching cars is the smart move.

He kept the same car and hit everything on the bridge: a barrier, a guardrail, the wall, a pickup and a sedan. Still a getaway? Rate it from 1 to 10 in the comments.

Gameplay: GTA 6 No Copyright Gameplay (free to use, CC BY) - https://www.youtube.com/watch?v=fIyXySnqDi8&t=51s
Used under the creator's usage rules: "You may use short clips in your own edited videos with meaningful editing, commentary, creative additions, or other original contributions."
Text and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Chase #GTA6Crash
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, GTA 6 police chase, GTA 6 car chase, GTA 6 wanted level, GTA 6 wanted system, GTA 6 cops, GTA 6 crash, GTA 6 car crash, GTA 6 bridge, GTA 6 getaway, how to lose the cops in GTA 6, GTA 6 switch cars, GTA 6 driving, GTA 6 highway, GTA 6 guardrail crash, GTA 6 spin out, police chase, car chase, Leonida, GTA 6 gameplay, Getaway Kings Chases
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false; `promocion_pagada` false; `restriccion_edad` false (choques de coches sin nadie herido a la vista).
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-27-gta6-bridge-smash/portada.jpg), de 1440x2560 (9:16). Muestra el Cadillac rojo derrapando junto a la camioneta blanca, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T10:00:00-05:00**, cuando sale público. Tiene que subirse antes de las 09:00; si no, la hora se corre.

---

## 2026-11-27-gta6-wheelie-intersection · gta-us · 2-dic 15:00

- **Gancho:** Leonida Fails #13: one wheelie, one intersection
- **Puntaje:** 82 · **Derechos:** autorizado (Ftug - No Copyright Gameplay, CC BY, comprobado el 2026-11-27) · **Ventana hasta:** 2026-12-04
- **Video:** [narrado.mp4](../clipero/clips/2026-11-27-gta6-wheelie-intersection/narrado.mp4) (22 s, 1440x2560, con voz de IA) · **Ficha:** [ficha.md](../clipero/clips/2026-11-27-gta6-wheelie-intersection/ficha.md)
- **Serie:** sale después de Leonida Fails #12 (`boar-look-back`, 29-nov 21:00) y antes del #14 (`jaywalk-tanker`, 3-dic 09:00).
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 417 caracteres contados como la API; SHA-256 `4c52161998bf7c28196a6c052a3b6212c8a89d0c921ec5ae26293e9f4b3f035f`.

> **Revisar antes de aprobar:**
> - **Confirmar que la narración dice «light»** en «takes down the traffic light». Al transcribir el narrado, whisper oyó «traffic line». Los subtítulos salen del guion y ponen LIGHT, pero hay que comprobar de oído que la voz lo pronuncia bien.
> - Entre 0:07,8 y 0:08,9 la imagen se difumina un segundo: es el cambio a la cámara cinemática del propio juego.
> - El motorista lleva un rifle a la espalda, que no usa.
> - **El título lleva «#13»,** que es el número de la serie. En la descripción no se pone antes del aviso, para que no cuente como hashtag.

**YouTube, cuenta `gta-us` (Getaway Kings).** Formato: `short`.

Título (81 caracteres):

```
Leonida Fails #13: one wheelie, one intersection, one traffic light down in GTA 6
```

Descripción:

```
He's popping wheelies through GTA 6 traffic like he owns the road. Real Florida law says both wheels stay on the ground at all times. Leonida skipped that chapter.

At the intersection, a flatbed full of barrels slams a pickup and takes down the traffic light, and he rides right through. His fault, or Leonida traffic? Tell us in the comments.

Gameplay: Ftug - No Copyright Gameplay (free to use, CC BY) - https://www.youtube.com/watch?v=svlkI5CpMv4&t=329s
Used under the creator's terms: "This gameplay footage is under Creative Commons feel free to repost it or use it in your content, even without big edits or commentary."
Script, AI voice-over and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Fails #GTA6Funny
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, Leonida Fails, GTA 6 fails, GTA 6 wheelie, GTA 6 motorcycle, GTA 6 bike stunt, GTA 6 crash, GTA 6 traffic light, GTA 6 intersection, GTA 6 traffic, GTA 6 flatbed truck, GTA 6 pileup, GTA 6 funny, GTA 6 physics, Leonida, GTA 6 Florida, Florida motorcycle law, Florida wheelie law, GTA 6 cinematic camera, GTA 6 gameplay, Getaway Kings
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false (la voz es sintética y genérica, no imita a nadie y la descripción lo dice); `promocion_pagada` false; `restriccion_edad` false (choque en cadena sin nadie herido a la vista).
- **El dato de la ley:** «both wheels stay on the ground at all times» sale de Florida Statutes 2025, § 316.2085(2), según la ficha.
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-27-gta6-wheelie-intersection/portada.jpg), de 1440x2560 (9:16). Muestra la moto entrando al cruce, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T15:00:00-05:00**, cuando sale público. Tiene que subirse antes de las 14:00; si no, la hora se corre.

---

## 2026-11-28-gta6-parrot-snitch · gta-us · 2-dic 21:00

- **Gancho:** POV: the parrot knows where the cash is
- **Puntaje:** 74 · **Derechos:** autorizado (Ftug - No Copyright Gameplay, CC BY, comprobado el 2026-11-28) · **Ventana hasta:** 2026-12-05
- **Video:** [narrado.mp4](../clipero/clips/2026-11-28-gta6-parrot-snitch/narrado.mp4) (17 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-11-28-gta6-parrot-snitch/ficha.md)
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 414 caracteres contados como la API; SHA-256 `54d985f40657ec32ca4d47dae9067e49e033373473dbd85e0db47d2182724d14`.

> **Para tener en cuenta:**
> - Sin música, groserías ni violencia en el tramo, según la ficha. La pelea del callejón de la fuente queda fuera.
> - Los subtítulos del propio juego salen grabados en la imagen.
> - **La frase «the stash is real: it's in the vent right by the generator».** En el clip, el loro solo dice «Generator! Generator!». El hallazgo se ve en la fuente, justo después del corte (4:05-4:13, «Yes! Secret Stash!»), y lo confirma GTA Boom (rejilla junto al generador, detrás de Three Sheets Liquor). Es lo mismo que dice el texto en pantalla.
> - **Las citas de la descripción son literales:** «Cash! I know!» y «Generator! Generator!».

**YouTube, cuenta `gta-us` (Getaway Kings).** Formato: `short`.

Título (67 caracteres). Es el de la ficha sin `#shorts`:

```
POV: the parrot knows where the cash is in GTA 6... and he snitches
```

Descripción:

```
A parrot behind a liquor store in GTA 6 keeps yelling "Cash! I know!". Ask him where, and he snitches: "Generator! Generator!"

The stash is real: it's in the vent right by the generator. Would you tip him? Tell us in the comments.

Gameplay: Ftug - No Copyright Gameplay (free to use, CC BY) - https://www.youtube.com/watch?v=indU1rXgKOE&t=203s
Used under the creator's terms: "This gameplay footage is under Creative Commons feel free to repost it or use it in your content, even without big edits or commentary."
Text and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Secrets #GTA6Money
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, GTA 6 parrot, GTA 6 talking parrot, GTA 6 secret stash, GTA 6 hidden cash, GTA 6 money, GTA 6 early money, GTA 6 easy money, GTA 6 secrets, GTA 6 hidden details, Three Sheets Liquor, Key Lento, GTA 6 liquor store, GTA 6 generator stash, GTA 6 NPC dialogue, GTA 6 funny, Jason Duval, GTA 6 Jason, Leonida, GTA 6 tips, Getaway Kings
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false; `promocion_pagada` false; `restriccion_edad` false (no hay violencia en el tramo).
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-28-gta6-parrot-snitch/portada.jpg), de 1440x2560 (9:16). Muestra a Jason frente a la jaula del loro rojo, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T21:00:00-05:00**, cuando sale público. Tiene que subirse antes de las 20:00; si no, la hora se corre.

---

## 2026-12-01-gta6-unfinished-highway-jump · gta-chases · 2-dic 16:00 (nuevo)

- **Gancho:** POV: the highway isn't finished yet
- **Puntaje:** 79 · **Derechos:** autorizado (Dope Gameplays, licencia Creative Commons Attribution, comprobada por el Clipero el 2026-12-01) · **Ventana hasta:** 2026-12-08
- **Video:** [narrado.mp4](../clipero/clips/2026-12-01-gta6-unfinished-highway-jump/narrado.mp4) (16,5 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-12-01-gta6-unfinished-highway-jump/ficha.md)
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 467 caracteres contados como la API; SHA-256 `d19f79ebffe54518fc0333c436f4eea814179202433a574bccebbb8eb8430e7b`.

> **Para tener en cuenta:**
> - **Es una acrobacia, no una persecución.** Va a `gta-chases` porque Santiago pidió para Chases persecuciones con caos y acrobacias, y `gta-rides` está apagada.
> - **Los datos:** «Stunt Jump 7 of 130» sale en el HUD de la fuente (3:26-3:30); el encuadre recorta esa esquina, así que lo cuenta el texto. «GTA 5 had 50» sale de GamesRadar y GTABase, según la ficha.
> - Sin diálogos, groserías, radio ni música, según la ficha: solo motor, viento y los golpes del aterrizaje.
> - **Lo que pide el canal fuente:** dar crédito al canal, seguir las políticas de contenido reutilizado de YouTube y no resubir el material tal cual. El aporte propio es el texto en pantalla y la edición.

**YouTube, cuenta `gta-chases` (Getaway Kings Chases).** Formato: `short`.

Título (62 caracteres). Es el de la ficha sin `#shorts`:

```
POV: the highway isn't finished yet in GTA 6... so he jumps it
```

Descripción:

```
The highway in GTA 6 isn't finished yet: the road ends at a dirt ramp, and he takes it at full speed.

He sails past the cranes, still climbing, and the game counts it as Stunt Jump 7 of 130 (GTA 5 had 50). The landing is another story. Worth it? Rate the jump from 1 to 10 in the comments.

Gameplay: Dope Gameplays (CC BY, reuse allowed) - https://www.youtube.com/watch?v=jLgLCn1vcFc&t=192s
Channel: https://www.youtube.com/channel/UCbVQhpMxL5uSoL3Qh5Mc1_A
Used under the creator's terms: "If you use any part of this gameplay in your own videos, please: Give proper credit to this channel. Follow YouTube's copyright and reused content policies. Do not re-upload or claim the footage as your own."
Text and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Stunts #GTA6Crash
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, GTA 6 stunt jump, GTA 6 all stunt jumps, GTA 6 130 stunt jumps, GTA 6 stunt jump locations, GTA 6 unique stunt jumps, GTA 6 car jump, GTA 6 SUV jump, GTA 6 ramp jump, GTA 6 highway jump, GTA 6 unfinished highway, GTA 6 construction site, GTA 6 crane, GTA 6 crash landing, GTA 6 car crash, GTA 6 stunts, GTA 5 stunt jumps, GTA 6 vs GTA 5, Leonida, GTA 6 gameplay, Getaway Kings Chases
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false (gameplay de videojuego, sin voz); `promocion_pagada` false; `restriccion_edad` false (un salto y un aterrizaje destrozado, sin nadie herido a la vista).
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-12-01-gta6-unfinished-highway-jump/portada.jpg), de 1440x2560 (9:16). La rehízo el Clipero con un fotograma de la acción (6,5 s): el SUV en el aire sobre la obra y una grúa, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T16:00:00-05:00**, cuando sale público. Va 6 h después de `bridge-smash` y 6 h antes de `coquette-pileup`, que sale del mismo video. Tiene que subirse antes de las 15:00; si no, la hora se corre.
- **TikTok, Instagram y Facebook:** sin entrada, porque todas sus cuentas de este espacio están apagadas.

---

## 2026-12-01-gta6-coquette-pileup · gta-chases · 2-dic 22:00 (nuevo)

- **Gancho:** Getaway Files #18: the Coquette's last stop
- **Puntaje:** 84 · **Derechos:** autorizado (Dope Gameplays, licencia Creative Commons Attribution, comprobada por el Clipero el 2026-12-01) · **Ventana hasta:** 2026-12-08
- **Video:** [narrado.mp4](../clipero/clips/2026-12-01-gta6-coquette-pileup/narrado.mp4) (19,3 s, 1440x2560, con voz de IA) · **Ficha:** [ficha.md](../clipero/clips/2026-12-01-gta6-coquette-pileup/ficha.md)
- **Serie:** Getaway Files #18, después del #17 (`four-star-plane`, 29-nov 16:00).
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 425 caracteres contados como la API; SHA-256 `d959063e424bf834bd782f19e8530a56a657e46372331b5278a847dbd7004573`.

> **Para tener en cuenta:**
> - **«Two stars» y «Engine destroyed» los dice la voz.** Están en el HUD de la fuente (6:00-6:09 y 6:25-6:26), pero el encuadre recorta esa esquina.
> - **La descripción dice «on top of his Coquette»,** no «on his hood» como la voz: la camioneta cae sobre la tapa trasera del motor (se ve en la portada).
> - Sin diálogos, groserías ni radio, según la ficha. whisper marca «music» sobre el ruido del motor, pero no hay melodía.
> - El letrero de un club de striptease y un cartel con una grosería de la fuente quedan fuera del corte y del encuadre, según la ficha.

**YouTube, cuenta `gta-chases` (Getaway Kings Chases).** Formato: `short`.

Título (73 caracteres). Es el de la ficha sin `#shorts` y con «in GTA 6», como los Getaway Files anteriores:

```
Getaway Files #18: two stars, one intersection, no Coquette left in GTA 6
```

Descripción:

```
Two stars in GTA 6, already fading. He was almost out.

Then one intersection: the barrier, a white car, a red pickup landing on top of his Coquette and, with the engine on fire, a pillar. The game says Engine destroyed, and he just walks away. Bad luck or bad driving? Tell us in the comments.

Gameplay: Dope Gameplays (CC BY, reuse allowed) - https://www.youtube.com/watch?v=jLgLCn1vcFc&t=370s
Channel: https://www.youtube.com/channel/UCbVQhpMxL5uSoL3Qh5Mc1_A
Used under the creator's terms: "If you use any part of this gameplay in your own videos, please: Give proper credit to this channel. Follow YouTube's copyright and reused content policies. Do not re-upload or claim the footage as your own."
Script, AI voice-over and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Chase #GTA6Crash
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, Getaway Files, GTA 6 police chase, GTA 6 car chase, GTA 6 wanted level, GTA 6 two stars, GTA 6 cops, GTA 6 getaway, GTA 6 crash, GTA 6 car crash, GTA 6 pileup, GTA 6 Coquette, GTA 6 pickup truck, GTA 6 intersection, GTA 6 engine destroyed, GTA 6 car fire, GTA 6 slow motion crash, GTA 6 physics, Leonida, GTA 6 gameplay, Getaway Kings Chases
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false (voz sintética genérica que no imita a nadie; la descripción lo dice); `promocion_pagada` false; `restriccion_edad` false (choques en cadena y fuego en el motor; el conductor sale andando, sin sangre ni heridos a la vista).
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-12-01-gta6-coquette-pileup/portada.jpg), de 1440x2560 (9:16). La rehízo el Clipero con un fotograma de la acción (8,6 s): la camioneta roja cayendo sobre el Coquette, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T22:00:00-05:00**, cuando sale público. Va en otro día que `jaywalk-tanker` porque los dos acaban igual. Tiene que subirse antes de las 21:00; si no, la hora se corre.
- **TikTok, Instagram y Facebook:** sin entrada, porque todas sus cuentas de este espacio están apagadas.

---

## 2026-12-01-gta6-jaywalk-tanker · gta-us · 3-dic 09:00 (nuevo)

- **Gancho:** Leonida Fails #14: just cross the street
- **Puntaje:** 82 · **Derechos:** autorizado (Dope Gameplays, licencia Creative Commons Attribution, comprobada por el Clipero el 2026-12-01) · **Ventana hasta:** 2026-12-08
- **Video:** [narrado.mp4](../clipero/clips/2026-12-01-gta6-jaywalk-tanker/narrado.mp4) (25,9 s, 1440x2560, con voz de IA) · **Ficha:** [ficha.md](../clipero/clips/2026-12-01-gta6-jaywalk-tanker/ficha.md)
- **Serie:** Leonida Fails #14, después del #13 (`wheelie-intersection`, 2-dic 15:00).
- **`revisar` (22:01):** sin errores ni avisos; 25 etiquetas, 443 caracteres contados como la API; SHA-256 `03d4a7a3e460f39443fd05cce5088ad9c6c69dd0306af46e9542625f6d0beb73`.

> **Revisar antes de aprobar:**
> - **Es el caso más cercano a `restriccion_edad` de los tres nuevos:** al personaje del jugador lo atropellan un todoterreno y una furgoneta, y sale del SUV con llamas en las piernas antes de que explote. No hay sangre ni gore a la vista.
> - **Los dos tramos** (a pie y en el SUV) son dos planos seguidos de la fuente con el mismo personaje. «So he drives» es un chiste de la voz, no un hecho, y la descripción lo cuenta igual.
> - **El dato de la ley:** «if you cross outside a crosswalk, you yield to cars» sale de Florida Statutes 316.130(10), según la ficha.
> - **La descripción dice «at the intersection»,** no «at the first intersection» como la ficha: no consta que fuera el primer cruce.
> - Solo se oye una frase suelta de un NPC («No, what's that?», según whisper). Sin groserías, radio ni música.

**YouTube, cuenta `gta-us` (Getaway Kings).** Formato: `short`.

Título (69 caracteres). Es el de la ficha sin `#shorts`:

```
Leonida Fails #14: he can't cross the street in GTA 6... so he drives
```

Descripción:

```
He tries to cross the street in GTA 6. Round one: an SUV. Round two: a van. Real Florida law says that if you cross outside a crosswalk, you yield to cars.

So he drives instead, and a fuel tanker slams his SUV at the intersection. He climbs out slightly on fire, and it explodes behind him as he walks away. Safer on foot? Tell us in the comments.

Gameplay: Dope Gameplays (CC BY, reuse allowed) - https://www.youtube.com/watch?v=jLgLCn1vcFc&t=96s
Channel: https://www.youtube.com/channel/UCbVQhpMxL5uSoL3Qh5Mc1_A
Used under the creator's terms: "If you use any part of this gameplay in your own videos, please: Give proper credit to this channel. Follow YouTube's copyright and reused content policies. Do not re-upload or claim the footage as your own."
Script, AI voice-over and edit: Getaway Kings

This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.

#GTA6 #GTA6Fails #GTA6Funny
```

Etiquetas (25):

```
GTA 6, GTA6, GTA VI, Grand Theft Auto 6, Grand Theft Auto VI, Leonida Fails, GTA 6 fails, GTA 6 funny, GTA 6 funny moments, GTA 6 jaywalking, GTA 6 crossing the street, GTA 6 pedestrian, GTA 6 hit by car, GTA 6 ragdoll, GTA 6 physics, GTA 6 fuel tanker, GTA 6 tanker crash, GTA 6 SUV crash, GTA 6 car crash, GTA 6 explosion, GTA 6 walking away from explosion, GTA 6 Florida, Florida jaywalking law, Leonida, Getaway Kings
```

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):** `para_ninos` false; `ia_realista` false (voz sintética genérica que no imita a nadie; la descripción lo dice); `promocion_pagada` false; `restriccion_edad` false (violencia de videojuego sin detalle gráfico; ver arriba).
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-12-01-gta6-jaywalk-tanker/portada.jpg), de 1440x2560 (9:16). La rehízo el Clipero con un fotograma de la acción (23,2 s): se aleja andando con el SUV explotando detrás, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-03T09:00:00-05:00**, cuando sale público. El 2-dic `gta-us` ya tiene 3, y además así no coincide con `coquette-pileup`. Tiene que subirse antes de las 08:00 del 3-dic; si no, la hora se corre.
- **TikTok, Instagram y Facebook:** sin entrada, porque todas sus cuentas de este espacio están apagadas.

---

## Comandos

- Los 7, con todo lo que muestra cada bloque: `/publicador aprobar todo` (o decir «súbelos»).
- De uno en uno:
  - `/publicador aprobar 2026-11-27-gta6-tent-search-brawl`
  - `/publicador aprobar 2026-11-27-gta6-bridge-smash`
  - `/publicador aprobar 2026-11-27-gta6-wheelie-intersection`
  - `/publicador aprobar 2026-11-28-gta6-parrot-snitch`
  - `/publicador aprobar 2026-12-01-gta6-unfinished-highway-jump`
  - `/publicador aprobar 2026-12-01-gta6-coquette-pileup`
  - `/publicador aprobar 2026-12-01-gta6-jaywalk-tanker`
- Solo YouTube: `/publicador aprobar <clip-id>:youtube`
- `/publicador rechazar <clip-id> <motivo>`
- **Si se cambia algo** (una decisión, la miniatura o la hora): decirlo con la aprobación. Por ejemplo: «súbelos, pero `jaywalk-tanker` con restricción de edad» (ese no podría subirse por la API) o «súbelos, pero `coquette-pileup` con miniatura automática».
