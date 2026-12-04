---
name: turno-shorts
description: Turno de Shorts verticales con voz sintética del Agente 06 Narrador, para las líneas que la tienen aprobada (supervivencia «qué hacer si…», D-23; historia «historia con mecanismo», D-25; dinero, el mismo formato con historia económica, D-26) - toma los siguientes temas `short` pendientes de los nichos de esta PC, escribe los guiones, genera la voz una sola vez, produce y revisa cada Short (con música y efectos automáticos), deja el MP4 en Descargas y sube a GitHub. Pensado para /loop, p. ej. `/loop 2h /turno-shorts` (supervivencia) o `/loop 24h /turno-shorts 2` (historia, por el saldo de ElevenLabs); dinero, en la PC de Felipe, `/turno-shorts 5` las veces que haga falta. Acepta cuántos Shorts hacer (por defecto 3, máximo 5) o ids.
---

# Turno de Shorts (voz sintética)

Actúas como orquestador: el trabajo pesado lo hacen subagentes. Anota la hora de inicio y los `subagent_tokens` de cada subagente.

## 0. Preparar
1. `git pull --rebase --autostash`.
2. Lee `narrador.local.json` (raíz, no viaja por GitHub): `pc`, `nichos`, `tema`, `motor`, `voz` (y `modelo_voz`, si lo trae). Cada nicho hace solo el formato que tiene aprobado en `docs/DECISIONS.md`:

   | Nicho | Formato (`"formato"` del guion) | Decisión | Método |
   |---|---|---|---|
   | `supervivencia` | `qué hacer si…` | D-23 | Límites del nicho en `animados/contenido/nichos.json`; cada consejo con fuente oficial; cierre con «llama al 123» |
   | `historia` | `historia con mecanismo` | D-25 | `animados/contenido/short-historia.md`, al pie de la letra |
   | `dinero` | `historia con mecanismo` | D-26 | `animados/contenido/short-historia.md`, al pie de la letra, con su §7 (historia económica) y los límites del nicho en `nichos.json` |

   Si no existe el archivo o ninguno de sus nichos está en la tabla, no hagas nada y dilo.
3. Cuántos: el número de `$ARGUMENTS` (por defecto 3, máximo 5). Si trae ids, son esos.
4. Node y ffmpeg: en PowerShell antepón `$env:Path = "C:\Program Files\nodejs;" + (Resolve-Path herramientas\bin).Path + ";" + $env:Path;`.

## 1. Retomar
Primero los temas de `datos/narrador/temas.json` con `"tipo": "short"`, `"estado": "en-produccion"` y el `pc` de esta PC: continúa cada uno desde el paso que le falte (guion, voz o producción). Cuentan dentro del número del turno.

## 2. Apartar y escribir guiones
1. Toma los siguientes `pendiente` con `"tipo": "short"` de tus `nichos`. Si no quedan, lanza Agent `subagent_type: narrador`, `model: "sonnet"`: `Encargo: temas <nicho> 10, todos "tipo": "short" con formato «<formato del nicho>» (<decisión>; <método del nicho>).` (para historia: historias con un acto absurdo, alguien que se burla y un mecanismo real verificable, como pide short-historia.md §1; para dinero, lo mismo con historias de empresas, finanzas y crisis y un mecanismo económico, como pide su §7) y sigue con los nuevos.
2. Ponlos `en-produccion` con `"pc"`, commit y push de `temas.json` (si choca: pull, vuelve a mirar y toma otros).
3. Un solo Agent `subagent_type: narrador`, `model: "sonnet"`, con el encargo de su formato:
   - **supervivencia:** `Encargo: guiones short <ids>. Short vertical de 45 a 60 s (como máximo 900 caracteres de texto) con el formato «qué hacer si…» de D-23 y los límites del nicho en animados/contenido/nichos.json: cada consejo con su fuente oficial en fuentes, cierre con «llama al 123». "motor": "<motor>", "voz": "<voz>", "tope_caracteres": 50, estilo.tema <tema> con paleta propia por Short, publicacion.redes completo y "sonido": { "efectos": [...] } con 4 a 8 efectos del catálogo en sus palabras (node animados/herramientas/sonido.mjs --catalogo). Corre producir.mjs --sin-render para validar sin generar voz (si se detiene por el tope, es lo esperado). No generes voz ni subas el tope. No edites temas.json: di en el resumen el estado de cada uno (listo o revision-medica si es de salud).`
   - **historia y dinero:** `Encargo: guiones short <ids>. Short vertical «historia con mecanismo» (<decisión>): sigue animados/contenido/short-historia.md al pie de la letra, y en dinero también su §7 y los límites del nicho en nichos.json (sin consejos de inversión ni logos; textos con «Contenido educativo, no es asesoría financiera.») ("formato": "historia con mecanismo", gancho de molde «Él hizo» u otro de la tabla, de 155 a 170 palabras contadas con un comando y como máximo 1.000 caracteres, voz a 1,1 ("ajustes_voz": { "speed": 1.1 } con ElevenLabs; "velocidad": 1.1 con AI33), "pausa": 0.12, de 10 a 14 escenas verticales con cortes, "sonido": { "efectos": [...] } con 6 a 12 efectos del catálogo en sus palabras, cada cifra y el hecho central con dos fuentes, ninguna cita inventada a una persona real). "motor": "<motor>", "voz": "<voz>", "modelo_voz": "<modelo_voz>" (si la PC lo trae), "tope_caracteres": 50, estilo.tema <tema> con paleta propia por Short, publicacion.redes completo. Corre producir.mjs --sin-render para validar sin generar voz (si se detiene por el tope, es lo esperado). No generes voz ni subas el tope. No edites temas.json: di en el resumen el estado de cada uno.`

