# Pendientes de aprobación: Publicador, espacio gta

Actualizado: 2026-12-01T21:20:00-05:00 (ciclo 12)

## Lo que tiene que hacer Santiago

Hoy no se puede subir nada a YouTube. Hay dos bloqueos y una aprobación pendiente:

1. **Volver a autorizar `gta-us` y `gta-chases`.** El permiso de YouTube de las dos cuentas venció el 28-nov (`invalid_grant`: la app de Google sigue en modo de prueba, y en ese modo el permiso caduca a los 7 días). Además, D-22 pide autorizarlas de nuevo con el permiso `auth/youtube` («Administrar tu cuenta de YouTube»): sin él, `completar` no puede publicar ni programar, y el video se queda privado. Los pasos exactos están al final, en «Cómo volver a autorizar».
2. **Poner el `canal_id` de cada cuenta en `config.json`.** Sin él, `publicar.ps1` no sube nada (manual §13.1). Sale en `publicar.ps1 estado` en cuanto la cuenta esté autorizada. No es una clave: se le puede pasar al orquestador para que lo ponga en `espacios/gta/legion/03-publicador/config.json`.
3. **Aprobar el paquete completo de los 4 Shorts** (manual §3.3 y §17.2). Al decir «súbelos», Santiago aprueba todo lo que va en cada bloque:
   - título, descripción y las 25 etiquetas;
   - **las cuatro decisiones**, que son una propuesta del Publicador;
   - **la miniatura propuesta**;
   - la hora.

   Si cambia algo, el envío vuelve a quedar pendiente.
4. **Confirmar la traducción del aviso educativo** que puso el orquestador en `config.json` (`youtube.aviso`). Va igual en las 4 descripciones.
5. **Escuchar antes de aprobar** dos detalles:
   - `tent-search-brawl`: los 3 primeros segundos, por si hay música;
   - `wheelie-intersection`: que la voz diga «light».

**Cambios respecto del ciclo 11, iguales en los 4:**

- **Sin `#shorts` en el título y sin `#Shorts` en la descripción.** El manual §11.4 dice que solo se use si se aprueba como estrategia, y no hay ninguna decisión que lo apruebe. El §23.11 añade que no fuerza la clasificación: los 4 son verticales y duran menos de 60 s, así que YouTube los trata como Shorts igual.
- **3 hashtags:** `#GTA6` y dos del tema.
- **Si Santiago quiere `#shorts` como estrategia**, que lo diga: se vuelve a poner en el título, y los 4 títulos siguen por debajo de 100 caracteres.
- **Títulos:** solo se quitó `#shorts`; el sentido no cambia.

**Hora propuesta: 3 por canal y día, desde el 2-dic.** El video sube siempre privado y `completar` lo programa después, cuando YouTube termina de procesarlo y tiene puesta la miniatura. Por eso cada uno tiene que subirse al menos una hora antes de su hora. Si la autorización llega más tarde, **la hora se corre** al siguiente hueco libre del mismo canal (por ejemplo, el 3-dic a la misma hora).

| Canal | 2-dic |
|---|---|
| `gta-us` (Getaway Kings), 09:00, 15:00 y 21:00 | 3/3 propuestos: `tent-search-brawl` (09:00), `wheelie-intersection` (15:00) y `parrot-snitch` (21:00) |
| `gta-chases` (Getaway Kings Chases), 10:00, 16:00 y 22:00 | 1/3 propuesto: `bridge-smash` (10:00). Libres: 16:00 y 22:00 |

**Las cuatro decisiones (manual §13.6 a §13.9).** Son propuesta del Publicador, iguales en los 4, revisadas en cada clip con fotogramas del video final:

