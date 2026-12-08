# Formatos aprendidos (encargos, D-29)

Un **formato** es la receta de un tipo de video que está funcionando. El Narrador la saca de un video de referencia que una persona del equipo le pasa con `/encargo`, y la va corrigiendo con lo que esa persona le dice. Con la receta escrita, el Narrador produce videos propios de ese tipo una y otra vez, también en un loop (`/loop 24h /encargo producir <id> 2`).

**Los agentes solo aprenden lo que queda escrito aquí.** Entre un chat y otro no recuerdan nada: una corrección que no quede en el formato se pierde.

## 1. Qué se replica y qué no

**Se replica la forma:**
- el tipo de tema y la promesa;
- la forma del gancho;
- la estructura por tramos y la duración;
- el ritmo: cada cuánto cambia la imagen y cuántas palabras por minuto;
- el tipo de imagen, traducido a nuestro motor;
- la forma del título y de la miniatura.

**No se copia nunca el contenido:**
- el guion, sus frases ni su traducción;
- el título exacto ni la miniatura;
- imágenes, clips, música ni voz;
- el nombre, el logo, los personajes ni la estética reconocible del canal.

El tema puede coincidir, porque los hechos no tienen dueño. Pero el guion sale de nuestras fuentes y con nuestro ángulo, y nunca sigue la referencia punto por punto.

**Por qué:**
- YouTube desmonetiza canales enteros por contenido repetido o reutilizado (`docs/ESTRATEGIA.md` §3).
- Copiar trae reclamos de derechos.
- Un canal que es la copia de otro no crece: la gente ya vio ese video.

**Si la referencia es de un canal nuestro** (lo dice la persona), lo nuestro se puede reutilizar. Aun así, cada video tiene que ser distinto (NARRADOR.md §3).

**Lo que no cambia con ningún formato:**
- la verdad y las dos fuentes por dato;
- los límites del nicho (`nichos.json`);
- el contenido 100 % nuestro;
- el manual de YouTube (D-22): privado primero, 25 etiquetas, aviso educativo y Shorts de 60 s como máximo;
- la voz y el gasto aprobados de cada PC.

Si una instrucción choca con algo de esto, no se guarda. Se le explica a la persona y se le propone lo más parecido que sí se puede.

## 2. Cómo se escribe un formato

- Un archivo por formato: `animados/contenido/formatos/<slug>.md`, con el slug en minúsculas, sin tildes y con guiones.
- Si llega otra referencia del mismo tipo, se agrega a ese archivo y no se crea otro.
- Va en español, con reglas concretas y medibles («una imagen nueva cada 2 a 3 s», no «ritmo rápido»).
- Cada regla sale de algo que se vio en la referencia (sus números de `referencia.json`, sus cuadros, su transcripción) o de una instrucción de la persona.
- Lo que nuestro motor no puede hacer (video real, caras realistas, metraje de archivo) se traduce a lo que sí hace: plantillas de `animados/plantillas/`, personajes dibujados, mapas, cifras animadas y fotos de Commons como elemento. Si falta una plantilla, se anota como propuesta en §5; no se fuerza.

### Plantilla

```markdown
---
formato: <slug>
nombre: <nombre corto>
tipo: short            # short (vertical, ≤ 59,5 s, como /turno-shorts) | largo (horizontal, como /turno-narrador)
orientacion: vertical  # vertical | horizontal
duracion: 55-59 s      # o «8-10 min»
palabras: 150-170
caracteres_max: 1000   # tope de texto para la voz; en un largo, el total del guion
voz_velocidad: 1.1     # ajustes_voz.speed (ElevenLabs) o velocidad (AI33)
pausa: 0.12            # segundos entre frases
musica: <id del catálogo de sonido.mjs o «la del nicho»>
nicho: <nicho de nichos.json o «varios»>
tema_visual: <archivo | mercado | expedicion | cosmos | expediente | ...>
referencias:
  - <url> · <vistas> vistas · <suscriptores> suscriptores · <fecha de publicación>
creado: <AAAA-MM-DD> por <pc>
---

# <Nombre del formato>

## 1. Qué es y por qué funciona
Dos o tres frases y los números de la referencia: vistas, suscriptores, vistas por suscriptor y veces la mediana del canal.

## 2. El gancho (primeros 3 a 5 s)
La forma del gancho y 3 a 5 moldes con ejemplos de forma, nunca frases de la referencia. Qué se ve en el cuadro 0.

## 3. Estructura por tramos
| Tramo | Segundos | Qué pasa | Escenas nuestras | Sonido |
|---|---|---|---|---|

## 4. Ritmo y medidas
Cortes por minuto de la referencia y su equivalente para nosotros (una escena cada X s), palabras por minuto, velocidad de voz, pausas, número de escenas y número de efectos.

## 5. Imagen: cómo se traduce a nuestro motor
Qué plantillas sirven para cada tramo, el tema visual y la paleta. Lo que el motor no tiene va como propuesta.

## 6. Voz, música y sonido
Tono, persona (tú, él, nosotros), velocidad y música. Los efectos van en `sonido.efectos`.

## 7. Título, miniatura y textos
La forma del título (largo, palabras gancho, mayúsculas, emojis) y de la miniatura (qué se ve, cuánto texto), siempre con diseño nuestro.

## 8. Qué NO se copia de esta referencia
Lo concreto de este canal: sus frases, su personaje, su logo, su orden de datos, su música.

## 9. Antes de darlo por bueno
- [ ] ...

## 10. Instrucciones recibidas
| Fecha | De | Instrucción (literal) | Dónde quedó |
|---|---|---|---|
```

## 3. Cómo aprende (instrucciones)

Cuando la persona corrige algo (`/encargo <id> <corrección>` o en el chat):
1. Se revisa que no choque con lo de §1.
2. Se reescribe como regla en la sección que toca (2 a 9) y, si cambia la duración o el tipo, en la cabecera.
3. Se copia literal en §10, con la fecha, quién la dio y dónde quedó.

Si solo vale para un video («en este pon más mapas»), va en la nota de ese tema en `datos/narrador/encargos.json`, no en el formato.
