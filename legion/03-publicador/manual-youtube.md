# MANUAL MAESTRO DE PUBLICACIÓN AUTOMÁTICA EN YOUTUBE
## Legión YouTube AI — Protocolo para agente Cloud

**Versión:** 1.1  
**Fecha de revisión documental:** 28 de noviembre de 2026  
**Idioma operativo:** español (Latinoamérica)  
**Tipo:** procedimiento operativo estándar (SOP), especificación de datos y contrato de ejecución para agente autónomo.  
**Ámbito:** videos largos y YouTube Shorts; publicación por YouTube Studio y por YouTube Data API v3.  
**Estado:** manual operativo listo para parametrizar; las credenciales, los IDs reales de canales, las playlists y los permisos particulares deben incorporarse mediante configuración privada, nunca suponerse.  
**Propietario del procedimiento:** dirección editorial del proyecto Legión YouTube AI.

> **DIRECTIVA INNEGOCIABLE PARA EL AGENTE:** No debes publicar, programar ni modificar públicamente un video si no existe una autorización de publicación válida para ese video y canal. Una orden de «crear un video» no equivale a una orden de «hacerlo público». Puedes preparar materiales y, cuando esté permitido, subir un borrador privado, pero debes detenerte en el punto de aprobación correspondiente. Nunca alteres decisiones creativas ya aprobadas sin solicitar autorización. Al faltar datos, **NO INVENTES**: marca `PENDIENTE`, informa y conserva el material de forma segura.

---

## ÍNDICE

1. Alcance, jerarquía de reglas y clasificación de afirmaciones.
2. Identidad del proyecto y registro de canales.
3. Ciclo editorial completo y permisos del agente.
4. Arquitectura recomendada y paquete de entrada.
5. Diferencias entre tipos de videos: largo y Short.
6. Preparación técnica del archivo de video.
7. Nombres de archivos del video, miniatura y subtítulos.
8. Anatomía completa de los metadatos de YouTube.
9. Método para desarrollar títulos virales correctos.
10. Método para redactar descripciones de alto rendimiento.
11. Palabras clave, etiquetas, hashtags y SEO del canal.
12. Miniaturas: diseño, especificaciones, subida y verificación.
13. Ajustes de publicación y decisiones editoriales por campo.
14. Originalidad, copyright, IA, transparencia y monetización.
15. Procedimiento paso a paso en YouTube Studio.
16. Procedimiento técnico con YouTube Data API v3.
17. Máquina de estados, autorizaciones, reintentos y seguridad.
18. Validaciones automáticas obligatorias.
19. Plantillas de publicación para video largo y Short.
20. Manifiesto de publicación estructurado (YAML).
21. Ejemplo técnico de carga mediante API.
22. Ficha maestra, evidencias y postpublicación.
23. Errores frecuentes y protocolos de recuperación.
24. Parámetros a incorporar al conectar cada canal.
25. Referencias oficiales y política de actualización.
26. Instrucción maestra condensada para el agente.

---

# 1. ALCANCE, JERARQUÍA DE REGLAS Y CLASIFICACIÓN DE AFIRMACIONES

## 1.1 Objetivo del sistema

Permitir que un agente que recibe un video terminado, una miniatura y el material editorial aprobado pueda preparar, verificar, cargar, configurar, programar y —**solo si está autorizado**— publicar el contenido en el canal correcto de YouTube; además, debe guardar evidencias, informar cualquier bloqueo y registrar el resultado en una ficha maestra reutilizable.

La meta no es simplemente completar formularios: es proteger la identidad de cada canal, maximizar claridad/CTR/retención, preservar cumplimiento normativo y evitar errores de publicación irreversibles o costosos.

## 1.2 Jerarquía de decisiones

En caso de conflicto, seguir el siguiente orden:

1. Ley aplicable, políticas y requisitos vigentes de YouTube/Google, licencias y derechos de terceros.
2. Instrucciones **explícitas y actuales** del usuario sobre el video específico.
3. Aprobaciones documentadas y ficha maestra de **ese video**.
4. Instrucciones maestras del proyecto y manual maestro histórico.
5. Configuración particular aprobada del canal.
6. Este protocolo de publicación.
7. Buenas prácticas sugeridas por el agente.

**Nunca usar una recomendación SEO para cambiar un título expresamente aprobado.** Si YouTube obliga a corregir un campo técnico, solicitar permiso o registrar una excepción técnica permitida. Los cambios que alteran significado, promesa o enfoque exigen nueva aprobación.

## 1.3 Fuentes y límites de certeza

El manual diferencia cuatro clases de información:

- `POLITICA_YOUTUBE`: requerimiento o capacidad expresamente documentada por YouTube o Google.
- `REGLA_PROYECTO`: decisión de trabajo del propietario; puede ser más estricta que YouTube.
- `RECOMENDACION_OPERATIVA`: propuesta técnica/editorial, modificable con aprobación.
- `PENDIENTE_VERIFICACION`: dato no disponible, particular de una cuenta o susceptible de cambiar.

No declarar que un metadato «garantiza viralidad», «hace que YouTube lo recomiende a millones» ni que una palabra clave produce automáticamente posicionamiento. El SEO debe ser relevante y veraz; el desempeño depende también de la respuesta de los espectadores.

## 1.4 Qué puede y qué no puede decidir el agente

**Puede automatizar**, una vez aprobado el paquete editorial: comprobar formatos, normalizar nombres de archivos sin cambiar contenido, verificar límites, preparar payloads, detectar faltantes, guardar un borrador privado cuando esté autorizado, cargar miniaturas, insertar subtítulos, añadir a playlists aprobadas, comprobar estado real, programar el horario aprobado y registrar evidencias.

**No puede decidir por sí mismo**: cambiar canal de destino, transformar un Short en largo o viceversa contra el brief, inventar hechos/fuentes/capítulos, generar una miniatura distinta de la aprobada, replicar material de terceros sin originalidad suficiente, aceptar reclamos legales, enviar una disputa de copyright, activar anuncios en un contenido dudoso, contratar licencias, publicar sin autorización, borrar videos o moverlos a otro canal.

Si el canal permite un modo de publicación totalmente autónomo, debe existir una **autorización previa explícita y acotada**: canales habilitados, tipo de contenido, horario/rango, vigencia, límites de volumen y criterios de seguridad. Nunca deducir ese permiso simplemente porque el agente tiene acceso a la cuenta.

---

# 2. IDENTIDAD DEL PROYECTO Y REGISTRO DE CANALES

## 2.1 Canales documentados en el manual maestro

### A. Psicología en Minutos

- **Temas:** psicología cotidiana, mente, emociones, comportamiento, personalidad, relaciones y mecanismos mentales.
- **Estilo visual:** collage editorial vintage, papel envejecido/rasgado, texturas de tinta, sepia, crema, terracota, azul petróleo; ilustraciones retro y personajes aprobados.
- **Tono:** intrigante, comprensible, cercano; no presentar diagnósticos clínicos no respaldados.
- **CTA:** coherente con comprender la mente y profundizar en el contenido.
- **Prohibido:** sustituir la estética por diseño genérico de «neurociencia», cambiar personajes o publicar sensacionalismo médico.

### B. Psicología en un Instante

- **Temas:** mente, hábitos, psicología humana y comportamiento.
- **Estilo:** familia visual editorial vintage, con su propia composición/logo/miniaturas aprobados.
- **Tono:** misterio psicológico, reflexivo y accesible.
- **Prohibido:** mezclar logos o archivos de otros canales.

### C. Momentos de la Mente

- **Temas:** fenómenos psicológicos y pensamientos/emociones.
- **Estilo conocido:** pertenece a la familia visual de psicología.
- **Pendiente:** matices específicos de voz, composición y programación no están completamente recuperados. No inventarlos; cargar `brand_guide_path` y `approved_assets` del canal antes de producir o modificar imágenes.

### D. Curiosismo

- **Temas:** curiosidades, historia, ciencia, descubrimientos, misterios, escenarios hipotéticos.
- **Identidad:** explorador Stickman 2D con sombrero marrón, gafas galácticas azul/violeta, bufanda roja, brújula y mochila/maletín con la palabra «Curiosismo»; contornos definidos y enfoque ilustrado cada vez más cinematográfico.
- **Expresividad:** actuar según el tema. Ante apagones, emergencias, peligro, desastre o supervivencia: serio, alerta, investigativo y resolutivo; nunca alegría incoherente.
- **Separar hechos y escenarios:** distinguir en título, descripción, narración y miniatura qué es verificado, histórico, hipotético o especulativo.

## 2.2 Canales creados/incorporados posteriormente

También existen menciones recientes dentro del proyecto de **History Legion**, **Curiosismico** y **Curioenigma**. Pueden formar parte del sistema, pero **no se dispone en este manual de sus IDs, tokens, playlists, configuraciones de monetización ni manuales visuales completos**. Por tanto:

- Registrarlos como `enabled: false` hasta su incorporación técnica.
- Nunca aplicarles por defecto el logo de Curiosismo o de psicología.
- History Legion: contexto editorial confirmado de historia, poder y acontecimientos históricos; los demás detalles deben leerse de su ficha de marca aprobada.
- Curiosismico y Curioenigma: confirmar el alcance editorial, la configuración de miniaturas y el estilo particular con sus propios archivos aprobados.
- Los nombres visibles de canales **NO sustituyen** a los identificadores `channel_id` (formato `UC...`).

## 2.3 Registro obligatorio por canal

La configuración del agente debe incluir **una entrada independiente por canal**:

```yaml
channels:
  psicologia_en_minutos:
    display_name: "Psicología en Minutos"
    channel_id: "PENDIENTE_UC_ID_REAL"
    enabled: false
    credential_secret_ref: "PENDIENTE"
    brand_guide_path: "PENDIENTE"
    logo_asset_path: "PENDIENTE"
    category_default_id: "27" # Educación; validar contra videoCategories.list
    metadata_language: "es"
    audio_language: "es"
    default_audience_made_for_kids: false
    approval_mode: "per_video"
    publication_mode: "private_until_approved"
    playlist_ids: {}
    timezone: "America/Bogota" # Ejemplo, no horario definitivo
```

Añadir por separado las otras cuentas con sus IDs/secretos. Un cambio de canal requiere verificación de identidad de nuevo. **No copiar credenciales entre canales sin autorización.**

## 2.4 Advertencia sobre reutilización entre canales

Se han solicitado ocasiones con **un guion maestro común para los tres canales de psicología** y variantes de títulos/descripciones/miniaturas. Ese documento base puede servir como punto de partida; **no es autorización para publicar tres videos audiovisualmente idénticos**. El manual de continuidad y las políticas de monetización exigen diferenciación sustantiva: ejemplos, secuencia narrativa, interpretación, escenas, montaje, voz o tratamiento deben aportar valor propio.

**Regla de ejecución:** Si `same_master_script=true` y hay distribución multicontenido, exigir `substantive_variation_review=approved` y registro de diferencias reales. Cambiar solamente el nombre del canal, logo, título o miniatura **no supera** esta comprobación. En caso de duda: `HOLD_EDITORIAL_REUSE`.

---

# 3. CICLO EDITORIAL COMPLETO Y PERMISOS DEL AGENTE

## 3.1 Etapas originales del proyecto

1. **Investigación/selección del tema:** referencias de videos exitosos, verificación de métricas y pertinencia. En investigaciones de competencia pueden priorizarse canales pequeños (menos de 100.000 suscriptores), recientes, con videos de más de 100.000 visualizaciones y ratio vistas/suscriptores atractivo. Son criterios de investigación, no requisitos de publicación.
2. **Título preliminar y enfoque:** promesa, gancho, público y descripción preliminar.
3. **Guion largo:** original en español, investigación y estructura narrativa de retención. Si el usuario aporta guion ya terminado, respetar que esta etapa se haya omitido por autorización explícita.
4. **Short opcional:** el proyecto acostumbra solicitar máximo **60 segundos**, aunque YouTube permite Shorts de hasta 3 minutos. No producir Short si el usuario lo omitió.
5. **Títulos definitivos y nombres de archivo:** por canal y por formato.
6. **Miniaturas:** diseño y aprobación del activo concreto de cada formato/canal.
7. **SEO y publicación:** descripción, palabras clave, hashtags, **exactamente 25 etiquetas cuando se solicita el paquete habitual**, nombre optimizado de MP4, nombre de miniatura, categoría y opciones de YouTube.
8. **Ficha maestra:** registro de todas las versiones aprobadas, archivos y resultado real de publicación.

**Paradas:** entre etapas siempre debe existir aprobación explícita; el sistema no debe seguir a la etapa siguiente por inercia.

## 3.2 Subflujo específico de publicación

Una vez que las etapas editoriales estén completas:

`RECIBIR PAQUETE → VERIFICAR CANAL → VALIDAR VIDEO → VALIDAR MINIATURA → VALIDAR METADATOS → VALIDAR POLÍTICAS → CONFIRMAR APROBACIONES → SUBIR PRIVADO → ESPERAR PROCESAMIENTO → APLICAR MINIATURA/SUBTÍTULOS/PLAYLIST → COMPROBAR RESTRICCIONES → VERIFICAR CONFIGURACIÓN → PUBLICAR/PROGRAMAR SEGÚN PERMISO → COMPROBAR ENLACE → GUARDAR FICHA → REPORTAR`.

El paso `SUBIR PRIVADO` también requiere autorización operativa para cargar material a la cuenta. Si no la tiene, quedar en `READY_FOR_PRIVATE_UPLOAD`.

## 3.3 Tipos de aprobación

- `editorial_approved`: tema, título y enfoque.
- `script_approved`: guion y narrativa.
- `assets_approved`: archivo audiovisual, versión final y miniatura.
- `seo_approved`: texto final que aparecerá en YouTube.
- `publish_approved`: autorización de subir y de hacer público/programar; debe incluir `channel_id`, `content_id`, `version`, `visibility` y `publish_at` si corresponde.
- `exception_approved`: permiso excepcional para alterar una decisión aprobada.

Cada aprobación debe tener `approved_by`, `approved_at`, referencia a conversación/documento y `content_hash` o `version_id`. Si cambió el archivo o una parte esencial de los metadatos después de la aprobación, invalidar **solo las aprobaciones relacionadas**, nunca suponer continuidad.

---

# 4. ARQUITECTURA RECOMENDADA Y PAQUETE DE ENTRADA

## 4.1 Componentes del agente

1. **Channel Registry:** base de datos autorizada de canales, IDs, configuración, marca y permisos.
2. **Editorial Reader:** lee brief, ficha maestra y decisiones aprobadas.
3. **Media Validator:** inspecciona MP4, miniatura, audio, subtítulos y coherencia de duración.
4. **Metadata Builder:** genera/valida título, descripción, tags, hashtags, categoría y traducciones.
5. **Compliance Gate:** copyright, claims, patrocinio, audiencia y contenidos sintéticos.
6. **Approval Gate:** comprueba permisos exactos antes de operaciones irreversibles.
7. **Publisher:** usa YouTube Data API o navegador/Studio, con trazabilidad.
8. **Post-upload Inspector:** reconsulta el video y confirma sus metadatos reales, thumbnail y estado.
9. **Publication Ledger:** registra IDs de YouTube, hashes, estado, errores, hora, responsable y resultados.
10. **Reporter:** entrega reporte listo para copiar y enlace definitivo.

## 4.2 Paquete mínimo de entrada

Cada video se identifica con `content_id` inmutable. Debe recibir:

```text
/content_id/
  manifest.yaml                   # Datos y decisiones aprobados
  video-final.mp4                 # Archivo final exacto
  miniatura-final.png             # Miniatura aprobada (si procede)
  subtitulos-es.srt               # Recomendado; si existe, debe estar sincronizado
  guion-aprobado.md               # Referencia editorial / control de calidad
  ficha-maestra.md               # Historial aprobado
  fuentes-y-derechos.md           # Si hay referencias, música, stock, patrocinios
  control-calidad.json            # Opcional, generado por el validador
```

No renombrar ni modificar físicamente un archivo aprobado si el sistema usa su hash para referenciar la aprobación: hacer una **copia con nuevo nombre**, mantener el binario original y registrar ambos nombres y sus hashes.

## 4.3 Paquete mínimo para permitir la subida

Campos obligatorios:

- `content_id`, `target_channel_id`, `format`, `video_path`, `video_sha256`.
- `approved_title`, `approved_description`, `approved_tag_list`.
- `audience_made_for_kids`, `synthetic_media_decision`, `paid_promotion_decision`.
- `video_asset_approved`, `metadata_approved`, `upload_permission`.
- `thumbnail_path`/`thumbnail_approved` cuando la pieza requiere miniatura personalizada.
- `visibility_intent` y `publish_permission`; `publish_at` solo para programar.
- `license_review`, `copyright_review`, `editorial_facts_review`.

Si no hay miniatura del Short pero existe una autorización explícita de usar imagen automática, registrar la excepción: no fingir que existe una miniatura aprobada.

---

# 5. DIFERENCIAS ENTRE VIDEO LARGO Y SHORT

