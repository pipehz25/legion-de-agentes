// cuaderno-dibujos.mjs - Los dibujos y personajes del estilo «cuaderno» (canal El Inspector Billete, D-37).
//
// Lo usa prepara-cuaderno.mjs (las escenas). Todo es dibujo propio hecho con codigo: tinta sobre papel
// crema. Cada dibujo cabe en una caja de -150 a 150 y se apoya en y = 150; cada personaje tiene los
// pies en (0, 0) y mide unos 560.
// En los textos de SVG, los ids llevan {{id}}: montaje.mjs los cambia por el id de la escena.

// ---------- Tinta, colores y trazos ----------
export const INK = "#23201d", ROJO = "#d4352b", AZUL = "#2b62b5", VERDE = "#2f7a3d", AMAR = "#f6d35b", CREMA = "#fffdf6", PAPEL = "#fbf5e6", GRIS = "#b9bec4", PIEL = "#f6d9bb";
const COLOR = { rojo: ROJO, azul: AZUL, verde: VERDE, amarillo: "#b98a12", negro: INK, tinta: INK, gris: "#6a6358" };
export const col = (c, d = INK) => (!c ? d : COLOR[c] || c);
export const h = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
export const n1 = (v) => Number(v).toFixed(1).replace(/\.0$/, "");
export const X = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const P = (d, o = {}) => `<path d="${d}" fill="${o.f || "none"}" stroke="${o.s || INK}" stroke-width="${o.w ?? 6}" stroke-linecap="round" stroke-linejoin="round"${o.o != null ? ` opacity="${o.o}"` : ""}${o.x ? " " + o.x : ""}/>`;
export const C = (x, y, r, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${o.f || "none"}" stroke="${o.s || INK}" stroke-width="${o.w ?? 6}"${o.x ? " " + o.x : ""}/>`;
export const E = (x, y, a, b, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${o.f || "none"}" stroke="${o.s || INK}" stroke-width="${o.w ?? 6}"${o.x ? " " + o.x : ""}/>`;
export const R = (x, y, w, a, o = {}) => P(`M${n1(x)} ${n1(y)} h${n1(w)} v${n1(a)} h${n1(-w)} z`, o);
export const G = (id, dentro, x = "") => `<g id="{{id}}-${id}"${x ? " " + x : ""}>${dentro}</g>`;
export const S = (k, svg, x = 0, y = 0, rot = 0) => `<g transform="translate(${n1(x)} ${n1(y)})${rot ? ` rotate(${rot})` : ""}${k !== 1 ? ` scale(${k})` : ""}">${svg}</g>`;
export const O = (x, y) => `data-o="${n1(x)} ${n1(y)}"`;

// Texto a mano. o: t (tamano), a (ancla), c (color), m (marcador grueso), g (grosor del repaso).
export const TX = (x, y, t, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${n1(o.t || 60)}" text-anchor="${o.a || "middle"}" class="{{id}}-tx${o.m ? " {{id}}-mk" : ""}" style="fill:${col(o.c)}"${o.m ? "" : ` stroke="${col(o.c)}" stroke-width="${o.g ?? 1.6}"`}${o.x ? " " + o.x : ""}>${X(t)}</text>`;
// Ancho medio de una letra (en em): Patrick Hand en mayusculas y Permanent Marker.
export const AM = (m) => (m ? 0.7 : 0.53);
export const anchoTx = (t, tam, m) => String(t).length * tam * AM(m);
export const cabe = (t, ancho, max, min = 26, m = false) => Math.max(min, Math.min(max, ancho / (Math.max(1, String(t).length) * AM(m))));
export function renglones(t, n) {
  const l = [];
  let a = "";
  for (const p of String(t ?? "").split(/\s+/)) {
    if (a && (a + " " + p).length > n) { l.push(a); a = p; } else a = a ? a + " " + p : p;
  }
  if (a) l.push(a);
  return l;
}
// Texto en uno o varios renglones, centrado en (x, y), que cabe en `ancho` x `alto`.
export function parrafo(t, { x = 0, y = 0, ancho = 600, alto = 300, max = 80, min = 30, c, m = false, a = "middle", g } = {}) {
  if (!String(t ?? "").trim()) return { svg: "", w: 0, h: 0, t: 0 };
  let mejor = null;
  for (let k = 1; k <= 5; k++) {
    const total = String(t).length;
    let n = Math.max(Math.ceil(total / k), ...String(t).split(/\s+/).map((p) => p.length));
    let l = renglones(t, n);
    while (l.length > k) l = renglones(t, ++n);
    const largo = Math.max(...l.map((q) => q.length));
    const tam = Math.min(max, ancho / (largo * AM(m)), alto / (l.length * 1.06));
    if (!mejor || tam > mejor.tam + 0.5) mejor = { tam, l, largo };
  }
  const tam = Math.max(min, mejor.tam), paso = tam * 1.06, y0 = y - ((mejor.l.length - 1) * paso) / 2 + tam * 0.34;
  return { svg: mejor.l.map((q, i) => TX(x, y0 + i * paso, q, { t: tam, c, m, a, g })).join(""), w: anchoTx("x".repeat(mejor.largo), tam, m), h: mejor.l.length * paso, t: tam };
}

// ---------- Papel y piezas sueltas ----------
const ACUARELA = { rosa: "#f2d7d0", verde: "#dfe8d4", arena: "#ead9b8", azul: "#d9e4ea", lila: "#e4dcea", amarillo: "#f5e7b2", gris: "#e7e3da", rojo: "#f0c4bb" };
export const mancha = (x, y, a, b, c, o = 0.55) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${ACUARELA[c] || c}" opacity="${o}" filter="url(#{{id}}-acua)"/>`;
export const papel = (c = PAPEL) => `<rect width="1920" height="1080" fill="${c}"/>`;
export function manchas(lista, semilla = 1) {
  const cs = lista && lista.length ? lista : [["rosa", "verde"], ["azul", "arena"], ["verde", "amarillo"], ["arena", "rosa"], ["lila", "azul"]][Math.floor(h(semilla * 3.1) * 5)];
  const sitios = [[430, 360], [1480, 400], [980, 820]];
  return cs.slice(0, 3).map((c, i) => mancha(sitios[i][0] + h(semilla + i) * 160 - 80, sitios[i][1] + h(semilla + i + 9) * 120 - 60, 420 + h(semilla + i + 4) * 140, 280 + h(semilla + i + 6) * 90, c)).join("");
}
export const piso = (y, c = "#ecd9b4") => {
  let s = `<rect x="0" y="${y}" width="1920" height="${1080 - y}" fill="${c}"/>` + P(`M-10 ${y} L1930 ${y}`, { w: 5 });
  for (let i = 0; i < 9; i++) s += P(`M${i * 240} ${y} l${(i - 4) * 46} ${1080 - y}`, { w: 2.5, o: 0.28 });
  return s;
};
export const billete = (x, y, g = 0, k = 1) => S(k, P("M-46 -24 L46 -24 L46 24 L-46 24 Z", { f: "#a9c08a", w: 4 }) + P("M-36 -15 L36 -15 L36 15 L-36 15 Z", { w: 2.5 }) + C(0, 0, 11, { w: 3, f: "#c9d8ae" }), x, y, g);
export const fajo = (x, y, g = 0, k = 1) => S(k, P("M-58 -14 L-30 -44 L70 -44 L58 -14 Z", { f: "#b8cc9a", w: 4 }) + P("M-58 -14 L58 -14 L58 20 L-58 20 Z", { f: "#94ad76", w: 4 }) + P("M58 -14 L70 -44 L70 -8 L58 20 Z", { f: "#7f985f", w: 4 }) + P("M-18 20 L-18 -14 L8 -44 L28 -44 L12 -14 L12 20 Z", { f: "#f1e2bd", w: 4 }) + P("M-52 -4 h30 M-52 8 h30 M20 -4 h32 M20 8 h32", { w: 2 }), x, y, g);
export const moneda = (x, y, k = 1) => S(k, P("M-52 0 v15 a52 18 0 0 0 104 0 v-15", { f: "#dcae38", w: 4 }) + E(0, 0, 52, 18, { f: AMAR, w: 4 }), x, y);
export const flecha = (x1, y1, x2, y2, c = AZUL, curva = -40, id = "") => {
  const L = Math.max(1, Math.hypot(x2 - x1, y2 - y1)), mx = (x1 + x2) / 2 - (curva * (y2 - y1)) / L, my = (y1 + y2) / 2 + (curva * (x2 - x1)) / L;
  const an = Math.atan2(y2 - my, x2 - mx), q = (d) => `${n1(x2 - 34 * Math.cos(an + d))} ${n1(y2 - 34 * Math.sin(an + d))}`;
  return P(`M${n1(x1)} ${n1(y1)} Q${n1(mx)} ${n1(my)} ${n1(x2)} ${n1(y2)} L${q(0.5)} M${n1(x2)} ${n1(y2)} L${q(-0.5)}`, { s: c, w: 10, x: (id ? `id="{{id}}-${id}" ` : "") + 'pathLength="1" stroke-dasharray="1 1"' });
};

// ---------- Dibujos ----------
const oso = (lazo = true) => {
  const M = "#b98050", L = "#e6c397";
  return C(-66, -124, 33, { f: M }) + C(66, -124, 33, { f: M }) + C(-66, -124, 15, { f: L, w: 4 }) + C(66, -124, 15, { f: L, w: 4 })
    + P("M-64 6 C-132 14 -150 74 -116 88 C-90 96 -74 66 -56 48 Z", { f: M }) + P("M64 6 C132 14 150 74 116 88 C90 96 74 66 56 48 Z", { f: M })
    + E(0, 58, 92, 90, { f: M }) + E(0, 70, 55, 54, { f: L, w: 4 }) + E(-84, 120, 50, 34, { f: M }) + E(84, 120, 50, 34, { f: M }) + E(-94, 122, 25, 20, { f: L, w: 4 }) + E(94, 122, 25, 20, { f: L, w: 4 })
    + E(0, -66, 94, 82, { f: M }) + E(0, -40, 42, 31, { f: L, w: 4 }) + E(0, -54, 13, 9, { f: INK, w: 2 }) + P("M0 -46 v12 M-15 -32 q15 12 30 0", { w: 4 }) + C(-34, -82, 8, { f: INK, w: 1 }) + C(34, -82, 8, { f: INK, w: 1 }) + C(-31, -85, 2.5, { f: "#fff", w: 0 }) + C(37, -85, 2.5, { f: "#fff", w: 0 })
    + (lazo ? P("M0 10 L-36 -8 L-36 28 Z M0 10 L36 -8 L36 28 Z", { f: ROJO, w: 5 }) + C(0, 10, 9, { f: ROJO, w: 4 }) : "");
};
const caja = (f = "#d9b27c") => P("M-130 -40 L0 -80 L130 -40 L130 110 L0 150 L-130 110 Z", { f }) + P("M-130 -40 L0 0 L130 -40 M0 0 V150", { w: 5 }) + P("M-66 -60 L64 -20 L64 24", { w: 5, o: 0.6 });
const casaB = (techo = ROJO) => R(-110, -20, 220, 170, { f: "#f3e3c0" }) + P("M-140 -10 L0 -130 L140 -10 Z", { f: techo }) + R(-26, 60, 52, 90, { f: "#8c623d" }) + R(-86, 20, 46, 46, { f: "#cfe0ea", w: 5 }) + R(42, 20, 46, 46, { f: "#cfe0ea", w: 5 });
const lingote = () => P("M-142 96 L-112 4 H48 L78 96 Z", { f: "#e8b93a" }) + P("M-112 4 L-42 -62 H112 L48 4 Z", { f: "#f8de7d" }) + P("M48 4 L112 -62 L144 28 L78 96 Z", { f: "#c4912b" }) + TX(-34, 74, "ORO", { t: 60, g: 2.4 }) + P("M-76 -12 L-34 -48", { s: "#fff", w: 8 });
const arbol = (c = "#7aa06a") => P("M-24 150 L-14 10 H14 L24 150 Z", { f: "#8a5a33" }) + P("M-104 26 C-154 -14 -126 -86 -76 -84 C-64 -146 50 -154 68 -92 C126 -94 152 -22 104 20 C84 62 -84 62 -104 26 Z", { f: c }) + P("M-60 -20 C-50 -50 -20 -50 -10 -24 M14 -54 C28 -78 56 -72 60 -46", { w: 5 });
const tiendaB = (letrero = "TIENDA") => R(-140, -40, 280, 190, { f: "#f3e3c0" }) + R(-118, 30, 120, 90, { f: "#cfe0ea", w: 5 }) + R(34, 20, 74, 130, { f: "#8c623d" }) + C(94, 90, 5, { f: AMAR, w: 3 }) + P("M-150 -60 H150 V-24 q-18 26 -37 0 q-19 26 -38 0 q-18 26 -37 0 q-19 26 -38 0 q-18 26 -37 0 q-19 26 -38 0 q-18 26 -37 0 q-19 26 -38 0 Z", { f: CREMA }) + P("M-113 -60 v36 q-18 26 -37 0 v-36 z M-38 -60 v36 q-19 26 -38 0 v-36 z M37 -60 v36 q-19 26 -38 0 v-36 z M112 -60 v36 q-19 26 -38 0 v-36 z", { f: ROJO, w: 4 }) + R(-120, -128, 240, 66, { f: AMAR }) + TX(0, -80, letrero, { t: cabe(letrero, 216, 50, 24), g: 1.4 });
const autoB = (f) => P("M-150 90 V40 C-148 22 -130 16 -100 14 L-64 -40 C-58 -50 -50 -54 -36 -54 H48 C62 -54 70 -50 78 -40 L112 14 C140 18 150 28 150 46 V90 Z", { f }) + P("M-76 12 L-46 -32 H-4 V12 Z M16 12 V-32 H50 L84 12 Z", { f: "#cfe0ea", w: 5 });
const ruedas = (xs, y = 96) => xs.map((x) => C(x, y, 36, { f: "#3d3f4c" }) + C(x, y, 14, { f: GRIS, w: 4 })).join("");
const onda = (y) => P(`M-160 ${y} q20 -18 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`, { s: AZUL, w: 6 });

export const DIB = {
  oso: () => oso(),
  oso_roto: () => oso(false) + E(0, 72, 32, 42, { f: "#4a3322", w: 5 }) + billete(-4, 44, -70, 0.85) + billete(26, 66, -20, 0.85) + billete(-22, 84, 40, 0.85) + billete(14, 100, 12, 0.85) + P("M-30 34 l-12 -8 M-34 56 l-14 -2 M34 100 l12 8 M34 48 l14 -6", { w: 4 }),
  osos: () => S(0.62, oso(), -84, 52) + S(0.62, oso(), 84, 52) + S(0.66, oso(), 0, -40),
  oso_etiqueta: () => oso() + P("M96 -110 q40 -20 46 10", { w: 4 }) + P("M112 -100 L176 -108 L182 -36 L118 -28 Z", { f: CREMA, w: 5 }) + TX(148, -54, "✓", { t: 50, c: VERDE, g: 3 }),
  billete: () => S(1, R(-140, -70, 280, 140, { f: "#a9c08a" }) + R(-122, -53, 244, 106, { w: 3 }) + C(0, 0, 40, { f: "#c9d8ae", w: 4 }) + TX(0, 22, "$", { t: 62, g: 2 }) + P("M-104 -34 h28 M-104 34 h28 M76 -34 h28 M76 34 h28", { w: 4 }), 0, 0, -7),
  billetes: () => billete(-46, 60, -24, 1.9) + billete(52, 34, 18, 1.9) + billete(0, -40, -6, 2.1),
  fajo: () => fajo(0, 20, 0, 2.1),
  fajos: () => fajo(-74, 116, 0, 1.15) + fajo(66, 116, 0, 1.15) + fajo(-4, 66, 0, 1.15) + fajo(-70, 18, 0, 1) + fajo(62, 18, 0, 1) + fajo(-4, -32, 0, 1.1),
  monedas: () => [0, 1, 2, 3].map((i) => moneda(-80, 128 - i * 22)).join("") + [0, 1, 2, 3, 4, 5, 6].map((i) => moneda(76, 128 - i * 22)).join("") + moneda(0, 138) + moneda(0, 116),
  moneda: () => C(0, 0, 120, { f: AMAR }) + C(0, 0, 96, { w: 4 }) + TX(0, 52, "$", { t: 150, g: 4 }),
  pesos: () => S(1, R(-140, -70, 280, 140, { f: "#e7b98f" }) + R(-122, -53, 244, 106, { w: 3 }) + C(0, 0, 40, { f: "#f3d7b8", w: 4 }) + TX(0, 20, "COP", { t: 44, g: 2 }) + P("M-104 -34 h28 M-104 34 h28 M76 -34 h28 M76 34 h28", { w: 4 }), 0, 0, 6),
  dolar: () => C(0, 0, 124, { f: "#a9c08a" }) + TX(0, 66, "$", { t: 190, g: 6, c: VERDE }),
  bolsa: () => P("M-52 140 C-150 140 -158 -10 -80 -66 C-40 -96 40 -96 80 -66 C158 -10 150 140 52 140 Z", { f: "#c9a877" }) + P("M-56 -78 C-76 -136 76 -136 56 -78 M-62 -74 h124", { w: 8 }) + TX(0, 84, "$", { t: 140, g: 4 }),
  bolsa_sucia: () => DIB.bolsa() + P("M-150 -60 q-24 -22 -10 -56 M150 -60 q24 -22 10 -56 M-160 20 q-30 -10 -34 -40 M160 20 q30 -10 34 -40", { s: "#7a7468", w: 6 }) + E(-60, 60, 22, 14, { f: "#8a7350", s: "#8a7350", w: 0 }) + E(66, 10, 18, 12, { f: "#8a7350", w: 0 }) + E(50, 110, 26, 12, { f: "#8a7350", w: 0 }),
  maleta: () => P("M-50 -54 V-92 H50 V-54", { w: 14 }) + R(-146, -54, 292, 196, { f: "#6a5240" }) + P("M-146 10 H146", { w: 5 }) + P("M-96 -54 V142 M96 -54 V142", { w: 16, s: "#4b3a2e" }) + R(-26, -6, 52, 40, { f: AMAR, w: 5 }),
  maletin: () => P("M-46 -40 V-78 H46 V-40", { w: 12 }) + R(-136, -40, 272, 170, { f: "#3d3f4c" }) + P("M-136 30 H136", { w: 5 }) + R(-18, 16, 36, 30, { f: AMAR, w: 4 }),
  caja_fuerte: () => R(-130, -120, 260, 250, { f: "#8f979e" }) + R(-104, -94, 208, 198, { f: "#aab2b8", w: 5 }) + C(0, 4, 54, { f: "#d5dade" }) + P("M0 -50 V58 M-54 4 H54", { w: 6 }) + C(0, 4, 18, { f: "#6d757c" }) + P("M-110 130 v18 M110 130 v18", { w: 16 }),
  alcancia: () => E(0, 30, 132, 94, { f: "#f0b4b0" }) + P("M-78 106 v40 h34 v-32 M44 112 v34 h34 v-42", { f: "#f0b4b0" }) + P("M-96 -30 l-8 -54 l46 26 Z", { f: "#f0b4b0" }) + E(-128, 34, 24, 32, { f: "#e79a96", w: 5 }) + C(-134, 26, 4, { f: INK }) + C(-122, 42, 4, { f: INK }) + C(-82, 2, 8, { f: INK }) + P("M-20 -44 h60", { w: 12 }) + P("M128 10 q34 -16 18 -44", { w: 6 }) + S(0.7, C(0, 0, 44, { f: AMAR }) + TX(0, 18, "$", { t: 56 }), 12, -92),
  cajero: () => R(-100, -140, 200, 290, { f: "#7d92ad" }) + R(-72, -112, 144, 88, { f: "#dfeaf2", w: 5 }) + TX(0, -52, "$ $ $", { t: 48, c: VERDE }) + R(-72, 2, 70, 56, { f: "#cfd6de", w: 4 }) + P("M-58 18 h10 M-40 18 h10 M-22 18 h10 M-58 38 h10 M-40 38 h10 M-22 38 h10", { w: 5 }) + P("M18 18 h56", { w: 12 }) + P("M-60 86 h120", { w: 12 }) + billete(0, 112, 0, 1),
  registradora: () => R(-120, 20, 240, 120, { f: "#c9704f" }) + P("M-96 20 L-70 -60 H70 L96 20 Z", { f: "#e08d68" }) + R(-50, -124, 100, 58, { f: CREMA }) + TX(0, -80, "$", { t: 54, c: VERDE, g: 2 }) + P("M-56 -34 h20 M-22 -34 h20 M12 -34 h20 M44 -34 h14 M-64 -6 h22 M-26 -6 h22 M12 -6 h22 M50 -6 h22", { w: 9 }) + P("M-120 82 H120", { w: 5 }) + C(0, 108, 8, { f: AMAR, w: 4 }),
  contadora: () => P("M-92 -20 L-70 -110 H70 L92 -20 Z", { f: "#c3cad0" }) + fajo(-2, -96, 0, 1.2) + R(-110, -20, 220, 160, { f: "#9aa3ab" }) + R(-64, 6, 128, 46, { f: "#23302a", w: 5 }) + TX(0, 44, "9.999", { t: 44, c: "#7ee08a", g: 1 }) + P("M-80 104 h160", { w: 12 }) + billete(0, 128, 0, 0.9),
  contenedor: () => P("M-150 -60 L-60 -90 L150 -60 L150 100 L60 140 L-150 100 Z", { f: "#4f86a8" }) + P("M60 -26 V140 M-150 -60 L60 -26 L150 -60", { w: 5 }) + P("M-120 -50 v148 M-90 -46 v150 M-60 -42 v152 M-30 -38 v156 M0 -34 v158 M30 -30 v164", { w: 4, o: 0.5 }) + P("M90 -34 V122 M120 -46 V110", { w: 5 }),
  barco: () => P("M-150 60 L150 60 L112 130 L-118 130 Z", { f: "#b5473a" }) + R(60, -50, 70, 110, { f: CREMA }) + P("M74 -30 h42 M74 -6 h42", { w: 6, s: AZUL }) + P("M86 -50 v-46 h26 v46", { f: AMAR }) + R(-130, 10, 56, 50, { f: "#4f86a8", w: 5 }) + R(-74, 10, 56, 50, { f: AMAR, w: 5 }) + R(-18, 10, 56, 50, { f: "#7aa06a", w: 5 }) + R(-102, -40, 56, 50, { f: "#c9704f", w: 5 }) + R(-46, -40, 56, 50, { f: "#4f86a8", w: 5 }) + onda(134),
  barco_osos: () => P("M-150 60 L150 60 L112 130 L-118 130 Z", { f: "#b5473a" }) + R(76, -50, 60, 110, { f: CREMA }) + P("M88 -30 h36 M88 -6 h36", { w: 6, s: AZUL }) + P("M96 -50 v-46 h24 v46", { f: AMAR }) + S(0.44, oso(), -96, 10) + S(0.44, oso(), -14, 10) + S(0.44, oso(), 46, 12) + P("M-150 60 L150 60 L112 130 L-118 130 Z", { f: "#b5473a" }) + onda(134),
  avion: () => P("M-124 -6 L-150 -84 L-112 -84 L-66 -14 Z", { f: ROJO }) + P("M10 -14 L-30 -80 L0 -80 L60 -14 Z", { f: "#c9d4dc" }) + P("M-140 20 C-150 0 -120 -14 -90 -14 L90 -14 C140 -14 156 10 150 22 C140 44 80 44 60 44 L-96 44 C-124 44 -136 34 -140 20 Z", { f: CREMA }) + P("M-30 20 L-84 118 L-40 118 L46 22 Z", { f: "#c9d4dc" }) + P("M-60 6 h10 M-30 6 h10 M0 6 h10 M30 6 h10 M60 6 h10 M104 2 q18 4 24 14", { w: 7, s: AZUL }),
  camion: () => R(-150, -70, 190, 160, { f: CREMA }) + P("M40 -20 H104 L146 34 V90 H40 Z", { f: "#c9704f" }) + P("M60 -2 H98 L122 34 H60 Z", { f: "#cfe0ea", w: 5 }) + ruedas([-90, 92], 104),
  carro: () => autoB("#c9574b") + ruedas([-86, 86]) + P("M130 44 h14", { w: 9, s: AMAR }),
  patrulla: () => autoB(CREMA) + P("M-150 60 V90 H150 V60 Z", { f: AZUL, w: 5 }) + R(-30, -84, 34, 28, { f: ROJO, w: 5 }) + R(6, -84, 34, 28, { f: AZUL, w: 5 }) + ruedas([-86, 86]),
  parqueadero: () => R(-140, -10, 280, 150, { f: "#cfcabb" }) + P("M-84 -10 v62 M-28 -10 v62 M28 -10 v62 M84 -10 v62 M-84 78 v62 M-28 78 v62 M28 78 v62 M84 78 v62", { s: "#fff", w: 7 }) + R(-74, -2, 38, 48, { f: "#c9574b", w: 4 }) + R(38, 88, 38, 48, { f: "#7f9fc4", w: 4 }) + P("M0 -10 v-40", { w: 10 }) + C(0, -90, 54, { f: AZUL }) + TX(0, -62, "P", { t: 88, c: "#fff", g: 4 }),
  casa: () => casaB(),
  tienda: () => tiendaB(),
  jugueteria: () => tiendaB("JUGUETES") + S(0.3, oso(), -56, 76),
  peluqueria: () => tiendaB("PELUQUERÍA") + P("M-76 50 l36 50 M-40 50 l-36 50", { w: 6 }),
  banco: () => P("M-150 -60 L0 -140 L150 -60 Z", { f: "#e9e2d0" }) + R(-140, -60, 280, 26, { f: "#d8cfb8" }) + [-104, -42, 20, 82].map((x) => R(x, -34, 26, 136, { f: CREMA, w: 5 })).join("") + R(-146, 102, 292, 42, { f: "#d8cfb8" }) + TX(0, -76, "BANCO", { t: 40, g: 1.4 }),
  edificio: () => R(-90, -140, 180, 290, { f: "#cfd6de" }) + [-104, -50, 4, 58].map((y) => P(`M-64 ${y} h30 v30 h-30 z M-14 ${y} h30 v30 h-30 z M36 ${y} h30 v30 h-30 z`, { f: "#fbe9a8", w: 4 })).join("") + R(-22, 108, 44, 42, { f: "#8c623d", w: 5 }),
  fabrica: () => P("M-150 150 V10 L-90 -40 V10 L-30 -40 V10 L30 -40 V10 H60 V-130 H110 V10 H150 V150 Z", { f: "#c9a58c" }) + P("M-110 60 h40 v40 h-40 z M-30 60 h40 v40 h-40 z M50 60 h40 v40 h-40 z", { f: "#fbe9a8", w: 5 }) + P("M84 -146 c-20 -20 10 -30 0 -50 M104 -150 c20 -16 -4 -30 14 -46", { s: "#8a8f96", w: 8 }),
  bodega: () => P("M-150 150 V-30 L0 -110 L150 -30 V150 Z", { f: "#b9c3ab" }) + R(-84, 10, 168, 140, { f: "#8f979e" }) + P("M-84 40 h168 M-84 70 h168 M-84 100 h168 M-84 128 h168", { w: 4 }),
  caja: () => caja(),
  cajas: () => S(0.62, caja(), -78, 56) + S(0.62, caja("#cfa56c"), 78, 56) + S(0.62, caja("#e2bd88"), 0, -46),
  caja_osos: () => S(0.5, oso(), -52, -52) + S(0.5, oso(), 54, -50) + S(0.5, oso(), 0, -74) + P("M-130 -10 L-110 140 H110 L130 -10 Z", { f: "#d9b27c" }) + P("M-130 -10 L-160 24 M130 -10 L160 24", { w: 7 }) + TX(0, 88, "FRÁGIL", { t: 54, c: ROJO, g: 2 }),
  paquete: () => P("M-120 -30 L20 -70 L130 -30 L130 70 L-10 120 L-120 76 Z", { f: "#a8845c" }) + P("M-120 -30 L-8 10 L130 -30 M-8 10 V120", { w: 5 }) + P("M-58 -46 L66 -6 V92 M-64 -10 V98", { w: 12, s: "#d8c39c" }),
  celular: () => `<rect x="-76" y="-146" width="152" height="292" rx="26" fill="#3d3f4c" stroke="${INK}" stroke-width="6"/>` + R(-60, -116, 120, 226, { f: "#e8f1f5", w: 4 }) + P("M-46 -92 h70 v34 h-70 z", { f: CREMA, w: 4 }) + P("M46 -38 h-66 v34 h66 z", { f: "#cfe8c4", w: 4 }) + P("M-46 16 h80 v34 h-80 z", { f: CREMA, w: 4 }) + C(0, 128, 9, { f: GRIS, w: 3 }),
  telefono: () => P("M-110 130 C-110 40 -70 10 0 10 C70 10 110 40 110 130 Z", { f: ROJO }) + C(0, 80, 40, { f: CREMA }) + C(0, 80, 14, { w: 4 }) + P("M-146 -10 C-146 -96 146 -96 146 -10 L100 10 C96 -40 -96 -40 -100 10 Z", { f: ROJO }),
  computador: () => R(-140, -120, 280, 190, { f: "#3d3f4c" }) + R(-122, -102, 244, 154, { f: "#e8f1f5", w: 4 }) + P("M-92 14 l46 -46 l40 26 l76 -70", { s: VERDE, w: 9 }) + P("M-30 70 L-44 112 H44 L30 70 Z", { f: GRIS }) + P("M-80 114 h160", { w: 12 }),
  television: () => R(-140, -90, 280, 200, { f: "#8c623d" }) + R(-116, -68, 180, 156, { f: "#dfeaf2", w: 5 }) + C(100, -30, 16, { f: CREMA, w: 5 }) + C(100, 22, 16, { f: CREMA, w: 5 }) + P("M-30 -92 L-70 -146 M10 -92 L60 -146", { w: 6 }) + P("M-100 112 v34 M100 112 v34", { w: 12 }),
  carta: () => R(-140, -86, 280, 180, { f: CREMA }) + P("M-140 -86 L0 26 L140 -86", { w: 6 }) + C(0, 26, 30, { f: ROJO, w: 5 }),
  documento: () => P("M-100 -146 H50 L100 -94 V146 H-100 Z", { f: CREMA }) + P("M50 -146 V-94 H100", { w: 5 }) + P("M-66 -70 h120 M-66 -34 h132 M-66 2 h110 M-66 38 h132", { w: 6 }) + P("M-60 100 c16 -34 26 26 40 -6 c8 -20 20 14 40 -4", { s: AZUL, w: 5 }),
  ley: () => R(-110, -140, 220, 290, { f: "#7a3b4c" }) + R(-96, -126, 192, 262, { w: 4, s: AMAR }) + TX(0, -20, "LEY", { t: 100, c: AMAR, g: 3 }) + P("M-50 10 H50", { s: AMAR, w: 6 }),
  libreta: () => R(-104, -140, 208, 280, { f: "#7a4a3a" }) + R(-78, -118, 176, 240, { f: CREMA, w: 5 }) + P("M-60 -80 h60 M30 -80 h50 M-60 -40 h70 M30 -40 h50 M-60 0 h50 M30 0 h50 M-60 40 h70 M30 40 h50 M-60 80 h60 M30 80 h50", { w: 5 }) + P("M14 -110 V116", { w: 3, o: 0.6 }),
  recibo: () => P("M-84 -146 H84 V130 l-21 16 l-21 -16 l-21 16 l-21 -16 l-21 16 l-21 -16 l-21 16 l-21 -16 Z", { f: CREMA }) + TX(0, -96, "RECIBO", { t: 42, g: 1.4 }) + P("M-58 -62 h70 M36 -62 h24 M-58 -28 h60 M36 -28 h24 M-58 6 h74 M36 6 h24", { w: 5 }) + P("M-58 40 H58", { w: 4 }) + TX(0, 96, "$ $ $", { t: 46, c: VERDE }),
  factura: () => R(-104, -146, 208, 292, { f: CREMA }) + TX(0, -96, "FACTURA", { t: 46, g: 1.6, c: AZUL }) + P("M-76 -66 h152 v150 h-152 z M-76 -30 h152 M-76 8 h152 M-76 46 h152 M20 -66 v150", { w: 4 }) + TX(0, 126, "PAGADO", { t: 36, c: ROJO, m: true }),
  facturas: () => S(0.72, DIB.factura(), -60, 34, -10) + S(0.72, DIB.factura(), 62, 30, 9) + S(0.76, DIB.factura(), 0, 10),
  periodico: () => R(-130, -120, 260, 250, { f: "#f1ede0" }) + TX(0, -72, "NOTICIAS", { t: 54, g: 2 }) + P("M-110 -54 H110", { w: 5 }) + R(-108, -34, 110, 90, { f: "#cfcabb", w: 4 }) + P("M22 -28 h86 M22 -4 h86 M22 20 h70 M22 44 h86 M-108 80 h216 M-108 104 h180", { w: 5 }),
  calculadora: () => R(-94, -140, 188, 280, { f: "#4d5563" }) + R(-70, -114, 140, 58, { f: "#cfe8c4", w: 5 }) + TX(58, -70, "= ?", { t: 48, a: "end", g: 1.4 }) + [-24, 22, 68, 112].map((y, j) => [-54, -2, 50].map((x) => R(x - 18, y - 16, 38, 30, { f: j === 3 && x === 50 ? ROJO : CREMA, w: 4 })).join("")).join(""),
  lupa: () => P("M60 60 L136 136", { w: 42 }) + P("M60 60 L136 136", { w: 28, s: "#7a5433" }) + C(-20, -20, 104, { f: "#eaf3f7", w: 24, s: "#8a8f96" }) + C(-20, -20, 104, { w: 5 }) + C(-20, -20, 90, { w: 4 }) + P("M-76 -50 C-66 -82 -40 -96 -14 -96", { s: "#fff", w: 12 }),
  sello: () => P("M-30 20 C-40 -30 -64 -60 -60 -96 C-56 -142 56 -142 60 -96 C64 -60 40 -30 30 20 Z", { f: "#a86a3c" }) + R(-110, 20, 220, 56, { f: "#7a4a2a" }) + R(-120, 76, 240, 30, { f: ROJO }) + P("M-110 132 h220", { w: 8, s: ROJO, o: 0.6 }),
  martillo: () => S(1, R(-100, -50, 180, 84, { f: "#8c5a33" }) + P("M-66 -50 v84 M46 -50 v84", { w: 8, s: AMAR }) + P("M-10 34 L-10 150", { w: 26 }) + P("M-10 34 L-10 146", { w: 14, s: "#b07a48" }), 20, -50, 38) + E(-40, 138, 96, 16, { f: "#7a4a2a" }),
  balanza: () => P("M0 -130 V130 M-70 140 H70 M-120 -96 H120", { w: 12 }) + C(0, -130, 12, { f: AMAR }) + P("M-120 -96 L-156 10 H-84 Z M120 -96 L84 10 H156 Z", { w: 5 }) + P("M-160 10 q40 50 80 0 z M80 10 q40 50 80 0 z", { f: AMAR }),
  esposas: () => C(-78, 30, 66, { w: 26 }) + C(-78, 30, 66, { w: 14, s: "#aab2b8" }) + C(78, 30, 66, { w: 26 }) + C(78, 30, 66, { w: 14, s: "#aab2b8" }) + P("M-30 -18 q14 -24 30 -6 q16 -20 30 6", { w: 12 }) + R(-112, -54, 66, 34, { f: "#8f979e", w: 5 }) + R(46, -54, 66, 34, { f: "#8f979e", w: 5 }),
  celda: () => R(-140, -140, 280, 290, { f: "#8f948f" }) + R(-118, -118, 236, 246, { f: "#5a5d62", w: 5 }) + S(0.62, CAB({ piel: PIEL, pelo: "largo", cpelo: "#6b3a22", cara: "triste" }), 0, 280) + [-90, -46, 0, 46, 90].map((x) => P(`M${x} -118 V128`, { w: 16 }) + P(`M${x} -118 V128`, { w: 8, s: GRIS })).join("") + P("M-118 -60 H118 M-118 84 H118", { w: 12 }),
  placa: () => P("M0 -140 L110 -100 C110 20 80 110 0 146 C-80 110 -110 20 -110 -100 Z", { f: AMAR }) + P("M0 -84 l22 46 l50 6 l-36 34 l10 50 l-46 -24 l-46 24 l10 -50 l-36 -34 l50 -6 z", { f: CREMA, w: 5 }),
  reloj: () => C(0, 0, 128, { f: CREMA, w: 12 }) + P("M0 -108 v16 M0 92 v16 M-108 0 h16 M92 0 h16", { w: 8 }) + P("M0 0 V-76 M0 0 L52 34", { w: 11 }) + C(0, 0, 9, { f: ROJO, w: 4 }),
  calendario: () => R(-130, -110, 260, 250, { f: CREMA }) + R(-130, -110, 260, 62, { f: ROJO }) + P("M-70 -136 v46 M70 -136 v46", { w: 14 }) + [0, 1, 2].map((j) => [0, 1, 2, 3].map((i) => R(-110 + i * 58, -30 + j * 54, 42, 38, { f: "#f1ede0", w: 4 })).join("")).join("") + P("M0 22 l48 44 M48 22 l-48 44", { s: ROJO, w: 9 }),
  grafica_sube: () => P("M-130 -130 V130 H140", { w: 9 }) + R(-100, 70, 44, 60, { f: "#a9c08a" }) + R(-38, 26, 44, 104, { f: "#94ad76" }) + R(24, -24, 44, 154, { f: "#7f985f" }) + P("M-110 34 L-30 -24 L30 -50 L112 -116 M112 -116 l-40 4 M112 -116 l-8 38", { s: VERDE, w: 11 }),
  grafica_baja: () => P("M-130 -130 V130 H140", { w: 9 }) + R(-100, -60, 44, 190, { f: "#e0a09a" }) + R(-38, 0, 44, 130, { f: "#d8857d" }) + R(24, 60, 44, 70, { f: "#c9574b" }) + P("M-110 -110 L-30 -60 L20 10 L112 96 M112 96 l-8 -40 M112 96 l-40 -6", { s: ROJO, w: 11 }),
  grafica_pareja: () => P("M-130 -130 V130 H140", { w: 9 }) + P("M-112 92 L118 -104", { s: VERDE, w: 12 }) + [0, 1, 2, 3, 4].map((i) => C(-112 + i * 57.5, 92 - i * 49, 15, { f: AMAR, w: 5 })).join(""),
  grafica_real: () => P("M-130 -130 V130 H140", { w: 9 }) + P("M-112 70 L-74 -4 L-42 52 L-6 -56 L26 26 L60 -72 L86 -8 L118 -104", { s: "#3f6fa3", w: 11 }),
  tombola: () => P("M-70 78 L-104 146 M70 78 L104 146", { w: 14 }) + R(-128, 132, 256, 20, { f: "#8a5a33" }) + C(0, -22, 122, { f: "#e3eef2" }) + C(-46, 34, 30, { f: AMAR, w: 5 }) + C(14, 52, 30, { f: ROJO, w: 5 }) + C(58, 10, 30, { f: "#a9c08a", w: 5 }) + C(-8, -2, 30, { f: "#8fb4d6", w: 5 }) + C(-62, -24, 26, { f: CREMA, w: 5 }) + `<g fill="none" stroke="${INK}" stroke-width="4" opacity="0.55"><ellipse cx="0" cy="-22" rx="52" ry="122"/><path d="M-122 -22 H122 M-104 -84 H104 M-104 40 H104"/></g>` + P("M122 -22 h26 v-44", { w: 11 }) + C(148, -78, 16, { f: ROJO, w: 5 }),
  ruleta: () => C(0, 0, 138, { f: "#8a5a33" }) + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, b = a + Math.PI / 6, q = (t) => (112 * Math.cos(t)).toFixed(1) + " " + (112 * Math.sin(t)).toFixed(1); return `<path d="M0 0 L${q(a)} A112 112 0 0 1 ${q(b)} Z" fill="${i === 0 ? "#7f985f" : i % 2 ? ROJO : "#3d3f4c"}" stroke="${INK}" stroke-width="4"/>`; }).join("") + C(0, 0, 54, { f: "#b98a5a", w: 5 }) + C(0, 0, 18, { f: AMAR, w: 5 }) + C(70, -52, 13, { f: "#fff", w: 4 }),
  cerebro: () => P("M-112 34 C-146 -18 -112 -82 -66 -84 C-50 -128 12 -130 32 -100 C84 -118 128 -70 114 -24 C142 12 120 64 76 68 C62 104 10 110 -12 82 C-52 108 -106 84 -112 34 Z", { f: "#f0b8b4" }) + P("M-70 -60 C-30 -70 -40 -20 -76 -24 M-20 -104 C-6 -70 -30 -50 0 -30 C26 -14 4 16 -24 8 M50 -90 C40 -60 80 -56 70 -24 M-84 40 C-50 20 -40 50 -56 66 M6 40 C30 24 50 44 34 70 M60 12 C80 4 94 18 92 34", { w: 5 }),
  etiqueta: () => P("M-140 0 L-60 -90 H140 V90 H-60 Z", { f: AMAR }) + C(-80, 0, 16, { f: PAPEL, w: 5 }) + TX(44, 44, "$", { t: 130, c: VERDE, g: 4 }),
  etiqueta_barata: () => P("M-140 0 L-60 -90 H140 V90 H-60 Z", { f: AMAR }) + C(-80, 0, 16, { f: PAPEL, w: 5 }) + TX(40, 24, "BARATO", { t: 58, c: ROJO, g: 3 }),
  bombilla: () => P("M-40 70 C-40 30 -96 10 -96 -50 C-96 -160 96 -160 96 -50 C96 10 40 30 40 70 Z", { f: AMAR }) + R(-40, 70, 80, 52, { f: GRIS }) + P("M-40 88 h80 M-40 106 h80", { w: 5 }) + P("M-22 70 L-30 -20 L0 10 L30 -20 L22 70", { w: 5 }) + P("M-140 -50 h-22 M140 -50 h22 M-108 -136 l-16 -14 M108 -136 l16 -14", { s: "#d9a01e", w: 8 }),
  candado: () => P("M-66 -10 V-62 C-66 -150 66 -150 66 -62 V-10", { w: 34 }) + P("M-66 -10 V-62 C-66 -150 66 -150 66 -62 V-10", { w: 20, s: GRIS }) + R(-104, -10, 208, 154, { f: AMAR }) + C(0, 54, 20, { f: INK }) + P("M0 60 v44", { w: 14 }),
  llave: () => C(-84, 0, 58, { f: AMAR, w: 8 }) + C(-84, 0, 24, { f: PAPEL, w: 6 }) + P("M-26 -12 H140 V12 H118 V44 H92 V12 H70 V36 H48 V12 H-26 Z", { f: AMAR }),
  tragamonedas: () => `<path d="M-110 150 V-60 C-110 -150 110 -150 110 -60 V150 Z" fill="#c9574b" stroke="${INK}" stroke-width="6"/>` + R(-86, -40, 172, 86, { f: CREMA }) + P("M-28 -40 v86 M30 -40 v86", { w: 5 }) + [-57, 1, 58].map((x) => TX(x, 26, "7", { t: 70, c: ROJO, g: 3 })).join("") + TX(0, -76, "★ ★ ★", { t: 44, c: "#b98a12" }) + P("M110 20 h30 V-50", { w: 12 }) + C(140, -62, 18, { f: AMAR }) + R(-70, 84, 140, 36, { f: "#3d3f4c", w: 5 }) + moneda(-20, 100, 0.5) + moneda(26, 102, 0.5),
  ficha: () => C(0, 0, 124, { f: ROJO }) + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a})">${R(-16, -122, 32, 30, { f: CREMA, w: 4 })}</g>`).join("") + C(0, 0, 78, { f: CREMA, w: 5 }) + TX(0, 26, "10", { t: 72, g: 2.4 }),
  dado: () => P("M0 -130 L120 -66 V66 L0 136 L-120 66 V-66 Z", { f: CREMA }) + P("M-120 -66 L0 0 L120 -66 M0 0 V136", { w: 6 }) + E(0, -66, 18, 11, { f: INK }) + E(-64, 22, 12, 16, { f: INK }) + E(-34, 74, 12, 16, { f: INK }) + E(38, 36, 12, 16, { f: INK }) + E(62, 64, 12, 16, { f: INK }) + E(86, 12, 12, 16, { f: INK }),
  balota_lisa: () => C(0, 0, 124, { f: AMAR }) + C(0, 0, 70, { f: CREMA, w: 5 }) + P("M-84 -62 C-70 -88 -48 -100 -24 -106", { s: "#fff", w: 12 }),
  balota: () => C(0, 0, 124, { f: AMAR }) + C(0, 0, 70, { f: CREMA, w: 5 }) + TX(0, 36, "13", { t: 104, g: 4 }) + P("M-84 -62 C-70 -88 -48 -100 -24 -106", { s: "#fff", w: 12 }),
  imprenta: () => R(-130, 20, 260, 110, { f: "#6d757c" }) + C(-58, -40, 56, { f: "#9aa3ab" }) + C(62, -40, 56, { f: "#9aa3ab" }) + C(-58, -40, 14, { f: INK }) + C(62, -40, 14, { f: INK }) + billete(0, -118, -8, 1.3) + P("M-146 130 h292", { w: 14 }) + billete(90, 74, 0, 1.1) + billete(-60, 74, 0, 1.1),
  camara: () => R(-130, -70, 220, 130, { f: "#4d5563" }) + P("M90 -40 L146 -66 V56 L90 30 Z", { f: "#6d757c" }) + C(-60, -100, 32, { f: "#3d3f4c" }) + C(20, -100, 32, { f: "#3d3f4c" }) + C(-84, -40, 10, { f: ROJO, w: 4 }) + P("M-20 60 L-80 148 M-20 60 L40 148", { w: 10 }),
  mundo: () => C(0, 0, 130, { f: "#bcd6e2" }) + P("M-84 -78 C-50 -100 -10 -84 -22 -50 C-34 -24 -70 -20 -66 10 C-60 50 -96 40 -108 8 C-120 -20 -104 -60 -84 -78 Z M24 -96 C60 -100 104 -56 108 -14 C90 -22 70 -4 80 24 C86 60 50 92 30 84 C10 60 30 30 10 4 C-6 -24 6 -84 24 -96 Z M-50 60 C-30 50 -6 66 -10 96 C-30 112 -52 92 -50 60 Z", { f: "#a9c08a", w: 5 }),
  lingote: () => lingote(),
  lingotes: () => S(0.62, lingote(), -84, 86) + S(0.62, lingote(), 92, 86) + S(0.62, lingote(), 4, -4),
  anillo: () => C(0, 54, 82, { w: 36 }) + C(0, 54, 82, { w: 24, s: "#e8b93a" }) + P("M-46 -118 H46 L76 -78 L0 -14 L-76 -78 Z", { f: "#bfe3f2" }) + P("M-76 -78 H76 M-46 -118 L-22 -78 L0 -14 L22 -78 L46 -118 M-22 -78 L0 -118 L22 -78", { w: 4 }),
  mina: () => P("M-150 150 L-92 -30 L-58 -6 L-6 -126 L44 -52 L72 -76 L150 150 Z", { f: "#b79a6c" }) + P("M-56 150 V58 C-56 0 56 0 56 58 V150 Z", { f: "#2f2a26" }) + R(-74, 40, 20, 110, { f: "#8a5a33", w: 5 }) + R(54, 40, 20, 110, { f: "#8a5a33", w: 5 }) + R(-88, 16, 176, 26, { f: "#8a5a33", w: 5 }) + C(-104, 128, 14, { f: "#e8b93a", w: 4 }) + C(104, 134, 11, { f: "#e8b93a", w: 4 }) + C(116, 108, 9, { f: "#e8b93a", w: 4 }),
  arbol: () => arbol(),
  arboles: () => S(0.66, arbol("#6b9460"), -86, 52) + S(0.66, arbol("#86ad74"), 88, 52) + S(0.84, arbol(), 0, 24),
  caja_leche: () => R(-76, -56, 152, 204, { f: CREMA }) + P("M-76 -56 L-44 -114 H44 L76 -56 Z", { f: "#dceaf2" }) + R(-44, -144, 88, 30, { f: "#dceaf2" }) + P("M-76 20 C-40 2 -20 40 10 22 C40 4 56 34 76 20 V148 H-76 Z", { f: "#7fb0d0", w: 5 }) + TX(0, 104, "LECHE", { t: 58, g: 2.4, c: CREMA }) + P("M-18 -30 h36 v22 h-36 z", { f: "#fff", w: 4 }),
  vaca: () => P("M-84 -62 C-150 -92 -160 -14 -92 -22 Z", { f: "#e9ddcb" }) + P("M84 -62 C150 -92 160 -14 92 -22 Z", { f: "#e9ddcb" }) + P("M-60 -104 C-84 -124 -86 -144 -76 -150 C-66 -130 -50 -124 -36 -116 Z", { f: "#d9c7a4", w: 5 }) + P("M60 -104 C84 -124 86 -144 76 -150 C66 -130 50 -124 36 -116 Z", { f: "#d9c7a4", w: 5 }) + P("M-88 -74 C-84 -126 84 -126 88 -74 V20 C88 60 60 84 0 84 C-60 84 -88 60 -88 20 Z", { f: CREMA }) + P("M14 -112 C70 -112 86 -96 88 -66 V-8 C44 6 10 -44 14 -112 Z", { f: "#4b4440", w: 4 }) + C(-40, -26, 11, { f: INK }) + C(46, -30, 18, { f: CREMA, w: 4 }) + C(46, -28, 10, { f: INK }) + E(0, 82, 86, 54, { f: "#f0b8b4" }) + E(-32, 74, 11, 15, { f: INK, w: 2 }) + E(32, 74, 11, 15, { f: INK, w: 2 }) + P("M-30 112 C-10 122 10 122 30 112", { w: 5 }),
  abrigo: () => P("M0 -84 V-104 C30 -108 30 -146 0 -146 C-18 -146 -24 -134 -22 -124", { w: 8 }) + P("M-36 -86 L-112 -44 L-146 84 L-104 98 L-84 28 V150 H84 V28 L104 98 L146 84 L112 -44 L36 -86 Z", { f: "#a5713f" }) + P("M-36 -86 L0 -22 L36 -86 M0 -22 V150 M-36 -86 L-52 -30 L-16 6 M36 -86 L52 -30 L16 6", { w: 5 }) + C(24, 48, 8, { f: INK, w: 2 }) + C(24, 88, 8, { f: INK, w: 2 }) + C(24, 126, 8, { f: INK, w: 2 }),
  pan: () => P("M-140 70 C-160 -20 -90 -92 0 -92 C90 -92 160 -20 140 70 C136 100 -136 100 -140 70 Z", { f: "#d9a25a" }) + P("M-84 -40 C-66 -22 -56 4 -58 34 M-14 -60 C4 -40 14 -10 12 24 M58 -46 C74 -24 80 2 78 32", { w: 9, s: "#8a5a33" }) + P("M-104 2 C-96 -28 -78 -48 -58 -58", { w: 7, s: "#fff" }),
  panes: () => S(0.56, DIB.pan(), -88, 98) + S(0.56, DIB.pan(), 88, 98) + S(0.56, DIB.pan(), 0, 10),
  autobus: () => P("M-150 -66 C-150 -92 -138 -100 -116 -100 H112 C138 -100 150 -88 150 -62 V96 H-150 Z", { f: "#e2a92b" }) + P("M-150 30 H150", { w: 6 }) + R(-132, -72, 56, 66, { f: "#dceaf2", w: 5 }) + R(-64, -72, 56, 66, { f: "#dceaf2", w: 5 }) + R(4, -72, 56, 66, { f: "#dceaf2", w: 5 }) + R(80, -72, 50, 154, { f: "#dceaf2", w: 5 }) + P("M105 -72 V82", { w: 4 }) + C(-88, 106, 34, { f: "#3d3a44" }) + C(-88, 106, 13, { f: "#b9bec9", w: 4 }) + C(44, 106, 34, { f: "#3d3a44" }) + C(44, 106, 13, { f: "#b9bec9", w: 4 }) + C(-138, 56, 9, { f: CREMA, w: 4 }),
  billete_ceros: () => R(-150, -74, 300, 150, { f: "#e7c9d6" }) + R(-136, -60, 272, 122, { w: 4 }) + TX(0, 0, "100 BILLONES", { t: 42, g: 2 }) + TX(0, 44, "100.000.000.000.000", { t: 25, g: 1.4, c: "#8c2f4b" }),
  tarjeta: () => R(-150, -92, 300, 188, { f: "#7fa3cf" }) + R(-150, -62, 300, 46, { f: "#2f2a26", w: 4 }) + R(-128, 8, 150, 34, { f: CREMA, w: 4 }) + P("M-118 30 C-100 14 -86 36 -70 22 C-58 14 -44 34 -30 24", { w: 4, s: AZUL }) + P("M-128 70 H40 M70 70 H126", { w: 6, s: CREMA }),
  tarjeta_chip: () => R(-150, -92, 300, 188, { f: "#86b08a" }) + R(-122, -40, 74, 58, { f: "#e8c24a", w: 4 }) + P("M-122 -20 H-98 M-122 -2 H-98 M-72 -20 H-48 M-72 -2 H-48 M-98 -40 V18 M-72 -40 V18", { w: 3 }) + TX(-2, 62, "**** **** 123", { t: 40, g: 2, c: CREMA }) + P("M78 -34 C88 -44 104 -44 114 -34 M70 -48 C84 -62 108 -62 122 -48", { w: 6, s: CREMA }),
  teclado: () => R(-110, -140, 220, 284, { f: "#5c6673" }) + [0, 1, 2, 3].map((f) => [0, 1, 2].map((c) => R(-92 + c * 64, -122 + f * 66, 54, 54, { f: f === 3 && c === 2 ? VERDE : f === 3 && c === 0 ? ROJO : CREMA, w: 4 }) + (f < 3 ? TX(-65 + c * 64, -82 + f * 66, String(f * 3 + c + 1), { t: 38, g: 1.6 }) : c === 1 ? TX(-1, -82 + f * 66, "0", { t: 38, g: 1.6 }) : "")).join("")).join(""),
  piramide: () => P("M0 -140 L150 140 H-150 Z", { f: "#e8d08a" }) + P("M-42 -62 H42 M-84 14 H84 M-118 80 H118", { w: 6 }) + P("M0 -140 L52 140", { w: 4, o: 0.5 }) + TX(0, -78, "$", { t: 54, g: 2 }),
  gaseosas: () => [-84, 0, 84].map((x) => P(`M${x - 16} -110 h32 v40 q22 22 22 60 v150 h-76 v-150 q0 -38 22 -60 z`, { f: "#8c3b2a" }) + R(x - 38, 10, 76, 60, { f: ROJO, w: 5 }) + P(`M${x - 18} -118 h36`, { w: 12, s: AMAR })).join(""),
  cocina: () => R(-150, -20, 300, 160, { f: "#c98f5a" }) + R(-160, -40, 320, 26, { f: "#e9e2d3" }) + P("M-50 -14 V140 M50 -14 V140", { w: 5 }) + C(-66, 60, 7, { f: INK }) + C(66, 60, 7, { f: INK }) + R(-34, 10, 68, 96, { f: "#4b505c", w: 5 }) + R(-24, 34, 48, 50, { f: "#f0b24a", w: 4 }) + P("M-100 -44 V-76 H-56 M-128 -44 V-58 H-100", { w: 9, s: GRIS }) + R(30, -78, 76, 36, { f: ROJO, w: 5 }) + P("M30 -66 H16 M106 -66 H120", { w: 7 }) + R(-150, -150, 124, 60, { f: "#c98f5a", w: 5 }) + R(26, -150, 124, 60, { f: "#c98f5a", w: 5 }),
  puente: () => P("M-170 30 H170 V56 H-170 Z", { f: "#9aa3ad" }) + R(-96, -120, 26, 260, { f: "#c98f5a" }) + R(70, -120, 26, 260, { f: "#c98f5a" }) + P("M-170 20 Q-130 -60 -83 -116 Q0 60 83 -116 Q130 -60 170 20", { w: 8 }) + P("M-130 -40 V30 M-50 -44 V30 M-25 -12 V30 M0 -4 V30 M25 -12 V30 M50 -44 V30 M130 -40 V30", { w: 4 }) + P("M-170 122 q22 -18 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t32 0", { w: 6, s: AZUL }),
  grua: () => P("M-60 140 V-120 M-20 140 V-120", { w: 9, s: "#d9962a" }) + P("M-60 120 L-20 80 L-60 40 L-20 0 L-60 -40 L-20 -80 L-60 -120", { w: 5, s: "#d9962a" }) + R(-74, -146, 70, 46, { f: AMAR }) + P("M-120 -124 H160 M-4 -146 L160 -124", { w: 9, s: "#d9962a" }) + R(-150, -126, 46, 50, { f: GRIS }) + P("M120 -120 V-10", { w: 5 }) + R(84, -10, 72, 56, { f: "#c98f5a" }) + R(-96, 132, 112, 18, { f: GRIS }),
  casco: () => P("M-130 60 C-130 -60 -70 -110 0 -110 C70 -110 130 -60 130 60 Z", { f: AMAR }) + R(-160, 54, 320, 34, { f: AMAR }) + P("M-34 -106 V40 M34 -106 V40", { w: 7 }) + P("M-96 10 C-92 -30 -78 -54 -62 -66", { w: 8, s: "#fff" }),
  carretera: () => P("M-60 -140 H60 L160 150 H-160 Z", { f: "#5c6673" }) + P("M0 -126 V-86 M0 -50 V6 M0 46 V126", { w: 12, s: CREMA }) + P("M-76 -140 L-180 150 M76 -140 L180 150", { w: 6, s: "#6f9c5f" }),
  presa: () => P("M-160 -60 C-80 -20 80 -20 160 -60 L130 120 C60 150 -60 150 -130 120 Z", { f: "#b9bec9" }) + P("M-160 -60 C-80 -20 80 -20 160 -60 V-96 H-160 Z", { f: "#7fb2d6" }) + [-70, 0, 70].map((x) => P(`M${x - 14} -20 V110 q14 12 28 0 V-20`, { f: "#dceaf2", w: 5 })).join("") + P("M-140 -84 q18 -12 36 0 M-40 -80 q18 -12 36 0 M60 -84 q18 -12 36 0", { w: 5, s: AZUL }),
  silla: () => P("M-70 -130 H70 V10 H-70 Z", { f: "#a33b34" }) + P("M-100 10 H100 V56 H-100 Z", { f: "#b5473a" }) + P("M0 56 V120", { w: 22, s: GRIS }) + E(0, 134, 84, 16, { f: GRIS }) + P("M-110 -40 V14 M110 -40 V14", { w: 12 }),
  tijeras: () => P("M-70 -130 L50 60 M70 -130 L-50 60", { w: 16, s: GRIS }) + P("M-70 -130 L50 60 M70 -130 L-50 60", { w: 4 }) + C(-72, 96, 42, { w: 14 }) + C(72, 96, 42, { w: 14 }),
  pregunta: () => TX(0, 120, "?", { t: 340, m: true, c: AZUL }),
  alerta: () => P("M0 -136 L150 130 H-150 Z", { f: AMAR, w: 10 }) + P("M0 -56 V44", { w: 26 }) + C(0, 92, 12, { f: INK }),
  chulo: () => P("M-110 10 L-30 100 L130 -110", { s: VERDE, w: 34 }),
  equis: () => P("M-100 -100 L100 100 M100 -100 L-100 100", { s: ROJO, w: 34 }),
  huella: () => [26, 52, 78, 104].map((r) => P(`M${-r} ${r * 0.5} C${-r} ${-r * 1.15} ${r} ${-r * 1.15} ${r} ${r * 0.5}`, { w: 8 })).join("") + P("M0 10 V110 M-52 60 C-50 90 -44 110 -34 128 M52 60 C50 90 44 110 34 128", { w: 8 }),
  oreja: () => P("M-40 140 C-60 80 -100 40 -100 -30 C-100 -160 110 -160 100 -20 C96 40 50 40 40 90 C32 130 0 160 -40 140 Z", { f: PIEL }) + P("M-56 -20 C-56 -100 64 -100 56 -20 C52 20 10 20 10 60", { w: 6 }),
  regalo: () => R(-110, -30, 220, 170, { f: "#7f9fc4" }) + R(-124, -70, 248, 50, { f: "#9fb9d6" }) + P("M0 -70 V140", { w: 26, s: ROJO }) + P("M0 -72 C-60 -150 -110 -90 0 -72 C60 -150 110 -90 0 -72", { f: ROJO }),
  persona: () => S(0.52, FIG({ piel: "#e2b58f", pelo: "corto", cpelo: "#3a2a1d", ropa: "camisa", c1: "#7f9fc4" }), 0, 150),
  gente: () => S(0.4, FIG({ piel: "#e2b58f", pelo: "corto", cpelo: "#3a2a1d", ropa: "camiseta", c1: "#c9704f" }), -104, 140) + S(0.4, FIG({ piel: "#c98f66", pelo: "largo", cpelo: INK, ropa: "vestido", c1: "#7aa06a" }), 104, 140) + S(0.46, FIG({ piel: PIEL, pelo: "mono", cpelo: "#6b4a30", ropa: "camisa", c1: "#7f9fc4" }), 0, 152),
  fila: () => [0, 1, 2, 3].map((i) => S(0.34, FIG({ piel: ["#e2b58f", "#c98f66", PIEL, "#a8714a"][i], pelo: ["corto", "largo", "calvo", "mono"][i], cpelo: "#3a2a1d", ropa: "camiseta", c1: ["#c9704f", "#7aa06a", "#7f9fc4", AMAR][i] }), -124 + i * 82, 140)).join(""),
};
// Las letras de un dibujo (FACTURA, FRAGIL, JUGUETES...) son parte del dibujo: la revision no las trata como texto para leer.
for (const k of Object.keys(DIB)) { const f = DIB[k]; DIB[k] = (c) => `<g data-layout-ignore="1">${f(c)}</g>`; }

