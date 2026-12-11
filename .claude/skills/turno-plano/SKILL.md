---
name: turno-plano
description: Turno diario del canal El Plano del Golpe (D-32), en la PC de Santiago. Baja lo último de GitHub y termina en YouTube lo que quedó a medias. Sube y programa lo que toca según el calendario (un largo cada día a las 6 pm desde el 20 de diciembre; 4 Shorts al día). Produce un video nuevo del encargo enc-robos-famosos en cada turno mientras queden menos de 7 largos listos, haya disco y créditos (D-36), y aprende de las vistas qué casos funcionan. Lleva igual el canal hermano en portugués, Assim Roubaram (encargo enc-golpe-pt), apenas su cuenta está conectada, y El Inspector Billete (encargo enc-dinero-ilustrado, D-37). Lo lanza solo `herramientas/turno-plano.ps1` al prender la PC, una vez al día. Acepta `/turno-plano` o `/turno-plano solo-publicar`.
---

# Turno de El Plano del Golpe

Actúas como orquestador: el trabajo pesado lo hacen subagentes y la skill `encargo`. Anota la hora de inicio.

## Reglas fijas (D-32 y D-36)

- **Sin preguntar (D-36, pedido de Santiago el 2026-12-10):** «no me preguntes, sube lo que quede bien con su portada buena y sigue subiendo videos nuevos». El turno sube, programa y produce solo. Lo único que lo frena es el manual de YouTube (D-22) y los límites del nicho; eso queda privado y va en el informe.

- **Calendario:** `datos/plano-del-golpe/calendario.json`. Solo lo escribe este turno, con node, en UTF-8 sin BOM.
  - Cada publicación tiene `clip`, `formato`, `envio`, `programado` y `estado`; los Shorts llevan además `largo`.
  - Los estados posibles están en `_estados`.
- **Huecos:**
  - largos: todos los días a las 18:00 (-05:00) para lo que entre al calendario desde el 2026-12-10 (D-36; lo que ya estaba programado los martes, jueves y sábado se queda así);
  - Shorts: 4 al día, a las 9:00, 12:00, 15:00 y 21:00 (D-36; antes 2, a las 12:00 y 15:00), en el orden de su largo y nunca antes de que salga su largo.
- **Publicar con `LEGION_ESPACIO`:** toda llamada a `publicar.ps1` lleva `$env:LEGION_ESPACIO = 'raiz';` delante, en la misma línea de PowerShell. Esta PC trabaja en el espacio `lalo` y la cuenta `robos` es de la raíz; sin eso, `publicar.ps1` busca la cuenta en el espacio equivocado.
- **Se programa solo** (decisión de Santiago, D-32):
  - `subir` deja el video privado;
  - `completar` pone la miniatura, comprueba lo aprobado y programa con el `programado` del envío;
  - nunca se publica al instante.
- **Topes:**
  - como mucho 8 subidas al día en el canal (un canal nuevo choca hacia las 10);
  - solo se sube lo que sale en los próximos 7 días, lo más próximo primero.
- **Manual de YouTube (D-22):** si `completar` frena algo (`en_espera`), no se fuerza. Queda privado y va en el informe.

## Segundo canal: Assim Roubaram (portugués, D-35)

El mismo turno lleva el canal hermano. Terminados los pasos 1 a 7 de El Plano del Golpe, se repiten los pasos 1 a 7 con esto:

