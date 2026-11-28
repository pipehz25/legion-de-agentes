# Plataformas del Publicador

Requisitos, límites y estilo de texto de cada plataforma. Las condiciones de las APIs cambian a menudo: lo que sigue es el punto de partida, y conviene confirmarlo en la documentación oficial al configurar cada una.

## 1. Cómo se activa una plataforma

1. Crear la app o las credenciales en la plataforma (secciones 3 a 6).
2. En una ventana propia de PowerShell (no desde Claude), desde la carpeta del proyecto:
   `powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma <youtube|tiktok|instagram|facebook>`
3. Comprobar: `... publicar.ps1 estado` debe mostrar `"token": "valido"` y la cuenta correcta.
4. En `config.json`, poner `"activa": true` en esa plataforma.
5. Ejecutar `/publicador` con `"simulacion": true` y revisar `salidas/publicador/pendientes.md`.
6. Cuando todo esté bien, poner `"simulacion": false`.

Las credenciales quedan en `%USERPROFILE%\.legion\publicador\credenciales.json`, fuera del proyecto. No se suben a GitHub, no se pegan en el chat y el agente no las lee.

Estos pasos activan la cuenta `principal` de cada plataforma. Para añadir más cuentas, §10.

## 2. Resumen

| Plataforma | Qué hace falta | Privacidad sin auditoría | Notas |
|---|---|---|---|
| YouTube Shorts | Proyecto de Google Cloud con la YouTube Data API v3 y un cliente OAuth de escritorio | Público (desde el 2026-11-02) | Cupo propio de subidas: 100 al día por proyecto (desde el 2026-06-01) |
| TikTok | App en TikTok for Developers con Login Kit y Content Posting API | Solo `SELF_ONLY` en publicación directa | Por defecto se envía como borrador a la bandeja de la app |
| Instagram Reels | Cuenta profesional (empresa o creador) y app de Meta | Público (no hay borradores) | Límite de unas 50 publicaciones por API cada 24 h |
| Facebook Reels | Página de Facebook y token de página | Borrador o publicado | Reels de 3 a 90 s |
| X | — | — | No activada: subir video por API requiere un plan de pago |

## 3. YouTube

> **Manual obligatorio (D-22, 2026-11-28).** Toda subida a YouTube, de cualquier canal y espacio, por la API o a mano en YouTube Studio, sigue `legion/03-publicador/manual-youtube.md` (Manual maestro de publicación v1.1). `publicar.ps1` bloquea (`invalido`) el envío que no lo cumpla:
> - **Aviso educativo** (`youtube.aviso` de `config.json`) exactamente una vez, en su propio párrafo y antes de los hashtags (§10.1). En otro idioma, su traducción fiel y revisada.
> - **Exactamente 25 etiquetas** (`etiquetas_exactas`), sin repetir, sin `#` ni comas y como mucho 500 caracteres contados como la API, con comas y comillas (§11.2-11.3).
> - **Decisiones expresas** en el envío: `para_ninos`, `ia_realista`, `promocion_pagada` y `restriccion_edad` (`true` o `false`). La restricción de edad solo se pone en Studio, así que con `true` no sube por la API (§13.6-13.9).
> - **`formato`** `short` (vertical o cuadrado, como mucho `short_max_seg` = 60 s) o `largo` (horizontal) (§5).
> - **`miniatura`** aprobada (JPG o PNG, 16:9 en largos y 9:16 en Shorts, al menos 640 px, 50 MB como máximo) o `miniatura_automatica: true` aprobada por el usuario (§4.3, §12).
> - **`canal_id`** (UC...) de la cuenta en `config.json`, igual al del token (§13.1). Sale en `estado`.
> - Sin marcadores sin reemplazar (`PENDIENTE`, `[ENLACE]`...) ni caracteres de control (§18.3).
>
> **Flujo:** `subir` sube **siempre privado** (estado `subido_privado`) con las decisiones dichas de forma expresa, incluida `hasPaidProductPlacement` (desde el 2026-11-16 YouTube ya no supone `false`). Después, `completar` espera a que YouTube lo procese, pone la miniatura, comprueba que en YouTube quedó lo aprobado y solo entonces publica o programa (`programado`, al menos una hora después de subir). Si algo no cuadra, queda `en_espera` y privado. Para eso cada cuenta se autoriza con el permiso `auth/youtube`: las autorizadas antes del 2026-11-28 tienen que **volver a autorizarse** (`estado` lo avisa).
>
> **Antes de subir a mano** por Studio: `publicar.ps1 revisar -Plataforma youtube -Datos <envío.json>` comprueba el paquete sin usar la red (el `archivo` puede ser una ruta absoluta) y da el SHA-256 del video. Lo demás, en el manual §15.
>
> **Traducción del aviso para el espacio `gta` (inglés de EE. UU.), para que Santiago la revise:** «This content is solely and exclusively educational and informational. It does not constitute medical, psychological, legal, financial or any other kind of advice, nor does it replace the advice, diagnosis or treatment of a qualified professional.»