// ---------- Caras ----------
export function cara(ex, m = 0, o = {}) {
  const x1 = -30 + 14 * m, x2 = 30 + 14 * m, y = o.bigote ? -440 : -432, b = o.bigote ? 14 : 0;
  const ojo = (a, yy, rx, ry) => `<ellipse cx="${n1(a)}" cy="${yy}" rx="${rx}" ry="${ry}" fill="${INK}"/><circle cx="${n1(a + 3)}" cy="${yy - 5}" r="3" fill="#fff"/>`;
  const boca = (d, f) => P(d, { w: f ? 6 : 7, f });
  const K = y + 428, yb = -388 + b;
  const U = {
    neutral: () => ojo(x1, y, 9, 13) + ojo(x2, y, 9, 13) + P(`M${x1 - 20} ${-458 + K} q20 -10 38 -2 M${x2 - 18} ${-460 + K} q20 -8 38 2`, { w: 9 }) + boca(`M${x1 + 6} ${yb} q24 12 48 0`),
    sorpresa: () => ojo(x1, y, 12, 17) + ojo(x2, y, 12, 17) + P(`M${x1 - 22} ${-466 + K} q20 -24 40 -10 M${x2 - 16} ${-476 + K} q22 -14 40 10`, { w: 9 }) + E(14 * m, yb + 10, 19, 23, { f: "#8f2c26" }) + P(`M${14 * m - 10} ${yb + 21} q10 -8 20 0`, { w: 5, s: "#e98a80" }),
    sospecha: () => ojo(x1, y + 2, 9, 9) + ojo(x2, y, 9, 13) + P(`M${x1 - 22} ${-452 + K} l40 10 M${x2 - 18} ${-446 + K} l40 -18`, { w: 10 }) + boca(`M${x1 + 8} ${yb + 2} q22 -8 44 4`),
    habla: () => ojo(x1, y, 9, 13) + ojo(x2, y, 9, 13) + P(`M${x1 - 20} ${-460 + K} q20 -12 38 -2 M${x2 - 18} ${-462 + K} q20 -10 38 4`, { w: 9 }) + boca(`M${x1 + 4} ${yb - 4} q26 10 52 -2 q-4 30 -28 30 q-20 -2 -24 -28 z`, "#8f2c26"),
    listo: () => ojo(x1, y, 9, 12) + ojo(x2, y, 9, 12) + P(`M${x1 - 22} ${-456 + K} l40 8 M${x2 - 18} ${-450 + K} l40 -14`, { w: 10 }) + boca(`M${x1 + 2} ${yb} q34 18 60 -12`),
    enojo: () => ojo(x1, y + 2, 9, 11) + ojo(x2, y + 2, 9, 11) + P(`M${x1 - 22} ${-462 + K} l42 20 M${x2 + 22} ${-462 + K} l-42 20`, { w: 11 }) + boca(`M${x1 + 4} ${yb + 10} q26 -22 52 0`),
    triste: () => ojo(x1, y + 4, 9, 11) + ojo(x2, y + 4, 9, 11) + P(`M${x1 - 20} ${-450 + K} q18 -16 36 -16 M${x2 - 18} ${-466 + K} q18 0 36 16`, { w: 9 }) + boca(`M${x1 + 8} ${yb + 10} q22 -18 44 0`),
    risa: () => P(`M${x1 - 16} ${y + 4} q16 -22 32 0 M${x2 - 16} ${y + 4} q16 -22 32 0`, { w: 7 }) + boca(`M${x1 - 6} ${yb - 8} q36 12 72 0 q-4 44 -36 44 q-32 0 -36 -44 z`, "#8f2c26"),
    miedo: () => ojo(x1, y, 7, 9) + ojo(x2, y, 7, 9) + P(`M${x1 - 22} ${-456 + K} q18 -22 38 -20 M${x2 - 18} ${-476 + K} q20 -2 38 20`, { w: 9 }) + boca(`M${x1 - 2} ${yb + 4} q10 -10 20 0 t20 0 t20 0`),
    codicia: () => TX(x1, y + 18, "$", { t: 52, c: VERDE, g: 3 }) + TX(x2, y + 18, "$", { t: 52, c: VERDE, g: 3 }) + P(`M${x1 - 20} ${-470 + K} q20 -14 38 -2 M${x2 - 18} ${-472 + K} q20 -12 38 4`, { w: 9 }) + boca(`M${x1 - 4} ${yb - 6} q34 10 68 0 q-6 34 -34 34 q-28 0 -34 -34 z`, "#8f2c26"),
  };
  if (!U[ex]) throw new Error(`cuaderno: la cara "${ex}" no existe. Hay: ${Object.keys(U).join(", ")}`);
  let s = U[ex]();
  if (o.nariz) s += P(`M${14 * m - 4} ${y + 16} q24 4 14 22 q-10 8 -24 0`, { w: 5, f: o.piel });
  if (o.bigote) {
    const bx = 14 * m, by = y + 44;
    s += P(`M${bx} ${by} C${bx - 10} ${by - 12} ${bx - 36} ${by - 12} ${bx - 54} ${by + 12} C${bx - 34} ${by + 14} ${bx - 14} ${by + 16} ${bx} ${by + 6} C${bx + 14} ${by + 16} ${bx + 34} ${by + 14} ${bx + 54} ${by + 12} C${bx + 36} ${by - 12} ${bx + 10} ${by - 12} ${bx} ${by} Z`, { w: 4, f: o.bigote });
  }
  return s;
}
export const CARAS = ["neutral", "sorpresa", "sospecha", "habla", "listo", "enojo", "triste", "risa", "miedo", "codicia"];

