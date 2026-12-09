# Encargo enc-getaway-kings: Getaway Kings, robos reales en inglés (D-31)

**La referencia en números:** no hay link, así que el criterio (más de 10.000 vistas en un canal de menos de 10.000 suscriptores) no se puede comprobar. La medida se hereda de la receta de robos: 516.975 vistas en un canal de 1.020 suscriptores, que sí lo cumple. Getaway Kings no pierde nada con el cambio: sus 43 Shorts de gameplay medidos suman 119 vistas, y 19 están en cero.

**El formato en 5 líneas** (`animados/contenido/formatos/real-life-heist.md`):
1. Largo horizontal en inglés de EE. UU., de 10 a 14 min (de 1.600 a 2.000 palabras): gancho de 60 a 90 s y 6 misiones. De cada uno salen 4 o 5 Shorts.
2. Las misiones: el objetivo imposible, la fachada, la barrera, el golpe, **la huida** y lo que los delató, con un veredicto final (BUSTED, UNSOLVED o una tarjeta sobria si hubo muertes).
3. Medidor «MANHUNT» de 0 a 5 estrellas, que solo sube con hechos de la policía con fuente; la ruta de escape en un minimapa y un cartel de misión en cada capítulo.
4. Una escena cada 4 a 6 s, voz a 1,0 y una pregunta al espectador cada 2 o 3 min.
5. Título «[golpe + cifra] — [detalle] Got Them BUSTED» y miniatura con estrellas, cifra enorme y silueta dibujada.

**Qué cambiamos para que sea nuestro:**
- tema propio `leonida` (noche de atardecer neón; especificación completa en §5 para `temas.mjs`);
- HUD, minimapa y sello diseñados por nosotros: sin nada de Rockstar (ni Pricedown, ni WASTED, ni su HUD exacto) y sin «GTA» en miniaturas ni etiquetas;
- la huida como capítulo propio;
- Amberes y Fortaleza se escriben de cero, nunca traducidos de El Plano.

**Los 5 temas** (`datos/narrador/encargos.json`, cada uno con 3 o 4 fuentes):
1. `en-gk-bonnie-clyde`: Bonnie and Clyde's REAL Getaway: Why Police Couldn't Catch Them for Two Years. Ángulo: mito o realidad (golpes de 1.500 dólares o menos) y el trato de los Methvin que los delató. Final sobrio, sin BUSTED.
2. `en-gk-antwerp-diamonds`: They Emptied 123 Boxes in a Diamond Vault — and a Half-Eaten Sandwich Got Them BUSTED. Ángulo: la parada para botar la basura en la huida.
3. `en-gk-loomis-fargo`: He Drove $17 MILLION Out of the Vault in One Night — a $635,000 House Got Them BUSTED. Ángulo: el hombre de adentro huye a México y el gasto de sus cómplices los hunde.
4. `en-gk-fortaleza-tunnel`: They Tunneled Into Brazil's Central Bank for 3.5 TONS of Cash — a Truck Got Them BUSTED. Ángulo: la carreta con 11 carros en la huida.
5. `en-gk-db-cooper`: He Jumped Out of a Jet With $200,000 — and the FBI Never Found Him. Ángulo: la pista de los 5.800 dólares en el río. Veredicto UNSOLVED.

**Voz** (AI33, las tres en inglés de EE. UU. y comprobadas en su catálogo con una consulta que no gasta):
- Verdict, true crime, hombre (`elevenlabs_ZmqEPiBIr4itJeB29TyD`);
- Maven, true crime y misterio, mujer (`elevenlabs_OtHu0lbpdNTqJVqaxDtR`);
- Phil O, grave y de cine, hombre (`elevenlabs_a6YaeYIc6oXYWy63PGIu`).

**Costo:** unos 10.600 caracteres, o unos **11.900 créditos**, por video de 12 min (1,12 créditos por carácter, medido este mes). Con el tope de 11.800 caracteres, unos 13.200. Los Shorts no gastan. Cada muestra cuesta unos 450. Saldo de AI33 hoy: 447.963 créditos.

**Lo que el motor no puede igualar:**
- la imagen 3D realista de un juego (ciudad, carros y persecuciones), el metraje real y las caras reales;
- hoy no hay inglés en el motor (subtítulos, cifras, textos), no hay mapa de EE. UU. ni de Europa y no hay carros, furgones ni jets;
- antes del primer video hay que programar el inglés, `leonida`, el HUD, `mision`, `veredicto` y `minimapa` (formato §5.3, puntos 0 a 2). El logo y el banner están en `docs/canales/getaway-kings.md`.

**Preguntas para Santiago:**
1. **Voz:** ¿Verdict, Maven o Phil O? ¿O dos que se alternen, como en El Plano? Las puedes oír gratis en la web de AI33 o pedir 3 muestras (unos 1.350 créditos).
2. **Primer caso:** Bonnie and Clyde terminó en muertes: no lleva BUSTED y tiene riesgo de anuncios limitados. ¿Arrancamos con Loomis Fargo (sin muertos, todo en EE. UU., final BUSTED) y Bonnie and Clyde de segundo?
3. **Gameplay:** ¿pasamos a privado (sin borrar) los unos 48 Shorts de gameplay de Getaway Kings antes del primer largo? Es lo recomendado para la revisión de monetización (paquete del canal, §6).