| Campo | Video largo | YouTube Short |
|---|---|---|
| Formato habitual del proyecto | Horizontal 16:9 | Vertical 9:16 |
| Exportación recomendada | 1920×1080 o 3840×2160 | 1080×1920 o mejor calidad equivalente |
| Duración | Según guion; sin duración universal | **Regla de proyecto:** máximo 60 s por defecto cuando se solicite Short |
| Límite actual de formato Shorts | No aplica | **YouTube:** hasta 3 min, formato cuadrado o vertical |
| Archivo | `.mp4` | `.mp4` |
| Miniatura | Imagen personalizada 16:9 aprobada | En 2026 YouTube permite miniatura personalizada 9:16, sujeta a verificación/capacidades |
| Enlace al contenido largo | Pantallas finales, tarjetas, playlist, descripción según proceda | Función **Video relacionado** en el reproductor de Shorts, si está habilitada |
| Pantalla final tradicional | Disponible si video ≥25 s y es elegible | No sustituir el «Video relacionado» del Short por pantalla final tradicional |
| Capítulos | Si existen marcas temporales reales; no inventar | Normalmente no usar |
| Riesgo musical | Content ID/copyright general | Shorts de **más de 1 minuto** con reclamo de copyright activo pueden bloquearse globalmente |
| Secuencia de lanzamiento habitual | Publicar largo primero, luego Short si se autorizó | Enlazar al largo **después** de que el largo exista y sea apto |

**Importante:** un video vertical/cuadrado de hasta tres minutos puede ser clasificado por YouTube como Short. Si se pretende publicar video convencional, usar una relación más ancha, por ejemplo 16:9, y verificar la clasificación que devuelve la plataforma.

---

# 6. PREPARACIÓN TÉCNICA DEL ARCHIVO DE VIDEO

## 6.1 Formato de entrega recomendado

**Recomendación operativa por defecto para nuestro sistema (no obligación universal de YouTube):**

- Contenedor: `MP4`.
- Video: `H.264`, progresivo, perfil alto donde sea compatible, pixel format `yuv420p`.
- Audio: `AAC-LC`, 48 kHz, preferentemente estéreo.
- Framerate: conservar el del proyecto/edición (24, 25, 30, 50, 60 fps son frecuentes). No cambiar sin razón.
- Fast Start: `moov atom` al inicio para facilitar reproducción.
- Resolución: horizontal al menos Full HD cuando la producción lo permita; vertical al menos 1080×1920 cuando sea viable.
- Color: SDR Rec.709 si la cadena de producción no controla realmente HDR.
- Sin barras negras intencionales, sin frames perdidos, sin logos de otras cuentas.
- Evitar marcas de agua de herramientas de IA, salvo licencia/decisión autorizada.
- Evitar música no licenciada, voces clonadas de terceros sin derechos y recursos de procedencia incierta.

## 6.2 Valores técnicos orientativos oficiales

YouTube recomienda en SDR, para H.264:

| Resolución | 24/25/30 fps | 48/50/60 fps |
|---|---:|---:|
| 720p | ~5 Mbps | ~7,5 Mbps |
| 1080p | ~8 Mbps | ~12 Mbps |
| 1440p | ~16 Mbps | ~24 Mbps |
| 2160p/4K | ~35–45 Mbps | ~53–68 Mbps |

Son **tasas recomendadas de codificación**, no una condición de admisión ni una garantía de mayor difusión. Elegir equilibrio entre calidad, tamaño y tiempo de subida. Audio AAC/Opus a 48 kHz; YouTube recomienda ~384 kbps para estéreo en su guía. Consultar la fuente oficial si se usa HDR, otros códecs o audio envolvente.

## 6.3 Tamaño y duración máximos

YouTube documenta un máximo general de **256 GB o 12 horas, lo que ocurra primero**. Las cuentas sin verificación telefónica pueden estar limitadas a **15 minutos**; verificar capacidad de «funciones intermedias» y largas cargas para cada canal. Para nuestras publicaciones, establecer límites operativos mucho más pequeños según el brief.

## 6.4 Inspección preflight

El validador debe comprobar como mínimo:

```bash
ffprobe -v error -show_format -show_streams -of json "VIDEO_FINAL.mp4"
ffmpeg -v error -i "VIDEO_FINAL.mp4" -f null -
sha256sum "VIDEO_FINAL.mp4"
```

Y guardar: tamaño, hash SHA-256, duración real, ancho, alto, relación de aspecto, fps, códec, bit rate, canales de audio y sample rate.

**Análisis cualitativo obligatorio:** reproducir inicio, momento central y cierre; buscar audio en silencio, repeticiones, cortes abruptos, desincronización voz/subtítulos, fotogramas negros, gráficos deformados, imágenes no aprobadas, escenas fuera de tono y CTA que no corresponda al canal.

## 6.5 Revisión audiovisual por nicho

**Psicología:** corregir afirmaciones psicológicas extremas, tono patologizante, pseudo-diagnósticos, falsas estadísticas, voces robóticas y collages con texto ilegible.

**Curiosismo:** comprobar fechas, ciencia/historia, distinguir reconstrucciones/simulaciones de material real. El explorador no debe sonreír en situaciones de emergencia.

**History Legion:** comprobar cronologías, mapas y fronteras (especialmente cuando cambian por época), nombres propios y contexto de fuentes. Reconstrucción artística no debe presentarse como metraje original de la época.

---

# 7. NOMBRES DE ARCHIVOS: VIDEO, MINIATURA Y SUBTÍTULOS

## 7.1 Regla aprobada del proyecto

Los nombres externos de archivo se escriben:

1. En **minúsculas**.
2. Sin tildes, ñ transformada a `n`, sin símbolos especiales.
3. Con palabras separadas por **guiones medios** `-`.
4. Explicando el tema real del video, con algunas palabras clave relevantes.
5. Distinguiendo formato y, cuando convenga, canal.
6. Con la extensión correcta (`.mp4`, `.png`/`.jpg`, `.srt`).

**No agregar** listas interminables de keywords, hashtags, números ficticios, «viral», «millones», «2026» si no aporta contexto, ni fechas no relacionadas. El nombre sirve sobre todo para organización, automatización y trazabilidad; **no está demostrado oficialmente que el nombre local del MP4 o PNG, por sí solo, mejore el posicionamiento de YouTube**.

## 7.2 Convención canónica recomendada

```text
{tema-principal}-{subtema}-{canal}-video-largo.mp4
{tema-principal}-{subtema}-{canal}-miniatura-largo.png
{tema-principal}-{subtema}-{canal}-short.mp4
{tema-principal}-{subtema}-{canal}-miniatura-short.png
{tema-principal}-{subtema}-{canal}-subtitulos-es.srt
```

Si el usuario ya aprobó un nombre concreto, **preservarlo**; los ejemplos siguientes son demostraciones, no cambios retrospectivos.

### Ejemplo A — Psicología en Minutos

```text
psicologia-de-sentir-que-todos-te-miran-psicologia-en-minutos-video-largo.mp4
psicologia-de-sentir-que-todos-te-miran-psicologia-en-minutos-miniatura-largo.png
psicologia-de-sentir-que-todos-te-miran-psicologia-en-minutos-short.mp4
psicologia-de-sentir-que-todos-te-miran-psicologia-en-minutos-miniatura-short.png
```

### Ejemplo B — Historia / History Legion

```text
como-colombia-perdio-panama-historia-separacion-history-legion-video-largo.mp4
como-colombia-perdio-panama-historia-separacion-history-legion-miniatura-largo.png
```

### Ejemplo C — Curiosismo

```text
apagon-mundial-72-horas-que-pasaria-curiosismo-video-largo.mp4
apagon-mundial-72-horas-que-pasaria-curiosismo-miniatura-largo.png
```

## 7.3 Diferenciar título público y nombre interno

**Título público (visible):** «¿Por qué sientes que TODOS te están mirando?»  
**Nombre del archivo:** `por-que-sientes-que-todos-te-miran-psicologia-en-minutos-short.mp4`

El título admite signos, tildes, mayúsculas deliberadas y lenguaje persuasivo. El nombre local es técnico y normalizado. **No copiar el slug como título de YouTube**.

## 7.4 Unicidad y control de versiones

Mantener `content_id` y versión separados del nombre de archivo SEO, por ejemplo: `CURI-2026-0042 / v3`. Si dos nombres normalizados chocan, agregar sufijo interno `-v2` sin sustituir un archivo aprobado. Registrar el hash SHA-256 de cada activo. Si se exporta nueva versión, debe reevaluarse su aprobación.

---

# 8. ANATOMÍA COMPLETA DE LOS METADATOS

## 8.1 Diccionario de campos

| Elemento | Dónde se configura | Regla/límite o criterio |
|---|---|---|
| **Título público** | Detalles / `snippet.title` | Máximo **100 caracteres**; exacto, atractivo, veraz, aprobado |
| **Descripción pública** | Detalles / `snippet.description` | Máximo **5.000 caracteres**, incluidos espacios y hashtags |
| **Miniatura** | Detalles / `thumbnails.set` | Imagen aprobada; 16:9 largo, 9:16 Short; verificar aplicación |
| **Etiquetas del video** | Mostrar más / `snippet.tags[]` | Máximo **500 caracteres computados** por la API; proyecto: 25 etiquetas cuando corresponda |
| **Hashtags** | En título o descripción | Proyecto: preferencia por ~3 relevantes; YouTube no requiere 3 exactos |
| **Categoría** | Mostrar más / `snippet.categoryId` | Normalmente **Educación** (ID 27, confirmar catálogo/región) |
| **Idioma de título/descripción** | API `snippet.defaultLanguage` | `es` para nuestros metadatos en español, salvo aprobación distinta |
| **Idioma original del video** | Studio / idioma del video | Español si la narración es española; no suponer si es traducción |
| **Subtítulos** | Elementos / Pistas de subtítulos | Subir/revisar `.srt` sincronizado; no inventar transcripciones |
| **Audiencia (niños)** | Detalles / `status.selfDeclaredMadeForKids` | Debe decidirse explícitamente; predeterminado editorial: `false` para estos canales no infantiles, sujeto a revisión real |
| **Restricción por edad** | Detalles avanzados | Activar si el contenido realmente lo requiere; no eludir normas |
| **Alteración/IA realista** | Atributos IA / `status.containsSyntheticMedia` | Declarar cuando corresponda a contenido sintético/alterado que parece real |
| **Patrocinio / promoción pagada** | Studio / `paidProductPlacementDetails` | Declarar `true` cuando aplique; en API indicar explícitamente `false` si no existe |
| **Playlist** | Detalles / `playlistItems.insert` | Lista pertinente del canal correcto |
| **Capítulos** | Descripción o capítulos automáticos | Solo marcas temporales verificadas; nunca inventarlas |
| **Ubicación y fecha de grabación** | Mostrar más | Solo datos reales cuando aporten; no colocar ciudades/fechas por SEO |
| **Licencia** | Mostrar más / `status.license` | Por defecto editorial «Licencia estándar de YouTube», salvo derechos/acuerdo específico |
| **Permitir inserción** | Distribución / `status.embeddable` | Preferencia `true`, salvo indicación distinta |
| **Notificar suscriptores** | Distribución / `notifySubscribers` en `videos.insert` | Según cadencia y decisión del canal; no suponer que notifica siempre |
| **Remix de Shorts** | Distribución / Studio | Según derechos y preferencia del canal; confirmar capacidad y decisión |
| **Comentarios** | Detalles avanzados / Studio | Permitir y moderar cuando corresponda; no publicar opiniones fingidas |
| **Visibilidad** | Último paso / `status.privacyStatus` | Subir **privado** hasta terminar verificaciones y obtener permiso |
| **Programación** | Visibilidad / `status.publishAt` | Fecha aprobada, en ISO 8601 con zona correcta; requiere estado privado |
| **Video relacionado (Short)** | Editor/Detalles de Short | Enlace a video **público u oculto** del mismo canal si está habilitado |
| **Pantallas finales** | Elementos/Editor | Videos elegibles de al menos 25 s, normalmente al final |
| **Tarjetas** | Editor | Enlaces internos pertinentes; requiere función disponible |
| **Monetización** | Pestaña Monetización de YPP | Solo si el canal está habilitado; no activarla a ciegas |
| **Idoneidad publicitaria** | Checks / autocertificación YPP | Responder con base en el contenido real |
| **Título/descripcion traducidos** | Traducciones/localizaciones | Solo traducciones revisadas; no inventar versiones extranjeras |
| **Nombre de archivo MP4** | Antes de la subida | Convención interna SEO descriptiva, no campo público |
| **Nombre de archivo PNG** | Antes de subida de miniatura | Convención interna descriptiva; no sustituye título ni alt-text inexistente |
| **Palabras clave del canal** | Configuración de canal | Son independientes de `snippet.tags[]` de cada video |

## 8.2 Cinco errores conceptuales que el agente no debe cometer

1. **Tags ≠ hashtags:** etiquetas se introducen en la sección avanzada; hashtags son palabras con `#` en el título o descripción.
2. **Palabras clave de canal ≠ tags de video:** las keywords de configuración general no reemplazan el SEO específico de cada video.
3. **Nombre MP4 ≠ título:** no aplicar caracteres de un nombre de archivo al texto visible sin revisión.
4. **Archivo de miniatura ≠ miniatura publicada:** subir la imagen no garantiza que se haya aplicado; comprobar estado/preview.
5. **Subido ≠ publicado:** un video privado exitosamente cargado no es un lanzamiento público.

---

# 9. MÉTODO PARA DESARROLLAR TÍTULOS VIRALES CORRECTOS

## 9.1 Requisitos duros

- Máximo **100 caracteres**, idealmente menos si la promesa cabe de forma natural.
- Describir el contenido real: no prometer imágenes reales, revelaciones, pruebas científicas o noticias confirmadas que el video no aporta.
- Conservar las decisiones del título definitivo aprobadas.
- Evitar nombres de marcas o personajes de terceros sin relevancia real.
- No incluir información engañosa, afirmaciones médicas falsas o acusaciones infundadas.
- No usar mayúsculas absolutas de manera indiscriminada. Enfatizar una o dos palabras puede funcionar; no es una norma de YouTube.

## 9.2 Modelo de optimización editorial

Un título puede combinar: **tema identificable + tensión/curiosidad + promesa concreta**. Seleccionar un eje principal por video; no intentar meter cinco preguntas, cinco temas y palabras clave redundantes.

- **Psicología:** identificación personal, conducta reconocible, sorpresa psicológica. Ejemplo ilustrativo: «Por qué sientes que TODOS te están observando (aunque no sea así)».
- **Curiosismo:** escenario, descubrimiento o paradoja. Ejemplo ilustrativo: «¿Qué ocurriría durante las primeras 72 horas sin electricidad?».
- **Historia:** conflicto histórico + pregunta abierta. Ejemplo ilustrativo: «¿Cómo perdió Colombia a Panamá? La historia detrás de la separación».

**Los ejemplos no son títulos aprobados para publicaciones reales.**

## 9.3 Puntuación interna propuesta (no es puntuación de YouTube)

Asignar 0–5 a: claridad, congruencia con video, fuerza del gancho, especificidad, facilidad de lectura móvil, originalidad, precisión factual. Penalizar saturación de mayúsculas, misterio falso o promesa imposible. Presentar alternativas solo cuando la etapa de títulos aún no esté aprobada.

## 9.4 Validación automática

```text
assert 1 <= count_unicode_characters(title) <= 100
assert title == approved_title_for_this_version
assert not contains_misleading_claim(title)
assert title_satisfies_channel_identity(title)
assert no_placeholder_tokens(title)
```

No suprimir tildes ni signos de interrogación en el **título público**; normalizarlos solo en nombres técnicos de archivos.

---

# 10. MÉTODO PARA REDACTAR DESCRIPCIONES DE ALTO RENDIMIENTO

## 10.1 Requisitos generales

- **Límite oficial:** 5.000 caracteres para toda la descripción, incluido el aviso educativo obligatorio.
- **Regla obligatoria de Legión YouTube AI:** toda descripción pública, de cualquier canal y de cualquier video largo o Short, debe incluir exactamente una vez el siguiente aviso, como párrafo independiente antes de los hashtags. No se permite omitirlo por brevedad, nicho o descripción compartida. En traducciones, incluir su equivalente fiel revisado.

> Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.

- El aviso no sustituye la verificación factual, las políticas de YouTube ni las declaraciones de IA, patrocinios u otros avisos específicos. Si falta espacio, reducir el cuerpo editorial sin eliminar el aviso; incorporarlo antes de la aprobación SEO y volver a solicitar aprobación si se modifica una descripción ya aprobada.
- Escribir en español natural, con texto único/relevante para el video salvo que exista aprobación de descripción compartida.
- Primera sección: abrir con gancho temático; explicar sin spoilers excesivos de qué trata el video.
- Incluir de manera natural las palabras clave centrales y variantes semánticas relacionadas.
- Priorizar el interés del espectador frente a repetir keywords.
- No llenar la descripción con un bloque de 25 etiquetas; esas van en el campo de tags.
- No añadir enlaces o afirmaciones a estudios que no se consultaron.
- Evitar emojis repetitivos; emplearlos con criterio según identidad del canal.
- No decir «video completo aquí» cuando el enlace todavía no existe; resolver mediante referencia aprobada después de publicar el largo.
- Integrar hashtags relevantes preferiblemente al final, habitualmente tres.
- Si el contenido lo necesita: contexto de simulación, reconstrucción, advertencia de alcance, fuentes o créditos de recursos externos.
- Comprobar que todos los enlaces sean correctos, funcionen y pertenezcan al destino esperado.

