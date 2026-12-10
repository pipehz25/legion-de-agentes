# FICHA MAESTRA — La crisis del UPAC: por qué miles de familias debían más de lo que valía su casa

## Identificación
- Content ID: di-upac
- Canal / Channel ID: pendiente. La línea de dinero (historia económica) aún no tiene canal en `legion/03-publicador/config.json`; el envío usa el alias provisional `dinero`, que no existe. Falta que Felipe cree el canal y lo agregue (alias, `canal_id`, `categoria`, `linea`).
- Proyecto / Familia: Narrador, nicho `dinero`, familia «dinero» del manual (§10.4: plantilla de Historia, sin consejos de inversión)
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-12-09
- Fecha de última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## Tema, narrativa y aprobaciones
- Tema: la crisis del UPAC en Colombia: la idea de 1972 (Lauchlin Currie, unidad que sigue la inflación), el cambio de fórmula hacia las tasas de interés (Ley 31 de 1992 y decisión de la Junta del Banco de la República en 1994), la tormenta de 1998, la deuda mayor que el valor de la casa, la cartera vencida (5,6 % en dic. de 1996 a 21,6 % en nov. de 1999), los fallos C-383, C-700 y C-747 de 1999 y la Ley 546 de 1999 que creó la UVR. Con interacción: adivinanzas, dos «mito o realidad», cifra oculta y pregunta final.
- Enfoque: educativo. Sin culpables: las decisiones se cuentan como las tomaron la Junta del Banco de la República, la Corte y el Congreso. Sin presidentes, partidos, bancos ni corporaciones concretas, sin logos. Sin consejos de inversión (NARRADOR.md §5). No se dan cifras de familias que perdieron su casa (no hay cifra oficial clara).
- Título definitivo: «La crisis del UPAC: por qué miles de familias debían más de lo que valía su casa» (80 caracteres)
- Descripción definitiva: en `youtube.json` (campo `texto`, 4.522 bytes; menos de 5.000)
- Guion: `animados/propios/di-upac/guion.json` (voz AI33 Nico, 78 escenas, 6:28)
- Aprobaciones y excepciones: ninguna todavía

## SEO
- Keyword principal: crisis del UPAC
- Keywords secundarias: UPAC Colombia, crisis hipotecaria Colombia, qué fue el UPAC, UVR, Ley 546 de 1999, sentencia C-700 de 1999, historia económica de Colombia
- Tres hashtags: #HistoriaEconomica #UPAC #Colombia
- 25 etiquetas, 483 caracteres (`revisar`; tope 500): UPAC, crisis del UPAC, UPAC Colombia, crisis hipotecaria Colombia, historia del UPAC, qué fue el UPAC, UVR, Ley 546 de 1999, Corte Constitucional 1999, sentencia C-700 de 1999, sentencia C-383 de 1999, capitalización de intereses, crisis financiera 1999, historia económica de Colombia, historia económica, créditos de vivienda, deudores de vivienda, dación en pago, DTF, Lauchlin Currie, UPAC y UVR, indexación, mito o realidad, vivienda en Colombia, Colombia 1998
- Categoría e idioma: 27 Educación (confirmar al crear el canal); español
- Capítulos reales: 00:00 Introducción · 00:29 Una idea contra la inflación · 01:37 La fórmula cambió · 02:37 La tormenta de 1998 · 04:08 Los fallos de la Corte · 05:10 Nace la UVR