// ---------- Pelo y accesorios (cabeza de radio 90 con centro en 0,-430) ----------
const PELO = {
  corto: (c) => ["", P("M-92 -438 C-98 -530 -40 -546 0 -540 C52 -548 98 -524 92 -438 C82 -470 62 -486 40 -490 C0 -476 -48 -480 -68 -476 C-82 -468 -88 -456 -92 -438 Z", { f: c })],
  largo: (c) => [P("M-96 -450 C-112 -566 112 -566 96 -450 L116 -318 C84 -298 64 -306 58 -330 L-58 -330 C-64 -306 -84 -298 -116 -318 Z", { f: c }), P("M-91 -450 C-82 -534 82 -534 91 -450 C62 -492 20 -496 -12 -490 C-42 -486 -72 -476 -91 -450 Z", { f: c })],
  mono: (c) => [C(0, -540, 38, { f: c }), P("M-91 -446 C-88 -536 88 -536 91 -446 C62 -490 20 -496 -12 -490 C-42 -486 -72 -476 -91 -446 Z", { f: c })],
  cola: (c) => [P("M70 -500 C140 -520 160 -420 130 -340 C110 -350 104 -420 84 -450 Z", { f: c }), P("M-92 -438 C-98 -534 98 -534 92 -438 C82 -474 52 -488 20 -492 C-30 -490 -70 -474 -92 -438 Z", { f: c })],
  rizado: (c) => ["", [[-84, -458, 30], [-70, -500, 34], [-34, -524, 36], [10, -530, 36], [52, -512, 34], [82, -472, 32]].map((p) => C(p[0], p[1], p[2], { f: c, w: 5 })).join("")],
  calvo: (c) => [E(-90, -436, 18, 30, { f: c }) + E(90, -436, 18, 30, { f: c }), P("M-30 -500 q20 -12 44 -8", { w: 5, o: 0.35 })],
};
const ACC = {
  gafas: (m) => C(-30 + 14 * m, -430, 25, { w: 5 }) + C(30 + 14 * m, -430, 25, { w: 5 }) + P(`M${-5 + 14 * m} -432 h10`, { w: 5 }),
  gafas_oscuras: (m) => P(`M${-60 + 14 * m} -450 h120 q-4 44 -34 44 q-20 0 -24 -26 q-4 26 -26 26 q-32 0 -36 -44 z`, { f: "#2a2c33", w: 5 }),
  bigote: (m, o) => P(`M${14 * m} -400 c-14 -14 -38 -10 -46 8 c18 2 34 4 46 -2 c12 6 28 4 46 2 c-8 -18 -32 -22 -46 -8 z`, { f: o.cpelo || INK, w: 4 }),
  antifaz: (m) => P(`M-88 -452 H88 V-410 C60 -396 30 -404 ${14 * m} -418 C-30 -404 -60 -396 -88 -410 Z`, { f: INK, w: 4 }) + [-30, 30].map((x) => `<ellipse cx="${x + 14 * m}" cy="-432" rx="17" ry="13" fill="#fff"/><circle cx="${x + 2 + 14 * m}" cy="-431" r="7" fill="${INK}"/>`).join(""),
  gorro: () => P("M-94 -448 C-96 -550 96 -550 94 -448 Z", { f: "#3a3d42" }) + R(-100, -466, 200, 30, { f: "#4d5563" }),
  gorra: () => P("M-92 -452 C-96 -548 96 -548 92 -452 Z", { f: ROJO }) + P("M40 -462 C100 -470 150 -456 156 -440 C120 -446 80 -446 40 -446 Z", { f: ROJO }),
  kepis: () => P("M-98 -470 C-118 -540 -40 -560 0 -560 C40 -560 118 -540 98 -470 Z", { f: "#2f4a7a" }) + P("M-96 -474 H96 V-450 C40 -438 -40 -438 -96 -450 Z", { f: "#1f2f52" }) + P("M0 -536 l8 16 l18 2 l-13 13 l4 18 l-17 -9 l-17 9 l4 -18 l-13 -13 l18 -2 z", { f: AMAR, w: 3 }),
  sombrero: () => P("M-136 -486 C-84 -456 84 -456 136 -486 C120 -516 70 -520 0 -520 C-70 -520 -120 -516 -136 -486 Z", { f: "#f1e6c8" }) + P("M-76 -504 C-80 -580 -40 -596 0 -590 C40 -596 80 -580 76 -504 C40 -492 -40 -492 -76 -504 Z", { f: "#f1e6c8" }) + P("M-78 -524 C-40 -508 40 -508 78 -524 L76 -504 C40 -490 -40 -490 -76 -504 Z", { f: INK, w: 4 }),
  casco: () => P("M-96 -456 C-100 -560 100 -560 96 -456 Z", { f: AMAR }) + R(-112, -466, 224, 22, { f: AMAR }) + P("M0 -536 V-466", { w: 5 }),
  aretes: () => C(-92, -398, 9, { f: AMAR, w: 4 }) + C(92, -398, 9, { f: AMAR, w: 4 }),
};
export function CAB(o = {}) {
  const pelo = (PELO[o.pelo] || PELO.corto)(o.cpelo || "#3a2a1d"), m = o.m || 0, piel = o.piel || PIEL;
  return pelo[0] + C(-89, -424, 15, { f: piel, w: 5 }) + C(89, -424, 15, { f: piel, w: 5 }) + C(0, -430, 90, { f: piel }) + (o.carasSvg || cara(o.cara || "neutral", m)) + pelo[1] + (o.acc || []).map((a) => (ACC[a] ? ACC[a](m, o) : "")).join("");
}

