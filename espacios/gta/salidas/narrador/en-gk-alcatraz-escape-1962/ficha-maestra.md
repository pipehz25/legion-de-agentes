# FICHA MAESTRA — Alcatraz (1962): tres cabezas falsas, una balsa de impermeables y un caso sin cerrar

## Identificación
- Content ID: en-gk-alcatraz-escape-1962
- Canal: Getaway Kings Escapes, cuenta `gta-chases` (espacio gta), `UCBgfLj0Jpf5S68v6NKxw3Kw` (D-38)
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist` (no es un robo: se dice en el c0, sin glorificar, eran ladrones condenados)
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_ZmqEPiBIr4itJeB29TyD`, aún sin generar), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia noche de bahía con luna #0d1526 / #6b7fa8
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Fuga de Alcatraz del 11 al 12 de junio de 1962 (Frank Morris y John y Clarence Anglin; Allen West, el cuarto, se quedó). Cabezas falsas en las camas, balsa de impermeables, remo y paquete hallados, postal de 1962 juzgada falsa, carguero noruego, 17 años del FBI y cierre del archivo el 31 de diciembre de 1979, archivo de los Marshals abierto según los últimos reportes, estudio holandés de 2014, MythBusters (2003), foto de Brasil (1975), carta de 2013 (pública en 2018). Veredicto del canal: UNSOLVED (3 estrellas).
- Sensibilidad: sin violencia ni armas ni detalle de muertes («most likely drowned»). Línea roja: nada de herramientas, medidas ni cómo se hace una balsa. Solo se nombra a los tres que salieron y al cuarto (figuras históricas); el resto es «a guard», «a Marshals deputy», «a sister», «an official's daughter». La carta se dice como «signed John Anglin» sin acusar a su autor; la familia, como «relatives say». Lo discutido se dice como discusión (hora del descubrimiento, material de las cabezas, fecha del carguero, balsa, foto de Brasil, carta).
- Título (87 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: alcatraz escape (con escape from alcatraz, frank morris, anglin brothers y unsolved mysteries)
- Secundarias: alcatraz 1962, prison escape, true crime documentary, cold case
- Hashtags: #truecrime #alcatraz #unsolved
- 25 etiquetas, 431 caracteres contados como la API (límite 500; comprobado con `revisar`)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-chases tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · The Rock · Six Months of Patience · The Last Night · What the Bay Gave Back · The Case for Survival · No One Knows. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir (el mismo texto en los dos).

## Archivos
- MP4: `alcatraz-escape-san-francisco-1962-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-alcatraz-escape-1962/en-gk-alcatraz-escape-1962.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `alcatraz-escape-san-francisco-1962-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, la hace el orquestador: «3 FAKE HEADS / 0 BODIES», sello UNSOLVED, 3 estrellas, «ALCATRAZ · 1962»; aún no existe)
- Subtítulos: `en-gk-alcatraz-escape-1962.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (BOP, FBI, CNN vía WTOP, NBC 2012 y 2014, NPR, PBS, AIP, TIME, CBS, ABC7, The Independent, MythBusters Wiki, Wikipedia).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (sin violencia gráfica; las muertes se mencionan solo como hipótesis).

## Decisiones y su porqué
- **Título del guion.** «Three Men Left Dummy Heads in Their Beds and Vanished From ALCATRAZ — Did They Make It?»: tres cabezas falsas en tres camas (conteo de la mañana), los tres desaparecieron y la pregunta se responde en el video con «nobody knows» (no promete respuesta). Mayúscula solo en ALCATRAZ (manual §9.1). Búsqueda de títulos iguales (2026-12-11): ninguno idéntico; los parecidos son de divulgación («The Prisoners who Used Fake Heads to Escape Alcatraz», Simple History, 2022). Alternativas en `publicacion.titulos_alternativos` del guion.
- La descripción no da por hecho lo discutido (que murieran, que sobrevivieran, la carta, la foto), nombra solo a los tres y al cuarto, y no dice nada que el guion no diga. El archivo de los Marshals se dice «according to the latest reports we could find».
- Cuenta `gta-chases`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura, los tiempos reales de capítulos y la voz.
- Frases de la voz con correcciones propuestas, antes de generarla: ver «Verificación (2026-12-11)» en `fuentes.md` (f14, f16, f17, f22, f24, f41, f42a, f49, f50 y las escenas que repiten esas cifras).
- Revisar la pronunciación de Angel Island, Cronkhite y Norwegian al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar (2026-12-11, sin MP4 ni miniatura, con `LEGION_ESPACIO=gta`): los únicos errores son que el MP4 y la miniatura no existen; sin avisos; 25 etiquetas, 431 caracteres. Repetir con el MP4.