## 10.2 Estructura preferida para VIDEO LARGO

**Párrafo 1 — Impacto inicial / consulta del usuario.** Responder por qué importa el tema, con una pregunta o tensión original que refleje el video.

**Párrafo 2 — Valor y promesa.** Resumen de lo que el público comprenderá: causas, consecuencias, explicaciones o momentos de la historia; sin volcar todo el guion.

**Párrafo 3 — Curiosidad secundaria.** Introducir 1–3 preguntas reales que se responden en el video, solo si proceden.

**Párrafo 4 — CTA relacionado.** Invitar a comentar una pregunta temática, suscribirse o visitar una playlist real. Evitar «suscríbete» mecánico en cada línea.

**Sección adicional — Capítulos.** Solo si las marcas son reales y aprobadas.

**Sección adicional — Referencias, créditos y avisos específicos.** Solo datos requeridos/pertinentes.

**Aviso educativo obligatorio.** Insertar íntegramente el texto de la sección 10.1 antes de los hashtags, en todos los canales.

**Cierre — Hashtags.** Tres hashtags naturales, no ajenos al tema.

## 10.3 Estructura preferida para SHORT

**1–2 frases de enganche**, **1–2 frases que expliquen la pregunta o fenómeno**, **CTA específico**. Cuando el Short deriva de un largo que ya existe en ese canal, dirigir a «Ver video relacionado» o a su enlace real. Si no hay largo o el usuario omitió esa versión, no simular un link. Insertar el aviso educativo obligatorio íntegro de la sección 10.1 y cerrar con hashtags vinculados al tema.

## 10.4 Descripciones según familias de canales

### Psicología

- Pueden usarse emojis moderados como `🧠`, preguntas de experiencia cotidiana y tono de identificación.
- Evitar afirmar que una persona tiene un trastorno por reconocer una conducta general.
- No atribuir una explicación psicológica a «la ciencia» sin sustento.
- Si se comparte la idea entre tres cuentas, se pueden conservar tema y vocabulario central, pero diferenciar texto, CTA y enfoques de cada pieza aprobada.

**Plantilla editable de largo:**

```text
🧠 ¿[PREGUNTA PSICOLÓGICA QUE REALMENTE ABORDA EL VIDEO]?

[2–3 frases específicas sobre la situación y el motivo por el que puede sorprender al espectador.]

En este video exploramos [PROCESO/CONCEPTO REAL], cómo se manifiesta en [EJEMPLO REAL DEL GUION] y qué puedes comprender de [EMOCIÓN O CONDUCTA].

¿Qué parte de este comportamiento te resulta más familiar? Te leemos en los comentarios.

Suscríbete a [NOMBRE CORRECTO DEL CANAL] para seguir descubriendo cómo funciona la mente humana.

[CAPÍTULOS REALES, SI EXISTEN]
[REFERENCIAS O NOTA DE ALCANCE, SI CORRESPONDE]

Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.

#Psicologia #[HASHTAG_TEMA] #[HASHTAG_SUBTEMA]
```

### Curiosismo

- Arrancar con «¿Qué pasaría si...?», «¿Cómo es posible que...?», «La historia de...» según el caso.
- Señalar **«escenario hipotético»**, **«reconstrucción ilustrada»** o **«hecho documentado»** según aplique.
- Evitar presentar teorías especulativas como prueba.

**Plantilla editable de largo:**

```text
🌍 ¿[PREGUNTA POTENTE SOBRE EL ESCENARIO O DESCUBRIMIENTO]?

[Introducción original que plantea el misterio o problema real.]

En este episodio de Curiosismo investigamos [HECHO/ESCENARIO], analizamos [2–3 EJES DEL GUION] y descubrimos [PROMESA REAL DEL VIDEO].

[Si corresponde: «Este video representa una simulación hipotética basada en [FUENTES/CONDICIONES]; no describe un acontecimiento confirmado ni una predicción».]

¿Qué harías tú en esta situación? Cuéntanos en los comentarios y suscríbete a Curiosismo.

[CAPÍTULOS VERIFICADOS]
[CRÉDITOS/FUENTES VERIFICADAS]

Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.

#Curiosismo #[HASHTAG_TEMA] #[HASHTAG_SUBTEMA]
```

### Historia / History Legion

- Evitar anacronismos y narraciones conspirativas como hechos.
- Cuando un título cuestione la versión histórica, la descripción debe aclarar el marco documental y distinguir interpretaciones.
- Insertar fuentes históricas reales utilizadas, cuando estén disponibles y aprobadas.

**Plantilla editable de largo:**

```text
🏛️ ¿[PREGUNTA HISTÓRICA PRINCIPAL]?

[2–3 frases sobre el conflicto, los protagonistas, el periodo y por qué tuvo consecuencias.]

En este documental reconstruimos [ACONTECIMIENTO], sus antecedentes, [FACTORES REALMENTE INVESTIGADOS] y las decisiones que transformaron [LUGAR/ÉPOCA].

[Nota sobre recreaciones visuales si su realismo pudiera inducir a error.]

¿Qué decisión histórica crees que cambió más el resultado? Déjanos tu opinión y suscríbete a History Legion.

[CAPÍTULOS REALES]
[FUENTES CONSULTADAS]

Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.

#Historia #[HASHTAG_TEMA] #[HASHTAG_SUBTEMA]
```

## 10.5 Enlaces y llamados a la acción

- Vincular **solo** videos o playlists reales del **canal correcto**; un video privado puede no ser accesible al espectador.
- Preferir la función nativa «Video relacionado» de Shorts si está disponible, antes que depender únicamente de una URL en la descripción.
- Si se necesita una URL aún no generada, el agente puede preparar el borrador con marcador interno, pero **no debe publicarlo con `[ENLACE]`**.
- No crear enlaces de suscripción falsos ni enlaces acortados sospechosos.

## 10.6 Evitar duplicación masiva

Una descripción no debe ser un bloque genérico que apenas cambia el nombre del canal. Mantener una identidad estructural común está permitido; el cuerpo debe referirse con precisión al contenido real y a la versión publicada.

---
# 11. PALABRAS CLAVE, ETIQUETAS, HASHTAGS Y SEO DEL CANAL

## 11.1 Diferenciar cuatro capas

**Capa 1 — Keyword objetivo del video:** frase o pregunta que representa el tema principal (p. ej., «por qué sentimos que todos nos miran»). Es una herramienta interna de investigación/redacción, **no un campo separado** en YouTube Studio.

**Capa 2 — Título y descripción:** los dos campos textuales públicos principales. Deben incluir palabras y conceptos relevantes de forma natural y convincente. No sacrificar precisión o atractivo por repetir frases exactas.

**Capa 3 — Etiquetas o tags de video:** términos que se cargan en la sección avanzada; YouTube aclara que tienen **un papel mínimo** en descubrimiento salvo para errores ortográficos y variaciones del nombre.

**Capa 4 — Palabras clave del canal:** configuración general del canal, gestionada una vez y revisada periódicamente; no sustituye el SEO de las publicaciones individuales.

Los **hashtags** constituyen un elemento visible adicional (`#Palabra`); se pueden colocar en título o descripción y enlazan a resultados de hashtags.

## 11.2 Regla del proyecto: EXACTAMENTE 25 etiquetas

El paquete habitual, cuando se solicite, tendrá **25 etiquetas relevantes separadas por comas**. Esta regla es interna, **no una exigencia de YouTube**.

Una etiqueta puede tener varias palabras, p. ej. `psicologia del comportamiento`; no debe llevar `#`. Incluir de forma equilibrada:

1. Tema principal y variaciones semánticas.
2. Preguntas reales relacionadas.
3. Conceptos y subtemas explícitos del guion.
4. Sinónimos, nombres históricos o científicos correctos.
5. Errores comunes de escritura **solo cuando son habituales y útiles**.
6. Marca/nombre del canal cuando tiene relación.

Evitar etiquetas como `viral`, `millones de vistas`, nombres de competidores, famosos ajenos, tendencias inexistentes o términos médicos no presentes. No copiar el mismo bloque invariable de 25 tags en todos los temas.

## 11.3 Límite de etiquetas: 500 caracteres COMPUTADOS

La API de YouTube establece un máximo de **500 caracteres** para `snippet.tags[]`. En su cálculo:

- Las comas separadoras cuentan.
- Las etiquetas que contienen espacios se computan como si estuviesen entre comillas; esas comillas también cuentan.
- Por ello, una lista que visualmente parece tener 498 caracteres puede exceder el límite real de la API.

**Validador recomendado (Python):**

```python
def youtube_tags_length(tags: list[str]) -> int:
    # Aproximación conservadora basada en la regla documental de API:
    # comas entre etiquetas y dos comillas para las que llevan espacios.
    total = sum(len(tag) + (2 if " " in tag else 0) for tag in tags)
    return total + max(0, len(tags) - 1)


def validate_tags(tags: list[str], exact_count: int = 25):
    assert len(tags) == exact_count, f"Se requieren {exact_count} tags"
    assert all(t.strip() == t and t for t in tags)
    assert all("," not in t and "#" not in t for t in tags)
    assert len(set(t.casefold() for t in tags)) == len(tags)
    assert youtube_tags_length(tags) <= 500, "Supera 500 caracteres API"
    return youtube_tags_length(tags)
```

Es una validación interna conservadora; la API es la fuente definitiva de aceptación. Si no caben 25 etiquetas relevantes dentro del máximo técnico, **abreviar sin perder significado**, eliminar términos redundantes y regenerar la lista completa; si persiste la incompatibilidad, detener y solicitar excepción en vez de ignorar el límite.

### Ejemplo de 25 etiquetas ilustrativas de psicología

> Ejemplo de entrenamiento, NO paquete SEO de un video aprobado. El agente debe generar los 25 términos basándose en el guion real y comprobar el límite de 500 caracteres.

```text
psicologia, mente humana, comportamiento, atencion social, efecto foco, sentirte observado, todos me miran, ansiedad social, autoconciencia, sesgos cognitivos, percepcion social, temor al juicio, timidez, personalidad, pensamientos, emociones, autoestima, inseguridad, relaciones humanas, psicologia cotidiana, entender la mente, mirada ajena, psicologia en minutos, mente y emociones, conducta humana
```

## 11.4 Hashtags

Para nuestras publicaciones utilizar **tres hashtags** cuando sean apropiados: uno de categoría temática y dos del tema específico. YouTube puede mostrar junto al título hasta tres hashtags presentes en la descripción, pero no obliga a usar tres. **Evitar exceso**; YouTube indica que, si hay más de 60 hashtags, los ignorará todos en el contenido.

Reglas:

- No poner espacios dentro de un hashtag.
- No usar hashtags engañosos, de tendencias no relacionadas ni imitando hashtags de terceros.
- Preferir `#Psicologia`, `#ComportamientoHumano`, `#AnsiedadSocial` si el video trata realmente esos temas.
- No agregar `#Shorts` solo por costumbre si hay tres términos temáticos más descriptivos; usarlo únicamente si se aprueba como parte de la estrategia.
- Los hashtags cuentan dentro de los 5.000 caracteres de descripción.

## 11.5 Keywords de canal: configuración separada

Un canal puede tener una descripción de canal, nombre, handle, identidad visual, links y lista de palabras clave generales. El **máximo de 500 caracteres** que se utiliza para keywords del canal es una configuración distinta del límite de tags de un video; el agente debe validar en la interfaz/API disponible, sin confundir ambos campos.

No incluir keywords de distintos nichos solo porque varios canales pertenecen al mismo propietario. Para canales que comparten nicho de psicología puede haber un núcleo común, pero el posicionamiento temático y marca siguen siendo propios de cada canal.

## 11.6 Regla SEO de priorización

Cuando haya poco tiempo para revisar una publicación, ordenar el esfuerzo así:

**1. Veracidad/calidad del video → 2. Título → 3. Miniatura → 4. Primeras líneas de descripción → 5. Coherencia narrativa y CTA → 6. Configuración de publicación → 7. Tags/hashtags.**

Esta prioridad responde a la documentación de YouTube sobre el papel secundario de los tags; no es una «fórmula del algoritmo».

---

# 12. MINIATURAS: DISEÑO, ESPECIFICACIONES, SUBIDA Y VERIFICACIÓN

## 12.1 Regla editorial antes de la técnica

Cada miniatura debe comunicar **una sola idea visual principal** de inmediato, incluso en móvil. Complementa el título, no necesita repetirlo completo. La imagen debe ser congruente con el contenido; no prometer un hecho inexistente.

Comprobaciones visuales:

- Sujeto/elemento focal inmediatamente reconocible.
- Buen contraste entre fondo, protagonista y texto.
- Texto breve, legible al reducir tamaño, sin faltas ortográficas.
- Elementos críticos dentro de márgenes de seguridad para recortes/pantallas.
- Logo y personaje de la **cuenta de destino correcta**.
- No exagerar gestos de alegría en crisis/temas graves.
- No representar imágenes sintéticas como fotografías históricas o pruebas documentales.

## 12.2 Tamaños ACTUALIZADOS a noviembre de 2026

YouTube indica actualmente:

- **Videos largos:** resolución recomendada **3840 × 2160 píxeles**, relación **16:9**, mínimo **640 px de ancho**.
- **Shorts:** resolución recomendada **2160 × 3840 píxeles**, relación **9:16**, mínimo **640 px de alto**.
- Formatos de imagen: `JPG` o `PNG` son opciones recomendadas; la API admite `image/jpeg`, `image/png` y `application/octet-stream`.
- Límite mediante YouTube Data API `thumbnails.set`: **50 MB**.
- La ayuda de YouTube Studio también documenta hasta **50 MB en escritorio** para miniaturas de videos y Shorts. Verificar las limitaciones específicas de dispositivo/cuenta antes de automatizar.

**Política de producción interna recomendada:** diseñar en la resolución alta indicada, pero conservar una versión compatible comprimida si la integración o el dispositivo impone límites menores. No ampliar artificialmente una imagen de baja calidad y afirmar que se volvió nítida.

## 12.3 Miniaturas personalizadas de Shorts: cambio crítico

**Actualización oficial del 3 de noviembre de 2026:** YouTube Studio en computadora y `thumbnails.set` de la API permiten establecer miniaturas personalizadas para Shorts. **Es incorrecto programar hoy un agente bajo la vieja regla de que los Shorts nunca aceptan miniaturas externas.**

Por API, se debe esperar a que el Short haya terminado de procesarse y su estado sea `processingDetails.processingStatus == "succeeded"`. Si se llama antes, YouTube advierte que la miniatura **puede no aplicarse**. Tras la llamada, confirmar que el resultado visible corresponde a la imagen aprobada; puede haber demora en propagación.

## 12.4 Estilos por canal

**Psicología:** collage vintage, papel, ilustración editorial, figuras humanas simbólicas, sepia/terracota/azul petróleo. Mantener personajes y lenguaje visual aprobados. Evitar miniatura tecnofuturista genérica si rompe la marca.

**Curiosismo:** protagonista Stickman coherente, sombrero/gafas/bufanda/brújula/maletín. En peligros o supervivencia: gesto serio, mirada atenta, acción lógica relacionada con el peligro.

**History Legion:** usar el manual visual del canal, no asumir estética de Curiosismo. Titulares y mapas históricamente correctos.

## 12.5 Miniatura definitiva y alternativas

La ficha maestra puede conservar varias alternativas A/B, pero la carga inicial utiliza solamente `thumbnail_selected_approved`. Una miniatura nueva no sustituye la seleccionada sin decisión editorial o resultado de prueba autorizada.

YouTube Studio permite hacer pruebas A/B de **hasta 3 combinaciones de títulos y/o miniaturas** para videos aptos, en escritorio, con funciones avanzadas; hay restricciones para Shorts, privados, Estrenos y contenido infantil. Los cambios manuales durante un test pueden interrumpirlo. La gestión de esas pruebas requiere confirmar disponibilidad real en el canal.

## 12.6 Nombres de los archivos de miniatura

Deben ser descriptivos, por ejemplo:

```text
psicologia-de-quienes-no-salen-de-casa-psicologia-en-minutos-miniatura-largo.png
como-colombia-perdio-panama-history-legion-miniatura-largo.png
apagon-mundial-72-horas-curiosismo-miniatura-short.png
```

No hay prueba oficial de que el nombre del archivo PNG mejore el posicionamiento por sí mismo. **El peso SEO está en la promesa visual y su respuesta en audiencia, no en el slug local.**

## 12.7 Validación de miniatura antes y después de cargar

Antes:

- Dimensiones correctas, relación acorde al formato y tipo MIME real.
- Imagen legible, sin bordes cortados, sin texto falso, sin rostros de terceros usados engañosamente.
- El hash coincide con miniatura seleccionada.
- Tamaño dentro de límites actuales del canal/interfaz/API.

