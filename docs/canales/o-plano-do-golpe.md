# Canal en portugués de robos («Assim Roubaram»): paquete para crearlo

El nombre lo eligió Santiago el 2026-12-10 entre cuatro opciones; antes se había propuesto «O Plano do Golpe». El archivo conserva su nombre para no romper los enlaces.

Decisión D-35 (2026-12-10). Es el tercer canal de robos, hermano de El Plano del Golpe (español) y de Getaway Kings (inglés). Cada caso sale en los tres canales, en distinto orden, para saber qué casos funcionan y cuáles no.
- **Producción:** en la PC de Santiago, con el encargo `enc-golpe-pt`, el formato `robo-con-mecanismo` y el tema `expediente`. El guion se escribe en portugués de Brasil y lleva `"idioma": "pt"`.
- **Publicación:** con la cuenta `golpe-pt` de `legion/03-publicador/config.json` (en la raíz y apagada hasta que exista el canal). Lleva su propio aviso educativo en portugués.

**Estado (2026-12-10):** falta crear el canal (§5) y autorizar la cuenta (§6). La voz ya está elegida (§7). Sin el canal no se produce ni se gasta nada.

## 1. Datos del canal

| Campo | Valor |
|---|---|
| Nombre | **Assim Roubaram** (elegido el 2026-12-10). Es la fórmula de los títulos que funcionan («Así ROBARON…») convertida en marca. El logo sirve igual, porque no lleva texto |
| Identificador | `@assimroubaram` (el 2026-12-10 no aparecía tomado en YouTube; si al crearlo sale ocupado, `@assimroubaramtv` o `@assimroubarambr`) |
| Idioma | Portugués (Brasil) |
| País en la configuración | El país real de quien lleva el canal (lo pide el Programa de socios; no se cambia para aparentar Brasil) |
| Categoría de los videos | Educación (27) |
| Público | **No** es contenido creado para niños |

## 2. Descripción (copiar tal cual)

```
Roubos reais que pareciam impossíveis, explicados com o seu mecanismo.

No canal Assim Roubaram, desenhamos cada golpe famoso (o túnel, o cofre, a rota de fuga) e contamos o detalhe que acabou entregando os ladrões. Casos do Brasil, da América Latina e do mundo, com fontes verificadas em cada vídeo.

Contamos o que aconteceu e como foram pegos, nunca como repetir. As cenas são recriações desenhadas; os dados vêm de sentenças, imprensa e investigações que citamos na descrição de cada vídeo.

Vídeos novos toda semana. Inscreva-se e ative o sininho.
```

## 3. Palabras clave del canal

```
assim roubaram, roubos famosos, roubos reais, o roubo do século, assaltos famosos, assalto a banco, furto ao Banco Central, golpes famosos, casos reais, crime real, true crime em português, documentário em português, túnel Banco Central Fortaleza, hackers bancos, histórias reais, mistérios reais
```

## 4. Logo y banner