| Decisión | Valor propuesto | Por qué |
|---|---|---|
| `para_ninos` | `false` | Gameplay de GTA VI, un juego para adultos. No está hecho para niños |
| `ia_realista` | `false` | **Lo que se ve:** gameplay grabado de un videojuego. No está generado con IA, no altera imágenes reales y no muestra personas ni sucesos reales. **Lo que se oye:** tres van en formato texto, sin voz. `wheelie-intersection` lleva una voz sintética genérica que no imita a nadie, y el §13.8 dice que eso, por sí solo, no obliga a declarar. En su descripción se dice igual («AI voice-over») |
| `promocion_pagada` | `false` | No hay patrocinio, producto pagado ni relación comercial. El crédito al canal libre de uso es una atribución, no un pago |
| `restriccion_edad` | `false` | **Lo que hay:** choques de coches sin nadie herido a la vista y, en `tent-search-brawl`, una pelea a puñetazos entre adultos. No hay sangre, armas en uso, gore, groserías ni contenido sexual. **Por qué no se restringe:** violencia de videojuego, sin detalle gráfico, que no llega a lo que pide restringir el §13.7. **Si Santiago prefiere `true`:** ese ajuste solo se pone en YouTube Studio, así que el video no se podría subir por la API |

---

## 2026-11-27-gta6-tent-search-brawl · gta-us · 2-dic 09:00

- **Gancho:** POV: you searched their tents
- **Puntaje:** 80 · **Derechos:** autorizado (Fox - No Copyright Gameplay, Creative Commons, comprobado el 2026-11-27) · **Ventana hasta:** 2026-12-04
- **Video:** [narrado.mp4](../clipero/clips/2026-11-27-gta6-tent-search-brawl/narrado.mp4) (16,4 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-11-27-gta6-tent-search-brawl/ficha.md)
- **`revisar` (21:17):**
  - único error: falta el `canal_id` de `gta-us`;
  - sin avisos;
  - 25 etiquetas, 392 caracteres contados como la API;
  - SHA-256 `71cbcacd8249e43f520a0db4d0f27b9da2a5fbe119280888c3ff25ef720a43c0`.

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

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):**
  - `para_ninos`: false;
  - `ia_realista`: false;
  - `promocion_pagada`: false;
  - `restriccion_edad`: false. Es el caso más cercano de los cuatro, por la pelea, pero no hay sangre, armas ni heridas.
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-27-gta6-tent-search-brawl/portada.jpg), de 1440x2560 (9:16). Muestra el agarrón en la arena con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T09:00:00-05:00**, cuando sale público. Para que llegue a esa hora, tiene que subirse antes de las 08:00. Si no, la hora se corre.

---

## 2026-11-27-gta6-bridge-smash · gta-chases · 2-dic 10:00

- **Gancho:** POV: the cops know your car
- **Puntaje:** 84 · **Derechos:** autorizado (GTA 6 No Copyright Gameplay, CC BY y reglas de uso, comprobado el 2026-11-27) · **Ventana hasta:** 2026-12-04
- **Video:** [narrado.mp4](../clipero/clips/2026-11-27-gta6-bridge-smash/narrado.mp4) (17,6 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-11-27-gta6-bridge-smash/ficha.md)
- **`revisar` (21:17):**
  - único error: falta el `canal_id` de `gta-chases`;
  - sin avisos;
  - 25 etiquetas, 422 caracteres contados como la API;
  - SHA-256 `49139bc22a1267ccc749b78489457558d3b9205246391eef956b050617b56e0a`.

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

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):**
  - `para_ninos`: false;
  - `ia_realista`: false;
  - `promocion_pagada`: false;
  - `restriccion_edad`: false. Son choques de coches sin nadie herido a la vista.
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-27-gta6-bridge-smash/portada.jpg), de 1440x2560 (9:16). Muestra el Cadillac rojo derrapando junto a la camioneta blanca, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T10:00:00-05:00**, cuando sale público. Para que llegue a esa hora, tiene que subirse antes de las 09:00. Si no, la hora se corre.

---

## 2026-11-27-gta6-wheelie-intersection · gta-us · 2-dic 15:00