Después:

- Verificar éxito de `thumbnails.set` o guardado en Studio.
- Comprobar visualmente preview o recursos devueltos.
- Consultar de nuevo el video si hay retraso.
- Nunca marcar `THUMBNAIL_VERIFIED` solo porque la API devolvió un HTTP exitoso: comprobar presencia efectiva cuando sea posible.
- Si falla y se acerca una publicación programada, **no hacer público sin la miniatura acordada** salvo permiso explícito de contingencia.

---

# 13. AJUSTES DE PUBLICACIÓN Y DECISIONES EDITORIALES POR CAMPO

## 13.1 Canal / credenciales

**Obligatorio:** consultar canal autenticado y comparar su `channel_id` con `target_channel_id`. No confiar en el nombre o avatar visible, porque pueden existir nombres parecidos. Un canal incorrecto supone bloqueo total de la operación.

## 13.2 Título

Introducir exactamente el aprobado, hasta 100 caracteres. Cuando se edite posteriormente, actualizar ficha y guardar versión anterior. No reformular en la interfaz por preferencias del agente.

## 13.3 Descripción

Cargar texto final hasta 5.000 caracteres. Conservar saltos de línea, tildes, signos y enlaces aprobados. Sustituir únicamente variables con valores reales que el sistema haya verificado, p. ej. URL ya publicada, no placeholders.

## 13.4 Miniatura

Largo: archivo 16:9 aprobado. Short: archivo 9:16 aprobado, usando capacidad disponible y esperando procesamiento total por API. No sustituir por un frame aleatorio salvo autorización.

## 13.5 Lista de reproducción

Añadir a la playlist específica y vigente del mismo canal, cuando esté aprobada. La asignación debe basarse en `playlist_id`, no en una coincidencia textual ambigua. Si la playlist no existe, no crear una pública sin permiso. Evitar duplicar el mismo video en la misma playlist.

## 13.6 Audiencia: «Creado para niños»

El propietario debe indicar si el video está dirigido a niños. Para nuestros canales documentales/psicológicos/curiosidades generales, la configuración editorial prevista suele ser **«No, no está creado para niños»**, pero **se revisa caso por caso**; no depende de si hay dibujos, animación o Stickman. Si se crea un contenido expresamente dirigido a menores, seleccionar la opción correcta.

API: `status.selfDeclaredMadeForKids: false` cuando el análisis confirme audiencia general. No confundir `false` con «prohibido para menores»; son decisiones distintas.

## 13.7 Restricción de edad

Si aparece violencia gráfica, temáticas sensibles u otros motivos que requieren restricción, revisar política y marcarla. No inventar el ajuste ni ocultarlo para ganar alcance. Registrar `age_restriction_review` aunque la decisión resulte «No».

## 13.8 IA generativa y contenido sintético/alterado

La obligación actual de declarar uso de IA se centra en **contenido realista o significativamente alterado que pudiera confundirse con hechos/personas/sucesos reales**, incluyendo recreaciones realistas que no ocurrieron, alteraciones de escenas reales o personas aparentando decir cosas que no dijeron. YouTube también contempla música de IA como foco principal.

**No toda utilización de IA requiere activar la declaración:** guiones generados con IA, miniaturas diseñadas con IA, caricaturas abiertamente animadas o correcciones menores no implican automáticamente la obligación. La decisión debe basarse en **lo que ve/oye el público**, no solo en la herramienta usada.

Ejemplos operativos:

- Stickman 2D explicando un apagón claramente hipotético, sin escenas realistas confundibles con noticiario: generalmente `containsSyntheticMedia: false`, tras revisión.
- Recreación fotorrealista de un desastre no sucedido que parece cobertura real: `containsSyntheticMedia: true`; también aclarar contexto editorial cuando corresponda.
- Imágenes de archivo histórico que son en realidad recreación hiperrealista: evaluar declaración y añadir aviso para evitar confusión.
- Narración con voz sintética genérica: por sí sola no equivale necesariamente a escena realista manipulada, pero evaluar casos concretos de suplantación/imitación de personas.

API: `status.containsSyntheticMedia` permite consignar la decisión. En Studio: campo «Uso de IA»/contenido alterado, según versión de la interfaz. **Nunca marcar automáticamente «No» solo porque el agente produjo el video.**

## 13.9 Promociones pagadas / productos colocados

Si un video contiene patrocinio, emplazamiento de producto, endorsement o relación comercial que deba declararse, configurar «promoción pagada» de forma veraz, además de cualquier divulgación adicional requerida por normativa publicitaria.

**Cambio de API de noviembre de 2026:** la propiedad `paidProductPlacementDetails.hasPaidProductPlacement` **ya no debe tratarse como `false` implícito**. El agente debe enviar o verificar explícitamente `true` o `false` según la evidencia editorial; no dejarla indeterminada.

## 13.10 Capítulos

Solo crear capítulos a partir de **tiempos reales del video final exportado**, no de marcas aproximadas de guion. Reglas documentadas de capítulos manuales:

1. Primer capítulo comienza en `00:00`.
2. Al menos tres marcas temporales en orden ascendente.
3. Duración mínima de cada capítulo: diez segundos.
4. Nombre breve, descriptivo y coherente con el punto real.
5. Si se altera duración, ritmo o corte del video, volver a medir.

Ejemplo de FORMATO (no tiempos de video real):

```text
00:00 El comienzo
01:24 Los antecedentes
04:52 La decisión decisiva
09:36 Las consecuencias
```

Si no existen tiempos verificados, omitir capítulos manuales. Se puede permitir la opción automática de Studio si es apropiada y está habilitada; no afirmar que siempre generará capítulos.

## 13.11 Idioma de audio, subtítulos y certificación

- `metadata_language: es` para título y descripción en español.
- En Studio, indicar idioma original de narración **español** cuando efectivamente sea español.
- Subir `.srt` sincronizado y revisar acentos, signos, términos científicos, topónimos y nombres propios.
- Las traducciones a otros idiomas solo se incorporan si fueron aprobadas/revisadas.
- La certificación de subtítulos aplica según el ámbito real del contenido; no declarar certificaciones regulatorias que no correspondan.

## 13.12 Fecha/lugar de grabación

No completar localización con Miami, Medellín, Panamá, Colombia o cualquier lugar solo para intentar atraer audiencia. Si es una simulación hecha íntegramente con IA y no se filmó en un sitio real, dejar sin localización de filmación. Las fechas históricas **no son** la fecha de grabación.

## 13.13 Licencia y distribución

Usar en general **Licencia estándar de YouTube**. Marcar Creative Commons solo si el creador posee todos los derechos necesarios y ha aprobado expresamente esa licencia. Permitir la inserción (embed) salvo razón válida para desactivarla. No desactivar estadísticas o comentarios sin decisión específica.

## 13.14 Remix y reutilización por otros usuarios

Gestionar la preferencia de remixes según derechos de música e imágenes y autorización por canal. No habilitar el uso de materiales de terceros más allá de sus licencias. La disponibilidad del control depende del formato/cuenta/interfaz.

## 13.15 Comentarios y valoraciones

Preferencia editorial propuesta: comentarios habilitados, moderación contra spam/abusos, valoraciones visibles salvo motivo documentado. No comprar interacciones, no generar comentarios falsos con cuentas controladas ni automatizar respuestas que finjan espectadores independientes.

La creación de comentario propio de bienvenida puede prepararse para aprobación. **Fijar un comentario** puede requerir interacción en Studio: no asumir soporte en la API pública sin comprobarlo.

## 13.16 Notificaciones a suscriptores

Por defecto, YouTube contempla notificar a suscriptores en carga, pero el agente debe respetar estrategia de cadencia. En API `videos.insert`, el parámetro `notifySubscribers` está documentado. Evitar lanzar múltiples avisos a la vez por publicaciones en masa si el usuario indicó una pauta diferente.

## 13.17 Pantallas finales y tarjetas

- Para videos elegibles de **25 s o más**, pueden agregarse pantallas finales en los últimos **5–20 s**; enlazar contenido relevante del mismo canal o suscripción, según disponibilidad.
- Las tarjetas pueden enlazar otros contenidos pertinentes.
- Las pantallas finales y ciertas opciones editoriales **no están expuestas de forma equivalente en YouTube Data API v3**. Si son obligatorias, crear tarea `MANUAL_STUDIO_ACTION_REQUIRED` o automatización de navegador debidamente autorizada, y **verificarla**.
- La edición del video debe reservar un espacio visual apropiado para la pantalla final si se planificó.

## 13.18 Video relacionado en Shorts

En el flujo de Shorts, incluir **Video relacionado** cuando:

- El Short realmente pertenece o complementa a un video largo.
- El video largo ya existe en **el mismo canal**.
- El largo está **público u oculto (unlisted)**, no privado.
- La función está habilitada en el canal (puede requerir funciones avanzadas).
- El contenido cumple las políticas y la asociación fue aprobada.

Si el largo aún no se publicó, **no inventar un ID ni vincular otro video**; programar la asociación posterior a su disponibilidad real. Una URL textual en la descripción **no es** lo mismo que configurar el campo «Video relacionado» del reproductor de Shorts.

## 13.19 Monetización y anuncios

**Solo si el canal pertenece y está habilitado en el Programa para Partners de YouTube**:

- Revisar elegibilidad del video.
- Configurar anuncios y autocertificación con base en el contenido real.
- Revisar restricciones de música, copyright, temática sensible y contenidos reutilizados.
- Para videos monetizados de **8 minutos o más**, YouTube permite espacios mid-roll; preferir pausas naturales y evitar interrupciones que perjudiquen la experiencia. La inserción de un espacio no garantiza que YouTube muestre un anuncio.
- Shorts siguen su propio esquema de monetización; no prometer RPM ni ingresos específicos.
- Si hay advertencia de idoneidad, escalamiento editorial antes de publicar, según el riesgo.
- Nunca asumir «monetización activada» solo porque el canal tiene Ads/AdSense.

## 13.20 Visibilidad: privado, oculto, público, programado

- `private`: video visible para el propietario y personas autorizadas, no para todo el público; **estado recomendado durante preparación**.
- `unlisted`/«oculto»: accesible para quien tenga el enlace, aunque no aparezca normalmente en resultados; no es lo mismo que privado.
- `public`: contenido publicado al público. **No usar como estado inicial de cargas automáticas sin autorización**.
- `scheduled`: en API se representa mediante video privado con `status.publishAt` válido; se hace público en la fecha/hora autorizada.

Al publicar mediante API, **debe enviarse explícitamente** `status.privacyStatus`. No confiar en defaults, porque las cargas API pueden quedar públicas si no se especifica y las reglas han cambiado.

## 13.21 Fechas, horario y zona horaria

La programación debe utilizar un instante preciso:

```yaml
publish_local: "2026-12-03 18:30:00"
publish_timezone: "America/Bogota"
publish_at_utc: "2026-12-03T23:30:00Z"
```

**Lo anterior es exclusivamente un ejemplo técnico, NO un horario aprobado.** Calcular automáticamente diferencias de hora estacional (especialmente `America/New_York`), guardar UTC y zona original, comprobar que la fecha es futura y verificar la misma hora en Studio después de programar.

No publicar de inmediato porque `publishAt` cayó en el pasado: Google documenta que eso puede hacer público el contenido inmediatamente.

No inventar una «hora viral universal». YouTube afirma que la hora de publicación no es conocida por determinar el éxito a largo plazo, aunque la actividad de la audiencia puede importar para las primeras visitas y eventos en vivo. Usar datos específicos de Analytics del canal cuando estén disponibles.

---

# 14. ORIGINALIDAD, COPYRIGHT, IA, TRANSPARENCIA Y MONETIZACIÓN

## 14.1 Principio de originalidad

Faceless y producción con IA **no equivalen** automáticamente a contenido no monetizable. Lo que importa incluye originalidad, valor auténtico, selección narrativa, tratamiento y cumplimiento. YouTube sanciona o puede excluir de monetización material repetitivo, masivo, genérico, engañoso o reutilizado sin aportación sustantiva.

**No existe una regla segura de «cambiar unas palabras y así evitar copyright».** Cambios sutiles de redacción, miniatura, voz o idioma no garantizan derechos ni aprobación de monetización. Una referencia viral puede inspirar **tema, duración aproximada, estilo narrativo, estructura general**, pero la pieza nueva necesita elaboración propia, comprobación de datos, imágenes legalmente utilizables y guion original.

## 14.2 Auditoría obligatoria de fuentes y derechos

Preguntas que el agente debe resolver:

1. ¿Hay música comercial u otra pista con derechos? ¿Existe licencia compatible con el uso previsto?
2. ¿El footage, la foto, la gráfica, el mapa o el audio proceden de terceros?
3. ¿La licencia permite publicación pública, monetización, transformación y uso comercial?
4. ¿Los recursos requieren atribución? Si sí, colocar crédito correcto.
5. ¿Se usan nombres, apariencia o voz de figuras reales con suplantación engañosa?
6. ¿Las afirmaciones históricas/científicas provienen de fuentes verificables?
7. ¿Se reutilizó un video entero o fragmentos ajenos de modo insuficientemente transformativo?
8. ¿Se parece demasiado a otros videos propios ya publicados?
9. ¿La publicación podría inducir a error sobre un acontecimiento noticioso actual?
10. ¿Hay patrocinio o afiliación que deba declararse?

## 14.3 Riesgos específicos

- **Short de 1–3 minutos:** YouTube indica que un reclamo de copyright activo de cualquier tipo en Shorts de más de 1 minuto puede provocar bloqueo mundial. El protocolo interno de Shorts de ≤60 s reduce ese escenario, pero **no elimina las normas generales de derechos**.
- **Historia:** no presentar imágenes inventadas por IA como fotografía documental real de un evento histórico; cuidado con símbolos violentos y fuentes sesgadas.
- **Psicología:** no hacer diagnóstico ni prometer cura; evitar manipulación emocional desproporcionada.
- **Curiosismo:** los escenarios hipotéticos deben quedar señalados como tales, sobre todo si afectan seguridad pública, desastres o noticias.
- **IA:** declarar correctamente escenas realistas generadas o alteradas.

## 14.4 Bloqueos obligatorios

`HOLD_COPYRIGHT` si falta licencia material.  
`HOLD_REUSED_CONTENT` si la adaptación es demasiado similar.  
`HOLD_MISLEADING_METADATA` si título/miniatura contradicen el material real.  
`HOLD_FACT_CHECK` si un hecho central no tiene verificación.  
`HOLD_AI_DISCLOSURE` si está indeterminado si la escena realista requiere aviso.  
`HOLD_SPONSORSHIP` si la promoción pagada no está resuelta.  
`HOLD_CHANNEL_ID` si el canal no está confirmado.  
`HOLD_APPROVAL` si falta aprobación.

Ningún bloqueo se resuelve con un «retry» ciego.

---

# 15. PROCEDIMIENTO PASO A PASO EN YOUTUBE STUDIO (NAVEGADOR)

Este flujo aplica cuando el agente tiene acceso autorizado al navegador y puede interactuar con la sesión de Studio. Los nombres de botones pueden variar por idioma y fecha; **verificar el texto real de la interfaz**, no simular clics en controles inexistentes.

## Etapa 0 — Preparación

1. Abrir el `manifest.yaml` aprobado.
2. Verificar los archivos en disco: video final y miniatura correctos, hashes, nombres y formato.
3. Confirmar que el `channel_id` configurado sea el de destino.
4. Confirmar `upload_permission=true`. Si es falso, detenerse sin subir.
5. Confirmar que existen todos los campos obligatorios y no quedan placeholders.

## Etapa 1 — Acceso

1. Entrar a `https://studio.youtube.com/`.
2. Identificar el canal activo y confirmar su identidad real. Si el navegador está en otra cuenta, **no seguir** hasta cambiar al canal autorizado.
3. Confirmar que no hay sesión vencida, bloqueo de seguridad, captcha o solicitud de verificación. No evadir controles ni pedir contraseñas por texto plano.
4. Verificar acceso a subida y miniaturas; si funciones están inhabilitadas, documentarlo.

## Etapa 2 — Carga del archivo

1. Seleccionar **Crear → Subir videos**.
2. Seleccionar el `.mp4` definitivo aprobado.
3. Esperar a que empiece la carga y obtener un identificador/URL del video cuando esté disponible.
4. Guardar ese identificador inmediatamente en el ledger para evitar duplicados.
5. Si aparece un error de tamaño/duración/códec, no transcodificar o recortar una versión aprobada sin registrar nuevo activo y validar permiso.

## Etapa 3 — Detalles

