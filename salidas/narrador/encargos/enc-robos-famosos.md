# Encargo enc-robos-famosos: canal de robos y estafas reales

**Referencia:** «Un TÚNEL de 80 metros para ROBAR 165 MILLONES de un Banco Central» (Después de esto). Tiene 516.975 vistas en 42 días, en un canal de 1.020 suscriptores: 507 vistas por suscriptor y 207 veces la mediana del canal (2.500). **Cumple el criterio** (más de 10.000 vistas en un canal de menos de 10.000 suscriptores). Dura 33:27; en los 15 min analizados va a 136 palabras por minuto, con un corte cada 4,4 s.

**El formato en 5 líneas** (`animados/contenido/formatos/robo-con-mecanismo.md`):
1. Video largo horizontal de 12 a 16 min (1.650 a 2.000 palabras), con un gancho de 60 a 90 s y 6 capítulos; de cada uno salen 4 o 5 Shorts.
2. Gancho de tres cifras desde el cuadro 0, el descubrimiento, lo que parecía imposible y una pregunta que queda abierta hasta el error.
3. Capítulos: el lugar más seguro, la fachada, el mecanismo, el golpe, el detalle que los delató y lo que cambió.
4. Una escena cada 4 a 6 s, voz sin acelerar (unas 130 palabras por minuto) y una pregunta al espectador cada 2 o 3 min.
5. Título «Así ROBARON + lugar + país + cifra», y miniatura con nuestra escena del mecanismo, sin caras reales.

**Qué cambiamos para que sea nuestro:**
- el mecanismo dibujado (ruta, corte, cifras que cuentan) en vez de recreaciones fotorrealistas;
- el ángulo del error que los delató y la mirada desde Colombia y Latinoamérica, en vez de la violencia que vino después;
- personajes dibujados por su rol;
- nada de su gancho, sus capítulos, su orden ni su miniatura;
- voz y tema visual propios (D-17).

El nicho nuevo `robos` ya está en `nichos.json`, con su línea roja: se cuenta el caso, nunca cómo repetirlo.

**Los 5 temas** (en `datos/narrador/encargos.json`, cada uno con 3 a 6 fuentes):
1. `en-banrep-valledupar` · Así ROBARON el BANCO de la REPÚBLICA: 24.000 MILLONES en un puente festivo. Ángulo: los «billetes vallenatos». El banco publicó las series y la mayor parte del botín dejó de valer.
2. `en-tunel-fortaleza` · Así ROBARON 164 MILLONES al Banco Central de BRASIL (y un CAMIÓN los delató). Ángulo: el rastro del dinero. Cuatro días después, una carreta con 11 carros pagados en efectivo cayó en Minas Gerais.
3. `en-banco-rio-acassuso` · Así ROBARON el BANCO RÍO de Argentina: 145 CAJAS y un escape por el DESAGÜE. Ángulo: el tiempo como mecanismo. Además, el mito de que fue «sin armas» y la llamada de una esposa.
4. `en-diamantes-amberes` · Así ROBARON 100 MILLONES en DIAMANTES en Bélgica… y los delató un SÁNDWICH. Ángulo: la basura que dejaron en un campo.
5. `en-carbanak` · Así ROBARON 100 BANCOS sin entrar a ninguno: hasta 1.000 MILLONES de dólares. Ángulo: prevención (todo empezó con un correo) y la cifra puesta a prueba.

**Costo de voz por video:** de 9.600 a 11.600 caracteres, unos 11.000 a 13.000 créditos de AI33 (a 1,12 por carácter, como en D-28). Los Shorts no gastan voz: salen del video largo con `shorts.mjs`. Cada muestra para escoger voz cuesta unos 450 créditos (D-21).

**Lo que el motor no puede igualar:**
- las recreaciones fotorrealistas, las caras reales y la imagen de cine en 4K;
- calles y planos: `mapa` llega a escala de país. Falta la plantilla `plano` (la prioridad de §5);
- Europa y el mundo (Amberes y Carbanak) no están en `mapa`, y Brasil y Argentina no se pueden resaltar ni tienen bandera;
- un aspecto propio: `cosmos` es provisional (su cielo de estrellas no se quita). Se propone el tema `expediente`.

**Preguntas para Santiago** (ya aprobaste producir; falta la voz para arrancar con `/encargo producir`):
1. **Voz:** ¿cuál usamos? No puede ser Jose ni Nico (D-17). Propuesta: 3 muestras en AI33 de voces graves latinas, de unos 450 créditos cada una, y escoges.
2. **Imagen:** ¿arrancamos con `cosmos`, con el mecanismo contado con mapa de país, cifras y fichas, o programas antes el tema `expediente` y la plantilla `plano`?
3. **Arranque:** ¿empezamos por Valledupar (ventaja de casa) o por Fortaleza (demanda probada tres veces)? ¿Y cómo se llamará el canal, para el «suscríbete» y el paquete de YouTube?
