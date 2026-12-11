# Paso a paso: crear un canal y subir un video

Guía fija para cualquier canal nuevo (pedida por Santiago el 2026-12-11). Cuando se crea un canal, Claude la da completa, sin esperar a que se la pidan: un paso a la vez, con el texto listo para copiar y el nombre exacto de cada botón. El YouTube Studio de Santiago está **en inglés**.

## A. Crear un canal

### Antes (Claude)
1. Elegir el nombre y comprobar que el identificador esté libre (`youtube.com/@nombre` da error 404).
2. Dejar el logo (800 × 800) y el banner (2560 × 1440) en `Descargas\<Canal>-canal\`.
3. Escribir `docs/canales/<canal>.md` con la descripción y las palabras clave listas para copiar.
4. Agregar la cuenta **apagada** en `legion/03-publicador/config.json` y crear `herramientas/conectar-<canal>.cmd` (copia de `conectar-inspector.cmd` con otro alias).

### Crearlo (la persona)
1. Entrar a **youtube.com/account** con la cuenta de Google de los canales y elegir **Add or manage your channel(s) > Create a channel**. Nombre e identificador.
2. **Studio > Customization > Profile:**
   - *Picture*: el logo.
   - *Banner image*: el banner.
   - *Description*: la descripción.
   - *Pronouns*, *Links* y *Contact info*: vacíos.
   - Botón **Publish**, arriba a la derecha.
3. **Settings > Channel > Basic info:** país y palabras clave (*Keywords*).
4. **Settings > Channel > Advanced settings:** **No, set this channel as not made for kids**.
5. **Settings > Upload defaults:** *Visibility* Private; en *Advanced settings*, *Category* Education y el idioma del canal. Botón **Save**.
6. **youtube.com/verify:** verificar el canal con el teléfono. Sin eso no se pueden poner portadas propias.
7. Mandarle a Claude el enlace del canal o una captura donde se vea el identificador que empieza por `UC`.

### Conectarlo
1. Claude comprueba que el `UC...` sea de ese canal (la página pública muestra su nombre), lo pone en `config.json` y enciende la cuenta.
2. La persona hace doble clic en `herramientas\conectar-<canal>.cmd` y en el navegador elige **el canal nuevo**, no su cuenta personal. Si sale «Google no ha verificado esta app», *Avanzado > Ir a Legión*. Acepta todos los permisos. Sin la casilla de **Gestionar tus videos**, no se puede subir nada.
3. Claude lo comprueba con `publicar.ps1 estado` (con `$env:LEGION_ESPACIO = 'raiz';` si la cuenta es de la raíz).

## B. Subir un video

**Con el canal conectado, lo sube Claude.** La persona no tiene que hacer nada (D-36):
1. Prepara el paquete: título, descripción, 25 etiquetas y portada.
2. `publicar.ps1 revisar`: sin errores (D-22).
3. `publicar.ps1 subir`: queda **privado**.
4. Revisa que quedó bien procesado y lo publica o lo programa con `publicar.ps1 completar`.
5. Manda el enlace de Studio, borra el MP4 y repite con los Shorts, que salen después de su largo.

**A mano, solo si el canal no está conectado:**
1. **Studio > Create > Upload videos > Select files:** el MP4.
2. *Details:*
   - *Title* y *Description*: los de `salidas/narrador/<id>/youtube.json`.
   - *Thumbnail*: `miniatura.jpg`.
   - *Audience*: **No, it's not made for kids**.
   - **Show more:** *Altered content* **No** (dibujos), *Tags* (las 25), idioma y *Category* Education.
3. *Video elements:* subtítulos (el `.srt`). En *Checks*, esperar a que diga que no hay problemas.
4. *Visibility:* **Private** y **Save**. Después de revisarlo, **Schedule** (programar) o **Public**.