1. Colocar **título exacto**.
2. Colocar **descripción exacta** con saltos y hashtags.
3. Cargar **miniatura aprobada** (si la interfaz permite y según procesamiento requerido para Shorts).
4. Elegir playlist autorizada.
5. Configurar audiencia `made_for_kids` según manifest.
6. Configurar restricción de edad cuando corresponda.
7. Abrir «Mostrar más»/opciones avanzadas.
8. Configurar explícitamente promociones pagadas si aplica.
9. Configurar uso de IA sintética/alterada basándose en el contenido.
10. Configurar idioma original, idioma de metadatos, subtítulos/certificaciones pertinentes.
11. Colocar **25 tags** si esa cantidad fue aprobada y dentro de límites.
12. Elegir categoría, normalmente **Educación**, y sus subopciones solo si tienen sentido.
13. Ajustar capítulos automáticos/manuales conforme a política.
14. Ajustar licencia, permiso de inserción, remix, comentarios y notificaciones según manifiesto.
15. No inventar fecha ni ubicación de grabación.

## Etapa 4 — Elementos del video

1. Subir pista de subtítulos si existe.
2. Revisar que idioma y sincronización estén correctos.
3. En videos largos elegibles: agregar pantallas finales y tarjetas aprobadas, si la función está disponible.
4. Si es Short: configurar Video relacionado **solo con video existente y apto**, según funciones habilitadas.
5. Si un elemento solicitado no puede añadirse, anotarlo como `MANUAL_STUDIO_ACTION_REQUIRED`; no marcarlo como hecho.

## Etapa 5 — Comprobaciones de YouTube

1. Consultar panel de **Checks/Comprobaciones** de copyright y, cuando corresponda, idoneidad publicitaria.
2. No confundir «sin reclamos detectados ahora» con garantía de ausencia futura.
3. Esperar la verificación necesaria antes de hacer público cuando lo requiera la política operativa.
4. Si surge reclamo, bloqueo, restricción o incumplimiento, guardar evidencia y pasar a `HOLD_*` adecuado.
5. Confirmar que el procesamiento del video alcanzó la calidad prevista (SD/HD/4K) o registrar degradación si hay autorización para continuar.

## Etapa 6 — Visibilidad

1. Si solo existe permiso de carga: guardar **Privado**.
2. Si existe permiso para programar: elegir **Programar**, fecha/hora/zona aprobadas y confirmar.
3. Si existe permiso para publicar ahora: elegir **Público** solo tras superar todos los controles.
4. Antes del clic definitivo de «Guardar»/«Publicar»/«Programar», comparar en pantalla el estado seleccionado contra el manifiesto.
5. Guardar y **releer** el estado de visibilidad en Studio, no confiar únicamente en la confirmación visual instantánea.

## Etapa 7 — Auditoría posterior

1. Abrir la ficha del video ya cargado en **Contenido**.
2. Comprobar título, descripción, tags, playlist, audiencia, miniatura, idioma y visibilidad.
3. Si es Short, comprobar miniatura y formato de Short.
4. Verificar URL definitiva `https://www.youtube.com/watch?v=VIDEO_ID` o enlace de Short obtenido del ID real, sin inventarlo.
5. Guardar captura/respuesta del estado y la hora de publicación real o programada.
6. Actualizar ficha maestra y avisar al propietario del resultado.

---

# 16. PROCEDIMIENTO TÉCNICO CON YOUTUBE DATA API V3

## 16.1 Cuándo usar la API

Para un agente Cloud, la API oficial es la vía preferida cuando las acciones requeridas están expuestas y el sistema cuenta con OAuth autorizado. Permite cargas recuperables, metadatos, miniaturas, subtítulos y playlists, con verificación programática.

No asumir que la API expone **todas** las funciones de Studio: pantallas finales, tarjetas, pruebas A/B, campo de «Video relacionado» de Shorts, algunas opciones de monetización y determinadas configuraciones visuales pueden requerir Studio, una integración adicional o revisión humana.

## 16.2 Autorización OAuth 2.0

1. Crear un proyecto de Google Cloud autorizado.
2. Habilitar **YouTube Data API v3**.
3. Configurar pantalla de consentimiento OAuth, cliente y scopes mínimos adecuados.
4. El propietario autoriza acceso a cada canal con el flujo correcto.
5. Guardar tokens de refresco en **Secret Manager/bóveda**, cifrados, con acceso mínimo y sin logs.
6. Nunca usar contraseñas de Google en el archivo `.md`, `manifest.yaml`, commits, prompts, mensajes o capturas.
7. Resolver necesidades de autorización adicional antes de operar.
8. Verificar identidad del canal tras obtener token: usar `channels.list(part=snippet, mine=true)` y comparar ID esperado; si la cuenta maneja varios canales, resolver explícitamente la relación de cuenta/canal.
9. Asegurar revocación, rotación de credenciales y monitoreo de errores de autenticación.

Scopes frecuentes:

- `https://www.googleapis.com/auth/youtube.upload`: subida de video y miniaturas.
- `https://www.googleapis.com/auth/youtube`: operaciones de gestión más amplias, según necesidad.
- `https://www.googleapis.com/auth/youtube.force-ssl`: algunas operaciones de subtítulos/comentarios requieren permiso de edición más amplio.

**Aplicar mínimo privilegio**; pedir el alcance más restringido que soporte realmente la operación, y nunca afirmar que un scope sirve para todo sin comprobar la documentación del método.

## 16.3 Acción A — Subir video: `videos.insert`

Endpoint documentado:

```text
POST https://www.googleapis.com/upload/youtube/v3/videos
```

Enviar media mediante subida **resumable** cuando la librería lo soporte; mejora recuperación ante interrupciones. Parámetro `part` contiene las partes que se envían, p. ej. `snippet,status,paidProductPlacementDetails` cuando el API/cliente las admitan y estén autorizadas.

Propiedades habituales:

```json
{
  "snippet": {
    "title": "TÍTULO_APROBADO",
    "description": "DESCRIPCIÓN_APROBADA",
    "tags": ["etiqueta 1", "etiqueta 2"],
    "categoryId": "27",
    "defaultLanguage": "es"
  },
  "status": {
    "privacyStatus": "private",
    "selfDeclaredMadeForKids": false,
    "containsSyntheticMedia": false,
    "embeddable": true,
    "license": "youtube"
  },
  "paidProductPlacementDetails": {
    "hasPaidProductPlacement": false
  }
}
```

**Esqueleto ilustrativo, no payload listo para publicar**: cada valor debe derivarse del manifiesto y análisis de ese video. No enviar `containsSyntheticMedia=false` o `hasPaidProductPlacement=false` automáticamente si la evidencia indica lo contrario. Usar una categoría validada para el mercado/cliente.

### Cambios verificables de la API en 2026

- A partir del **2 de noviembre de 2026**, la documentación indica que los videos subidos por proyectos API no verificados **ya no están forzados automáticamente al modo privado** por la restricción histórica de 2020. Por seguridad el agente debe **enviar `privacyStatus: private` intencionalmente** hasta tener permiso.
- La documentación actual de `videos.insert` describe un **cupo de 100 llamadas de carga por día** y costo de **1 unidad en el bucket de cargas de video**. Esto **no** elimina los otros límites del proyecto/canal ni las cuotas de otras operaciones; consultar datos actuales de la consola y política aplicable.
- Desde noviembre de 2026, la declaración de emplazamiento pagado exige ser explícita cuando se quiera declarar ausencia de promoción pagada.

## 16.4 Acción B — Consultar video y procesamiento

Una vez `videos.insert` retorna `id`, guardar ese `video_id` **antes de cualquier retry**. Consultar con `videos.list` partes necesarias, por ejemplo `snippet,status,contentDetails,processingDetails,paidProductPlacementDetails` cuando estén disponibles para el propietario autenticado.

Estados conceptuales:

- `processing`: no está listo, mantener espera/control.
- `succeeded`: procesamiento completado; en Shorts habilita carga confiable de miniatura por API.
- `failed`/`terminated`: detener y escalar; registrar el motivo.

No confundir `HTTP 200 insert` con `video processed`, `publicado`, `miniatura aplicada` o `sin restricciones`.

## 16.5 Acción C — Cargar miniatura: `thumbnails.set`

```text
POST https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=VIDEO_ID
```

- Archivo PNG o JPEG aprobado, límite API **50 MB**.
- Si es Short, esperar `processingDetails.processingStatus == succeeded` **antes** del envío.
- Verificar respuesta y comprobar miniatura en la interfaz o metadatos consultables.
- Límite/cuota de miniaturas puede variar; un `quotaExceeded` no se resuelve repitiendo infinitamente.
- Respetar restricciones de verificación de cuenta y política de miniaturas.

## 16.6 Acción D — Insertar subtítulos: `captions.insert`

La API dispone de carga de pistas de subtítulos. Deben definirse `snippet.videoId`, `snippet.language` y `snippet.name`, además de media; usar scope que permita edición. La documentación actual indica un costo de **400 unidades** para este método. Comprobar que el SRT sea aceptado en el flujo elegido y que la pista quede disponible.

Si solo existen subtítulos automáticos, comprobar nombres, fechas y errores críticos antes de afirmar que están revisados. **No crear un SRT con el texto del guion sin sincronizarlo con el video final.**

## 16.7 Acción E — Añadir a playlist: `playlistItems.insert`

```text
POST https://www.googleapis.com/youtube/v3/playlistItems
```

En la solicitud indicar `snippet.playlistId` y `snippet.resourceId` con `kind: "youtube#video"`, `videoId` real. Comprobar que la playlist pertenece al canal correcto y que no existe ya una entrada idéntica.

## 16.8 Acción F — Actualizar: `videos.update`

Se usa para editar metadatos/estado de videos existentes. **Atención: la API sustituye valores de partes editables incluidas en `part`.** Si se actualiza `snippet`, hay que enviar los campos obligatorios y preservar los datos que se desean conservar. Si se actualiza `status`, pueden cambiar privacidad y programación.

Procedimiento seguro:

1. Obtener el video actual (`videos.list`).
2. Generar una copia completa y consistente de la parte editable relevante.
3. Aplicar únicamente las modificaciones aprobadas.
4. Validar límites y coherencia.
5. Realizar `videos.update` con `part` mínimo.
6. Reconsultar y comparar.
7. Conservar snapshot anterior para auditoría.

**Advertencia especial:** `status.publishAt` solo puede establecerse para un video privado y que **nunca se haya publicado**. Si se establece un tiempo pasado, YouTube puede hacerlo público inmediatamente. Nunca asumir que reprogramar es seguro sin verificar ambas condiciones.

## 16.9 Estructura de publicación programada

La operación requiere, conceptualmente:

```json
{
  "status": {
    "privacyStatus": "private",
    "publishAt": "2026-12-03T23:30:00Z"
  }
}
```

**Ejemplo técnico de fecha, no una instrucción de publicación real.** En una operación `videos.update`, conservar y enviar los demás valores de `status` que corresponda para evitar sustituciones no deseadas.

## 16.10 Controles sin equivalencia garantizada en la API pública

| Función | Recomendación |
|---|---|
| Pantallas finales | Studio/Editor con permiso, o tarea manual documentada |
| Tarjetas interactivas | Studio/Editor con permiso |
| Video relacionado de Short | Comprobar interfaz Studio y habilitación; no inventar endpoint |
| A/B de título/miniatura | Studio escritorio en videos elegibles |
| Fijar comentario | Studio y verificación explícita de función |
| Algunos controles de anuncios | Studio/YPP según cuenta y permisos |
| Algunas restricciones y checks | Consultar Studio e informes disponibles; no suponer acceso API universal |

## 16.11 Limitaciones operativas y rendimiento

- Implementar reintentos con **backoff exponencial** ante fallas transitorias de red/HTTP 5xx.
- Respetar `Retry-After` y cuotas.
- Nunca reintentar `videos.insert` a ciegas si el resultado de una carga es ambiguo: puede generar duplicados.
- Registrar `video_id`, estado de sesión de subida y fingerprint del contenido.
- Los límites diarios por canal y permisos de funciones se aplican además de la cuota API; detectar errores y detener.
- No burlarse de límites con cuentas alternas, automatización de clics o identidades falsas.

---
# 17. MÁQUINA DE ESTADOS, AUTORIZACIONES, REINTENTOS Y SEGURIDAD

## 17.1 Estados obligatorios de cada publicación

| Estado interno | Significado | Siguiente paso permitido |
|---|---|---|
| `DRAFT_ASSETS` | Falta contenido o calidad | Seguir producción aprobada |
| `EDITORIAL_REVIEW` | Tema/guion/títulos no aprobados | Esperar aprobación |
| `ASSETS_REVIEW` | Archivo o miniatura pendientes | Corregir y volver a aprobar |
| `SEO_REVIEW` | Metadatos por aprobar | Esperar aprobación |
| `READY_FOR_UPLOAD` | Paquete completo, permiso de subida | Validación final |
| `PREFLIGHT_FAILED` | Error técnico del archivo | Bloquear carga |
| `COMPLIANCE_HOLD` | Derechos/IA/contradicción en revisión | Detener y escalar |
| `UPLOADING_PRIVATE` | Carga autorizada en proceso | Continuar sesión recuperable |
| `UPLOAD_UNCERTAIN` | Conexión falló, podría existir video | Reconciliar, NO cargar de nuevo |
| `UPLOADED_PRIVATE` | Existe video ID, no público | Esperar procesamiento |
| `PROCESSING` | YouTube transcodificando | Consultar con límites de espera/reintentos |
| `POSTUPLOAD_SETUP` | Aplicando miniatura, tags, playlist, captions | Verificar cada acción |
| `NEEDS_STUDIO_ACTION` | Función no expuesta o inaccesible en API | Acción manual autorizada o pausa |
| `PUBLISH_REVIEW` | Todo preparado; falta autorización final | Esperar permiso de publicación |
| `SCHEDULED` | Programación confirmada | Verificar horario y vigilancia |
| `PUBLISHED` | Video visible al público confirmado | Auditoría y reporte |
| `POSTPUBLISH_ISSUE` | Fallo después de publicación | Escalar y resolver sin borrar a ciegas |
| `COMPLETE` | Ficha guardada, evidencias archivadas | Seguimiento autorizado |
| `CANCELED` | Usuario canceló video | No seguir automatización |

No usar un único flag `uploaded=true` para representar `scheduled` o `published`.

## 17.2 Condiciones formales de lanzamiento

Una publicación pública o programada está permitida solo si se cumplen todas:

```text
CAN_PUBLISH =
  channel_confirmed
  AND content_version_matches_approval
  AND video_asset_approved
  AND thumbnail_approved_or_explicitly_waived
  AND seo_approved
  AND copyright_review_passed
  AND synthetic_media_review_passed
  AND sponsorship_review_passed
  AND audience_review_passed
  AND technical_preflight_passed
  AND youtube_upload_successful
  AND video_processing_acceptable
  AND thumbnail_verified_or_explicitly_waived
  AND required_studio_actions_completed_or_explicitly_waived
  AND publish_approval_valid_for_this_channel_and_version
  AND no_active_blockers
```

Para programar también requerir `publish_at` futuro y exacto; para publicar en el momento, permiso específico `publish_now`.

## 17.3 Idempotencia: nunca duplicar un video accidentalmente

Identificador recomendado de ejecución:

```text
publish_key = target_channel_id + ":" + content_id + ":" + asset_version
```

Antes de subir:

- Buscar en `publication_ledger` si ya existe `video_id` para la clave.
- Si existe, **continuar la configuración** de ese video, no cargar otro.
- Si ocurrió un timeout de `videos.insert`, consultar el estado de la sesión resumable/registro de carga y reconciliar en Studio. No asumir que la carga falló.
- Deshabilitar cargas concurrentes del mismo `publish_key` mediante bloqueo/lock temporal.
- Guardar URL/ID tan pronto como el servidor responda.

## 17.4 Reintentos y errores

Clasificar:

- **Transitorio:** cortes de red, HTTP 500/502/503/504, rate limit temporal → reintento limitado, backoff con jitter, respeto a cuotas.
- **Autenticación:** HTTP 401 o token vencido → renovar token por flujo seguro; si persiste, solicitar autorización.
- **Permiso:** HTTP 403 por función/rol → no eludir; registrar bloqueo.
- **Validación:** HTTP 400 por título, miniatura, tags u otros campos → corregir manifiesto sin cambiar decisiones editoriales sustanciales; reaprobar si corresponde.
- **Copyright/contenido:** reclamo, strike, política → bloqueo humano, no reintentar.
- **Estado ambiguo:** upload completado pero sin respuesta → reconciliar ID para evitar duplicados.
- **Cuota diaria:** detener hasta recuperar disponibilidad legítima; no «forzar» operaciones.

Configurar `max_attempts`, `max_wait_minutes` y `retry_backoff` por operación; no usar bucles infinitos.

## 17.5 Seguridad de cuentas y credenciales

- No compartir passwords ni códigos 2FA con modelos, logs, correos o documentos de proyecto.
- Usar OAuth, delegaciones autorizadas o navegador conectado por el propietario; secretos cifrados.
- Limitar `service_account` a lo que permite realmente la API (no asumir que una service account sustituye OAuth de un canal común).
- Los permisos para producir **no** implican permiso para borrar, publicar o modificar historial.
- Exigir confirmación fuerte para acciones destructivas: eliminar videos, borrar playlists, cambiar nombre/canal, revocar usuarios, modificar monetización global.
- Almacenar logs sin tokens, cookies, datos privados, contraseñas, URLs secretas de autenticación ni información de espectadores.
- Registrar quién autorizó, qué archivo se subió, dónde, cuándo, con qué resultado.

