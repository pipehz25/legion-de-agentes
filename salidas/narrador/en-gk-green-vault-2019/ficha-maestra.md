# FICHA MAESTRA — Green Vault (Dresde, 2019): el coche quemado

## Identificación
- Content ID: en-gk-green-vault-2019
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_a6YaeYIc6oXYWy63PGIu`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia noche de invierno verde esmeralda con oro (fondo #04140f, brillo #0f6b4a)
- Fecha: 2026-12-10
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo en el Green Vault (Residenzschloss, Dresde), 25 nov 2019: fuego en una caja eléctrica del puente de Augusto, dos hombres dentro, 21 piezas con más de 4.300 diamantes (más de 113 millones de euros), la policía llega cinco minutos después de la alerta, Audi quemado en un garaje, redadas de nov 2020, acuerdo y 31 piezas devueltas (dic 2022), cinco condenas el 16 mayo 2023 (de 4 años 4 meses a 6 años 3 meses), firme por el BGH en abril 2024, regreso a exhibición en agosto 2024. Se cuenta qué pasó y qué halló el tribunal, nunca cómo repetirlo.
- Sensibilidad: sin muertes ni violencia en pantalla. No se nombra a nadie (condenados, absuelto, jóvenes, familiares); «Berlin crime family» solo en la voz (f22), término de The Art Newspaper, sin apellido. La descripción ni lo dice.
- Título (83 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: green vault heist (con dresden heist, dresden jewel heist y royal jewels)
- Secundarias: real life heist, heist documentary, true crime documentary, museum heist, jewel heist
- Hashtags: #truecrime #heist #greenvault
- 25 etiquetas, 435 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador con `narrador-capitulos.mjs` cuando exista la voz (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · The Treasure Room · The Plan · Lights Out · The Jewel Room · The Burned Audi · What Gave Them Away. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir.

## Archivos
- MP4: `green-vault-heist-dresden-2019-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-green-vault-2019/en-gk-green-vault-2019.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `green-vault-heist-dresden-2019-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, aún no existe: «$120 MILLION / ROYAL JEWELS», sello BUSTED, la hace el orquestador)
- Subtítulos: `en-gk-green-vault-2019.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (The Art Newspaper, Al Jazeera, CBS/AP, Euronews, t-online; Wikipedia como apoyo).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia gráfica; el incendio se cuenta en una frase).

## Decisiones y su porqué
- **Título del guion, sin cambios.** «Burned the getaway car»: el tribunal halló que lo incendiaron para destruir evidencia (t-online, Al Jazeera). «$120 MILLION»: más de 113 millones de euros, unos 119 a 129 millones de dólares según la fuente. «Still got BUSTED»: cinco condenas firmes. No dice que el coche los delatara ni que no. Búsqueda del título exacto: ningún otro canal lo usa.
- La descripción no da por hecho: el valor en dólares (dice «about 120 million»), cuántas piezas contar (dice «21 pieces, according to prosecutors»), qué falta, ni nombra a nadie ni a la familia.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura y los tiempos reales de capítulos.
- Frases de la voz con correcciones propuestas, antes de generar la voz: ver «Verificación» en `fuentes.md` (f62, f41, f65, f73, f22, f56).
- Revisar la pronunciación de Dresden, Augustus y Elbe al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar (2026-12-10, sin MP4): los únicos errores son que el MP4 no existe y que `revisar` se corrió desde la raíz, donde no están la cuenta gta-us ni el aviso (viven en `espacios/gta`); 25 etiquetas, 435 caracteres. Repetir desde el espacio gta con el MP4.
