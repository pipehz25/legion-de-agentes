# Canal «Getaway Kings»: paquete para convertirlo en canal de robos reales

Decisión D-31 (2026-12-09). El canal ya existe: es la cuenta `gta-us` del espacio gta, con canal_id `UCR786Gejoa_mVOR23t2_UQw`. Hasta hoy subía Shorts de gameplay de GTA 6.

Desde D-31:
- **Videos:** robos y atracos reales, en inglés para EE. UU., con el formato `real-life-heist` (`animados/contenido/formatos/real-life-heist.md`, encargo `enc-getaway-kings`) y el tema visual `leonida`.
- **El gameplay** va solo a Getaway Kings Chases (`gta-chases`).
- **Producción:** en la PC de Santiago, con `/encargo producir enc-getaway-kings`.
- **Subida:** desde la copia de GTA (`c:\tmp\legion-gta`), donde está autorizada `gta-us`, o a mano en Studio. Siempre privado primero (D-22).

## 1. Datos del canal

| Campo | Valor |
|---|---|
| Nombre | Getaway Kings (se queda: §5) |
| Identificador | El actual. No se cambia: así no se rompen los enlaces |
| canal_id | `UCR786Gejoa_mVOR23t2_UQw` (cuenta `gta-us` en `espacios/gta/legion/03-publicador/config.json`) |
| Idioma | Inglés (EE. UU.) |
| País en la configuración | El país real de residencia de quien lleva el canal (lo pide el Programa de socios; no se cambia para aparentar EE. UU.) |
| Categoría de los videos | Educación (27). La configuración del espacio gta dice 20 (Gaming), que es la del gameplay: en el paquete de cada video va 27 |
| Público | **No** es contenido creado para niños |

## 2. Descripción (copiar tal cual)

```
Real heists. Real getaways. And the one mistake that got them caught.

Getaway Kings breaks down the most famous robberies in history (bank vaults, armored trucks, diamond centers, skyjackings) with animated maps, escape routes and a manhunt meter that rises as the police close in. Every case is real and every fact is sourced: we show what happened and how they got caught, never how to do it.

All scenes are drawn and animated reconstructions; no game footage is used. Facts come from court records, FBI files and news reporting, cited in every video description.

New cases every week. Subscribe so you don't miss the next getaway.
```

(Si el ritmo de publicación no es semanal, cambia «every week» antes de pegarla.)

## 3. Palabras clave del canal

```
true crime, heist, heists, real heists, famous heists, bank robbery, armored truck robbery, diamond heist, getaway, manhunt, how they got caught, crime documentary, heist documentary, true crime documentary, unsolved cases, FBI cases, history documentary, D.B. Cooper, Bonnie and Clyde, Loomis Fargo heist
```

Sin «GTA» ni nombres del juego (formato §7 y §8).

## 4. Logo y banner

Se dibujan con el mismo motor de los videos, con el tema `leonida`, así que no gastan créditos. Se hacen como las piezas de la marca (`animados/GUIA.md`, «Piezas de la marca»): una página que se captura con Chrome sin ventana, por ejemplo `animados/marca/canal.html?canal=getaway-kings&pieza=logo|banner`. Santiago las entrega cuando exista el tema.

**Logo** (800×800 PNG, que se lea a 98 px):
- fondo noche `#0d0a24`;
- detrás, un disco de atardecer (degradado de `#2b1555` a `#ff4f6d` y `#ff8a3d`) con 3 cortes horizontales;
- delante, el monograma **GK** en Anton, **blanco** con contorno y resplandor rosa `#ff2e88`;
- encima de las letras, una corona hecha con tres de nuestras estrellas redondeadas (`#fff4c2` con brillo `#ffd166`);
- un borde fino turquesa `#2de2e6`.

A 98 px se leen tres cosas: el disco, «GK» y las estrellas. Nada de texto chico. Las letras nunca llevan el degradado rosa y naranja (ese es el estilo del logo del juego).