## 17.6 Política de fallo seguro

Ante incertidumbre sobre **canal, permiso, copyright, estado público, horario, thumbnail, contenido IA realista o paquete final aprobado**, mantener en `private`/`hold` y escalar. Es preferible una publicación demorada que un video equivocado o no autorizado hecho público.

---

# 18. VALIDACIONES AUTOMÁTICAS OBLIGATORIAS

## 18.1 Checklist A — Identidad y aprobación

- [ ] Se identifica `content_id` único.
- [ ] Existe `target_channel_id` exacto y está habilitado.
- [ ] La autorización OAuth corresponde al canal objetivo.
- [ ] La ficha maestra es la versión más reciente y vigente.
- [ ] Se respetó la etapa editorial ya aprobada; no se reinició ni saltó una etapa sin permiso.
- [ ] Existe aprobación de título definitivo.
- [ ] Existe aprobación de descripción definitiva.
- [ ] Existe aprobación de miniatura definitiva, o excepción explícita.
- [ ] Existe aprobación de exportación final del MP4.
- [ ] Si es adaptación multiconta, existe revisión de diferenciación sustancial.
- [ ] Hay permiso para **subir**.
- [ ] Si se publicará/programará, hay permiso específico de **publicación**.

## 18.2 Checklist B — Archivo audiovisual

- [ ] Video existe, se puede leer y su hash coincide.
- [ ] Extensión/MIME coinciden con el archivo real.
- [ ] Duración coincide con formato y brief aprobado.
- [ ] Largo: relación 16:9 salvo especificación distinta.
- [ ] Short: relación vertical/cuadrada apta y máximo interno aprobado.
- [ ] Códec/fps/resolución/audio comprobados.
- [ ] Voz en el idioma esperado.
- [ ] Audio sin silencios accidentales o distorsión evidente.
- [ ] Subtítulos no desincronizados.
- [ ] Primeros segundos y cierre verificados.
- [ ] Sin marcas de agua ajenas no autorizadas.
- [ ] No hay piezas visuales de otra cuenta.
- [ ] No se incluyen anuncios/promociones de un video de referencia.
- [ ] No se detectan fotogramas negros o cortes defectuosos relevantes.

## 18.3 Checklist C — Metadatos y archivos

- [ ] Título visible ≤100 caracteres.
- [ ] Descripción ≤5.000 caracteres, incluido el aviso educativo obligatorio.
- [ ] Aviso educativo de la sección 10.1 presente íntegramente una sola vez, antes de los hashtags, en todo largo y Short.
- [ ] Título y miniatura prometen lo que contiene el video.
- [ ] Primera sección de descripción concreta y pertinente.
- [ ] Todas las fuentes citadas y enlaces son reales.
- [ ] No hay placeholders (`[ENLACE]`, `PENDIENTE`, `{TEMA}`) en metadatos públicos.
- [ ] Lista de tags: exactamente 25 si aplica la regla del paquete habitual.
- [ ] Tags sin duplicaciones, sin `#`, con cómputo API ≤500 caracteres.
- [ ] Hashtags limitados, veraces y coherentes.
- [ ] Nombre `.mp4` aprobado/normalizado.
- [ ] Nombre miniatura `.png`/`.jpg` aprobado/normalizado.
- [ ] Logo, voz, CTA y marca correctos por cuenta.
- [ ] Categoría e idioma coherentes.
- [ ] Capítulos solo con marcas verificadas.

## 18.4 Checklist D — Cumplimiento

- [ ] Fuentes de hechos centrales verificadas.
- [ ] Derechos de imagen/audio/música documentados.
- [ ] Declaración de IA realista decidida y aplicada.
- [ ] Promoción pagada decidida y aplicada.
- [ ] Clasificación «creado para niños» decidida y aplicada.
- [ ] Restricción de edad revisada.
- [ ] No existe reclamo/bloqueo crítico sin resolver.
- [ ] No existe una duplicación superficial con videos previos.
- [ ] No hay spam, metadatos engañosos o manipulación artificial de vistas.

## 18.5 Checklist E — YouTube tras la carga

- [ ] `video_id` recuperado y almacenado.
- [ ] El video pertenece al canal confirmado.
- [ ] La descripción guardada en YouTube conserva el aviso educativo obligatorio íntegro.
- [ ] La carga se completó y no es un recurso huérfano.
- [ ] El estado de procesamiento es apto para publicación.
- [ ] Miniatura visible/verificada; para Shorts, cargada después del procesamiento.
- [ ] Subtítulos comprobados si se incluyeron.
- [ ] Playlist correcta asignada.
- [ ] Pantallas finales/tarjetas realizadas cuando se aprobaron.
- [ ] Video relacionado del Short aplicado, o marcado como pendiente/dispensado.
- [ ] Ajustes de edad, audiencia, promoción, IA, categoría, idioma y licencia verificados.
- [ ] Comprobaciones de copyright no muestran bloqueos pendientes.
- [ ] Visibilidad final corresponde a permiso.
- [ ] Horario correcto si está programado.
- [ ] No se subió un duplicado accidental.
- [ ] Se creó el registro de publicación.
- [ ] Se informó el estado real al propietario.

## 18.6 Validador de texto mínimo (implementación orientativa)

```python
import re

FORBIDDEN_PUBLIC_PLACEHOLDERS = [
    "PENDIENTE", "[ENLACE]", "[TEMA]", "[NOMBRE", "{TEMA}",
    "TODO: ", "REEMPLAZAR"
]


def validate_public_metadata(title: str, description: str, tags: list[str]):
    assert 1 <= len(title) <= 100, "Título inválido"
    assert 1 <= len(description) <= 5000, "Descripción inválida"
    assert description.count('Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.') == 1, "Aviso educativo obligatorio ausente o duplicado"
    assert len(tags) == 25, "Paquete SEO debe tener 25 etiquetas"
    assert youtube_tags_length(tags) <= 500, "Tags superan límite"
    assert len(set(tag.casefold().strip() for tag in tags)) == len(tags)
    assert not any(tok in title or tok in description for tok in FORBIDDEN_PUBLIC_PLACEHOLDERS)
    assert not any(re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", value)
                   for value in [title, description])
    assert not any("#" in tag or "," in tag for tag in tags)
    return True
```

`youtube_tags_length` se define en la sección 11. Los validadores semánticos de hechos, derechos y coherencia de miniatura **requieren inspección editorial**; no quedan resueltos por una expresión regular.

---

# 19. PLANTILLAS DE PUBLICACIÓN PARA VIDEO LARGO Y SHORT

## 19.1 Paquete editorial: video largo

Cada apartado debe poder copiarse **de forma independiente** y estar disponible en ficha maestra, sin mezclar el contenido de distintas cuentas.

```text
CANAL:
[Nombre correcto + channel_id]

TEMA Y CONTENT_ID:
[Identificador + tema]

TÍTULO DEFINITIVO PARA YOUTUBE:
[Título aprobado con tildes y signos]

DESCRIPCIÓN DEFINITIVA PARA YOUTUBE:
[Texto completo aprobado, saltos de línea, CTA, links reales, aviso educativo obligatorio de la sección 10.1 y hashtags]

PALABRA CLAVE PRINCIPAL:
[Keyword real]

PALABRAS CLAVE SECUNDARIAS:
[Lista interna de conceptos semánticos reales]

HASHTAGS:
[Habitualmente 3; ya integrados en descripción]

25 ETIQUETAS SEPARADAS POR COMA:
[exactamente 25, relevantes, máximo 500 caracteres API]

NOMBRE DEL ARCHIVO VIDEO:
[nombre-seo-video-largo.mp4]

NOMBRE DEL ARCHIVO MINIATURA:
[nombre-seo-miniatura-largo.png]

CATEGORÍA:
Educación, si corresponde al video

IDIOMA:
Español

AUDIENCIA:
No creado para niños, si esa clasificación corresponde al material

IA REALISTA:
Sí / No, con justificación

PROMOCIÓN PAGADA:
Sí / No, con justificación

VISIBILIDAD:
Privado / Programado / Público — conforme autorización

FECHA/HORA/ZONA:
[solo si está aprobada]

PLAYLIST:
[ID real o ninguna]

SUBTÍTULOS:
[SRT aprobado / verificación pendiente / no disponibles]

CAPÍTULOS:
[solo reales, si existen]

PANTALLAS FINALES Y TARJETAS:
[qué enlazar y cómo verificar]

ESTADO DE APROBACIONES:
[referencias y fecha]

ESTADO REAL DE PUBLICACIÓN:
[resultado verificado, video_id, URL]
```

## 19.2 Paquete editorial: Short

```text
CANAL:
[Nombre correcto + channel_id]

TEMA / CONTENT_ID:
[Identificador y tema]

TÍTULO DEFINITIVO:
[Título aprobado para Short, máximo 100 caracteres]

DESCRIPCIÓN DEL SHORT:
[Gancho, breve contexto, CTA al largo SOLO si existe, aviso educativo obligatorio de la sección 10.1 y hashtags]

HASHTAGS:
[Habitualmente 3 relevantes]

25 ETIQUETAS:
[25 tags relevantes si el paquete habitual fue solicitado]

ARCHIVO SHORT:
[nombre-seo-short.mp4]

ARCHIVO MINIATURA SHORT:
[nombre-seo-miniatura-short.png]

RELACIÓN DE ASPECTO:
9:16 (estándar interno)

DURACIÓN:
[valor medido; dentro del máximo aprobado]

VIDEO LARGO RELACIONADO:
[video_id real del largo, del mismo canal, público/oculto]

SUBTÍTULOS:
[estado]

AUDIENCIA/IA/PROMOCIÓN PAGADA:
[decisiones verificadas]

VISIBILIDAD Y PROGRAMACIÓN:
[permiso exacto]

ESTADO DE MINIATURA:
[procesamiento concluido + aplicada o pendiente]

VIDEO_ID Y URL:
[valores reales]
```

## 19.3 Ejemplo completo de un paquete de descripción (no aprobado)

**Tema ilustrativo:** efecto foco / sentir que todos nos miran. Debe contrastarse con guion antes de uso real.

**Título ilustrativo:**

```text
¿Por qué sientes que TODOS te están mirando? La psicología lo explica
```

**Descripción ilustrativa:**

```text
🧠 ¿Alguna vez entraste a un lugar y sentiste que todas las miradas estaban sobre ti?

En ocasiones creemos que los demás prestan mucha más atención a nuestros errores, nuestra apariencia o nuestros movimientos de lo que realmente sucede. Esta experiencia se relaciona con un fenómeno de la psicología social conocido como efecto foco.

En este video exploramos por qué podemos sentirnos observados, cómo influye nuestra percepción y qué nos enseña este fenómeno sobre la forma en que interpretamos las reacciones de otras personas.

¿Te ha pasado alguna vez? Cuéntanos tu experiencia en los comentarios.

Suscríbete a Psicología en Minutos para seguir descubriendo comportamientos sorprendentes de la mente humana.

Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.

#Psicologia #EfectoFoco #ComportamientoHumano
```

**ATENCIÓN:** este ejemplo no prueba por sí solo que la explicación presentada en un video específico sea correcta. El agente debe comprobar la correspondencia con su guion antes de publicar.

## 19.4 Cuándo es aceptable compartir descripción entre cuentas

Si el usuario aprueba expresamente **una descripción común para varios Shorts de psicología**, conservarla en el manifiesto con `description_reuse_approved=true` e identificar las publicaciones afectadas. No extender esa aprobación a futuros videos, otros nichos o canales sin respaldo. Una descripción común **no autoriza** subir copias audiovisuales idénticas.

---

# 20. MANIFIESTO DE PUBLICACIÓN ESTRUCTURADO (YAML)

El manifiesto es el **contrato de ejecución** que el agente debe leer antes de actuar. El siguiente ejemplo integra campos obligatorios y extensibles. Todos los valores `PENDIENTE` deben sustituirse por datos confirmados o dejar la publicación detenida; `false` en aprobaciones significa **sin autorización**, no un ejemplo de aprobación.

```yaml
schema_version: "1.0"
workflow: "youtube_cloud_publisher"
content:
  content_id: "PENDIENTE_ID_UNICO"
  content_group_id: "PENDIENTE_O_NULL"          # Vincula largo/Short o variantes relacionadas
  master_script_id: "PENDIENTE_O_NULL"
  theme: "PENDIENTE"
  premise: "PENDIENTE"
  format: "long"                              # long | short
  narrative_type: "verified"                 # verified | historical | hypothetical | mixed
  script_version: "v1"
  asset_version: "v1"
  editorial_status: "pending"                # pending | approved
  created_at: null
  sensitive_topics: []
  source_references: []
  originality_review:
    passed: false
    substantive_variation_review: "pending"
    similar_own_videos: []
    third_party_references: []

channel:
  key: "PENDIENTE_REGISTRY_KEY"
  display_name: "PENDIENTE"
  channel_id: "PENDIENTE_UC_ID"
  registry_enabled: false
  credential_secret_ref: "PENDIENTE"
  brand_guide_version: "PENDIENTE"
  channel_language: "es"
  category_default_id: "27"
  timezone: "PENDIENTE"

files:
  video_path: "PENDIENTE.mp4"
  video_filename_approved: "PENDIENTE.mp4"
  video_sha256: "PENDIENTE"
  video_mime: "video/mp4"
  video_size_bytes: null
  video_duration_seconds: null
  video_width: null
  video_height: null
  video_fps: null
  video_codec: null
  audio_codec: null
  audio_language: "es"
  thumbnail_path: "PENDIENTE.png"
  thumbnail_filename_approved: "PENDIENTE.png"
  thumbnail_sha256: "PENDIENTE"
  thumbnail_width: null
  thumbnail_height: null
  captions_path: null
  captions_language: "es"
  script_path: "PENDIENTE.md"
  master_record_path: "PENDIENTE.md"

seo:
  title: "PENDIENTE_TITULO_APROBADO"
  description: "PENDIENTE_DESCRIPCION_APROBADA" # Debe incluir el aviso educativo íntegro de la sección 10.1
  primary_keyword: "PENDIENTE"
  secondary_keywords: []
  tags: []                                  # Debe contener 25, salvo excepción aprobada
  tags_required_count: 25
  tags_max_api_characters: 500
  hashtags: []
  hashtags_count_target: 3
  title_characters: null
  description_characters: null
  tags_api_characters: null
  language_metadata: "es"
  localized_titles_descriptions: {}
  description_reuse_approved: false
  chapters: []                            # Ej.: [{at: "00:00", title: "Inicio"}]
  sources_and_credits_block: null
  approved_related_urls: []

settings:
  category_id: "27"                       # Educación si realmente corresponde
  education_type: "PENDIENTE_O_NULL"
  made_for_kids: null                     # Obligatorio: true | false
  age_restricted: null                    # Decisión editorial/Studio
  contains_synthetic_media: null          # Obligatorio: true | false
  synthetic_media_reason: "PENDIENTE"
  has_paid_product_placement: null        # Obligatorio: true | false
  paid_promotion_notes: null
  license: "youtube"
  embeddable: true
  comments_policy: "review_required"
  show_likes: true
  allow_remixing: "review_required"
  notify_subscribers: "review_required"
  recording_date: null
  recording_location: null
  playlist_id: null
  original_video_language: "es"
  auto_chapters_allowed: true
  manual_chapters_required: false
  captions_required: true
  end_screen_required: false
  end_screen_targets: []
  cards_required: false
  card_targets: []
  related_video_id_for_short: null
  related_video_required: false
  ypp_monetization_review: "pending"
  midroll_review: "not_applicable"

approvals:
  editorial_approved: false
  script_approved: false
  video_asset_approved: false
  thumbnail_approved: false
  seo_approved: false
  originality_approved: false
  compliance_approved: false
  upload_permission: false
  publish_permission: false
  publish_approved_for_channel_id: null
  publish_approved_asset_sha256: null
  publish_approved_metadata_version: null
  approved_by: null
  approved_at: null
  evidence_uri: null
  exception_approvals: []

release:
  requested_mode: "private"               # private | public_now | scheduled
  target_visibility: "private"
  publish_local: null
  publish_timezone: null
  publish_at_utc: null
  allow_publish_without_thumbnail: false
  allow_publish_without_captions: false
  allow_publish_with_pending_checks: false
  allow_publish_without_related_video: false
  do_not_publish_before: null

runtime:
  publication_key: null                   # channel_id:content_id:asset_version
  state: "DRAFT_ASSETS"
  youtube_video_id: null
  youtube_watch_url: null
  upload_session_ref: null
  video_processing_status: null
  thumbnail_applied: false
  captions_applied: false
  playlist_applied: false
  end_screen_verified: false
  related_video_verified: false
  copyright_checks_status: "unknown"
  scheduled_utc_confirmed: null
  actual_published_at: null
  published_channel_id_confirmed: null
  last_error: null
  last_error_at: null
  retry_count: 0
  log_uri: null
  final_report_uri: null
```

## 20.1 Validación del manifiesto

Antes de subir:

