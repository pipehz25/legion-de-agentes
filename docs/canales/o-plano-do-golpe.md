# Canal en portugués de robos («Assim Roubaram»): paquete para crearlo

El nombre lo eligió Santiago el 2026-12-10 entre cuatro opciones; antes se había propuesto «O Plano do Golpe». El archivo conserva su nombre para no romper los enlaces.

Decisión D-35 (2026-12-10). Es el tercer canal de robos, hermano de El Plano del Golpe (español) y de Getaway Kings (inglés). Cada caso sale en los tres canales, en distinto orden, para saber qué casos funcionan y cuáles no.
- **Producción:** en la PC de Santiago, con el encargo `enc-golpe-pt`, el formato `robo-con-mecanismo` y el tema `expediente`. El guion se escribe en portugués de Brasil y lleva `"idioma": "pt"`.
- **Publicación:** con la cuenta `golpe-pt` de `legion/03-publicador/config.json` (en la raíz). Lleva su propio aviso educativo en portugués.

**Estado (2026-12-10):** el canal ya existe (@AssimRoubaram, `UCCSh5GFiDnO5eS2_sty7UoA`) y la cuenta `golpe-pt` está encendida. Falta que Santiago la conecte (§6); desde ahí `/turno-plano` produce, sube y programa solo. Sin conectar no se produce ni se gasta nada.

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

Listos desde el 2026-12-10 en `Descargas\Assim-Roubaram-canal\` (PC de Santiago), con las imágenes 3D de estilo película animada que Santiago escogió en ChatGPT (personajes originales):
- **Logo:** `perfil-800x800.png`. El ladrón con antifaz, cadena y reloj de oro, y el plano con la ruta roja y la X.
- **Banner:** `banner-2560x1440.jpg`. La banda huyendo en el auto rojo, con «ASSIM ROUBARAM» encima, puesto con código. El título y las cuatro caras caben en la zona segura (1546 × 423) y se ven completos en el celular.
- Otras opciones, en la misma carpeta: el banner sin título, el de la bóveda y los logos de la máscara y de la bóveda.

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

1. Claude puso el `canal_id` en la cuenta `golpe-pt` y la encendió (hecho el 2026-12-10).
2. Santiago la conecta con doble clic en `herramientas\conectar-assim-roubaram.cmd`. Usa la misma app de Google de El Plano del Golpe (`-ClienteDe robos`), así que no hay que pegar el client secret. En el navegador, elige el canal **Assim Roubaram**, no la cuenta personal; si se elige otro, no se guarda nada.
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

**El dibujo va en 3D animado** (tipo película de animación, como el logo y el banner que eligió Santiago el 2026-12-10): personajes caricaturescos con antifaz, noche con luces de colores y el objeto que delató a la banda en primer plano. Nunca la cara de una persona real ni un personaje de una película. Referencia: `salidas/narrador/en-pt-diamantes-antuerpia/miniatura-plano.jpg`.