**Banner** (2560×1440 PNG de 6 MB como mucho, con lo importante dentro de los 1546×423 del centro):
- **Toda el área (lo que ve la TV):** el cielo de atardecer (`--atardecer`), el skyline art déco y las palmeras de `texturaLeonida()`, y una autopista de neón que se pierde en el horizonte con una línea naranja de ruta y un carro pequeño en silueta. A la izquierda, fuera de la zona segura, el borde de un minimapa como adorno.
- **En la zona segura:**
  - «GETAWAY KINGS» en Anton de unos 150 px, blanco con resplandor rosa;
  - debajo, «Real heists. Real getaways. How they got caught.» en Outfit de 44 px;
  - a la derecha, la píldora «MANHUNT» con 5 estrellas encendidas.
- Se revisa en la vista previa de Studio en TV, escritorio y celular.

## 5. Lo que hace Santiago en Studio

1. **Nombre:** se queda «Getaway Kings», que sirve para robos y huidas. Si quisiera añadir algo («Getaway Kings · Real Heists»), mejor en el banner, porque el nombre solo se puede cambiar dos veces cada 14 días. Ruta: *Personalización > Información básica > Nombre*.
2. **Descripción:** *Personalización > Información básica > Descripción*. Pega la de §2. Quita los enlaces o textos del gameplay.
3. **Logo y banner:** *Personalización > Imagen de marca*.
   - Foto: el logo PNG de 800×800.
   - Imagen del banner: el PNG de 2560×1440. Ajusta el recorte hasta que la zona segura quede completa.
   - Marca de agua (opcional): el logo a 150×150.
4. **Diseño:** *Personalización > Diseño*. Quita el tráiler y las secciones de gameplay. Cuando haya 2 videos, deja «Videos» y una lista «Cases».
5. **Palabras clave y audiencia:** *Configuración > Canal*. En «Información básica», pega las palabras clave de §3. En «Configuración avanzada», marca que el canal no es para niños.
6. **Valores de subida:** *Configuración > Valores predeterminados de subida*.
   - Visibilidad: privado.
   - Categoría: Educación.
   - Idioma del video: inglés.
   - Idioma del título y la descripción: inglés.
7. **Verificación del teléfono:** confirma que el canal esté verificado. Sin eso no hay miniaturas propias, que son la mitad del clic de este formato.
8. **Shorts de gameplay:** lo de §6.

## 6. Los Shorts de gameplay que ya están publicados

Son unos 48: 43 subidos por la API y medidos, y 5 subidos a mano (`espacios/gta/subidos-a-mano.md`). Al 2026-12-07, los 43 medidos suman 119 vistas: la que más tiene llegó a 28 y 19 están en cero.

**Recomendación: pasarlos todos a privado (no borrarlos) antes de publicar el primer largo**, y que no vuelva a subirse gameplay a `gta-us` (D-31). Por qué:
- **Monetización:** en la revisión para el Programa de socios se mira el tema del canal y sus videos públicos más vistos y más recientes. Clips de gameplay de otros creadores, aunque sean con permiso o CC BY, son el caso típico de «contenido reutilizado», que se rechaza (D-31). Si siguen públicos, el canal se ve como mitad gameplay y mitad documental.
- **No se pierde nada:** 119 vistas en total no suman nada a las horas que cuentan para la monetización (solo cuentan las de los videos públicos).
- **Privado y no borrado:** es reversible y guarda el historial y los créditos de las licencias. Borrar no tiene vuelta atrás.
- **La audiencia que llegó con el gameplay es mínima:** no hay comunidad que perder, y así el algoritmo aprende rápido el tema nuevo.

**Cómo:** *Contenido > Shorts*. Selecciona todos (casilla de arriba), luego *Editar > Visibilidad > Privado > Actualizar videos*, y repite si hay más de una página. Pasa también a privado cualquier lista de gameplay. Conviene esperar a tener de 3 a 5 largos públicos antes de pedir la revisión.

## 7. Lo que hace el Publicador después

1. Cada largo y cada Short llevan su paquete `youtube <id>`: `cuenta: gta-us`, categoría 27, privado, el aviso en inglés del espacio gta y 25 etiquetas propias. El paquete se revisa con `publicar.ps1 revisar` desde la copia de GTA.
2. Se publica o se programa solo con `publicar.ps1 completar`, después de que Santiago lo apruebe.
3. La línea de `gta-us` en `espacios/gta/legion/03-publicador/config.json` sigue diciendo «todo» y el espacio tiene `categoria: 20` y `privacidad: public` (son de los Shorts de gameplay). Santiago los ajusta para este canal; este paquete no los toca.
