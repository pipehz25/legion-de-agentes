# FICHA MAESTRA — Barings: el banco de 233 años que cayó por una cuenta escondida y se vendió por una libra

## Identificación
- Content ID: di-barings
- Canal / Channel ID: pendiente. La línea de dinero (historia económica) aún no tiene canal en `legion/03-publicador/config.json`; el envío usa el alias provisional `dinero`, que no existe. Falta que Felipe cree el canal y lo agregue (alias, `canal_id`, `categoria`, `linea`).
- Proyecto / Familia: Narrador, nicho `dinero`, familia «dinero» del manual (§10.4: plantilla de Historia, sin consejos de inversión)
- Formato: Largo (1920x1080, horizontal)
- Fecha de creación: 2026-12-09
- Fecha de última aprobación: ninguna
- Estado actual: **pendiente de aprobación del usuario**

## Tema, narrativa y aprobaciones
- Tema: la quiebra de Barings (1995): fundación en 1762, compra de Luisiana, la cuenta de errores 88888 de la oficina de Singapur, la apuesta con futuros y opciones del Nikkei, el terremoto de Kobe (con mito o realidad), el fin de semana del rescate fallido, la venta a ING por una libra, la condena en Singapur y la lección sobre separar operar y controlar.
- Enfoque: educativo. Persona viva (Nick Leeson): en título, descripción y etiquetas solo lo que fijaron el tribunal de Singapur (condena de 1995) y el informe del Board of Banking Supervision del Banco de Inglaterra; sin adjetivos ni motivos. Sin consejos de inversión; sin logos ni marcas; personajes dibujados, no retratos.
- Título definitivo: «Barings: el banco de 233 años que cayó por una cuenta escondida y se vendió por una libra» (89 caracteres)
- Descripción definitiva: en `youtube.json` (campo `texto`, 4711 bytes; menos de 5.000)
- Guion: `animados/propios/di-barings/guion.json` (voz AI33 Nico, 77 escenas, 6:31)
- Aprobaciones y excepciones: ninguna todavía

## SEO
- Keyword principal: quiebra de Barings
- Keywords secundarias: Barings Bank, cuenta 88888, banco vendido por una libra, ING compra Barings, terremoto de Kobe 1995, historia económica, quiebras bancarias, control de riesgos
- Tres hashtags: #HistoriaEconomica #Barings #CrisisFinanciera
- 25 etiquetas, 498 caracteres (`revisar`; tope 500): Barings, quiebra de Barings, caída de Barings Bank, Barings Bank, Nick Leeson, cuenta 88888, banco vendido por una libra, ING compra Barings, Singapur 1995, terremoto de Kobe 1995, Nikkei 1995, historia económica, historia del dinero, historia de la banca, quiebras bancarias, crisis financieras famosas, control de riesgos, futuros y opciones, informe del Banco de Inglaterra, mito o realidad, banco más antiguo de Londres, fraude financiero, control interno, finanzas, Londres
- Categoría e idioma: 27 Educación (confirmar al crear el canal); español
- Capítulos reales: 00:00 Introducción · 00:33 Un banco de 233 años · 01:42 La cuenta 88888 · 02:56 La apuesta y el terremoto · 04:12 Quiebra en un fin de semana · 05:00 La condena y la lección

## Archivos
- Nombre del MP4 (§7.2): `historia-quiebra-barings-historia-economica-dinero-video-largo.mp4` (el canal en el nombre es provisional). Archivo actual: `salidas/narrador/di-barings/di-barings.mp4`
- Hash SHA-256: `dd7e3f5cb83bc53560b349601783a78f3b63e44d8d65cf76717c8dd04f12fb4b` (de `revisar`; cambia si se vuelve a exportar)
- Duración y resolución: 390,9 s (6:31), 1920x1080, -14,0 LUFS
- Nombre de miniatura: `historia-quiebra-barings-historia-economica-dinero-miniatura-largo.jpg` (actual: `salidas/narrador/di-barings/miniatura.jpg`)
- Miniatura: 1280x720, JPG, SHA-256 `B72714C0A76D179991B1435C9D14CDDF21C46B4B8A712586BF1F556EAC7AE842`; retrato de los Baring (T. Lawrence, dominio público) con «233 AÑOS | VENDIDO POR 1 LIBRA» en blanco y dorado. Sin logos ni marcas. Nota: sus colores son carbón y dorado, no el índigo y cobalto del tema del video.
- Subtítulos: `salidas/narrador/di-barings/di-barings.srt` (nombre §7.2: `...-subtitulos-es.srt`)

## Derechos y compliance
- Fuentes: lista completa en `fuentes.md`; la descripción lleva 17 con enlace (todas abiertas y leídas). Dos fuentes por dato.
- Licencias: imágenes de Wikimedia Commons como elemento: Lawrence (dominio público), mapa NARA (dominio público), Kobe de Akiyoshi's Room (dominio público) y Banco de Inglaterra de Ben Brooksbank (CC BY-SA 2.0, crédito en la descripción). Detalle en `creditos-imagenes.md`. Voz sintética AI33 «Nico»; música y efectos propios.
- Audiencia: `para_ninos: false`. IA realista: `false` (dibujos con código y fotos de archivo reales; la voz sola no lo obliga, §13.8). Promoción pagada: `false`. Restricción de edad: `false` (el terremoto se menciona con respeto, sin imágenes gráficas).
- Revisión de contenido reutilizado: contenido 100 % propio.

## Distribución
- Visibilidad: `private`, `programado: null`. La decide el usuario.

## Puntos por revisar antes de aprobar
1. **Canal de dinero sin crear (bloqueante).** `revisar` da un único error: «La cuenta 'dinero' no esta en config.json». Después, cambiar `cuenta` por el alias real y poner la suscripción con el nombre del canal si se quiere.
2. **Fuentes que no abrieron al escribir el guion; verificar a mano antes de publicar:** Britannica (403), NLB de Singapur (solo extractos del buscador), PDF del informe oficial del Banco de Inglaterra (HC 673, demasiado grande: sus conclusiones salen de Hansard y del boletín del RBA) y el paper de la NYU sobre el arbitraje Singapur-Osaka. Ninguna va en la descripción; quedan anotadas en `fuentes.md`.
3. La descripción omite de `fuentes.md` Banco Santander, la NLB y las de apoyo menor; siguen en el comentario fijado (`comentario-fuentes.txt`).
4. La foto de Raffles Place (Singapur 2006) está en el guion pero no salió en el video (el video usa 4 imágenes); no se acredita.
5. Confirmar el nombre de los archivos con el nombre real del canal y la categoría 27.

## Decisiones y porqué
- Plantilla de Historia (§10.4): pregunta de entrada, contexto, qué se reconstruye, nota de recreaciones y créditos, pregunta para comentar con suscripción genérica («este canal», porque el canal aún no existe), capítulos, fuentes, aviso exacto una vez y 3 hashtags.
- El título no nombra a Leeson; la descripción solo atribuye al tribunal y al informe oficial lo que ellos fijaron. «Nick Leeson» aparece como etiqueta neutra porque es lo que busca la gente.
- Datos discutidos (fecha de la detención, de la extradición, de la condena, de la compra de ING, cifras de pérdidas) se dicen como en el guion («días después», «en noviembre», «a comienzos de marzo») o no aparecen.
- Sin consejos financieros (NARRADOR.md §5).