- **Gancho:** Leonida Fails #13: one wheelie, one intersection
- **Puntaje:** 82 · **Derechos:** autorizado (Ftug - No Copyright Gameplay, CC BY, comprobado el 2026-11-27) · **Ventana hasta:** 2026-12-04
- **Video:** [narrado.mp4](../clipero/clips/2026-11-27-gta6-wheelie-intersection/narrado.mp4) (22 s, 1440x2560, con voz de IA) · **Ficha:** [ficha.md](../clipero/clips/2026-11-27-gta6-wheelie-intersection/ficha.md)
- **Serie:** sale después de Leonida Fails #12 (`boar-look-back`, 29-nov 21:00), así que va en orden.
- **`revisar` (21:17):**
  - único error: falta el `canal_id` de `gta-us`;
  - sin avisos;
  - 25 etiquetas, 417 caracteres contados como la API;
  - SHA-256 `4c52161998bf7c28196a6c052a3b6212c8a89d0c921ec5ae26293e9f4b3f035f`.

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

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):**
  - `para_ninos`: false;
  - `ia_realista`: false. La voz es sintética y genérica y no imita a nadie; la descripción lo dice.
  - `promocion_pagada`: false;
  - `restriccion_edad`: false. Es un choque en cadena sin nadie herido a la vista.
- **El dato de la ley:** «both wheels stay on the ground at all times» sale de Florida Statutes 2025, § 316.2085(2), según la ficha.
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-27-gta6-wheelie-intersection/portada.jpg), de 1440x2560 (9:16). Muestra la moto entrando al cruce, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T15:00:00-05:00**, cuando sale público. Para que llegue a esa hora, tiene que subirse antes de las 14:00. Si no, la hora se corre.

---

## 2026-11-28-gta6-parrot-snitch · gta-us · 2-dic 21:00 (nuevo)

- **Gancho:** POV: the parrot knows where the cash is
- **Puntaje:** 74 · **Derechos:** autorizado (Ftug - No Copyright Gameplay, CC BY, comprobado el 2026-11-28) · **Ventana hasta:** 2026-12-05
- **Video:** [narrado.mp4](../clipero/clips/2026-11-28-gta6-parrot-snitch/narrado.mp4) (17 s, 1440x2560, formato texto, sin voz) · **Ficha:** [ficha.md](../clipero/clips/2026-11-28-gta6-parrot-snitch/ficha.md)
- **`revisar` (21:17):**
  - único error: falta el `canal_id` de `gta-us`;
  - sin avisos;
  - 25 etiquetas, 414 caracteres contados como la API;
  - SHA-256 `54d985f40657ec32ca4d47dae9067e49e033373473dbd85e0db47d2182724d14`.

> **Para tener en cuenta:**
> - Sin música, groserías ni violencia en el tramo, según la ficha. La pelea del callejón de la fuente queda fuera.
> - Los subtítulos del propio juego salen grabados en la imagen.
> - **La frase «the stash is real: it's in the vent right by the generator».**
>   - En el clip, el loro solo dice «Generator! Generator!».
>   - El hallazgo se ve en la fuente, justo después del corte (4:05-4:13, «Yes! Secret Stash!»), y lo confirma GTA Boom (rejilla junto al generador, detrás de Three Sheets Liquor).
>   - Es lo mismo que dice el texto en pantalla.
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

- **Decisiones (propuesta del Publicador; las aprueba Santiago al decir «súbelos»):**
  - `para_ninos`: false;
  - `ia_realista`: false;
  - `promocion_pagada`: false;
  - `restriccion_edad`: false. No hay violencia en el tramo.
- **Miniatura propuesta, pendiente de aprobación de Santiago:** [portada.jpg](../clipero/clips/2026-11-28-gta6-parrot-snitch/portada.jpg), de 1440x2560 (9:16). Muestra a Jason frente a la jaula del loro rojo, con el gancho arriba.
- **Visibilidad y hora:** sube privado y `completar` lo programa para el **2026-12-02T21:00:00-05:00**, cuando sale público. Para que llegue a esa hora, tiene que subirse antes de las 20:00. Si no, la hora se corre.
- **TikTok, Instagram y Facebook:** sin entrada, porque todas sus cuentas de este espacio están apagadas.