// ---------- Brazos ([control, mano] del lado izquierdo de la pantalla; el derecho es su espejo) ----------
const BRAZO = {
  abajo: [[-150, -230], [-120, -150]], cadera: [[-196, -222], [-104, -176]], arriba: [[-206, -300], [-196, -440]], abre: [[-190, -220], [-232, -290]],
  senala: [[-196, -296], [-262, -338]], piensa: [[-196, -190], [-52, -352]], frente: [[-150, -170], [-34, -186]], cabeza: [[-216, -350], [-92, -480]], saluda: [[-200, -260], [-222, -420]], lleva: [[-176, -190], [-176, -236]], boca: [[-190, -240], [-40, -372]],
};
// Poses: [brazo izquierdo, brazo derecho] de la pantalla.
const POSE = {
  normal: ["abajo", "abajo"], abre: ["abre", "abre"], arriba: ["arriba", "arriba"], susto: ["cabeza", "cabeza"], piensa: ["cadera", "piensa"], cadera: ["cadera", "cadera"], senala_der: ["cadera", "senala"], senala_izq: ["senala", "cadera"],
  saluda: ["abajo", "saluda"], lleva: ["abajo", "lleva"], lleva_izq: ["lleva", "abajo"], frente: ["frente", "frente"], secreto: ["cadera", "boca"],
};
export const POSES = Object.keys(POSE);
function brazo(lado, nombre, manga, piel, id, obj = "") {
  const b = BRAZO[nombre] || BRAZO.abajo, e = lado === "d" ? -1 : 1;
  const s = [-88 * e, -282], c = [b[0][0] * e, b[0][1]], m = [b[1][0] * e, b[1][1]];
  const d = `M${s[0]} ${s[1]} Q${c[0]} ${c[1]} ${m[0]} ${m[1]}`;
  const dentro = (obj ? S(1, obj, m[0], m[1]) : "") + P(d, { w: 58 }) + P(d, { w: 46, s: manga }) + C(m[0], m[1], 27, { f: piel }) + P(`M${m[0] - 10} ${m[1] - 4} q8 10 18 4`, { w: 4 });
  return id ? G(id, dentro, O(s[0], s[1])) : `<g>${dentro}</g>`;
}
const ZAPATOS = P("M-92 0 C-96 -26 -40 -30 -14 -14 L-12 0 Z", { f: "#2e2926" }) + P("M92 0 C96 -26 40 -30 14 -14 L12 0 Z", { f: "#2e2926" });
const SOMBRA = `<ellipse cx="0" cy="6" rx="150" ry="18" fill="${INK}" opacity="0.13"/>`;
const oscuro = (c, k = 0.82) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
// Una cara, o varias que se turnan. `caras`: [{ cara }]; devuelve el svg con un grupo por cara (la primera se ve).
function carasDe(id, o, extra) {
  const lista = [{ cara: o.cara || "neutral" }, ...(o.caras || [])];
  if (!id || lista.length === 1) return cara(lista[0].cara, o.m || 0, extra);
  return lista.map((c, i) => G(`${id}-k${i}`, cara(c.cara, o.m || 0, extra), i ? 'opacity="0"' : "")).join("");
}