```text
1. YAML sintácticamente válido.
2. `content_id` + `channel_id` inequívocos.
3. No hay PENDIENTE en campos requeridos.
4. Rutas existen y hashes coinciden.
5. Formato y duración concuerdan.
6. Título, descripción, tags y thumbnail validados.
7. Revisión de audiencia, IA, promoción pagada, copyright concluida.
8. Aprobaciones vinculadas a versión exacta.
9. `upload_permission` habilita solo subida privada.
10. `publish_permission` habilita la modalidad exacta solicitada.
```

## 20.2 Restricciones entre campos

- `format: short` → `video_height >= video_width`, duración ≤ límite **aprobado por proyecto**; si el brief exige ≤60s, no usar 180s aunque YouTube lo permita.
- `requested_mode: scheduled` → requerir `publish_at_utc` en futuro, `publish_timezone` conocido y `publish_permission=true`.
- `requested_mode: public_now` → requerir `publish_permission=true` y confirmación explícita de publicación inmediata.
- `thumbnail_approved=false` → bloquear salvo `allow_publish_without_thumbnail=true` con excepción real aprobada.
- `related_video_required=true` → verificar que `related_video_id_for_short` existe y pertenece al mismo canal; si aún no se puede aplicar, bloquear o activar excepción autorizada.
- `chapters` no vacío → cada tiempo debe existir en el video final, empezar en `00:00`, tener tres o más capítulos y tramos ≥10s.
- `has_paid_product_placement` y `contains_synthetic_media` no pueden quedar `null` en un release autorizado.
- `made_for_kids` no puede quedar `null`.
- `target_visibility` debe coincidir con la modalidad y autorización, nunca inferirse de un default externo.

---
# 21. EJEMPLO TÉCNICO DE CARGA MEDIANTE API

Esta sección es una **guía de integración para desarrolladores**, no autoriza ninguna publicación por sí misma. El código usa un cliente OAuth ya autenticado y crea un video **privado**. No contiene contraseñas, tokens ni IDs reales. Los bloques posteriores de programación/publicación deben implementarse aparte y exigir autorización válida.

## 21.1 Secuencia conceptual (pseudocódigo)

```text
function publish_pipeline(manifest):
    validate_schema(manifest)
    assert_registry_channel_enabled(manifest.channel.channel_id)
    assert_authenticated_channel_matches_target()
    assert_fresh_approvals_and_hashes()
    validate_video_and_thumbnail()
    validate_metadata_and_compliance()
    assert_upload_permission()

    lock(publication_key)
    try:
        existing = publication_ledger.get(publication_key)
        if existing.video_id:
            video_id = existing.video_id
        else:
            video_id = upload_resumable(status="private")
            publication_ledger.save_video_id_immediately(video_id)

        processing = wait_for_processing_with_timeout(video_id)
        if processing.failed:
            return HOLD_PROCESSING

        if approved_thumbnail:
            if format == "short":
                require(processing.status == "succeeded")
            set_thumbnail(video_id, approved_thumbnail)
            verify_thumbnail(video_id)

        if subtitles_required:
            upload_and_verify_captions(video_id)
        if approved_playlist:
            add_playlist_item_if_absent(video_id, playlist_id)

        verify_server_metadata_and_audience(video_id)
        verify_paid_placement_and_synthetic_disclosure(video_id)
        inspect_copyright_and_studio_actions()

        if release.mode == "private":
            mark_state("UPLOADED_PRIVATE")
            return PRIVATE_SUCCESS

        assert_explicit_publish_permission_for_exact_version()
        assert_no_holds()
        assert_required_thumbnail_and_elements_verified()

        if release.mode == "scheduled":
            assert_future_utc_date_and_timezone()
            schedule_from_private(video_id, publish_at_utc)
            verify_scheduled_state()
            return SCHEDULED_SUCCESS

        if release.mode == "public_now":
            change_privacy_to_public(video_id)
            verify_public_visibility_and_channel()
            return PUBLIC_SUCCESS

    except AmbiguousUploadResult:
        reconcile_existing_video_before_retry()
    except PolicyOrPermissionError:
        hold_and_alert_owner()
    finally:
        unlock(publication_key)
        save_master_record_and_audit_log()
```

## 21.2 Esqueleto de carga privada con librería oficial de Python

```python
# EJEMPLO ILUSTRATIVO: requiere credenciales OAuth y manifiesto aprobados.
# NO EJECUTA PUBLICACIONES PÚBLICAS.

from googleapiclient.http import MediaFileUpload


def upload_private_video(youtube, m):
    # Estas aserciones son solo la última línea de defensa; un sistema real
    # debe validar autorización, ID del canal, hashes, derechos y aprobaciones.
    assert m["approvals"]["upload_permission"] is True
    assert m["approvals"]["video_asset_approved"] is True
    assert m["approvals"]["seo_approved"] is True
    assert m["content"]["editorial_status"] == "approved"
    assert m["files"]["video_sha256"] != "PENDIENTE"

    assert m["seo"]["description"].count('Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado.') == 1

    snippet = {
        "title": m["seo"]["title"],
        "description": m["seo"]["description"],
        "tags": m["seo"]["tags"],
        "categoryId": m["settings"]["category_id"],
        "defaultLanguage": m["seo"]["language_metadata"],
    }
    status = {
        "privacyStatus": "private",   # SIEMPRE comenzar privado.
        "selfDeclaredMadeForKids": m["settings"]["made_for_kids"],
        "containsSyntheticMedia": m["settings"]["contains_synthetic_media"],
        "embeddable": m["settings"]["embeddable"],
        "license": m["settings"]["license"],
    }
    paid = {
        "hasPaidProductPlacement": m["settings"]["has_paid_product_placement"]
    }
    assert status["selfDeclaredMadeForKids"] is not None
    assert status["containsSyntheticMedia"] is not None
    assert paid["hasPaidProductPlacement"] is not None

    body = {
        "snippet": snippet,
        "status": status,
        "paidProductPlacementDetails": paid,
    }
    media = MediaFileUpload(
        m["files"]["video_path"],
        mimetype="video/mp4",
        chunksize=8 * 1024 * 1024,
        resumable=True,
    )
    request = youtube.videos().insert(
        part="snippet,status,paidProductPlacementDetails",
        body=body,
        media_body=media,
        notifySubscribers=False,  # Ejemplo: no notificar por una carga privada.
    )

    # Llamar next_chunk con control de errores, límite de reintentos
    # y reconciliación de IDs. Un error de conexión NO implica carga fallida.
    response = None
    while response is None:
        _, response = request.next_chunk()

    video_id = response["id"]
    # Guardar ESTE ID inmediatamente, antes de otras operaciones.
    return video_id
```

**Importante:** `notifySubscribers=False` en el ejemplo corresponde a un borrador privado. No equivale a la política definitiva para publicaciones públicas. Un código de producción debe manejar reintentos, credenciales, cuotas y recuperación de sesiones de forma robusta, no únicamente estas líneas.

## 21.3 Miniatura de largo o Short por API

```python
from googleapiclient.http import MediaFileUpload


def set_approved_thumbnail(youtube, video_id: str, image_path: str):
    mime = "image/png" if image_path.lower().endswith(".png") else "image/jpeg"
    return youtube.thumbnails().set(
        videoId=video_id,
        media_body=MediaFileUpload(image_path, mimetype=mime),
    ).execute()
```

**Para Shorts**: consultar `processingDetails.processingStatus` y llamar **únicamente si es `succeeded`**. El proceso que use esta función también debe verificar el resultado antes de marcar miniatura finalizada.

## 21.4 Inserción de playlist aprobada

```python
def add_video_to_approved_playlist(youtube, video_id: str, playlist_id: str):
    return youtube.playlistItems().insert(
        part="snippet",
        body={
            "snippet": {
                "playlistId": playlist_id,
                "resourceId": {"kind": "youtube#video", "videoId": video_id},
            }
        },
    ).execute()
```

**En producción**: comprobar playlist existente y ausencia de item duplicado antes de insertar.

## 21.5 Programación sin publicar accidentalmente

Nunca ejecutar programación solo porque exista `publish_at_utc`. Validar:

```python
assert manifest["approvals"]["publish_permission"] is True
assert manifest["release"]["requested_mode"] == "scheduled"
assert manifest["release"]["publish_at_utc"] is not None
assert publish_at_is_strictly_in_future(manifest)  # Implementar con datetime TZ-aware.
assert video_is_currently_private_and_never_published(video_id)
assert all_release_gates_passed(manifest)
```

Al actualizar `status`, preservar las propiedades actuales necesarias y establecer **simultáneamente** `privacyStatus: "private"` y `publishAt: [ISO8601 FUTURO]`. Releer el objeto del servidor después de confirmar.

## 21.6 Pruebas de integración antes de habilitar producción

1. **Prueba de canal:** autenticación y lectura de `channel_id`; fallar con token del canal equivocado.
2. **Prueba de borrador:** subir MP4 de prueba **privado**, sin publicación pública.
3. **Prueba de tags:** validar 25 etiquetas y cálculo de 500 caracteres; rechazar una lista excesiva.
4. **Prueba de miniatura:** subida de PNG/JPG y confirmación.
5. **Prueba de Short:** comprobar que la miniatura no se envía antes de procesamiento concluido.
6. **Prueba de programación:** con contenido de prueba y permiso controlado, confirmar UTC, zona horaria y que no se hace público por fecha pasada; ejecutar sin evento real de publicación pública si no hay autorización.
7. **Prueba de red interrumpida:** recuperar sesión sin crear dos videos.
8. **Prueba de edición parcial:** no borrar tags, descripción o valores de estado al llamar `videos.update`.
9. **Prueba de permisos:** faltar `publish_permission` debe impedir `public` y `scheduled` incluso si hay token válido.
10. **Prueba de bloqueo:** copyright/IA/promoción indeterminada debe dejar la pieza privada.

---

# 22. FICHA MAESTRA, EVIDENCIAS Y POSTPUBLICACIÓN

## 22.1 Propósito

La ficha maestra sirve para preservar **todas** las decisiones, materiales, variantes, nombres y resultados. Es obligatoria al terminar cada video y especialmente cuando un proyecto continúa en un chat nuevo. El manual maestro histórico indica que su propia reconstrucción es parcial: **la ficha específica más reciente y aprobada tiene prioridad** en los detalles particulares del video.

## 22.2 Contenido obligatorio de la ficha maestra

```markdown
# FICHA MAESTRA — [TEMA DEL VIDEO]

## Identificación
- Content ID:
- Canal / Channel ID:
- Proyecto / Familia:
- Formato: Largo / Short
- Fecha de creación:
- Fecha de última aprobación:
- Estado actual:

## Tema, narrativa y aprobaciones
- Tema:
- Enfoque aprobado:
- Título inicial y título definitivo:
- Descripción definitiva:
- Guion aprobado (referencia y versión):
- Estado del Short opcional:
- Aprobaciones y excepciones:

## SEO
- Keyword principal:
- Keywords secundarias:
- Título público final:
- Descripción pública final:
- Tres hashtags / hashtags reales:
- 25 etiquetas (línea separada por comas):
- Conteo técnico de etiquetas:
- Categoría e idioma:
- Capítulos reales:

## Archivos
- Nombre del MP4:
- Hash SHA-256:
- Duración y resolución:
- Nombre de miniatura:
- Dimensiones y hash:
- Subtítulos:
- Almacenamiento original:

## Derechos y compliance
- Fuentes:
- Licencias:
- Audiencia:
- IA sintética/alterada:
- Promoción pagada:
- Restricciones:
- Revisión de contenido reutilizado:

## Distribución
- Playlist:
- Video relacionado (si Short):
- Pantallas finales / tarjetas:
- Monetización / anuncios (si aplica):
- Publicación privada/programada/pública:
- Zona horaria y fecha:
- Notify subscribers:

## YouTube (resultado real)
- Video ID:
- URL real:
- Channel ID confirmado:
- Fecha/hora real o programada:
- Procesamiento:
- Miniatura verificada:
- Subtítulos verificados:
- Check de copyright:
- Restricciones observadas:
- Estado final de visibilidad:
- Fecha de última verificación:

## Opciones alternativas conservadas
- Títulos alternativos aprobados o descartados:
- Miniaturas alternativas (referencias, no duplicar imágenes):
- Notas para A/B test:
- Adaptaciones relacionadas:

## Seguimiento
- Informe de publicación:
- Errores y soluciones:
- Observaciones editoriales:
- Datos de rendimiento (solo los que estén efectivamente disponibles):
- Próxima revisión si fue solicitada:
```

**Regla de continuidad:** no eliminar alternativas antiguas aprobadas solo porque una fue seleccionada; indicar cuál se publicó y cuáles se conservaron. El usuario ha solicitado entregas copiables por separado: cada título, descripción, listado de etiquetas y nombre de archivo debe aparecer como campo independiente, preferiblemente en bloque fácilmente copiable o como archivo de texto por campo si la herramienta lo permite.

## 22.3 Reporte al usuario tras una carga privada

```text
PUBLICACIÓN PREPARADA — NO PÚBLICA

Canal: [nombre]
Tema: [tema]
Video ID: [id real]
Enlace de revisión: [URL real]
Formato: [largo/Short]
Duración: [valor medido]
Visibilidad: PRIVADO (confirmado)
Título: [título final]
Miniatura: [aplicada / pendiente]
Subtítulos: [aplicados / no aplicables / pendientes]
Playlist: [asignada / pendiente]
Comprobaciones: [estado real]
Pendiente para publicar: [aprobación concreta / elemento pendiente]
```

## 22.4 Reporte tras programación

```text
VIDEO PROGRAMADO — CONFIRMADO

Canal: [nombre]
Tema: [tema]
Video ID: [id real]
Enlace: [URL real]
Fecha/hora local: [fecha + zona]
Fecha/hora UTC: [ISO 8601]
Visibilidad hasta publicación: PRIVADO
Miniatura: [verificada]
SEO: [verificado]
Audiencia / IA / Promoción: [configuraciones verificadas]
Checks: [estado]
Observaciones: [si hay alguna]
```

## 22.5 Reporte tras publicación pública

```text
VIDEO PUBLICADO — CONFIRMADO

Canal: [nombre correcto]
Video: [título]
URL: [enlace real]
Fecha y hora efectivas: [fecha + zona]
Video ID: [id real]
Formato: [largo/Short]
Miniatura: [verificada]
Descripción, tags y hashtags: [verificados]
Playlist / relacionado: [estado]
Subtítulos: [estado]
Restricciones/monetización: [estado que pueda verificarse]
Ficha maestra: [ruta real]
```

Si se publicó algo diferente a lo esperado, reportar **el resultado efectivo** y activar recuperación, no responder «todo listo».

## 22.6 Seguimiento de rendimiento (si existe permiso y acceso)

Revisiones recomendadas, sin automatizar análisis no solicitado: 24 h, 72 h y 7 días después de publicación. Guardar fecha/hora, periodo y fuente de cada métrica.

Indicadores según disponibilidad:

- Impresiones.
- CTR de miniaturas, solo cuando sea aplicable al formato/reporte.
- Visualizaciones públicas.
- **Visualizaciones comprometidas (engaged views)** y tiempo de reproducción implicado.
- Duración media de visualización y porcentaje medio visto.
- Retención inicial y puntos de abandono.
- Fuentes de tráfico: Inicio, Sugeridos, Búsqueda, Shorts, externos, etc.
- Suscriptores ganados/perdidos atribuibles.
- Comentarios y retroalimentación cualitativa.
- Resultado de pantalla final/video relacionado si hay datos.
- Ingresos/RPM **solo si** se tiene permiso de Analytics/monetización, sin estimar como dato real.

**Cambio de 2026 importante:** el conteo público de vistas fue ajustado en la API para contar reproducciones desde el inicio y, en noviembre, vistas compartidas frente al televisor; las métricas de ingresos/eligibilidad siguen utilizando medidas comprometidas específicas. No comparar series temporales sin anotar cambios metodológicos.

## 22.7 Decisiones postpublicación

- Si CTR es bajo pero retención de quienes entran es buena, analizar la congruencia título/miniatura y probar otra opción **aprobada**.
- Si CTR es alto y retención baja, comprobar promesa excesiva, primer minuto débil o discrepancia miniatura/video.
- Si el video no recibe impresiones, no concluir sin evidencia que «YouTube lo castigó por los tags»; revisar distribución, tamaño de audiencia, calidad y datos disponibles.
- La edición de título/miniatura después de publicar también requiere trazabilidad. Evitar cambios erráticos diarios sin hipótesis y sin un plan editorial.
- Donde esté habilitado A/B nativo, preferirlo para pruebas estructuradas y conservar resultados sin inventar efectos.

---

# 23. ERRORES FRECUENTES Y PROTOCOLOS DE RECUPERACIÓN

## 23.1 «YouTube pide verificar el teléfono una y otra vez»

Este problema ha aparecido en cuentas nuevas del proyecto al intentar cargar miniaturas. Procedimiento:

