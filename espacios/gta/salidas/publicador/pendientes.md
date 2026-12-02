# Pendientes de aprobación: Publicador, espacio gta

Actualizado: 2026-12-02T10:59:30-05:00 (ciclo 14)

## No hay nada pendiente de aprobación

Santiago aprobó los 7 Shorts del ciclo 13 en el chat el 2026-12-01, hacia las 22:30 («súbelos los videos»). Aprobó cada paquete tal como estaba: título, descripción, 25 etiquetas, las cuatro decisiones en `false`, la `portada.jpg` como miniatura y la hora.

En este ciclo los 7 se subieron **privados** y `completar` los **programó** después de comprobar en YouTube:
- el canal;
- el título, el aviso y las etiquetas;
- las cuatro decisiones;
- la miniatura aprobada.

Siguen privados hasta su hora y no hay ninguno nuevo del Clipero (su ciclo 12 ya estaba preparado).

| Clip | Canal | Sale público (-05:00) | ID de YouTube |
|---|---|---|---|
| 2026-11-27-gta6-wheelie-intersection | gta-us (Getaway Kings) | 2-dic 15:00 | 77RF2dYKMsc |
| 2026-12-01-gta6-unfinished-highway-jump | gta-chases (Getaway Kings Chases) | 2-dic 16:00 | 67BDwnmFTtU |
| 2026-11-28-gta6-parrot-snitch | gta-us | 2-dic 21:00 | V1Et6snVdvo |
| 2026-12-01-gta6-coquette-pileup | gta-chases | 2-dic 22:00 | g9A1uNwdehQ |
| 2026-12-01-gta6-jaywalk-tanker | gta-us | 3-dic 09:00 | -EFghK6Te6s |
| 2026-11-27-gta6-bridge-smash | gta-chases | **3-dic 10:00** (aprobada: 2-dic 10:00) | txTkhxWvJuQ |
| 2026-11-27-gta6-tent-search-brawl | gta-us | **3-dic 15:00** (aprobada: 2-dic 09:00) | n87BAlU9bBQ |

- **Dos horas se corrieron.** La sesión anterior se cortó antes de subir nada. Al retomarla (10:50 del 2-dic), las horas de `bridge-smash` y `tent-search-brawl` ya habían pasado. Se movieron al siguiente hueco libre de su canal, como decía este archivo cuando Santiago aprobó. En sus envíos solo cambió `programado`.

## Lo que queda para Santiago

1. **Revisar a ojo en Studio las 7 miniaturas.** La API las aceptó, pero el manual (§12.7) pide verlas. Hay margen hasta cada hora de salida.
2. **Escuchar los dos detalles que seguían en pie**, también antes de su hora:
   - `tent-search-brawl`: los 3 primeros segundos, por si hay música. Sale el 3-dic a las 15:00.
   - `wheelie-intersection`: que la voz diga «light». Sale hoy a las 15:00.

   Si hay que pararlo, el video está privado y basta con quitarle la hora en Studio. Avisa al Publicador para que lo anote.
3. **Confirmar la traducción del aviso educativo** de `config.json` (`youtube.aviso`), que puso el orquestador.

## Huecos libres para lo próximo

| Canal | 2-dic | 3-dic |
|---|---|---|
| `gta-us` (09:00, 15:00 y 21:00) | 15:00 y 21:00 ocupados (el de las 09:00 pasó vacío) | 09:00 y 15:00 ocupados; **libre 21:00** |
| `gta-chases` (10:00, 16:00 y 22:00) | 16:00 y 22:00 ocupados (el de las 10:00 pasó vacío) | 10:00 ocupado; **libres 16:00 y 22:00** |

## Comandos

- `/publicador aprobar <clip-id>`
- `/publicador aprobar <clip-id>:<plataforma>`
- `/publicador aprobar todo`
- `/publicador rechazar <clip-id> <motivo>`
