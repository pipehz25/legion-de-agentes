---
name: encargo
description: Encargos de una persona al Narrador (Agente 06, D-29) - le pasa el link de un video que está funcionando (p. ej. más de 10.000 vistas en un canal de menos de 10.000 suscriptores) con sus instrucciones; el agente lo analiza, escribe la receta del formato (qué se replica y qué no se copia), propone 5 temas propios y espera el visto bueno antes de gastar; después produce videos propios con esa receta. Cada corrección queda escrita en la receta, así los agentes aprenden. Acepta `/encargo <link> [instrucciones]`, `/encargo <descripción de un formato>` (sin link), `/encargo <id> <corrección o pedido>`, `/encargo producir <id> [n] [temas]` y `/encargo` (lista). En loop, `/loop 24h /encargo producir <id> 2`.
---

# Encargo al Narrador

Actúas como orquestador: el trabajo pesado lo hacen subagentes `narrador`. Anota la hora de inicio y los `subagent_tokens` de cada subagente.

**Qué pide `$ARGUMENTS`:**

| Forma | Qué haces |
|---|---|
| vacío | **Lista**: cada encargo de `datos/narrador/encargos.json` (id, formato, estado, temas hechos y propuestos) y los formatos de `animados/contenido/formatos/`. Nada más |
| empieza con un link (`http...`) | **A. Analizar** la referencia |
| `producir <id> [n] [temas]` | **B. Producir** |
| la primera palabra es un encargo (`enc-...`) o un formato | **C. Enseñar** (corrección) o pedir un video concreto |
| otra cosa | **A sin link**: la persona describe un formato nuevo |

Si la persona responde en el chat a una ficha o a un video (sin `/encargo`), trátalo como **C** para ese encargo.

## 0. Preparar (siempre)
1. `git pull --rebase --autostash`.
2. Lee `narrador.local.json` (raíz, no viaja por GitHub): `pc`, `nichos`, `tema`, `motor`, `voz` y `modelo_voz`. Si no existe, dilo y para: sin él no se sabe qué voz pagar.
3. Node y ffmpeg: en PowerShell antepón `$env:Path = "C:\Program Files\nodejs;" + (Resolve-Path herramientas\bin).Path + ";" + $env:Path;`.
4. `datos/narrador/encargos.json` se escribe siempre con node o con Edit, en UTF-8 sin BOM. Nunca con `Set-Content` de PowerShell 5.1, que rompe los acentos.

## A. Analizar una referencia
1. **Referencia** (si hay link): `node animados/herramientas/referencia.mjs "<link>"`. Tarda de 1 a 3 minutos y escribe en `datos/narrador/referencias/<plataforma>-<id>/`. Si falla:
   - si es el link (privado, borrado o con restricción de edad), dilo y para;
   - si falla con todos los videos, la persona actualiza yt-dlp con `powershell -NoProfile -ExecutionPolicy Bypass -File herramientas/instalar.ps1` (Claude no descarga ejecutables).
2. **Encargo:** si esa referencia ya está en un encargo, usa ese y dilo. Si no, crea uno en `encargos.json`:
   - `id`: `enc-` más 2 a 4 palabras del tipo de video, sin tildes y que no exista;
   - `creado`: fecha y hora ISO con zona;
   - `pc`;
   - `estado`: `analizando`;
   - `referencias`: `[{ "url", "carpeta" }]`;
   - `instrucciones`: `[{ "fecha", "de": <pc>, "texto": <lo que dijo la persona, literal> }]`;
   - `temas`: `[]`.
3. **Análisis:** lanza un Agent `subagent_type: narrador` (sin `model`: la receta define todo lo que viene después). Prompt: `Encargo: referencia <carpeta | sin-link> <encargo-id>. Instrucciones de <pc>: «<texto>». Línea de esta PC: nichos <nichos>, tema visual <tema>, voz <motor> <voz>. Sigue tu procedimiento.`
4. **Muestra la ficha** (`salidas/narrador/encargos/<id>.md`) resumida en 15 líneas como máximo, con sus preguntas. Termina con: «Si está bien: `/encargo producir <id>` (o dime cuál de los temas). Si quieres cambiar algo, dímelo aquí o con `/encargo <id> <lo que cambias>`: queda en la receta para todos los videos.»
5. **GitHub:** `git add datos/narrador/encargos.json datos/narrador/referencias animados/contenido/formatos salidas/narrador/encargos`. Commit `Encargo: <id> analizado (formato <slug>)` con el pie de coautoría y push. Si lo rechaza, `git pull --rebase --autostash` y otra vez push.

