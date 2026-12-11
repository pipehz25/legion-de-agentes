# FICHA MAESTRA — Laguna Niguel (California, 1972): el lavavajillas

## Identificación
- Content ID: en-gk-laguna-niguel-1972
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia atardecer californiano (fondo #24100a, brillo #c2501a)
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo a la bóveda de cajas de seguridad de un United California Bank en Laguna Niguel, a finales de marzo de 1972 (del 24 al 27, discutido): entrada por el techo de concreto, alarma en silencio, 458 cajas de unas 500 (cifra más común), botín de unos 9 millones (otros, 12 o más; Dinsio dice 30). Después: robo parecido en Ohio, vuelos de cinco miembros con su nombre, townhouse alquilado, lavavajillas con huellas (versión oficial, FBI Files 2004), versiones de Barber (garaje) y de Dinsio (pruebas sembradas), arrestos, condenas confirmadas por el Noveno Circuito en 1973. Se cuenta qué pasó y qué halló el tribunal, nunca cómo repetirlo (sin explosivos, herramientas ni método).
- Sensibilidad: sin muertes ni violencia en pantalla. Solo se nombra a Amil Dinsio (condenado, líder; Wikipedia, WFMJ, fallo de 1973); los demás, por rol. La afirmación sobre Nixon y Hoffa se dice en pantalla como «Unproven» y la descripción no la menciona.
- Título (92 caracteres): el del encargo. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: laguna niguel bank heist (con united california bank, amil dinsio y bank vault heist)
- Secundarias: real life heist, heist documentary, true crime documentary, bank heist, safe deposit box heist
- Hashtags: #truecrime #heist #lagunaniguel
- 25 etiquetas, 458 caracteres contados como la API (límite 500; el mismo cálculo da 435 en Green Vault)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador cuando exista la voz. Capítulos: Introduction · The Vault · The Crew · From Above · The Haul · Back to Ohio · What Gave Them Away. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir.

## Archivos
- MP4: `laguna-niguel-bank-heist-1972-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-laguna-niguel-1972/en-gk-laguna-niguel-1972.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `laguna-niguel-bank-heist-1972-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, aún no existe: «$9 MILLION / ONE DISHWASHER», sello BUSTED, la hace el orquestador)
- Subtítulos: `en-gk-laguna-niguel-1972.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (Wikipedia, fallos del Noveno Circuito de 1973, 1974 y 1975, Oxygen, WFMJ, Business Journal, WKYC, Daily Beast, Barkkari, FDIC).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (robo sin violencia gráfica ni víctimas).

## Decisiones y su porqué
- **Título del encargo, sin cambios.** «From ABOVE»: entrada por el techo (Wikipedia, fallo de 1974). «$9 MILLION»: la cifra más repetida (Wikipedia, Business Journal); la voz dice «about» y da las otras. «Then the FBI Checked the Dishwasher»: versión oficial (Wikipedia citando FBI Files); Barber y Dinsio la disputan, y el guion lo dice. Ojo: la nota del guion afirma que el título no atribuye la caída al lavavajillas, pero la sugiere; se asume. Búsqueda en YouTube: ningún título igual (hay videos del caso con otras palabras).
- La descripción no da por hecho lo discutido: fecha («late March»), botín («most reports», «others say»), lavavajillas («official version, disputed»); no menciona a Nixon ni a Hoffa, no nombra a nadie salvo Amil Dinsio y no dice nada que el guion no diga.
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, la miniatura y los tiempos reales de capítulos.
- Correcciones al guion antes de generar la voz (f22, f53, f59, f34, f38, f50, f65): ver «Verificación» en `fuentes.md`.
- Revisar la pronunciación de Laguna Niguel y Youngstown al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar (2026-12-11, sin MP4, desde el espacio gta): único error, que el MP4 no existe; 25 etiquetas, 458 caracteres. Desde la raíz salen además «falta el aviso» y «cuenta no está en config» porque no es el espacio gta.
