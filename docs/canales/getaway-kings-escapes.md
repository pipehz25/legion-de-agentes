# Canal «Getaway Kings Escapes»: paquete para convertirlo en canal de fugas reales

Decisión D-38 (2026-12-11). El canal ya existe: es **Getaway Kings Chases**, la cuenta `gta-chases` del espacio gta, con canal_id `UCBgfLj0Jpf5S68v6NKxw3Kw`. Hasta hoy subía Shorts de gameplay de GTA 6.

Desde D-38:
- **Videos:** fugas reales de cárceles y fugitivos famosos, en inglés para EE. UU., con el formato `real-life-heist` (`animados/contenido/formatos/real-life-heist.md`) y el encargo `enc-gk-escapes`. El primero es la fuga de Alcatraz de 1962.
- **El hermano** Getaway Kings (`gta-us`) sigue con los robos. Ningún video sale en los dos canales.
- **El gameplay** se acaba en los dos canales.
- **Subida:** desde la copia de GTA (`c:\tmp\legion-gta`), donde está autorizada `gta-chases`. Siempre privado primero (D-22).

## 1. Datos del canal

| Campo | Valor |
|---|---|
| Nombre | Getaway Kings Escapes |
| Identificador | El actual. No se cambia: así no se rompen los enlaces |
| canal_id | `UCBgfLj0Jpf5S68v6NKxw3Kw` (cuenta `gta-chases`) |
| Idioma | Inglés (EE. UU.) |
| Categoría de los videos | Educación (27) |
| Público | **No** es contenido creado para niños |

## 2. Descripción (copiar tal cual)

```
Real prison breaks. Real manhunts. And the question nobody can answer: did they get away?

Getaway Kings Escapes tells the stories of history's most famous prison escapes and fugitives (Alcatraz, wartime camps, helicopters over prison walls, years on the run) with animated maps, timelines and a manhunt meter that rises as the search closes in. Every case is real and every fact is sourced: we show what happened and how it ended, never how to do it.

All scenes are drawn and animated reconstructions; no game footage is used. Facts come from court records, official files and news reporting, cited in every video description.

For real heists, visit our sister channel, Getaway Kings.

New cases every week. Subscribe so you don't miss the next escape.
```

## 3. Palabras clave del canal

```
prison escape, prison break, real prison breaks, famous prison escapes, escape from alcatraz, alcatraz, fugitives, manhunt, most wanted, true crime, true crime documentary, crime documentary, history documentary, unsolved mysteries, escaped prisoners, great escapes, US Marshals, FBI cases
```

Sin «GTA» ni nombres del juego.

## 4. Logo y banner

Están en `docs/canales/getaway-kings-escapes/` (`logo.png`, 800×800, y `banner.png`, 2560×1440). Se dibujan con `animados/marca/canal.html?canal=getaway-kings-escapes&pieza=logo|banner`, sin gastar créditos. Son de la misma familia que los de Getaway Kings, pero de noche: luna, reja abierta y naranja en vez de atardecer y rosa, para que no se confundan.

## 5. Lo que hace Santiago en Studio

Antes de empezar, arriba a la derecha, confirma que estás en el canal **Getaway Kings Chases**.

1. **Nombre, descripción, logo y banner:** *Personalización*.
   - Nombre: `Getaway Kings Escapes` (solo se puede cambiar dos veces cada 14 días).
   - Descripción: la de §2.
   - Foto: `logo.png`. Banner: `banner.png`.
   - *Publicar*.
2. **Shorts de gameplay a privado:** *Contenido > Shorts*, casilla de arriba, *Editar > Visibilidad > Privado > Actualizar videos*. Incluye los 3 que están programados del 12 al 14 de diciembre. Privado y no borrado: así se puede deshacer.
3. **Palabras clave:** *Configuración > Canal > Información básica* (las de §3). En *Configuración avanzada*, que no es para niños.
4. **Valores de subida:** *Configuración > Valores predeterminados de subida*: privado, categoría Educación, idioma inglés.
5. **Teléfono verificado:** sin eso no hay miniaturas propias.

## 6. Lo que hace el Publicador

Cada video lleva `cuenta: gta-chases`, categoría 27, el aviso en inglés del espacio gta y 25 etiquetas propias. Se revisa con `publicar.ps1 revisar` y se programa con `publicar.ps1 completar`. Por D-36 no hace falta visto bueno: se avisa después con el enlace.