No se gasta voz ni se produce en A: se espera el visto bueno.

## B. Producir
1. Lee el encargo y su formato. Si el encargo está `analizando`, dilo y para. Si está `esperando-ok`, pasa a `produciendo` (producir es el visto bueno). Lee la cabecera del formato: `tipo`, `orientacion`, `caracteres_max`, `voz`, `voz_velocidad`, `pausa`, `musica` y `tema_visual`. Si el formato trae `voz`, manda sobre la de `narrador.local.json` (si trae varias que se alternan, cada tema usa la que dice su campo `voz`).
2. **Cuántos:** el número de `$ARGUMENTS` (por defecto 1; como máximo 5 si es `short`, 2 si es `largo` y 1 si el largo pasa de 10 min). **Cuáles:** los ids que traiga o los siguientes `propuesto`. Si no quedan, lanza Agent `subagent_type: narrador`, `model: "sonnet"` con `Encargo: temas encargo <id> 5.` y sigue con los nuevos.
   - **Grupo de robos (D-35):** `enc-robos-famosos` (El Plano del Golpe, español), `enc-getaway-kings` (Getaway Kings, inglés) y `enc-golpe-pt` (canal en portugués) comparten casos.
     - Cada caso se hace en los tres canales, cada uno con su formato, guion, ángulo, título y miniatura, y en distinto orden.
     - Cada tema lleva `caso` (p. ej. `fortaleza-2005`), igual en los tres encargos.
   - **Antes de pedir temas nuevos,** agrega como `propuesto` los casos `hecho` en los otros dos encargos que este todavía no tiene, del más antiguo al más nuevo.
     - Ids: `en-<caso>` en el español, `en-gk-<case>` en el inglés y `en-pt-<caso>` en el portugués.
     - Cada uno lleva su `caso` y una `nota` que diga reusar `salidas/narrador/<id del que ya lo hizo>/fuentes.md`.
   - **Al pedir temas nuevos,** añade al prompt: `Sin casos que ya estén en enc-robos-famosos, enc-getaway-kings ni enc-golpe-pt.` y ponle `caso` a cada tema nuevo.
3. **Retomar:** primero los temas del encargo `en-produccion` con el `pc` de esta PC; continúa cada uno desde el paso que le falte. Cuentan dentro del número.
4. **Apartar:** pon los temas en `en-produccion` con `"pc"` y, si el formato alterna voces, con `"voz"` (la contraria de la del último tema apartado o hecho del encargo; la primera, la que diga el formato). Haz commit y push de `encargos.json` y solo entonces sigue. Si el push choca: pull, vuelve a mirar y toma otros.
5. **Guiones:** un Agent `subagent_type: narrador`, `model: "sonnet"`. Prompt:
   - **short:** `Encargo: guiones short <ids> del encargo <id>. Formato: animados/contenido/formatos/<slug>.md, al pie de la letra (manda sobre short-historia.md y NARRADOR.md §3 en estructura, medidas y estilo; no sobre tus reglas). "motor": "<motor>", "voz": "<voz>", "modelo_voz": "<modelo_voz>" (si la PC lo trae), velocidad y pausa del formato, "tope_caracteres": 50, estilo.tema <tema_visual del formato o el de la PC> con paleta propia, publicacion.redes completo y "sonido": { "efectos": [...] } del catálogo en sus palabras. Corre producir.mjs --sin-render para validar sin generar voz (si se detiene por el tope, es lo esperado). No generes voz ni subas el tope. No edites encargos.json ni temas.json: di en el resumen el estado de cada uno.`
   - **largo:** un Agent por tema, en el mismo mensaje: `Encargo: largo <tema-id> del encargo <id>. Formato: animados/contenido/formatos/<slug>.md (manda sobre D-15 en duración, estructura y estilo: las palabras, caracteres_max y el número de capítulos salen de su cabecera, con capítulos de 1,5 a 2,5 min y c0 como gancho; cuenta palabras y caracteres con un comando). Tema visual: <tema>. Voz: motor <motor>, voz <voz>, modelo_voz <modelo_voz>. Otro agente trabaja en paralelo: no edites temas.json ni encargos.json.`