## 3. Voz (una sola vez por Short)
Por cada guion: revisa que no tenga BOM ni `Ã`/`Â`; con `tope_caracteres` aún en `50`, corre `voz.mjs` una vez para ver cuántos caracteres va a generar y cuántos lleva la cuenta en el mes (se detiene sin pagar). La cuenta de voz es la misma de los largos de esa PC: con ElevenLabs (historia) mira lo que le queda al plan; con AI33 (dinero), `node animados/herramientas/voz.mjs --saldo-ai33` (cada Short gasta unos 1.050 créditos). Si lo de este Short pasa lo que queda, no generes, deja el tema `en-produccion` y dilo en el informe. Si alcanza: sube `tope_caracteres` a `1500` **con sed** (nunca Get-Content/Set-Content); `node animados/herramientas/voz.mjs animados/propios/<id>`; vuelve a dejarlo en `50`. Anota caracteres y créditos. Si algo sale en «Para revisar de oído», anótalo.

**Duración (historia y dinero):** mira `duracion` en `tiempos.json`. Si pasa de 59,5 s, quita palabras de las frases menos necesarias (sin tocar datos con fuente), sube el tope y vuelve a correr `voz.mjs`: solo cobra las frases que cambian.

## 4. Producir y revisar
Un Agent `subagent_type: narrador`, `model: "sonnet"`: `Encargo: terminar shorts <ids>. La voz ya está generada (assets/narracion.wav y tiempos.json): no generes voz. Por cada uno: producir.mjs --sin-render, capturas.mjs, mira cada hoja con Read y corrige, producir.mjs con render (uno a la vez: la PC tiene poca RAM). producir.mjs le pone solo la música y los efectos (sonido.mjs): revisa que su salida diga «musica <id>, <n> efecto(s)» y no avisos de biblioteca faltante (si `animados/sonidos/` todavía no tiene la biblioteca, sigue: el Short sale solo con voz, dilo en el resumen y no la generes); si un efecto de sonido.efectos no se dice en la narración, corrige su palabra y vuelve a correr producir.mjs. Después arma el paquete youtube <id> con "formato": "short" y revisa con publicar.ps1 revisar. No publiques ni hagas git.`

## 5. Entregar
1. Copia de `salidas/narrador/<id>/` el MP4, la portada, `textos.md`, `fuentes.md`, `youtube.json` y `ficha-maestra.md` (si existen) a `%USERPROFILE%\Downloads\Narrador-shorts\<id>\`.
2. Marca cada tema en `temas.json`: `hecho` con la fecha y la ruta, o `revision-medica` si es de salud (no se publica sin esa revisión).
3. `git add animados/propios/<ids> datos/narrador salidas/narrador/<ids>`; commit `Narrador (shorts): <n> Shorts de <nicho>` con el pie de coautoría y push (si rechaza: pull --rebase --autostash y push).

**Sonido después:** los Shorts que salieron solo con voz se mezclan cuando llegue la biblioteca, sin volver a renderizar: `node animados/herramientas/sonido.mjs animados/propios/<id>` (mezcla el MP4 de `salidas/narrador/<id>/`) y se vuelve a copiar a Descargas.

## 6. Informe (8 líneas como máximo)
Shorts hechos (título, duración y música), los que esperan revisión médica, créditos de voz, tokens por subagente y total, tiempo, y lo que quedó pendiente. Si un subagente se corta por el límite de uso, no reintentes: el turno siguiente lo retoma; dilo con la hora de reinicio.