// Un secundario completo.
export function FIG(o = {}, id = "") {
  const c1 = o.c1 || "#7f9fc4", c2 = o.c2 || ROJO, piel = o.piel || PIEL, pant = o.pant || "#4d5563", ropa = o.ropa || "camisa";
  const [bi, bd] = POSE[o.brazos] || POSE.normal;
  let b = SOMBRA;
  if (ropa === "vestido") b += P("M-44 -100 L-40 -12 M44 -100 L40 -12", { w: 34 }) + P("M-44 -100 L-40 -12 M44 -100 L40 -12", { w: 22, s: piel }) + ZAPATOS;
  else if (ropa === "toga") b += ZAPATOS;
  else b += P("M-84 -160 L-72 -12 L-16 -12 L-4 -140 L4 -140 L16 -12 L72 -12 L84 -160 Z", { f: pant }) + ZAPATOS;
  const bI = brazo("i", bi, o.manga || c1, piel, id && id + "-bi", o.lleva_izq || ""), bD = brazo("d", bd, o.manga || c1, piel, id && id + "-bd", o.lleva || "");
  const torso = ropa === "vestido" ? "M-62 -338 C-100 -326 -108 -290 -104 -250 L-146 -78 L146 -78 L104 -250 C108 -290 100 -326 62 -338 Z" : ropa === "toga" ? "M-66 -338 C-108 -326 -124 -290 -128 -250 L-150 -30 L150 -30 L128 -250 C124 -290 108 -326 66 -338 Z" : "M-66 -338 C-104 -326 -112 -290 -112 -250 L-112 -136 L112 -136 L112 -250 C112 -290 104 -326 66 -338 Z";
  b += P(torso, { f: c1 });
  if (ropa === "traje") b += P("M-34 -342 L0 -232 L34 -342 Z", { f: CREMA }) + P("M0 -322 L-13 -304 L-5 -296 L-12 -250 L0 -234 L12 -250 L5 -296 L13 -304 Z", { f: c2, w: 4 }) + P("M-36 -344 L-72 -296 L-52 -280 L0 -206 L0 -236 Z M36 -344 L72 -296 L52 -280 L0 -206 L0 -236 Z", { f: oscuro(c1), w: 5 }) + P("M0 -206 V-138", { w: 5 }) + C(12, -186, 5, { f: INK, w: 2 }) + C(12, -160, 5, { f: INK, w: 2 });
  if (ropa === "camisa") b += P("M-36 -342 L0 -306 L36 -342", { w: 6, f: CREMA }) + P("M0 -306 V-138", { w: 4 }) + [-274, -236, -198].map((y) => C(0, y, 4, { f: INK, w: 1 })).join("") + R(-112, -156, 224, 20, { f: "#3a2a1d", w: 4 });
  if (ropa === "camiseta") b += P("M-36 -341 q36 34 72 0", { w: 6, f: piel });
  if (ropa === "vestido") b += P("M-32 -340 q32 40 64 0", { w: 6, f: piel }) + P("M-106 -208 H106", { w: 12, s: c2 });
  if (ropa === "delantal") b += P("M-36 -341 q36 34 72 0", { w: 6, f: piel }) + P("M-52 -292 H52 V-240 L100 -226 L104 -84 H-104 L-100 -226 L-52 -240 Z", { f: c2 }) + P("M-52 -292 L-60 -336 M52 -292 L60 -336", { w: 7 }) + R(-38, -176, 76, 48, { w: 4 });
  if (ropa === "toga") b += P("M-32 -342 L0 -250 L32 -342 Z", { f: CREMA }) + P("M-14 -270 L-24 -200 H24 L14 -270 Z", { f: CREMA, w: 5 }) + P("M-64 -320 C-60 -200 -70 -110 -84 -32 M64 -320 C60 -200 70 -110 84 -32", { w: 4, o: 0.5, s: "#8a8f96" });
  if (ropa === "uniforme") b += P("M-34 -342 L0 -300 L34 -342", { w: 6, f: oscuro(c1) }) + P("M0 -300 V-156", { w: 4 }) + P("M58 -272 l6 12 l14 2 l-10 10 l3 14 l-13 -7 l-13 7 l3 -14 l-10 -10 l14 -2 z", { f: AMAR, w: 3 }) + R(-90, -274, 46, 34, { w: 4 }) + R(-112, -160, 224, 24, { f: INK, w: 4 }) + R(-18, -162, 36, 28, { f: AMAR, w: 4 });
  if (ropa === "chaqueta") b += P("M-32 -342 L0 -300 L32 -342 Z", { f: CREMA }) + P("M0 -300 V-138", { w: 5 }) + TX(0, -214, o.letrero || "AGENTE", { t: cabe(o.letrero || "AGENTE", 190, 52), c: AMAR, g: 2.4 });
  const cab = CAB({ ...o, piel, carasSvg: carasDe(id, o, {}) });
  return b + (id ? G(id + "-cab", cab, O(0, -340)) : cab) + bI + bD;
}