6. **Voz** (una sola vez por video). Sigue el paso 3 de `.claude/skills/turno-shorts/SKILL.md` (short) o de `.claude/skills/turno-narrador/SKILL.md` (largo):
   - revisa que no haya BOM ni acentos rotos;
   - mira el saldo con el tope en 50; si no alcanza, el tema queda `en-produccion` y lo dices;
   - sube el tope con **sed**, genera y vuelve a dejarlo en 50.

   El tope es `caracteres_max` del formato más un 10 %. Si un short pasa de 59,5 s, recorta como dice turno-shorts. Un largo de 15 min son unos 13.000 caracteres, y con AI33 unos 14.500 créditos: mira que el saldo alcance para el video entero antes de empezar.
7. **Escenas, render y paquete de YouTube:**
   - **short:** el paso 4 de turno-shorts (`Encargo: terminar shorts <ids>...`), con `Formato: animados/contenido/formatos/<slug>.md.` al final del prompt.
   - **largo:** los pasos 4 y 5.1 a 5.4 de turno-narrador (escenas, unir, `producir.mjs`, cuadros revisados y `youtube <id>`), con `Formato: ...` en cada prompt de escenas. Cambia el reparto de escenas según la duración que diga `tiempos.json`:
     - hasta 8 min: dos mitades, como en turno-narrador;
     - de 8 a 20 min: grupos de capítulos de unos 3,5 min cada uno (15 min son 4 grupos), con copias `-tmp-a`, `-tmp-b`, `-tmp-c`... Lánzalos de 2 en 2, porque la PC tiene poca RAM y cada uno renderiza pruebas.

     El render final tarda unos 2 min por cada minuto de video (15 min de video son unos 30 de render). Revisa 6 cuadros en un largo normal y 10 en uno de más de 10 min.

   El paquete de YouTube es obligatorio (D-22). Sale privado.
8. **Entregar:**
   - Copia a `%USERPROFILE%\Downloads\Narrador-encargos\<encargo-id>\<tema-id>\` lo que copia el turno equivalente (MP4, portada o miniatura, textos, fuentes, `youtube.json` y `ficha-maestra.md`).
   - En `encargos.json`, marca cada tema `hecho` con la fecha y la ruta.
   - Si es del grupo de robos (D-35) y su `caso` falta en los otros encargos del grupo, agrégalo como `propuesto` al final de cada uno, como dice el paso 2.
   - Borra las copias `-tmp-*`.
9. **GitHub:** `git add animados/propios/<tema-ids> datos/narrador/encargos.json salidas/narrador/<tema-ids>`. Commit `Encargo <id>: <n> video(s) (<formato>)` con el pie de coautoría y push (si choca: pull --rebase --autostash y push). Si `salidas/animador/videos.json` solo cambió de fecha, no lo subas: `git checkout --`.
10. **Informe** (8 líneas como máximo), por video:
    - título, duración y ruta en Descargas;
    - `revisar` de YouTube sin errores o lo que falta;
    - caracteres o créditos de voz.

    Además: tokens por subagente y total, tiempo, y los temas que quedan. Cierra con: «Míralo y dime qué corregir: queda en la receta para los siguientes.»

Si un subagente se corta por el límite de uso, no lo reintentes: el siguiente `producir` lo retoma (paso 3). Dilo con la hora de reinicio.

## C. Enseñar (corregir el formato) o pedir un video
1. Ubica el encargo y su formato. Si no se sabe a cuál se refiere, pregunta.
2. **Si pide un video concreto** («haz uno sobre…»): agrégalo como tema `propuesto` del encargo, con `"de": <pc>`, y sigue con **B** solo con ese tema.
3. **Si es una corrección**, revisa primero que no choque con `animados/contenido/formatos/README.md` §1:
   - nada copiado de la referencia;
   - verdad y fuentes;
   - límites del nicho;
   - manual de YouTube;
   - gasto aprobado.

   Si choca, no la guardes: explica por qué en una línea y propone lo más parecido que sí se puede.
4. Si no choca, edítala tú (es un cambio corto; no hace falta subagente), como dice el README §3:
   - reescríbela como regla concreta en la sección que toca del formato (y en la cabecera si cambia la duración, el tipo o la voz);
   - cópiala literal en §10, con la fecha, quién la dio y dónde quedó;
   - agrégala a `instrucciones` del encargo.

   Si solo vale para un video, va en la `nota` de ese tema y no en el formato.
5. Si hay temas con guion pero sin voz, di que se pueden reescribir con la regla nueva. Lo que ya tiene voz pagada no se rehace, salvo que la persona lo pida.
6. **GitHub:** `git add animados/contenido/formatos datos/narrador/encargos.json`. Commit `Encargo: <formato> aprende «<resumen corto>»` con el pie de coautoría y push.
7. Responde en 2 o 3 líneas qué quedó guardado y dónde.
