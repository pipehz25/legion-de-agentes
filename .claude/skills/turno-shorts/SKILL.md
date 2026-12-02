---
name: turno-shorts
description: Turno de Shorts verticales con voz sintética del Agente 06 Narrador, para las líneas que la tienen aprobada (supervivencia, D-23) - toma los siguientes temas `short` pendientes de los nichos de esta PC, escribe los guiones, genera la voz una sola vez, produce y revisa cada Short, deja el MP4 en Descargas y sube a GitHub. Pensado para /loop, p. ej. `/loop 2h /turno-shorts`. Acepta cuántos Shorts hacer (por defecto 3, máximo 5) o ids.
---

# Turno de Shorts (voz sintética)

Actúas como orquestador: el trabajo pesado lo hacen subagentes. Anota la hora de inicio y los `subagent_tokens` de cada subagente.

## 0. Preparar
1. `git pull --rebase --autostash`.
2. Lee `narrador.local.json` (raíz, no viaja por GitHub): `pc`, `nichos`, `tema`, `motor`, `voz`. Si no existe o su línea no tiene Shorts con voz sintética aprobada en `docs/DECISIONS.md` (hoy solo supervivencia, D-23), no hagas nada y dilo.
3. Cuántos: el número de `$ARGUMENTS` (por defecto 3, máximo 5). Si trae ids, son esos.
4. Node y ffmpeg: en PowerShell antepón `$env:Path = "C:\Program Files\nodejs;" + (Resolve-Path herramientas\bin).Path + ";" + $env:Path;`.

## 1. Retomar
Primero los temas de `datos/narrador/temas.json` con `"tipo": "short"`, `"estado": "en-produccion"` y el `pc` de esta PC: continúa cada uno desde el paso que le falte (guion, voz o producción). Cuentan dentro del número del turno.

## 2. Apartar y escribir guiones
1. Toma los siguientes `pendiente` con `"tipo": "short"` de tus `nichos`. Si no quedan, lanza Agent `subagent_type: narrador`, `model: "sonnet"`: `Encargo: temas <nicho> 10, todos "tipo": "short" con formato «qué hacer si…» (D-23, límites del nicho en nichos.json).` y sigue con los nuevos.
2. Ponlos `en-produccion` con `"pc"`, commit y push de `temas.json` (si choca: pull, vuelve a mirar y toma otros).
3. Un solo Agent `subagent_type: narrador`, `model: "sonnet"`: `Encargo: guiones short <ids>. Short vertical de 45 a 60 s (como máximo 900 caracteres de texto) con el formato «qué hacer si…» de D-23 y los límites del nicho en animados/contenido/nichos.json: cada consejo con su fuente oficial en fuentes, cierre con «llama al 123». "motor": "<motor>", "voz": "<voz>", "tope_caracteres": 50, estilo.tema <tema> con paleta propia por Short, publicacion.redes completo. Corre producir.mjs --sin-render para validar sin generar voz (si se detiene por el tope, es lo esperado). No generes voz ni subas el tope. No edites temas.json: di en el resumen el estado de cada uno (listo o revision-medica si es de salud).`

## 3. Voz (una sola vez por Short)
Por cada guion: revisa que no tenga BOM ni `Ã`/`Â`; sube `tope_caracteres` a `1500` **con sed** (nunca Get-Content/Set-Content); `node animados/herramientas/voz.mjs animados/propios/<id>`; vuelve a dejarlo en `50`. Anota caracteres y créditos. Si algo sale en «Para revisar de oído», anótalo.

## 4. Producir y revisar
Un Agent `subagent_type: narrador`, `model: "sonnet"`: `Encargo: terminar shorts <ids>. La voz ya está generada (assets/narracion.wav y tiempos.json): no generes voz. Por cada uno: producir.mjs --sin-render, capturas.mjs, mira cada hoja con Read y corrige, producir.mjs con render (uno a la vez: la PC tiene poca RAM). Después arma el paquete youtube <id> con "formato": "short" y revisa con publicar.ps1 revisar. No publiques ni hagas git.`

## 5. Entregar
1. Copia de `salidas/narrador/<id>/` el MP4, la portada, `textos.md`, `fuentes.md`, `youtube.json` y `ficha-maestra.md` (si existen) a `%USERPROFILE%\Downloads\Narrador-shorts\<id>\`.
2. Marca cada tema en `temas.json`: `hecho` con la fecha y la ruta, o `revision-medica` si es de salud (no se publica sin esa revisión).
3. `git add animados/propios/<ids> datos/narrador salidas/narrador/<ids>`; commit `Narrador (shorts): <n> Shorts de <nicho>` con el pie de coautoría y push (si rechaza: pull --rebase --autostash y push).

## 6. Informe (8 líneas como máximo)
Shorts hechos (título y duración), los que esperan revisión médica, créditos de voz, tokens por subagente y total, tiempo, y lo que quedó pendiente. Si un subagente se corta por el límite de uso, no reintentes: el turno siguiente lo retoma; dilo con la hora de reinicio.