// El Inspector (personaje fijo del canal): sombrero cafe, gabardina ocre, corbata roja, nariz y bigote.
export function inspector(o = {}, id = "") {
  const gab = "#dba54a", osc = "#bd8630", luz = "#ecc67c", piel = PIEL;
  const [bi, bd] = POSE[o.brazos] || POSE.normal;
  let b = SOMBRA + P("M-76 -70 L-72 -12 L-16 -12 L-12 -70 Z", { f: "#3d3f4c" }) + P("M76 -70 L72 -12 L16 -12 L12 -70 Z", { f: "#3d3f4c" }) + ZAPATOS;
  const bI = brazo("i", bi, gab, piel, id && id + "-bi", o.lleva_izq || ""), bD = brazo("d", bd, gab, piel, id && id + "-bd", o.lleva || "");
  b += P("M-66 -338 C-104 -326 -114 -290 -114 -250 L-134 -58 L134 -58 L114 -250 C114 -290 104 -326 66 -338 Z", { f: gab }) + P("M66 -338 C104 -326 114 -290 114 -250 L134 -58 L60 -58 C84 -150 84 -250 40 -330 Z", { f: osc, w: 0, o: 0.45 });
  b += P("M-34 -342 L0 -258 L34 -342 Z", { f: CREMA }) + P("M0 -318 L-13 -300 L-5 -292 L-12 -246 L0 -226 L12 -246 L5 -292 L13 -300 Z", { f: ROJO, w: 4 });
  b += P("M-36 -344 L-76 -300 L-56 -276 L-66 -262 L-4 -206 L0 -252 Z", { f: luz }) + P("M36 -344 L76 -300 L56 -276 L66 -262 L4 -206 L0 -252 Z", { f: luz }) + P("M0 -206 L2 -58", { w: 5 });
  for (const yy of [-188, -112, -84]) b += C(-24, yy, 7, { f: osc, w: 4 }) + C(26, yy, 7, { f: osc, w: 4 });
  b += P("M-122 -168 L122 -168 L125 -136 L-125 -136 Z", { f: osc }) + P("M-22 -174 L22 -174 L22 -130 L-22 -130 Z", { f: luz, w: 5 }) + P("M-104 -104 l34 -4 M104 -104 l-34 -4", { w: 5 });
  const cab = C(-91, -420, 15, { f: piel, w: 5 }) + C(91, -420, 15, { f: piel, w: 5 }) + C(0, -430, 94, { f: piel }) + P("M60 -364 Q92 -400 84 -452", { s: "#e3b98f", w: 10, o: 0.7 }) + carasDe(id, o, { bigote: "#5a3a22", nariz: true, piel })
    + S(1, P("M-130 -486 C-84 -462 84 -462 130 -486 C126 -512 84 -522 0 -522 C-84 -522 -126 -512 -130 -486 Z", { f: "#7a5433" }) + P("M-78 -508 C-88 -588 -66 -622 -36 -612 C-14 -604 10 -604 32 -614 C64 -624 88 -588 78 -508 C40 -494 -40 -494 -78 -508 Z", { f: "#8c623d" }) + P("M-81 -538 C-40 -520 40 -520 81 -538 L78 -508 C40 -492 -40 -492 -78 -508 Z", { f: "#3a2a1d" }), 0, -20);
  return b + (id ? G(id + "-cab", cab, O(0, -340)) : cab) + bI + bD;
}