1. En https://console.cloud.google.com crea un proyecto y activa **YouTube Data API v3**.
2. **Pantalla de consentimiento OAuth:** tipo Externo. Añade tu cuenta como usuario de prueba y después pasa la app a **En producción**. En modo de prueba, el refresh token caduca a los 7 días y el loop dejaría de subir. Google mostrará el aviso de "app no verificada" al autorizar; es normal para uso propio.
3. **Credenciales → Crear ID de cliente OAuth → Aplicación de escritorio.** Copia el client_id y el client_secret.
4. Ejecuta `autorizar -Plataforma youtube`: pide los dos datos, abre el navegador y vuelve a `http://127.0.0.1:8765` (`puerto_oauth`). Para lanzarlo sin preguntas, por ejemplo desde Claude, pasa el client_id en `LEGION_CLIENT_KEY` y el client_secret en `LEGION_CLIENT_SECRET`.
5. **Privacidad:** desde el 2026-11-02 Google ya no deja en privado lo que suben los proyectos sin auditar (antes lo hacía con los creados después del 2020-07-28). Por eso el script manda siempre `privacyStatus: private` al subir, y `youtube.privacidad` de `config.json` es la visibilidad final que pone `completar` (manual §13.20).
6. **Cupo:** desde el 2026-06-01 las subidas (`videos.insert`) tienen su propio cupo de **100 al día por proyecto**, a 1 unidad cada una, aparte de las 10 000 unidades diarias del resto de llamadas (leer vistas, comprobar). Se reinicia a medianoche, hora del Pacífico. Para más, el formulario de ampliación de cupo de YouTube API Services, que exige pasar una auditoría.
7. **Límite del canal:** aparte del cupo del proyecto, cada canal tiene un tope propio de subidas al día. El 2026-11-21, el canal nuevo Getaway Kings Chases devolvió `HTTP 400 uploadLimitExceeded` en la subida 11 de ese día. Así que no conviene subir de golpe varios días de videos programados: lo seguro es unas 10 subidas al día por canal. Verificar el canal con teléfono (youtube.com/verify) puede subir ese tope.

Fuentes: https://developers.google.com/youtube/v3/determine_quota_cost y https://developers.google.com/youtube/v3/revision_history (entradas del 2025-12-04, 2026-06-01 y 2026-11-02).

Un video vertical de hasta 3 minutos se trata como Short automáticamente.

## 4. TikTok

Así quedó configurada el 2026-10-29 (organización *Legion de Agentes IA*, app *Legion Publicador*, en **sandbox**):

