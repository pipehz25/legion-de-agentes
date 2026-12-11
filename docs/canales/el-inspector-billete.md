# El Inspector Billete: paquete para crear el canal

Decisión D-37 (2026-12-11). Canal nuevo en español sobre **cómo funciona por dentro el dinero sucio**: lavado, fraudes, pirámides y trampas, y la huella que delató a cada uno. Tiene diseño propio, distinto al de todos los canales anteriores: dibujo a mano en papel crema, con un personaje nuestro, el Inspector.

- **Referencia:** el video de Dinero Desarmado que mandó Santiago (`datos/narrador/referencias/youtube-MsGGJ1w5bW4/`). De ahí se toma la forma; ni su personaje, ni sus frases, ni sus imágenes.
- **Producción:** PC de Santiago, encargo `enc-dinero-ilustrado`.
- **Publicación:** cuenta `inspector` de `legion/03-publicador/config.json` (en la raíz). Está apagada hasta tener el canal.
- **Muestra del estilo:** `animados/propios/muestra-cuaderno/` (17 segundos). El video está en `Descargas\Narrador-encargos\enc-dinero-ilustrado\muestra-estilo.mp4`.

## 1. Datos del canal

| Campo | Valor |
|---|---|
| Nombre | **El Inspector Billete** (propuesto por Claude; Santiago lo puede cambiar) |
| Identificador | `@elinspectorbillete` (libre el 2026-12-11). Si sale ocupado: `@inspectorbillete` |
| Otros nombres libres | La Plata Sucia (`@laplatasucia`), La Plata No Cuadra (`@laplatanocuadra`) |
| Idioma | Español |
| País en la configuración | El país real de quien lleva el canal |
| Categoría de los videos | Educación (27) |
| Público | **No** es contenido creado para niños. Aquí importa más que en los otros, porque los dibujos pueden confundir a YouTube |

## 2. Descripción (copiar tal cual)

```
El dinero siempre deja huellas. El Inspector Billete las sigue.

Aquí dibujamos cómo funcionan por dentro los grandes fraudes: el lavado de dinero, las pirámides, las empresas de papel y las trampas que parecen un buen negocio. Y, sobre todo, el detalle que los delató.

Casos reales y juzgados de Colombia, América Latina y el mundo, con fuentes en cada video. Contamos cómo los descubrieron, nunca cómo repetirlo. No damos consejos de inversión ni legales.

Videos nuevos cada semana. Suscríbete y acompáñanos en el próximo caso.
```

## 3. Palabras clave del canal

```
el inspector billete, lavado de dinero, lavado de activos, fraudes financieros, estafas reales, pirámides financieras, esquema ponzi, dinero sucio, empresas fachada, paraísos fiscales, casos reales, finanzas explicadas, cómo funciona, documental animado, educación financiera, Colombia
```

## 4. Logo y banner

En `Descargas\Inspector-Billete-canal\` (PC de Santiago). Los dibuja `node animados/herramientas/cuaderno-arte.mjs canal <carpeta>`.
- **Logo:** `perfil-800x800.png`. El Inspector con la lupa en el ojo; cabe completo en el círculo de YouTube.
- **Banner:** `banner-2560x1440.jpg`. El letrero cabe en la zona segura y se lee en el celular.

## 5. Lo que se hace al crearlo

1. En la misma cuenta de Google de El Plano del Golpe, entra a https://www.youtube.com/account y elige **Añadir o gestionar canales > Crear un canal**. Usa el nombre y el identificador de §1.
2. Pega la descripción (§2) y las palabras clave (§3), y sube el logo y el banner.
3. **Verifica el canal con un teléfono.** Sin eso YouTube no deja poner miniaturas propias.
4. Pásale a Claude el enlace del canal.
5. Cuando Claude avise que la cuenta está encendida, doble clic en `herramientas\conectar-inspector.cmd` y elige el canal **El Inspector Billete**.

## 6. Reglas propias

- Se explica cómo funciona y **cómo los atraparon**, con casos ya juzgados y fuentes oficiales. Nunca pasos para lavar dinero, evadir impuestos o saltarse controles.
- Sin consejos de inversión, de impuestos ni legales.
- Personas reales, solo con hechos de sentencias o de la fiscalía. Lo que no está condenado se dice así («la fiscalía lo acusa de…»).
- Las estafas a gente común se cuentan como prevención.
- Todo lo demás, según el manual de YouTube (D-22): sube privado y con el aviso educativo.