## Archivos
- Nombre del MP4 (§7.2): `historia-crisis-upac-historia-economica-dinero-video-largo.mp4` (el canal en el nombre es provisional). Archivo actual: `salidas/narrador/di-upac/di-upac.mp4`
- Hash SHA-256: `fbf5c6b0956398c839a8b940faddcfd1929fe278ff16316b6bb383309dca3ad5` (de `revisar`; cambia si se vuelve a exportar)
- Duración y resolución: 387,7 s (6:28), 1920x1080, -14,0 LUFS
- Nombre de miniatura: `historia-crisis-upac-historia-economica-dinero-miniatura-largo.jpg` (actual: `salidas/narrador/di-upac/miniatura.jpg`)
- Miniatura: 1280x720, JPG, SHA-256 `8BFDF7412AB8102F07E509B23BAD4FAC81F9F2EDC985CEBB9933B90389C6239A`; foto de edificio de ladrillo en Ciudad Salitre (Bogotá, CC BY-SA 3.0) con «DEBÍAN MÁS | QUE SU CASA»: velo azul petróleo (#0e1d1f), barra y segunda línea en tonos ladrillo (#b8573a la barra; #e9895f el texto, más claro para que se lea). Sin logos ni marcas. Regenerada con la paleta del video (la primera salió carbón y dorado, por el tema `mercado`); la anterior se conserva como `miniatura-alt-dorado.jpg`.
- Subtítulos: `salidas/narrador/di-upac/di-upac.srt` (nombre §7.2: `...-subtitulos-es.srt`)

## Derechos y compliance
- Fuentes: lista completa en `fuentes.md` y `comentario-fuentes.txt`; la descripción lleva 14 con enlace. Dos fuentes por dato.
- Licencias: imágenes de Wikimedia Commons solo como elemento: Currie (Harris & Ewing, dominio público), casa de San José Sur y edificio de Ciudad Salitre (Felipe Restrepo Acosta, CC BY-SA 3.0), Palacio de Justicia (Bernard Gagnon, CC BY-SA 4.0) y Capitolio (Alejandro Rojas, CC BY-SA 4.0); créditos en la descripción. Detalle en `creditos-imagenes.md`. Voz sintética AI33 «Nico»; música (`mercado-pulso`) y efectos propios.
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código y fotos de archivo reales; la voz sola no lo obliga, §13.8). Promoción pagada: `false`. Restricción de edad: `false` (se habla de pérdida de viviendas sin imágenes gráficas ni cifras de suicidios, que se descartaron por tener una sola fuente).
- Revisión de contenido reutilizado: contenido 100 % propio.

## Distribución
- Playlist: ninguna definida
- Pantallas finales / tarjetas: sin definir
- Visibilidad: `private`, `programado: null`. La decide el usuario.

## Puntos por revisar antes de aprobar
1. **Canal de dinero sin crear (bloqueante).** `revisar` da un único error: «La cuenta 'dinero' no esta en config.json». Hay que agregar el canal (alias, `canal_id`, `categoria`, `linea`) y cambiar `cuenta` en `youtube.json` por el alias real.
2. **Fuentes que no se pudieron abrir al escribir el guion; verificar a mano antes de publicar:** el PDF del BID (403; el dato sale del resumen en IDEAS/RePEc, que sí abrió), el Banco de la República (bloqueo anti-bot; la Enciclopedia «Lauchlin Currie» está citada en el guion, pero lo de Currie lo respaldan también Portafolio y El Espectador), las páginas del Senado y de Función Pública, y la copia de la Ley 546 en Minambiente (el texto salió de Justia). Por eso la descripción no incluye ni Minambiente ni el Banco de la República como fuentes con enlace; siguen en `fuentes.md` y en el comentario fijado.
3. Dato discutido y cómo se dijo: fórmula que empezó a mezclar tasas («con el tiempo», sin año), caída del PIB («más de cuatro por ciento»), desempleo (sin cifra) y emergencia económica («a finales de 1998»). Las cifras que solo tenían una fuente (tasas cercanas al 90 %, 37,17 % de la DTF, familias con alivios, 2.000 suicidios, «un millón de personas») no se usan.
4. El ejemplo de 1.000 UPAC x 10.000 pesos es inventado con números redondos y así se dice en el video («ejemplo»).
5. La descripción nombra a la Junta del Banco de la República solo como la institución que decidió la fórmula de 1994, tal como la citan Fogafín y Portafolio; si se prefiere no nombrar ninguna entidad bancaria, quitar esa mención del tercer párrafo.
6. Confirmar los nombres de archivo con el nombre real del canal y la categoría 27.

## Decisiones y porqué
- Plantilla de Historia (§10.4) adaptada a dinero: pregunta de entrada, contexto, qué se reconstruye, nota de recreaciones y créditos de imágenes, pregunta para comentar con suscripción genérica («este canal», porque el canal aún no existe), capítulos, fuentes, aviso exacto una vez y 3 hashtags.
- La palabra «UPAC» va sin tilde en título, etiquetas y descripción (así se busca); la pronunciación «upác» solo afecta a la voz.
- Miniatura con la paleta del video (pedido del orquestador) y no con el dorado del tema `mercado`.
- Sin consejos de inversión ni de deuda (NARRADOR.md §5); el aviso educativo cubre lo financiero.