1. **Cuenta de developer** en https://developers.tiktok.com. Se crea con un correo y no es la cuenta de TikTok normal. Dentro, crea una organización y, en *Manage apps → Connect an app*, una app de tipo **Other**. El tipo no se puede cambiar después: *Mini game* no sirve.
2. **Sandbox:** pon el interruptor junto al nombre de la app en *Sandbox* y crea uno. No necesita la revisión de TikTok y sus credenciales empiezan por `sb`. Las de producción, que empiezan por `aw`, no sirven sin revisión.
3. **Ficha del sandbox.** Todos los campos son obligatorios. Si falta uno, no se guarda nada y la autorización falla con el error `client_key`.
   - Icono: `docs/icono.png`. Descripción, de 120 caracteres como máximo.
   - Términos: `https://github.com/pipehz25/legion-de-agentes/blob/main/docs/terminos.md`
   - Privacidad: `https://github.com/pipehz25/legion-de-agentes/blob/main/docs/privacidad.md`
   - Plataforma **Desktop**, no Web, con la URL `https://github.com/pipehz25/legion-de-agentes`.
4. **Productos:** **Login Kit**, con el redirect URI de Desktop igual a `config.json` → `tiktok.redirect_uri` (`http://localhost:8765/callback/`), y **Content Posting API**, con *Direct Post* activado. *Verify domains* no hace falta, porque se sube el archivo y no una URL.
5. **Scopes:** `user.info.basic`, `video.upload` y `video.publish`.
6. **Target users:** añade la cuenta de TikTok donde se publica, iniciando sesión con ella. Si falta, la autorización da `non_sandbox_target`.
7. **Autorizar:** `autorizar -Plataforma tiktok` pide el client_key, el client_secret y tu usuario (sin @). En el navegador se entra con la cuenta de TikTok normal, no con la de developer. Para lanzarlo sin preguntas, por ejemplo desde Claude, pasa los datos en las variables de entorno `LEGION_CLIENT_KEY`, `LEGION_CLIENT_SECRET` y `LEGION_USUARIO`.
8. **Destino:**
   - `borrador` (por defecto): el video llega a la bandeja de TikTok y se termina de publicar desde la app (sonido, portada y texto). Es lo recomendado mientras la app no esté auditada.
   - `directo`: publica con la privacidad de `config.json`. Sin auditoría, TikTok solo admite `SELF_ONLY` (solo yo). Después de la auditoría se puede usar `PUBLIC_TO_EVERYONE`.

**Límites:**
- Cada cuenta admite como máximo **5 borradores pendientes por API en 24 horas**; si se pasa, TikTok devuelve `spam_risk_too_many_pending_share`. Por eso `max_por_dia` está en 4, y conviene publicar o descartar los borradores antes del siguiente ciclo.
- El endpoint de subida admite 6 llamadas por minuto.
- En modo `borrador` la API solo recibe el video: el texto y los hashtags se pegan en la app desde `salidas/publicador/pendientes.md`.
- En modo `directo`, mientras la app no pase la auditoría, TikTok solo publica en **cuentas privadas** (`unaudited_client_can_only_post_to_private_accounts`) y los videos quedan en "solo yo". Para publicar en público con el texto automático hay que pedir la auditoría de la app en producción.

El `code_challenge` del PKCE va en hexadecimal: TikTok lo pide así en escritorio.

## 5. Instagram

Requisito: cuenta **profesional** (empresa o creador).

**Opción recomendada (`"api": "instagram"`): API de Instagram con inicio de sesión de Instagram.** No necesita página de Facebook.
1. En https://developers.facebook.com crea una app de tipo Empresa y añade el producto **Instagram** (API con inicio de sesión de Instagram).
2. Permisos: `instagram_business_basic` e `instagram_business_content_publish`.
3. En el panel, añade tu cuenta y pulsa **Generar token** (token de larga duración, 60 días).
4. Ejecuta `autorizar -Plataforma instagram` y pega el token. El script obtiene el ID de la cuenta y renueva el token cada 20 días.