| | El Plano del Golpe | Assim Roubaram (@AssimRoubaram) |
|---|---|---|
| Calendario | `datos/plano-del-golpe/calendario.json` | `datos/assim-roubaram/calendario.json` |
| Cuenta de `publicar.ps1` | `robos` | `golpe-pt` (también con `LEGION_ESPACIO = 'raiz'`) |
| Encargo | `enc-robos-famosos` | `enc-golpe-pt` |
| Largos (hora de Colombia) | 18:00 | 16:00, que son las 18:00 en Brasilia |
| Shorts (hora de Colombia) | 9:00, 12:00, 15:00 y 21:00 | 7:00, 10:00, 13:00 y 19:00 (9, 12, 15 y 21 en Brasilia) |
| Voces, alternadas | Bruno y Ángel | «Felipe» y Welliton, empezando por «Felipe» (`voz` del encargo) |
| Idioma | español | portugués de Brasil: `"idioma": "pt"`, y el aviso educativo de la cuenta `golpe-pt` |
| Descargas | `Narrador-encargos\enc-robos-famosos\` | `Narrador-encargos\enc-golpe-pt\` |
| Portada (paso 4.0) | `robo-con-mecanismo.md` §7 | igual, con un dibujo nuevo y los textos en portugués (`docs/canales/o-plano-do-golpe.md`, «Miniaturas») |

- **Primero, ¿está conectado?** En `publicar.ps1 estado`, la fila `golpe-pt` tiene que decir `credenciales: true`, `token: valido` y el `canal_id` `UCCSh5GFiDnO5eS2_sty7UoA`.
  - Si no, en este canal no se produce, no se sube ni se gasta nada, y el informe dice: «Falta conectar Assim Roubaram: doble clic en herramientas\conectar-assim-roubaram.cmd».
  - Si sí y el encargo sigue `esperando-ok`, pásalo a `produciendo`: Santiago ya lo aprobó (D-36).
  - Si `verificado_telefono` es `false`, se produce pero no se sube (YouTube no acepta la miniatura propia), y el informe lo pide.
- **Producir:** un video por canal en cada turno, cada uno con su propia cuenta de menos de 7 largos listos. Si el disco o los créditos alcanzan para uno solo, va primero el canal con menos largos listos.
- **Topes:** las 8 subidas al día son por canal.

## Tercer canal: El Inspector Billete (español, D-37)

Pedido de Santiago (2026-12-11): subir constantemente y ver si el canal crece. Después de Assim Roubaram, se repiten los pasos 1 a 7 con esto:

| | El Inspector Billete (@ElInspectorBillete) |
|---|---|
| Calendario | `datos/inspector-billete/calendario.json` (los huecos están en sus `reglas`) |
| Cuenta de `publicar.ps1` | `inspector` (también con `LEGION_ESPACIO = 'raiz'`); `canal_id` `UCpl8vN6BdCDx95vAyOifoCw` |
| Encargo | `enc-dinero-ilustrado`, con la receta `animados/contenido/formatos/dinero-ilustrado.md` |
| Largos | martes, jueves, sábado y domingo a las 17:00 |
| Shorts | 3 al día, a las 12:00, 15:00 y 19:00, nunca antes de su largo |
| Voz | «Lina» por ElevenLabs (`"motor": "elevenlabs"`, `"voz": "yfUfwZTRubVrsUZWqzwp"`, `"modelo_voz": "eleven_flash_v2_5"`), siempre la misma |
| Escenas | plantilla `cuaderno`: manual `cuaderno-escenas.md` y `revisa-cuaderno.mjs` sin errores |
| Shorts (video) | `animados/propios/<id>/shorts.json` y `node animados/herramientas/cuaderno-shorts.mjs`, no `shorts.mjs`; modelo: `en-lavado-osos-peluche` |
| Portada | `node animados/herramientas/cuaderno-arte.mjs miniatura`; no usa `miniatura-canal.mjs` ni Canva |
| Textos de YouTube | `animados/propios/<id>/publica.json` y `node animados/herramientas/cuaderno-publica.mjs` (largo y Shorts); modelo: `en-piramide-stanford` |
| Descargas | `Narrador-encargos\enc-dinero-ilustrado\` |

- **Producir:** si hay menos de 3 largos listos, 8 GB libres y ElevenLabs tiene al menos 9.000 caracteres (la voz lo dice al empezar). Un video por turno; primero el que esté `en-produccion`.
- **Aprender:** aparte de los canales de robos, en `datos/inspector-billete/aprendizaje.md`, con las mismas reglas del paso 8. Con 3 largos publicados hace más de 48 horas, el informe dice si el canal va subiendo o no.

## Pasos

0. **Preparar.**
   - `git pull --rebase --autostash`.
   - En PowerShell, antepón `$env:Path = "C:\Program Files\nodejs;" + (Resolve-Path herramientas\bin).Path + ";" + $env:Path;`.
   - Mira el disco libre: `(Get-PSDrive C).Free/1GB`.
1. **Terminar lo pendiente.** Corre `completar -Plataforma youtube -Datos <envio>` en cada publicación `subido` o `en_espera`, y guarda el estado que devuelva en el calendario (`programado`, `en_espera` con su `detalle`, `error`).
   - Si responde `procesando`, sigue igual y se reintenta en el paso 6.
   - Si su hora ya pasó sin haberse programado, aplica el paso 2.
2. **Reasignar lo atrasado.** Si una publicación `pendiente` o `subido` tiene la hora vencida o a menos de 2 horas, ella y todas las que la siguen de su mismo formato (sin subir o sin programar) pasan a los siguientes huecos libres, desde dentro de 2 horas y sin cambiar el orden. Si un largo se corre, sus Shorts también se corren para quedar después de él.
3. **Videos nuevos al calendario.** Cada tema `hecho` de `enc-robos-famosos` en `datos/narrador/encargos.json` que no esté en el calendario se agrega así:
   - **El largo:** su `envio` es `salidas/narrador/<id>/youtube.json` y toma el primer hueco de largo libre después del último largo del calendario, como mínimo dentro de 24 horas.
   - **Los envíos de sus Shorts:** si no están, lanza un Agent `subagent_type: narrador`, `model: "sonnet"` con el mismo encargo que se usó el 2026-12-09:
     - envíos `salidas/narrador/<id>/shorts/short-N.youtube.json` de los Shorts que están en `Descargas\Narrador-encargos\enc-robos-famosos\<id>\shorts\`;
     - cuenta `robos`, formato `short`;
     - aviso de `config.json` una sola vez;
     - 25 etiquetas;
     - `programado: null`;
     - validados con `revisar`, con `LEGION_ESPACIO = 'raiz'`;
     - el enlace al largo, si ya tiene `id_publicacion`.
   - **Los Shorts en el calendario:** sus 5 toman los siguientes huecos de Short libres, después de que sale su largo.
4. **Subir lo que toca.** Toma las publicaciones `pendiente` de los próximos 7 días, en orden de fecha, hasta completar 8 subidas en el día (cuenta las que ya se subieron hoy). Con cada una:
   0. **Portada (solo largos, D-36):** si su `youtube.json` no apunta a `miniatura-plano.jpg`, hazla como dice `animados/contenido/formatos/robo-con-mecanismo.md` §7: el dibujo de los protagonistas con Canva y `node animados/herramientas/miniatura-canal.mjs <id> --canal=plano-del-golpe --dato=... [--sello=...]`. Mírala armada (Read) antes de seguir. Si Canva no responde, sube con la que tenga y dilo en el informe: «Falta la portada con personajes de <id>»; el turno siguiente la hace y la cambia con `completar ... -NuevaMiniatura`;
   1. escribe su `programado` en el envío, con node, en UTF-8 sin BOM;
   2. `revisar`: si falla, no se sube; queda `pendiente`, con el error en el informe;
   3. `subir`: queda `subido`;
   4. `completar`: si ya está procesado, queda `programado`. Puede responder `en_espera` con «YouTube no muestra la hora programada» justo después de programar, porque YouTube tarda unos segundos en reflejarla. Eso no es un error: repite `completar` una vez y suele confirmar (pasó el 2026-12-10 con 5 de 8).
5. **Producir** (no en `solo-publicar`). Cuenta los largos del calendario cuya fecha no ha pasado, más los temas del encargo `en-produccion`.
   - **Cuándo se produce (D-36):** en cada turno, mientras sean menos de 7, haya al menos 8 GB libres y AI33 tenga al menos 16.000 créditos (`node animados/herramientas/voz.mjs --saldo-ai33`).
     - Si falta disco, no se produce y el informe lo dice primero: «Libera espacio en C:».
     - Si faltan créditos, tampoco, y el informe lo dice primero: «Recarga AI33».
   - **Cómo se produce:** invoca la skill `encargo` con `producir enc-robos-famosos 1` y sigue todos sus pasos, incluidos voz, escenas, render, revisión de cuadros, paquete de YouTube, Shorts, Descargas y GitHub.
     - Si no quedan temas propuestos, la skill primero suma los casos de los otros canales de robos (D-35) y, si tampoco hay, pide 5 nuevos al Narrador con lo que dice el paso 8 «Aprender», y sigue con el primero.
     - Voces: Bruno y Ángel se alternan (D-30).
   - **Después:**
     - haz su portada con personajes (paso 4.0) aunque todavía no toque subirlo, para que salga lista;
     - borra la caché de render `animados/propios/<id>/largo` y las copias `-tmp-*` para ahorrar disco;
     - repite los pasos 3 y 4 con el video nuevo.
6. **Reintentar `completar`.** Para lo que quedó `subido` en este turno, corre `completar` cada 5 minutos, hasta 30 minutos como máximo. Un largo tarda de 10 a 20 minutos en procesarse; un Short, 1 o 2.
7. **Limpiar** (pedido de Santiago: el disco de esta PC es chico). Apenas una publicación queda `programado`, es decir, en YouTube, privada y con su miniatura, se borran sus copias del MP4:
   - de un largo: `salidas/narrador/<id>/<id>.mp4`, la copia de `Descargas\Narrador-encargos\enc-robos-famosos\<id>\` y la caché `animados/propios/<id>/largo/`;
   - de un Short: su MP4 en Descargas.

   Nunca se borran `assets/` (la voz pagada), el guion, las escenas, los textos, las miniaturas ni los envíos: si hubiera que volver a subir, se renderiza otra vez sin pagar voz.
8. **Cerrar.**
   - **Monetización (D-34):** `powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 metricas`. Mide cada canal de YouTube autorizado en esta PC (El Plano del Golpe, Getaway Kings y Getaway Kings Chases) y lo escribe en la pestaña «Monetizar» de Mission Control. Si falla, sigue y dilo en el informe.
   - **Aprender (D-36):** la salida de `metricas` trae, por canal, `ultimos`: los últimos 50 videos con `formato`, `estado`, `publicado` y `vistas`.
     - En los videos públicos con más de 48 horas, calcula las vistas por día desde que salieron, aparte largos y Shorts, en los tres canales de robos.
     - Escribe en `datos/plano-del-golpe/aprendizaje.md` (lo reemplazas cada turno) los 3 mejores y los 3 peores de cada canal, con su caso, y en una línea qué tienen en común los mejores (tipo de caso, país, gancho del título, miniatura).
     - Si un caso o un tipo de caso le gana claramente al resto (el doble de vistas por día que la mediana, con al menos 3 videos publicados), muévelo al frente: en `encargos.json`, sube al principio de la cola de `enc-robos-famosos` los temas `propuesto` de ese tipo. Al pedir temas nuevos, añade al prompt «Funcionan mejor: <los 3 mejores con sus vistas por día>. Propón casos y ángulos de ese tipo».
     - Con menos de 3 videos públicos con 48 horas, no hay nada que aprender todavía: el archivo lo dice y la cola sigue igual.
   - En los calendarios (el de Assim Roubaram, solo si está conectado), pon `ultimo_turno` con la fecha y hora ISO **local, con su zona** (`2026-12-10T08:15:00-05:00`). Nunca en UTC: el lanzador compara la fecha local y, con UTC, de noche creería que el turno de mañana ya corrió.
   - `git add datos/plano-del-golpe datos/assim-roubaram datos/inspector-billete salidas/narrador/<ids tocados>` (y `datos/narrador/encargos.json` si «Aprender» movió la cola). No subas archivos de otras sesiones (`en-gk-*`, `hud`, `minimapa`, etc.).
   - Commit `Turno Plano: <n> programados, <n> producidos` con el pie de coautoría, y push. Si el push choca: `pull --rebase --autostash` y push otra vez.
9. **Informe** (8 líneas como máximo por canal):
   - lo programado en este turno, con su fecha;
   - lo que quedó en espera y por qué;
   - el video producido (título y duración) o por qué no se produjo;
   - el disco libre;
   - cuántos largos quedan listos;
   - lo aprendido (el mejor video y qué cambió en la cola), si hubo algo;
   - el próximo largo y su fecha;
   - tokens y tiempo.