---

## Vencido hoy (no se sube)

| Clip | Cuenta | Estado anterior | Por qué vence |
|---|---|---|---|
| 2026-11-24-gta6-cop-car-highway | gta-chases | pendiente de aprobación (retenido por Santiago) | Su ventana era el 1-dic y nadie lo aprobó. Lo retuvo el insulto con doble sentido sexual |

---

## Cómo volver a autorizar (plataformas.md §3 y §10, D-22)

1. **Antes, una sola vez:** en Google Cloud Console, entrar en el proyecto del Publicador y abrir la pantalla de consentimiento de OAuth (Google Auth Platform → Público). Ahí, pulsar **Publicar app** para pasarla a **En producción**.
   - Si se queda en modo de prueba, el permiso vuelve a caducar a los 7 días. Es lo que pasó el 28-nov.
   - Que Google avise de «app no verificada» es normal para uso propio.
2. **Tener a mano el `client_id` y el `client_secret`** del cliente OAuth de escritorio (Google Cloud → Credenciales). El comando los pide. No se pegan en el chat.
3. **Abrir una ventana propia de PowerShell** (no desde Claude). Tiene que ser en la copia de GTA, porque el script solo conoce las cuentas del espacio de esa copia:

   ```
   cd c:\tmp\legion-gta
   powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma youtube -Cuenta gta-us
   ```

   En el navegador:
   - Entrar con la cuenta de Google de los canales.
   - En la lista de canales, elegir **Getaway Kings** (no Getaway Kings Chases).
   - Si sale «Google no ha verificado esta app», pulsar **Configuración avanzada → Ir a …**.
   - En la pantalla de permisos, **marcar todas las casillas**. La importante es **«Administrar tu cuenta de YouTube»**, que es el permiso `auth/youtube` que pide D-22: sin ella, el video se queda privado.
   - Esperar el mensaje de que se guardó.
4. **Repetir con la otra cuenta**, eligiendo el canal **Getaway Kings Chases**:

   ```
   powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma youtube -Cuenta gta-chases
   ```

5. **Comprobar:**

   ```
   powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 estado
   ```

   En las filas de `gta-us` y `gta-chases` tiene que salir:
   - `"token": "valido"`;
   - el nombre del canal correcto;
   - un `canal_id` que empiece por `UC`.

   En `detalle` no debe decir «falta el permiso de gestionar videos». Sí dirá «falta canal_id en config.json»: ese ID se copia en la cuenta correspondiente de `espacios/gta/legion/03-publicador/config.json`, o se le pasa al orquestador.

---

## Comandos

- Los 4, con todo lo que muestra cada bloque: `/publicador aprobar 2026-11-27-gta6-tent-search-brawl 2026-11-27-gta6-bridge-smash 2026-11-27-gta6-wheelie-intersection 2026-11-28-gta6-parrot-snitch` (o decir «súbelos»).
- De uno en uno:
  - `/publicador aprobar 2026-11-27-gta6-tent-search-brawl`
  - `/publicador aprobar 2026-11-27-gta6-bridge-smash`
  - `/publicador aprobar 2026-11-27-gta6-wheelie-intersection`
  - `/publicador aprobar 2026-11-28-gta6-parrot-snitch`
- Solo YouTube: `/publicador aprobar <clip-id>:youtube`
- `/publicador aprobar todo`: aprueba los 4 de arriba. No queda nada más pendiente.
- `/publicador rechazar <clip-id> <motivo>`
- **Si se cambia algo** (una decisión, la miniatura o la hora): decirlo con la aprobación. Por ejemplo: «súbelos, pero `tent-search-brawl` con miniatura automática».