// ---------- Secundarios con nombre (cualquier rasgo se puede cambiar en la escena) ----------
export const SEC = {
  jefe: { piel: "#d9a47c", pelo: "corto", cpelo: INK, ropa: "traje", c1: "#3d3f4c", c2: "#b98a12", acc: ["gafas_oscuras", "bigote"] },
  capo: { piel: "#c98f66", pelo: "corto", cpelo: INK, ropa: "camisa", c1: "#7a3b4c", acc: ["sombrero", "bigote"] },
  duena: { piel: PIEL, pelo: "largo", cpelo: "#6b3a22", ropa: "vestido", c1: "#a35a7a", c2: AMAR, acc: ["aretes"] },
  socia: { piel: "#e8c29c", pelo: "mono", cpelo: INK, ropa: "camisa", c1: "#4f86a8", acc: ["gafas"] },
  cajera: { piel: "#e2b58f", pelo: "cola", cpelo: "#3a2a1d", ropa: "camisa", c1: "#7aa06a" },
  cajero_banco: { piel: PIEL, pelo: "corto", cpelo: "#6b4a30", ropa: "traje", c1: "#5d7290", c2: ROJO },
  tendero: { piel: "#c98f66", pelo: "calvo", cpelo: "#3a2a1d", ropa: "delantal", c1: "#e9e2d0", c2: "#7aa06a", acc: ["bigote"] },
  vendedora: { piel: "#c98f66", pelo: "rizado", cpelo: INK, ropa: "delantal", c1: "#e08d68", c2: CREMA },
  juez: { piel: PIEL, pelo: "calvo", cpelo: GRIS, ropa: "toga", c1: "#2e2926", acc: ["gafas"] },
  jueza: { piel: "#c98f66", pelo: "mono", cpelo: "#6d757c", ropa: "toga", c1: "#2e2926", acc: ["gafas"] },
  fiscal: { piel: "#e2b58f", pelo: "corto", cpelo: "#6d757c", ropa: "traje", c1: "#5a6b5a", c2: AZUL },
  policia: { piel: "#e2b58f", pelo: "corto", cpelo: "#3a2a1d", ropa: "uniforme", c1: "#4a6a9c", pant: "#2f4a7a", acc: ["kepis"] },
  agente: { piel: "#e8c29c", pelo: "cola", cpelo: "#6b3a22", ropa: "chaqueta", c1: "#25324f", pant: "#4d5563" },
  contador: { piel: PIEL, pelo: "calvo", cpelo: "#6b4a30", ropa: "camisa", c1: "#e8e2d2", acc: ["gafas"] },
  banquero: { piel: PIEL, pelo: "corto", cpelo: GRIS, ropa: "traje", c1: "#25324f", c2: ROJO, acc: ["gafas"] },
  senora: { piel: "#e2b58f", pelo: "mono", cpelo: GRIS, ropa: "vestido", c1: "#8f7fb0", c2: CREMA },
  senor: { piel: "#c98f66", pelo: "corto", cpelo: GRIS, ropa: "camisa", c1: "#e0c98a", acc: ["bigote"] },
  joven: { piel: "#a8714a", pelo: "rizado", cpelo: INK, ropa: "camiseta", c1: ROJO },
  muchacha: { piel: "#e2b58f", pelo: "largo", cpelo: INK, ropa: "camiseta", c1: "#7aa06a" },
  nina: { piel: "#e2b58f", pelo: "cola", cpelo: "#6b3a22", ropa: "vestido", c1: "#e08d9a", c2: CREMA, escala: 0.7 },
  empleado: { piel: "#e8c29c", pelo: "corto", cpelo: "#3a2a1d", ropa: "camiseta", c1: "#c9704f", acc: ["gorra"] },
  obrero: { piel: "#c98f66", pelo: "corto", cpelo: INK, ropa: "camisa", c1: "#e08d3c", acc: ["casco"] },
  ladron: { piel: PIEL, pelo: "corto", cpelo: INK, ropa: "camiseta", c1: "#3a3d42", pant: "#2e2926", acc: ["antifaz", "gorro"] },
  mensajero: { piel: "#e8c29c", pelo: "corto", cpelo: "#3a2a1d", ropa: "chaqueta", letrero: "ENVÍOS", c1: "#8c623d", acc: ["gorra"] },
  abogado: { piel: "#c98f66", pelo: "corto", cpelo: INK, ropa: "traje", c1: "#6a5a7a", c2: AMAR },
  periodista: { piel: "#e2b58f", pelo: "largo", cpelo: "#8c5a33", ropa: "traje", c1: "#b5473a", c2: CREMA },
};
export const esPersonaje = (q) => q === "inspector" || Boolean(SEC[q]);
const LUPA_MANO = P("M10 -10 L64 -74", { w: 26 }) + P("M10 -10 L64 -74", { w: 14, s: "#7a5433" }) + C(104, -122, 62, { f: "#eaf3f7", w: 20, s: "#f2c53d" }) + C(104, -122, 72, { w: 5 }) + C(104, -122, 52, { w: 4 });
const PUNTERO = P("M-10 12 L86 -92", { w: 14 }) + P("M-10 12 L86 -92", { w: 6, s: "#a8764a" });
// Lo que un personaje lleva en la mano (derecha de la pantalla con "lleva", izquierda con "lleva_izq").
export function enMano(n, lado = 1) {
  if (!n) return "";
  if (n === "lupa") return lado < 0 ? `<g transform="scale(-1 1)">${LUPA_MANO}</g>` : LUPA_MANO;
  if (n === "puntero") return lado < 0 ? `<g transform="scale(-1 1)">${PUNTERO}</g>` : PUNTERO;
  if (DIB[n]) return S(0.46, DIB[n](), 30 * lado, -40);
  throw new Error(`cuaderno: "lleva": "${n}" no existe. Hay: lupa, puntero, ${Object.keys(DIB).join(", ")}`);
}
