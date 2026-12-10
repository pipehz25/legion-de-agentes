# FICHA MAESTRA — Antwerp diamond heist (Belgium, 2003)

## Identificación
- Content ID: en-gk-antwerp-diamonds
- Canal / Channel ID: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Proyecto / Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: Largo (horizontal 1920x1080), inglés (EE. UU.), voz AI33 phil-o (`elevenlabs_a6YaeYIc6oXYWy63PGIu`)
- Fecha de creación: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo a la bóveda del Antwerp Diamond Centre (fin de semana del 15 y 16 de febrero de 2003): un inquilino que se hizo pasar por comerciante, un fin de semana con un solo guardia, más de cien cajas vaciadas, unos US$100 millones estimados, la bolsa de basura junto a una autopista con un sándwich de salami a medio comer, el arresto el 21 de febrero al volver al edificio y las condenas de mayo de 2005. Veredicto BUSTED; casi todo el botín nunca apareció.
- Se dice qué pasó y cómo los atraparon, nunca cómo repetirlo («copies of keys, cameras covered» y nada más). Lo discutido (123 o 109 cajas, el valor, de quién era el ADN, la versión del fraude al seguro) se dice como discusión. Sin muertes ni violencia.
- Título: `They Emptied 100+ Boxes in a Diamond Vault — and a Half-Eaten Sandwich Got Them BUSTED` (86 caracteres, sin «GTA»).
- Descripción: campo `texto` de `youtube.json` (4.203 caracteres, aviso una sola vez antes de los hashtags).
- Guion: `animados/propios/en-gk-antwerp-diamonds/guion.json` (todavía con el título viejo, «123 Boxes»).

## SEO
- Keyword principal: antwerp diamond heist
- Secundarias: largest diamond heist, leonardo notarbartolo, salami sandwich heist, how they got caught, real life heist
- Hashtags: #truecrime #heist #antwerpdiamondheist
- 25 etiquetas, 494 caracteres según `revisar`
- Categoría: Educación (27)
- Capítulos reales (de `meta.json`): 00:00 Introduction · 01:13 The Diamond Vault · 02:57 The Tenant · 04:37 One Weekend · 06:18 The Morning After · 08:04 The Getaway · 09:46 The Sandwich That Got Them

## Archivos
- MP4: `antwerp-diamond-heist-sandwich-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-antwerp-diamonds/en-gk-antwerp-diamonds.mp4`)
- SHA-256: `f078c6e22762c5c43e02b2cdbe22408280149109e182242598c14d1652678768`
- Duración: 701,4 s (11:41), 1920x1080, -14 LUFS
- Miniatura: `antwerp-diamond-heist-sandwich-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, que hace el orquestador con la plantilla del canal y el dibujo de los protagonistas). Todavía no existe.
- Subtítulos: `en-gk-antwerp-diamonds.srt`

## Derechos y compliance
- Fuentes: National Geographic, Guinness, AP (Seattle Times), CBS, JCK (2003 y 2005), IDEX (2005 y 2009), TIME, People, La Capital, BBC News Mundo, registro de empresas (Schupstraat) y Wikipedia solo de apoyo; en `fuentes.md` y en la descripción, con los datos de pantalla revisados uno a uno.
- Licencias: sin imágenes de terceros ni de Commons (`creditos-imagenes.md`); música y efectos propios (`robo-suspenso`); voz sintética (AI33).
- Audiencia: no es para niños (`para_ninos: false`).
- IA realista: `false`. Escenas dibujadas con código y sin fotos; la voz sintética sola no obliga (manual §13.8). La descripción aclara que son recreaciones dibujadas y que no hay imágenes de juego.
- Promoción pagada: no.
- Restricción de edad: `false`. No hay muertes, heridos, armas ni violencia; es un robo sin confrontación.
- Personas reales: solo se nombra a Notarbartolo, condenado. Los demás van por su apodo y el «King of Keys» se dice no identificado. Lo que viene de su entrevista con Wired va como su versión.
- Contenido 100 % propio; sin gameplay.

## Decisiones y su porqué
- **Título «100+ Boxes» y no «123 Boxes»:** las fuentes dan 123 de 160 (AP, CBS, JCK, IDEX, TIME, National Geographic) o 109 de 189 (Wired según Wikipedia, People), y el video lo presenta como cifra discutida. «100+» es cierto con las dos.
- **«a Half-Eaten Sandwich Got Them BUSTED»:** lo dicen Guinness y National Geographic. Se mantiene porque es el gancho del caso y el capítulo final.
- **La descripción no menciona** el tribunal de apelación, el seguro negado por fallas de seguridad ni la réplica de la bóveda: tienen una sola fuente o una atribución imprecisa (`fuentes.md`, «Con una sola fuente o suavizados»).
- Miniatura con la plantilla del canal y el dibujo de los protagonistas (formato §7), sin repetir el título.
- Etiquetas sin «GTA»; el aviso educativo es el `youtube.aviso` del config del espacio gta.
- Cuenta `gta-us`, categoría 27 (el config del espacio pone 20, que es la del gameplay).

## Pendiente
- Que el orquestador haga `miniatura-gk.jpg` (con `&arte=`) y que Santiago la apruebe. Sin ella `revisar` da un solo error: «No existe la miniatura».
- Decidir sobre los textos de voz o pantalla con una sola fuente (`fuentes.md`): «court of appeal» (f61, c6-apelacion), el seguro negado (f65, c6-seguro), «two floors» (f10, c1-floors), un solo guardia (f15, c1-single), la seguridad privada (f14, c1-force), plata y títulos (f11, f42, c1-cash, c4-botin, c4-valor), la réplica atribuida al equipo (f23).
- Cambiar el título en `guion.json` (`titulo` y `publicacion.titulo_youtube`) y en la tabla del formato §7 y `encargos.json`, para que no vuelva «123 Boxes» al regenerar textos.

## Seguimiento
- `publicar.ps1 revisar` (2026-12-10, con `LEGION_ESPACIO=gta`, porque `gta-us` vive en el config del espacio gta): 1 error, la miniatura que falta. La misma revisión con la portada existente en lugar de `miniatura-gk.jpg` da ok, 0 errores, 0 avisos.