**Opción alternativa (`"api": "facebook"`):** la cuenta de Instagram vinculada a una página de Facebook, con un token de larga duración que tenga `instagram_basic`, `instagram_content_publish` y `pages_read_engagement`, más el ID `instagram_business_account`.

Instagram **no admite borradores por API**: lo aprobado se publica al momento.

## 6. Facebook

1. En la misma app de Meta, con los permisos `pages_show_list`, `pages_read_engagement` y `pages_manage_posts`.
2. En el Explorador de la API Graph, genera un token de usuario, cámbialo por uno de larga duración y pide `me/accounts`. El `access_token` de la página que aparece ahí no caduca.
3. Ejecuta `autorizar -Plataforma facebook`: pide el ID de la página y ese token.
4. `config.json` → `facebook.estado`: `DRAFT` (borrador en la página) o `PUBLISHED`.

## 7. Límites de texto (los valida el script)

| Campo | YouTube | TikTok | Instagram | Facebook |
|---|---|---|---|---|
| Título | 100 caracteres, sin `<` ni `>` | — | — | — |
| Texto | Descripción de 5000 bytes | 2200 caracteres | 2200 caracteres y 30 hashtags | Sin límite práctico |
| Etiquetas | 500 caracteres en total | — | — | — |
| Duración | Short hasta 3 min | 3 s mínimo | 3 s a 15 min | 3 a 90 s |

## 8. Estilo de texto por plataforma

- **YouTube Shorts.** Título: el gancho con la palabra clave al principio, idealmente menos de 70 caracteres. Descripción: una o dos frases de contexto, el crédito y de 3 a 5 hashtags. Etiquetas: de 5 a 10, sin `#`.
- **TikTok.** Gancho corto (se ven unos 150 caracteres sin desplegar), una pregunta para los comentarios si encaja, el crédito y de 3 a 5 hashtags (mezcla de nicho y amplios).
- **Instagram Reels.** La primera línea es el gancho (se cortan unos 125 caracteres antes de "más"). Después, el contexto, el crédito y de 3 a 5 hashtags.
- **Facebook.** Una o dos frases, el crédito y de 1 a 3 hashtags.

En todas: el título y el texto no pueden afirmar nada que el clip no muestre, ni atribuir a alguien palabras que no dijo.

## 9. Derechos

- `propio` y `autorizado`: se pueden publicar en modo automático.
- `sin_verificar`: contenido de terceros sin permiso confirmado. Solo se publica con aprobación expresa, siempre con crédito a la fuente. Riesgos: reclamaciones de Content ID (los ingresos pasan al titular), bloqueo del video o avisos por derechos de autor que pueden llevar al cierre de la cuenta.

## 10. Varias cuentas

Cada plataforma admite varias cuentas **propias**. La de siempre se llama `principal`; las demás llevan el alias que elijas (minúsculas, números y guiones).

**Dar de alta una cuenta**

1. Crea la cuenta en la plataforma, a mano. En Instagram tiene que ser profesional (empresa o creador).
2. Añádela en `config.json` → `plataformas.<p>.cuentas` (si la cuenta es de un espacio, en `espacios/<nombre>/legion/03-publicador/config.json`; las de Lalo Ocampo están en el espacio `lalo`):
   `{ "alias": "urbano", "activa": true, "linea": "música urbana: Blessd, Kris R, Ryan Castro" }`
   `linea` dice de qué va la cuenta; el Publicador reparte los clips por ahí (`"todo"` los recibe todos). El orden de la lista es el orden de reparto.
3. Autorízala en una ventana propia de PowerShell, en la PC que publica (la que trabaja en ese espacio: el script solo conoce las cuentas del espacio de su PC, CLAUDE.md «Espacios»):
   `powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma <p> -Cuenta urbano`
   En el navegador hay que entrar con **esa** cuenta, no con la principal.
4. Comprueba con `publicar.ps1 estado`: la fila de la cuenta debe mostrar `"token": "valido"` y su `nombre` correcto.

