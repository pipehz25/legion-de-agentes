# Canal «El Plano del Golpe»: paquete para crearlo

Decisión D-30 (2026-12-08). Felipe crea el canal (D-09); Santiago lo conecta. Los videos los produce la PC de Santiago con `/encargo producir enc-robos-famosos`.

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

Los dibujamos con el mismo motor de los videos (tema `expediente`), así que no gastan créditos de Higgsfield. Santiago los entrega cuando el tema esté listo. La idea:
- **Logo** (800 x 800, que se lea a 98 px): fondo azul de plano `#0d2238` y la puerta de una bóveda dibujada en blanco, como plano. Una línea roja discontinua `#ff3b30` entra por abajo y termina en una X.
- **Banner** (2560 x 1440, con lo importante dentro de los 1546 x 423 del centro): cuadrícula técnica azul y una ruta roja discontinua que va de una casa a una bóveda. Encima, «EL PLANO DEL GOLPE» y, debajo, «Robos reales, explicados con su mecanismo».

## 5. Lo que hace Felipe al crearlo

1. Crea el canal de marca con el nombre y el identificador de §1 (si `@elplanodelgolpe` ya no está libre, avisa antes de escoger otro).
2. Pega la descripción y las palabras clave.
3. **Verifica el canal con un teléfono.** Sin eso, YouTube no deja subir videos de más de 15 minutos (los nuestros duran de 12 a 16) ni poner miniaturas propias.
4. En la configuración de subida predeterminada pone: «no es para niños», categoría Educación e idioma español.
5. Le pasa a Santiago el `canal_id` (empieza por `UC`).

## 6. Lo que hace Santiago después

1. Pone el `canal_id` en la cuenta `robos` de `legion/03-publicador/config.json`.
2. La autoriza en la PC que publica:
   ```
   powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma youtube -Cuenta robos
   ```
3. Cada video sube **privado** y sigue el manual de YouTube (D-22).