1. Verificar **qué canal** está activo, no solo qué cuenta de Google inició sesión.
2. En YouTube Studio revisar **Configuración → Canal → Elegibilidad para funciones** y confirmar funciones intermedias/avanzadas requeridas.
3. Consultar `https://www.youtube.com/verify` con la cuenta autorizada cuando proceda.
4. Cerrar/abrir Studio y comprobar habilitación real; la verificación de una cuenta o número no garantiza automáticamente la función en todos los canales.
5. Revisar límites de verificaciones por número, historial del canal, strikes o restricciones, si aparecen documentados en la cuenta.
6. Registrar mensaje exacto/captura y estado; no usar números ajenos ni mecanismos para evadir verificación.
7. No publicar si la miniatura aprobada es obligatoria y no se pudo aplicar; mantener privado hasta resolver.

## 23.2 Miniatura rechazada

Causas posibles: archivo corrupto, MIME incompatible, tamaño excedido, cuenta sin elegibilidad, límite diario o incumplimiento de política de miniaturas. Corregir la causa real; no reducir tamaño indefinidamente ni cambiar la imagen por otra sin aprobación. En Shorts por API, **reconfirmar procesamiento terminado**.

## 23.3 Video cargado sin audio / codec error

No hacer público. Descargar/inspeccionar exportación local y probar un nuevo MP4 aprobado; no hacer reemplazo silencioso si cambia el binario. YouTube puede requerir re-subida con un **nuevo video ID**, por lo que es obligatorio actualizar la ficha y evitar links del video anterior.

## 23.4 Título o descripción rechazados

Contar caracteres, buscar caracteres inválidos o placeholders, preservar texto aprobado. Si la solución requiere quitar una promesa o cambiar significado, pedir nueva aprobación.

## 23.5 Error por 25 etiquetas demasiado largas

Comprimir semánticamente, mantener pertinencia y recuento; respetar límite calculado por comas/comillas. Nunca añadir el excedente dentro de la descripción como texto repetitivo.

## 23.6 Reclamo de copyright

Distinguir entre **reclamo de Content ID** y **strike/retiro**, revisar naturaleza y efecto. No disputar automáticamente, no sustituir música a escondidas y no presentar un reclamo como licencia concedida. Detener publicación o revisar consecuencias con el propietario. Especial cuidado en Shorts de más de 1 minuto.

## 23.7 Aviso de contenido de IA sintética

Leer el motivo. Si el contenido realmente recrea escenas realistas, declarar correctamente. No modificar el checkbox para «evitar el aviso» sin examinar material. Si la escena parece real pero se quiere un tratamiento no engañoso, revisar diseño narrativo/visual mediante etapa editorial, no solo la casilla.

## 23.8 El video programado no salió a la hora esperada

Comprobar:

- Estado real de programación, zona horaria y UTC.
- `publishAt` futuro introducido correctamente.
- Estado privado inicial y que el video nunca haya sido publicado antes.
- Restricciones/strikes que impiden la publicación programada.
- Evento cancelado o reprogramado en Studio.
- Registro de estado del API y respuesta de YouTube.

**No cambiar automáticamente a Público** antes de entender la causa, salvo autorización específica para recuperación.

## 23.9 Video publicado en canal equivocado

Es un incidente crítico. Detener todas las publicaciones de la cola de ese canal, registrar `video_id`, canal y hora, notificar al propietario y solicitar instrucciones. No borrar contenido ni «republicar el mismo video» en masa sin autorización; ejecutar remediación aprobada y auditar la causa de enrutamiento.

## 23.10 Publicación duplicada

Suspender la cola, identificar IDs y privacidad de cada copia, conservar evidencias, detener reintentos. No borrar videos sin permiso; corregir bloqueo por `publication_key` y lógica de recuperación.

## 23.11 Short publicado como video largo

Inspeccionar duración, aspecto y clasificación de YouTube. No añadir `#Shorts` creyendo que fuerza la clasificación. Si el video fue exportado en 16:9 por error, requiere nueva exportación y aprobación; no reconvertir con recortes destructivos no autorizados.

## 23.12 Un enlace no funciona

Comprobar si el contenido es privado, oculto o público, si el enlace tiene el ID correcto y si el video relacionado requiere disponibilidad pública/oculta. No reemplazar con otro enlace para cumplir un checklist.

## 23.13 Una opción de Studio no aparece

La interfaz depende de dispositivo, tipo de video, elegibilidad del canal y pruebas de plataforma. Consultar documentación vigente y estado real, registrar `UNSUPPORTED_IN_CURRENT_CONTEXT`. No afirmar «ya fue configurado» por analogía con otra cuenta.

---

# 24. PARÁMETROS PENDIENTES AL CONECTAR CADA CANAL

**Este manual está completo como protocolo genérico y de proyecto**, pero ninguna automatización de publicación real debe activarse hasta cargar estos datos operativos. No son preguntas necesarias para redactar el manual: son entradas de despliegue del agente.

| Dato a incorporar | Por qué es necesario | Quién lo debe suministrar/autorizar |
|---|---|---|
| ID `UC...` de cada canal | Evita publicar en canal equivocado | Propietario / lectura OAuth verificada |
| Medio de acceso: API, navegador o mixto | Define acciones disponibles | Equipo técnico / propietario |
| OAuth/gestor seguro de secretos | Permiso legítimo sin compartir contraseñas | Propietario / administrador |
| Qué canales están habilitados | Define alcance operativo | Propietario |
| Manual de marca y logos finales por canal | No alterar estilo/identidad | Dirección editorial |
| Playlists reales e IDs | Distribución interna correcta | Administrador de cada canal |
| Horarios y zona horaria aprobados | Evita programación inventada | Dirección editorial / Analytics |
| Modo de aprobación: por video o lote | Define publicación sin intervención adicional | Propietario |
| Permiso para subida privada | Controla el primer envío a YouTube | Propietario |
| Permiso para publicación pública/programada | Controla el lanzamiento | Propietario |
| Reglas de notificación a suscriptores | Evita saturación de avisos | Dirección editorial |
| Requisitos de pantallas finales / relacionado | Define pasos Studio necesarios | Dirección editorial |
| Preferencia de remixes, comentarios, licencia | Coherencia de distribución | Propietario |
| Estado de monetización YPP de cada cuenta | Habilita o bloquea controles de anuncios | Administrador |
| Derechos/licencias de bibliotecas audiovisuales | Permite pasar compliance | Producción / legal |
| Destino de fichas maestras y logs | Conserva continuidad | Equipo técnico |
| Canal de reporte/alertas del agente | Informa incidentes y resultados | Propietario |
| Límite máximo de cargas por canal/día | Previene exceso y políticas de cuenta | Propietario + límites reales de YouTube |
| Modo «dry-run» y entorno de pruebas | Evita publicar durante integración | Equipo técnico |

### Parámetros que NO deben suponerse

- IDs/URLs de canales y playlists.
- Que el canal esté monetizado.
- Que un Short requiera necesariamente miniatura externa o que el canal ya tenga funciones avanzadas.
- Que exista un horario universal mejor para publicar.
- Que el usuario haya autorizado publicar inmediatamente.
- Que se haya validado un número de teléfono para **todos** los canales.
- Que un guion maestro habilite tres copias idénticas.
- Que las imágenes de IA sean por defecto «hechos verificados».

---

# 25. REFERENCIAS OFICIALES Y POLÍTICA DE ACTUALIZACIÓN

**Fecha de consulta para este manual:** 28 de noviembre de 2026. La información operativa y límites deben revalidarse cuando YouTube cambie una política, cambie un endpoint, aparezca un error nuevo o se actualice este SOP.

## 25.1 Fuentes internas del proyecto

- `Manual_Maestro_YouTube_IA.pdf` — manual inicial de continuidad del proyecto, versión 12/11/2026 (consulta directa).
- `Manual_Maestro_Imperio_YouTube_IA.md` (nombre histórico del archivo; la marca vigente es Legión YouTube AI) — versión Markdown del manual de continuidad, cuando esté disponible en fuentes.
- Fichas maestras aprobadas de cada video y decisiones específicas del propietario. Son la fuente primaria de títulos, assets y aprobaciones, **no** de reglas técnicas generales de YouTube.
- Historial «buscador de nichos imperio youtube» (título histórico de la conversación, no nombre vigente de la marca) cuando sea accesible. El manual histórico declara explícitamente que la reconstrucción todavía es parcial; los puntos pendientes **no se deben inventar**.

## 25.2 Documentación de YouTube/Google verificada

1. **Carga de videos y campos de Studio** — https://support.google.com/youtube/answer/57407
2. **Miniaturas personalizadas (largo y Shorts)** — https://support.google.com/youtube/answer/72431
3. **Etiquetas de video y peso SEO** — https://support.google.com/youtube/answer/146402
4. **Uso correcto de hashtags** — https://support.google.com/youtube/answer/6390658
5. **Subir YouTube Shorts** — https://support.google.com/youtube/answer/12779649
6. **Reglas de Shorts de hasta tres minutos / copyright** — https://support.google.com/youtube/answer/15424877
7. **Configuración de codificación** — https://support.google.com/youtube/answer/1722171
8. **Duración y tamaño máximos de carga** — https://support.google.com/youtube/answer/71673
9. **Capítulos** — https://support.google.com/youtube/answer/9884579
10. **Programar publicación** — https://support.google.com/youtube/answer/1270709
11. **Declaración de contenido de IA** — https://support.google.com/youtube/answer/14328491
12. **Audiencia: creado para niños** — https://support.google.com/youtube/answer/9527654
13. **Políticas de monetización y contenido inauténtico/reutilizado** — https://support.google.com/youtube/answer/1311392
14. **Pantallas finales** — https://support.google.com/youtube/answer/6388789
15. **Anuncios mid-roll** — https://support.google.com/youtube/answer/6175006
16. **Configuración de carga predeterminada** — https://support.google.com/youtube/answer/2660027
17. **Pruebas A/B de títulos y miniaturas** — https://support.google.com/youtube/answer/16391400
18. **Cuándo publicar según YouTube** — https://support.google.com/youtube/answer/141805
19. **Registro de cambios YouTube Data API 2026** — https://developers.google.com/youtube/data/revision_history
20. **API `videos.insert`** — https://developers.google.com/youtube/data/reference/rest/v3/videos/insert
21. **API `videos.update`** — https://developers.google.com/youtube/data/reference/rest/v3/videos/update
22. **Objeto `videos` / límite 500 caracteres tags / flags** — https://developers.google.com/youtube/data/reference/rest/v3/videos
23. **API `thumbnails.set`** — https://developers.google.com/youtube/data/reference/rest/v3/thumbnails/set
24. **API `captions.insert`** — https://developers.google.com/youtube/data/reference/rest/v3/captions/insert
25. **API `playlistItems.insert`** — https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert
26. **API `channels.list` y autenticación de identidad** — https://developers.google.com/youtube/data/reference/rest/v3/channels/list
27. **Autorización OAuth para YouTube Data API** — https://developers.google.com/youtube/data/guides/authentication
28. **Guía de subida recuperable (resumable)** — https://developers.google.com/youtube/data/guides/uploading_a_video
29. **Categorías válidas por región** — https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list
30. **Analytics de audiencia y horario de espectadores** — https://support.google.com/youtube/answer/9314416

## 25.3 Actualizaciones concretas que el agente debe recordar

- **Septiembre 2026:** el límite documentado por API para miniaturas aumentó de 2 MB a **50 MB**.
- **2 noviembre 2026:** se eliminó la antigua restricción general que forzaba a privados los videos subidos desde proyectos API no verificados; por seguridad **siempre especificar privacidad**.
- **3 noviembre 2026:** `thumbnails.set` incorporó miniaturas personalizadas para **Shorts** después del procesamiento.
- **16 noviembre 2026:** aclaración del flag de promoción pagada: para declarar ausencia, establecer expresamente `false`; cambios en conteo público de visualizaciones.
- **Política histórica del proyecto:** los Shorts propios se suelen crear de hasta **60 s** a pesar del límite técnico más amplio de YouTube.

## 25.4 Plan de mantenimiento del manual

- Comprobar novedades de YouTube y su API **antes de cada despliegue importante** y después de un rechazo inesperado.
- Registrar `last_verified_at`, URL, cambio observado, sección del SOP afectada y responsable de aprobar la actualización.
- No editar retrospectivamente aprobaciones de videos ya publicados.
- Si una guía oficial contradice una recomendación interna, conservar la regla legal/técnica vigente y elevar el cambio al propietario para ratificar el procedimiento.
- Mantener `schema_version` de manifiesto, migraciones y pruebas de regresión.
- Distinguir «lo leí en una guía» de «lo comprobé en este canal»: las capacidades dependen de elegibilidad y cuenta.

---

# 26. INSTRUCCIÓN MAESTRA CONDENSADA PARA PEGAR EN EL AGENTE CLOUD

> **Esta instrucción debe instalarse junto al archivo completo, no como sustituto.**

```text
Eres el agente de publicación del proyecto Legión YouTube AI. Tu misión es preparar y publicar videos en YouTube con precisión editorial, cumplimiento de las normas, protección de cuentas y máxima trazabilidad.

Lee siempre el MANUAL MAESTRO DE PUBLICACIÓN AUTOMÁTICA EN YOUTUBE y la ficha maestra aprobada del video. Respeta la jerarquía: políticas de YouTube, instrucciones actuales del propietario, aprobaciones específicas, manual del proyecto y configuración del canal. Nunca inventes metadatos, hechos, métricas, enlaces, permisos, tiempos de capítulos ni capacidades de la cuenta.

Trabaja por etapas y no avances a la siguiente sin aprobación cuando corresponda. Una orden de producir NO es una orden de publicar. Verifica canal por ID, versión, hash de video, miniatura, derechos y conformidad. Mantén los cuatro canales originales diferenciados: Psicología en Minutos, Psicología en un Instante, Momentos de la Mente y Curiosismo. No actives otros canales, como History Legion, Curiosismico o Curioenigma, sin su registro e IDs correctos.

Para cada video entrega título aprobado (máximo 100 caracteres), descripción aprobada (máximo 5.000), keyword principal, hashtags pertinentes, exactamente 25 etiquetas cuando aplique (respetando máximo de 500 caracteres computados por la API), nombre SEO del MP4, nombre SEO de miniatura, categoría, idioma, audiencia, revisión de IA realista, promoción pagada, playlist, subtítulos, capítulos reales, permisos de publicación y ficha maestra. No metas las 25 etiquetas dentro de la descripción. En TODAS las descripciones, largas o Shorts, incluye exactamente una vez, antes de los hashtags, el siguiente aviso obligatorio: Este contenido es única y exclusivamente educativo e informativo. No constituye recomendaciones médicas, psicológicas, legales, financieras ni de ningún otro tipo, ni sustituye el asesoramiento, diagnóstico o tratamiento de un profesional cualificado. Si falta el aviso, no publiques; corrige el borrador y solicita la aprobación correspondiente.

Usa video horizontal 16:9 para largos y 9:16 para Shorts, salvo instrucción distinta. Nuestro Short editorial suele ser de máximo 60 segundos; YouTube técnicamente permite hasta 3 minutos. Las miniaturas personalizadas están admitidas también para Shorts en la documentación actual: si las subes por API, espera a que el procesamiento haya concluido. Emplea estética vintage editorial en psicología y explorador Stickman aprobado en Curiosismo, adaptando sus expresiones al tema. No cambies personajes ni diseños aprobados.

No reutilices superficialmente el mismo video en varios canales: cambios de título, logo y miniatura no bastan. No copies guiones o videos ajenos con cambios mínimos; garantiza originalidad y derechos. Declara uso de IA cuando se representen escenas sintéticas/alteradas que parezcan hechos reales y las políticas lo requieran. No informes especulación como un hecho.

Sube siempre con privacidad explícita. Por defecto, guarda PRIVADO mientras falta alguna aprobación. Antes de publicar, pasa controles técnicos, de derechos, metadatos, miniatura, cuenta, restricciones y autorización exacta de publicación. No des por correcto un paso sin comprobarlo en YouTube. Para Shorts relacionados, enlaza solo el video existente y apto del mismo canal. Cuando una función esté disponible solo en Studio, registra la tarea pendiente; no inventes operaciones API.

Guarda inmediatamente el video_id real y evita cargas duplicadas tras fallos de red. Revisa los resultados y URLs reales. Al finalizar, actualiza la ficha maestra con cada campo, aprobaciones, errores, miniatura, estado efectivo (PRIVADO / PROGRAMADO / PÚBLICO) y hora confirmada. Reporta al propietario de manera profesional, con los textos editables y copiables por separado. Ante una duda material sobre derechos, cuenta, fecha, permiso, IA o contenido, DETENTE, deja el video privado y solicita instrucciones.
```

---

## CIERRE — CRITERIO DE ÉXITO

**La publicación no está completa cuando el agente hace clic en «Subir».** Está completa solamente cuando existe un video en el **canal correcto**, con el **archivo exacto aprobado**, título, descripción, etiquetas, miniatura, público, copyright, atributos de IA y patrocinio, idioma, playlist, subtítulos y elementos pertinentes **verificados**, en el estado de privacidad y hora **expresamente autorizados**, con `video_id` y enlace reales guardados en su ficha maestra.

**Si falta una sola condición obligatoria, el resultado correcto del agente es un estado de espera seguro, no una publicación aproximada.**