Las credenciales de cada cuenta quedan en el mismo archivo fuera del proyecto, bajo `<plataforma>@<alias>`.

**Qué pide cada plataforma por cuenta**

| Plataforma | Por cada cuenta nueva | Límite que se comparte entre cuentas |
|---|---|---|
| YouTube | Otro canal; se autoriza con el mismo cliente OAuth. En la pantalla de Google se elige el canal (si una cuenta de Google tiene varios canales, aparecen todos) | El cupo es **del proyecto**, no del canal: 100 subidas al día entre todos los canales que use ese proyecto, aunque estén en PCs distintas |
| TikTok | Añadirla en *Target users* del sandbox e iniciar sesión con ella al autorizar | Los 5 borradores pendientes son por cuenta |
| Instagram | Añadirla a la app de Meta (como evaluador mientras la app esté en desarrollo) y generar su token | Unas 50 publicaciones por API cada 24 h, por cuenta |
| Facebook | Otra página, con su token de página | — |

**Cómo se reparte**

- Un video va como mucho a **una cuenta por plataforma**. El script rechaza subir el mismo archivo a una segunda cuenta (`repetido`).
- Para que un mismo momento salga en varias cuentas, el Clipero corta **variantes**: otra edición del momento, con otro corte, otro gancho y otro estilo de subtítulos (`legion/02-clipero/metodologia.md` §7). Corta tantas como cuentas activas encajen con el clip, hasta `variantes.max_por_momento`.
- Entre dos versiones de un mismo momento en la misma plataforma pasan al menos `separacion_piezas_horas`.
- Cada cuenta respeta su `max_por_dia` (el suyo o el de la plataforma).

**Lo que no se hace**

- Subir el mismo video a varias cuentas, ni alterarlo (espejo, deformación, grano, filtros, velocidad, metadatos) para que la plataforma no lo reconozca. Eso es evadir sus controles de contenido repetido: incumple sus normas y, cuando lo detectan, cierran juntas todas las cuentas relacionadas.
- Automatizar cuentas fuera de las APIs oficiales (granjas de teléfonos, emuladores, navegadores automatizados) o usar cuentas compradas o ajenas.
- Crecer por número de cuentas en vez de por contenido: las cuentas que solo republican material de otros pierden alcance en Instagram y YouTube. Pocas cuentas con línea clara rinden más que muchas iguales.

## 11. Panel y vistas

`publicar.ps1 panel` lee las vistas de lo publicado y escribe `salidas/publicador/panel.html`: por cada pieza (un momento y sus variantes), cuántas versiones tiene, en qué cuentas salió y cuánto trajo cada una; y por cada cuenta, lo subido hoy frente a su tope. El Publicador lo regenera al final de cada ciclo. Se abre con doble clic.

Qué hace falta para leer las vistas:

| Plataforma | Qué lee | Requisito |
|---|---|---|
| YouTube | Vistas, me gusta, comentarios | Nada más: el permiso de lectura ya se pide al autorizar |
| Instagram | Me gusta y comentarios siempre; vistas y compartidos | Para las vistas, el token necesita `instagram_business_manage_insights` (`instagram_manage_insights` con `"api": "facebook"`). Añádelo en la app, genera el token de nuevo y repite `autorizar` |
| Facebook | Vistas, me gusta, comentarios | `pages_read_engagement` y `read_insights` en el token de página |
| TikTok | Vistas, me gusta, comentarios, compartidos | Añadir el scope `video.list` a la app, poner `tiktok.leer_metricas: true` y repetir `autorizar` en cada cuenta. Solo da datos de videos públicos |

Si falta un permiso, el panel sigue funcionando: muestra la raya en esa columna y lo dice en *Avisos*. Las llamadas de vistas se escribieron según la documentación de cada API y aún no se han probado con cuentas reales: la primera pasada con credenciales dirá si alguna necesita ajuste.
