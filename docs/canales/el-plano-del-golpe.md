# Canal «El Plano del Golpe»: paquete para crearlo

Decisión D-30 (2026-12-08). Felipe crea el canal (D-09); Santiago lo conecta. Los videos los produce la PC de Santiago con `/encargo producir enc-robos-famosos`.

**Estado (2026-12-09):** canal creado como `@elplanodelgolpe`, con su logo y su banner. Falta su `canal_id` en la cuenta `robos` y autorizarla (§6).

## 1. Datos del canal

| Campo | Valor |
|---|---|
| Nombre | El Plano del Golpe |
| Identificador | `@elplanodelgolpe` |
| Idioma | Español |
| País | Colombia |
| Categoría de los videos | Educación (27) |
| Público | **No** es contenido creado para niños |

## 2. Descripción (copiar tal cual)

```
Robos reales que parecían imposibles, explicados con su mecanismo.

En El Plano del Golpe dibujamos cada golpe famoso (el túnel, la bóveda, la ruta de escape) y contamos el detalle que terminó delatando a los ladrones. Casos de Colombia, Latinoamérica y el mundo, con fuentes verificadas en cada video.

Contamos lo que pasó y cómo los atraparon, nunca cómo repetirlo. Las escenas son recreaciones dibujadas; los datos vienen de sentencias, prensa e investigaciones que citamos en la descripción de cada video.

Videos nuevos cada semana. Suscríbete y activa la campana.
```

## 3. Palabras clave del canal

```
robos famosos, robos reales, el robo del siglo, atracos famosos, robos a bancos, estafas famosas, golpes famosos, casos reales, crimen real, true crime en español, documental en español, túnel banco central, robo banco de la república, hackers bancos, historias reales
```

## 4. Logo y banner

Los hizo Santiago con ChatGPT el 2026-12-09, en estilo cinematográfico oscuro, con el azul de plano `#0d2238` y el rojo `#ff3b30` de los videos. Están en la PC de Santiago, en `Descargas\El-Plano-del-Golpe-canal\` (las imágenes no viajan por GitHub):
- **Logo** (`perfil-800x800.png`): un ojo cuyo iris es el disco de una caja fuerte, con una ruta roja discontinua que termina en una X. Se recortó por dentro del aro blanco del original para que llene el círculo de YouTube.
- **Banner** (`banner-2560x1440.jpg`): cinco encapuchados con la máscara del canal (blanca, con líneas de plano y la ruta roja con su X) frente a la puerta de una bóveda. Arriba van «EL PLANO DEL GOLPE» y «Robos reales, explicados con su mecanismo». El título y el subtítulo se bajaron a la franja de 1546 x 423 del centro, que es lo único que se ve en computador y celular; los bordes son la misma imagen, desenfocada.
- **La máscara** es el símbolo del canal: si se usa en miniaturas o en videos, va siempre igual, y nunca se parece a la de Dalí ni a otra de una serie.

## 5. Lo que hace Felipe al crearlo

1. Crea el canal de marca con el nombre y el identificador de §1 (si `@elplanodelgolpe` ya no está libre, avisa antes de escoger otro).
2. Pega la descripción y las palabras clave.
3. **Verifica el canal con un teléfono.** Sin eso, YouTube no deja subir videos de más de 15 minutos (los nuestros duran de 12 a 16) ni poner miniaturas propias.
4. En la configuración de subida predeterminada pone: «no es para niños», categoría Educación e idioma español.
5. Le pasa a Santiago el `canal_id` (empieza por `UC`).

## 6. Lo que hace Santiago después

1. Pone el `canal_id` en la cuenta `robos` de `legion/03-publicador/config.json`.
2. La autoriza en la PC que publica. La de Santiago trabaja en el espacio `lalo` y la cuenta `robos` es de la raíz: la primera línea hace que solo esa ventana trabaje en la raíz, sin tocar `espacio.local.json`.
   ```
   $env:LEGION_ESPACIO = 'raiz'
   powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma youtube -Cuenta robos
   ```
   Usa el mismo cliente OAuth de Google Cloud que los canales de GTA. En el navegador, elige el canal **El Plano del Golpe**, no la cuenta personal.
3. Cada video sube **privado** y sigue el manual de YouTube (D-22).
