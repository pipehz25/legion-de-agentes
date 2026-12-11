# FICHA MAESTRA — Bangladesh Bank (Daca y Nueva York, 2016): la impresora y la errata

## Identificación
- Content ID: en-gk-bangladesh-bank-2016
- Canal: Getaway Kings, cuenta `gta-us` (espacio gta), `UCR786Gejoa_mVOR23t2_UQw`
- Familia: encargo `enc-getaway-kings`, formato `real-life-heist`
- Formato: largo (1920x1080), inglés (EE. UU.), voz AI33 (`elevenlabs_ZmqEPiBIr4itJeB29TyD`), tema visual `leonida` (nombre interno: no sale en título, descripción, etiquetas ni pantalla), paleta propia violeta digital (fondo #1a0a2e, brillo #7a3cd1)
- Fecha: 2026-12-11
- Estado actual: **pendiente de aprobación del usuario** (sube privado)

## Tema y enfoque
- Robo cibernético al banco central de Bangladesh, 4 a 5 de febrero de 2016: 35 órdenes de pago falsas a la Reserva Federal de Nueva York por unos 951 millones de dólares; cinco pagadas (101 millones: 81 a cuentas en Filipinas y 20 a Sri Lanka, que volvieron); una errata detuvo la orden de 20 millones y las otras 30 (unos 850 millones) quedaron frenadas por la revisión de la Fed; la impresora, el fin de semana, Manila, casinos, multa de 1.000 millones de pesos, renuncia del gobernador, acusaciones de EE. UU. (2018 y 2021), una condena en Filipinas (2019, apelada) y unos 15 millones recuperados. Se cuenta qué pasó y qué dijeron fiscales y tribunales, nunca cómo repetirlo.
- Sensibilidad: sin violencia. No se nombra a nadie: ni a los acusados por EE. UU. (solo «prosecutors say»), ni a la exgerente condenada (condena no firme), ni al operador del casino, ni al funcionario de Daca («a joint director»), ni al banco filipino (solo «the bank that received the money»). La red de mensajes bancarios se dice sin nombre y no hay programas ni método.
- Título (86 caracteres): el del guion. Ver «Decisiones».
- Sin «GTA» ni «Leonida» en ningún campo público.

## SEO
- Keyword principal: bangladesh bank heist (con bank heist, central bank, federal reserve y cyber heist)
- Secundarias: real life heist, heist documentary, true crime documentary, largest cyber heist
- Hashtags: #truecrime #heist #bangladeshbank
- 25 etiquetas, 421 caracteres contados como la API (límite 500)
- Categoría: Educación (27); el config del espacio gta pone 20, cambiar al completar (la cuenta gta-us tiene `categoria: 27`)
- Capítulos: **00:00 en todos como marcador**; los tiempos reales los pone el orquestador (inicio de la primera frase menos 2,5 s; c0 en 0:00). Capítulos: Introduction · The Reserve Account · The Fake Orders · Thirty-Five Orders · The Silent Weekend · The Manila Trail · What Stopped the Rest. Hay que reescribirlos en `youtube.json` y `descripcion.txt` antes de subir.

## Archivos
- MP4: `bangladesh-bank-heist-dhaka-2016-getaway-kings-video-largo.mp4` (origen: `salidas/narrador/en-gk-bangladesh-bank-2016/en-gk-bangladesh-bank-2016.mp4`, aún no existe)
- SHA-256: pendiente; se obtiene con `revisar` cuando exista el MP4
- Duración: pendiente (la da `revisar`)
- Miniatura: `bangladesh-bank-heist-dhaka-2016-getaway-kings-miniatura-largo.jpg` (origen: `miniatura-gk.jpg`, ya existe: «$81 MILLION / ONE TYPO», sello UNSOLVED, 3 estrellas, «BANGLADESH · 2016»)
- Subtítulos: `en-gk-bangladesh-bank-2016.srt` (los genera la producción)

## Derechos y compliance
- Fuentes: `fuentes.md` y descripción (Reuters en copias, Fortune, AFP/SecurityWeek, Philstar, Departamento de Justicia, NPR, Inquirer; Wikipedia como apoyo).
- Licencias: sin fotos (`creditos-imagenes.md`); música y efectos propios; voz sintética (AI33).
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código; la voz sintética sola no obliga, manual §13.8). Promoción pagada: no. Restricción de edad: `false` (delito financiero sin violencia).

## Decisiones y su porqué
- **Título del guion, sin cambios por ahora.** «Printer Stopped»: Reuters y AFP dicen que falló; BAE, que la manipularon. «$81 MILLION Vanished»: 81 millones a Filipinas (Reuters, Fortune, NPR). «One Typo Stopped … $20 MILLION»: Fortune y OCCRP. Pero «the Next» no se sostiene: la orden de 20 millones fue la primera del lote. Alternativa de 87 caracteres: «The Printer Stopped, $81 MILLION Vanished — and One Typo Stopped a $20 MILLION Transfer». Búsqueda en YouTube: ningún título igual; el más cercano, «$81 Million Heist: The Typo That Stopped the Hackers», tiene otra estructura.
- La descripción no da por hecho lo discutido (qué detuvo las otras 30 órdenes, las alertas del feriado en Filipinas, cuánto volvió), no nombra a nadie y pone a Corea del Norte solo en la voz como «prosecutors say» (la descripción dice solo «prosecutors and courts»).
- Sello UNSOLVED: es el del canal para «sin condena por el hecho»; la voz explica que hay acusados que nunca fueron juzgados. Se propone «unresolved» en f70 (ver `fuentes.md`).
- Cuenta `gta-us`, privado y sin hora; la decide el usuario.

## Pendiente
- El MP4, los tiempos reales de capítulos y la voz.
- Frases de la voz con correcciones propuestas, antes de generarla: ver «Verificación» en `fuentes.md` (f39, f41, f43, f21, f60, f67, f68, f70, f6/f57, f19).
- Revisar la pronunciación de Bangladesh, Dhaka, Deutsche y Manila al oír el MP4.
- Que Santiago apruebe el paquete y la miniatura; después, `publicar.ps1 completar` (con categoría 27).

## Seguimiento
- revisar (2026-12-11, sin MP4, con `LEGION_ESPACIO=gta`): el único error es que el MP4 no existe; sin avisos; 25 etiquetas, 421 caracteres. Repetir con el MP4.