Listos desde el 2026-12-10 en `Descargas\Assim-Roubaram-canal\` (PC de Santiago). Son propios y del mismo estilo que El Plano del Golpe: dibujados con Canva, sin costo. El título del banner se escribió con código (Anton plateado con brillo rojo).
- **Logo:** `perfil-800x800.png`. Es la máscara blanca con el plano y la ruta roja que termina en una X, bajo una capucha negra de borde rojo. Se lee bien a 98 px. Hay otra opción, la bóveda con la ruta roja: `otra-opcion-perfil-boveda.png`.
- **Banner:** `banner-2560x1440.jpg`. Lleva la bóveda abierta, los planos y la banda de encapuchados; encima, «ASSIM ROUBARAM» y «Roubos reais, explicados com o seu mecanismo». El título y el subtítulo caben completos en la zona segura del centro (1546 × 423), así que se ven también en el celular y en la TV.

## 5. Lo que se hace al crearlo

1. Crea el canal de marca con el nombre y el identificador de §1, en la misma cuenta de Google de El Plano del Golpe.
2. Pega la descripción (§2) y las palabras clave (§3).
3. **Verifica el canal con un teléfono.** Sin eso, YouTube no deja subir videos de más de 15 minutos ni poner miniaturas propias.
4. En *Configuración > Valores predeterminados de subida*:
   - privado;
   - categoría Educación;
   - idioma del video y del título: portugués;
   - no es para niños.
5. Pásale a Claude el `canal_id`, que empieza por `UC` (*Configuración > Canal > Configuración avanzada*), o el enlace del canal.

## 6. Lo que se hace después (Santiago, en su PC)

1. Claude pone el `canal_id` en la cuenta `golpe-pt` y la enciende.
2. Santiago la autoriza en su PowerShell. La primera línea hace que solo esa ventana trabaje en la raíz:
   ```
   $env:LEGION_ESPACIO = 'raiz'
   powershell -NoProfile -ExecutionPolicy Bypass -File legion/03-publicador/publicar.ps1 autorizar -Plataforma youtube -Cuenta golpe-pt
   ```
   En el navegador, elige el canal **Assim Roubaram**, no la cuenta personal.
3. Cada video sube **privado** y sigue el manual de YouTube (D-22).

## 7. Voz

**Elegidas (D-36, sin preguntar):** «Felipe» y Welliton, alternadas, un video cada una, empezando por «Felipe». Se cambian si Santiago lo pide.

Voces de Brasil de la biblioteca de ElevenLabs que se usan por AI33, como Bruno y Ángel en El Plano del Golpe. Las muestras se oyen gratis en el navegador. Como en el canal en español, se alternan dos voces, un video cada una.

| Voz | Cómo suena | Muestra |
|---|---|---|
| «Felipe» (`elevenlabs_O1fV5oaTW3cWjIyK8Kxa`) | Grave y rasposa, adulto | [oír](https://storage.googleapis.com/eleven-public-prod/database/workspace/f9acb29f1ecb46a590394b00c91ea114/voices/O1fV5oaTW3cWjIyK8Kxa/5515ae07-26d5-45a3-9b57-568d640c2ff1.mp3) |
| Welliton (`elevenlabs_VtMklhKDP2Y2mBvBbLwL`) | Cálida y grave, adulto | [oír](https://storage.googleapis.com/eleven-public-prod/database/workspace/f3d8a4577a1f4d6f8a45d89c1ad37af8/voices/VtMklhKDP2Y2mBvBbLwL/7a4f3f89-5fc6-4a8d-b6e2-9dfd7bfe9684.mp3) |
| James (`elevenlabs_WrT2M515LQuE5m5EYh0W`) | Grave, adulto | [oír](https://storage.googleapis.com/eleven-public-prod/database/workspace/b2a9f1bbf7fb4a4d9a91669976e11a3f/voices/WrT2M515LQuE5m5EYh0W/89IUQBQ9QuGB9xJVfRIL.mp3) |
| Lucas Farias (`elevenlabs_cbaZLMqOjXT0XcuvXw4T`) | Grave y tranquila, joven | [oír](https://storage.googleapis.com/eleven-public-prod/database/workspace/c76e00810bfc4c179b76f15f49edff38/voices/cbaZLMqOjXT0XcuvXw4T/22787fe7-1cb6-4862-b68c-cccd9b8fba0b.mp3) |
| Marcio (`elevenlabs_plASsyS7JE6GCAvx9uIc`) | De gancho viral, adulto | [oír](https://storage.googleapis.com/eleven-public-prod/database/workspace/bfbe899cc4464016ac74a27cc6133fe3/voices/plASsyS7JE6GCAvx9uIc/yPhTbZYkxFu3UALRxOZv.mp3) |
| Alex Pinhol (`elevenlabs_xSg25W5Mu4ofKLjuHVJj`) | Narrador de São Paulo, adulto | [oír](https://storage.googleapis.com/eleven-public-prod/database/workspace/b901d59bfd9d42d9b5de74c09d77a826/voices/xSg25W5Mu4ofKLjuHVJj/4440d841-6e0b-4dc9-b4fb-0df7461fc3a1.mp3) |

Hay más: `node animados/herramientas/voz.mjs --voces-ai33 --idioma=Portuguese narrator`. Cada largo de 15 min cuesta unos 14.500 créditos de AI33, igual que en español.

## 8. Orden de los casos (D-35)

Ningún caso queda en la misma posición en dos canales:

| # | El Plano del Golpe | Getaway Kings | Assim Roubaram |
|---|---|---|---|
| 1 | Fortaleza | Loomis Fargo | Amberes |
| 2 | Valledupar | Bonnie y Clyde | Fortaleza |
| 3 | Banco Río | Fortaleza | Carbanak |
| 4 | Carbanak | Amberes | Banco Río |
| 5 | Amberes | D. B. Cooper | Bonnie y Clyde |
| 6 | Loomis Fargo | Valledupar | D. B. Cooper |
| 7 | Bonnie y Clyde | Banco Río | Valledupar |
| 8 | D. B. Cooper | Carbanak | Loomis Fargo |

Los casos nuevos se estrenan en un canal y después entran en los otros dos (skill `encargo`, paso B.2).

## Miniaturas

Las mismas de El Plano del Golpe (`robo-con-mecanismo.md` §7): el dibujo de los protagonistas con Canva y `node animados/herramientas/miniatura-canal.mjs <id> --canal=plano-del-golpe`, con los textos en portugués (`--dato="FORTALEZA · 2005"`, `--sello=CAPTURADOS`, `FORAGIDOS` o `SEM SOLUÇÃO`). El dibujo se hace de nuevo para cada canal, con su propio ángulo (D-35).
