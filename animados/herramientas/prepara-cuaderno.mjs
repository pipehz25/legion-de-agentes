// prepara-cuaderno.mjs - Dibuja las escenas de la plantilla "cuaderno" (canal El Inspector Billete, D-37).
// VERSION 2  (los capitulos ya hechos se rehacen cuando cambia este archivo; si cambias los dibujos de
//             cuaderno-dibujos.mjs y quieres que se rehagan, sube este numero)
//
// montaje.mjs lo llama solo: recibe los datos de una escena y devuelve { fondo, arte, anim } ya listos
// para animados/plantillas/cuaderno.html, donde estan documentados los tipos de escena y sus datos.
//
// Para mirar sin montar un video:
//   node animados/herramientas/prepara-cuaderno.mjs --catalogo <salida.html>             todos los dibujos y personajes
//   node animados/herramientas/prepara-cuaderno.mjs --lista                              solo los nombres
//   node animados/herramientas/prepara-cuaderno.mjs --lamina <escenas.json> <salida.html>  las escenas, quietas

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AMAR, AZUL, C, CARAS, CREMA, DIB, E, FIG, G, GRIS, INK, O, P, PAPEL, POSES, R, ROJO, S, SEC, TX, VERDE, AM, anchoTx, billete, cabe, col, enMano, esPersonaje, fajo, flecha, h, inspector, mancha, manchas, n1, papel, parrafo, piso } from "./cuaderno-dibujos.mjs";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const MUNDO = path.resolve(AQUI, "..", "plantillas", "geo", "mundo.json");
const falla = (t) => { throw new Error("cuaderno: " + t); };

// ---------- Momentos ----------
// { palabra } | { en: 0..1 } | { seg } ; sin nada, `resp` (parte de lo que se habla en la escena).
function mom(o, resp = 0.3) {
  if (o && typeof o === "object") {
    if (o.palabra) return { p: String(o.palabra), r: resp };
    if (typeof o.en === "number") return { en: o.en };
    if (typeof o.seg === "number") return o.seg;
  }
  return { en: resp };
}
const sinMom = (o) => !o || typeof o !== "object" || (!o.palabra && o.en === undefined && o.seg === undefined);
const dibujo = (q, c) => {
  if (!DIB[q]) falla(`no existe el dibujo "${q}". Personajes: inspector, ${Object.keys(SEC).join(", ")}. Dibujos: ${Object.keys(DIB).join(", ")}`);
  return DIB[q](c || {});
};

// Un personaje o un dibujo en (x, y) con escala k, con sus movimientos.
function pon(ctx, id, c, x, y, k, resp, primera = false) {
  const q = c.q || c.dibujo;
  if (!q) falla(`a una cosa le falta "q" (el nombre del personaje o del dibujo)`);
  const ya = primera && sinMom(c);
  const t = ya ? 0.02 : mom(c, resp);
  const A = ctx.anim;
  let dentro;
  if (esPersonaje(q)) {
    const base = q === "inspector" ? {} : SEC[q];
    const brazos = c.brazos || (c.lleva === "puntero" ? "senala_der" : c.lleva ? "lleva" : c.lleva_izq ? "lleva_izq" : "normal");
    if (!POSES.includes(brazos)) falla(`"brazos": "${brazos}" no existe. Hay: ${POSES.join(", ")}`);
    for (const z of [c.cara || "neutral", ...(c.caras || []).map((v) => v.cara)]) if (!CARAS.includes(z)) falla(`la cara "${z}" no existe. Hay: ${CARAS.join(", ")}`);
    const o = { ...base, ...c, m: c.mira === "izq" ? -1 : c.mira === "der" ? 1 : Number(c.mira) || 0, brazos, lleva: enMano(c.lleva), lleva_izq: enMano(c.lleva_izq, -1) };
    dentro = S(k * (base.escala || 1), G(id + "-c", q === "inspector" ? inspector(o, id) : FIG(o, id), O(0, 0)));
    (c.caras || []).forEach((v, i) => A.push({ k: "cara", s: `${id}-k${i + 1}`, de: `${id}-k${i}`, t: mom(v, 0.5) }));
    A.push({ k: "vive", s: id + "-c", cab: id + "-cab", habla: o.cara === "habla" || Boolean(c.habla), n: A.length });
    if (/^(abre|arriba|susto|saluda)$/.test(brazos)) {
      A.push({ k: "agita", s: id + "-bd", g: 7, t });
      if (brazos !== "saluda") A.push({ k: "agita", s: id + "-bi", g: -7, t });
    }
    if (/senala/.test(brazos)) A.push({ k: "agita", s: id + (brazos === "senala_izq" ? "-bi" : "-bd"), g: -5, t });
  } else {
    dentro = S(k, G(id + "-c", dibujo(q, c), O(0, c.hace === "late" ? 0 : 150)));
    A.push({ k: c.hace || "mece", s: id + "-c", t });
  }
  const entra = c.entra || (ya ? "ya" : esPersonaje(q) ? (x < 960 ? "izq" : "der") : "salto");
  A.push({ k: entra, s: id, t });
  if (c.hasta) A.push({ k: "sale", s: id, t: mom({ palabra: c.hasta }, 0.8) });
  return `<g transform="translate(${n1(x)} ${n1(y)})${c.voltea ? " scale(-1 1)" : ""}">${G(id, dentro, O(0, 0))}</g>`;
}

// Globo de dialogo en (bx, by) con la cola hacia (tx, ty).
function globo(ctx, id, g, bx, by, tx, ty, resp) {
  const p = parrafo(g.t, { ancho: g.ancho || 520, alto: 200, max: 68, min: 40, c: col(g.color), g: 1.8 });
  const w = p.w / 2 + 64, a = p.h / 2 + 40;
  const x = Math.max(w + 30, Math.min(1890 - w, bx)), y = Math.max(a + 30, by);
  const cx = Math.max(x - w * 0.55, Math.min(x + w * 0.55, x + (tx - x) * 0.5)), ey = y + a * 0.96;
  const fx = cx + (tx - cx) * 0.7, fy = Math.max(ey + 40, ey + (ty - ey) * 0.7);
  ctx.anim.push({ k: "salto", s: id, t: mom(g, resp) });
  return G(id, P(`M${n1(x - w)} ${n1(y)} C${n1(x - w)} ${n1(y - a * 1.15)} ${n1(x - w * 0.6)} ${n1(y - a)} ${n1(x)} ${n1(y - a)} C${n1(x + w * 0.62)} ${n1(y - a * 1.02)} ${n1(x + w)} ${n1(y - a * 1.1)} ${n1(x + w)} ${n1(y)} C${n1(x + w)} ${n1(y + a * 1.12)} ${n1(x + w * 0.6)} ${n1(y + a)} ${n1(x)} ${n1(y + a)} C${n1(x - w * 0.62)} ${n1(y + a)} ${n1(x - w)} ${n1(y + a * 1.1)} ${n1(x - w)} ${n1(y)} Z`, { f: CREMA })
    + P(`M${n1(cx - 28)} ${n1(ey)} L${n1(fx)} ${n1(fy)} L${n1(cx + 28)} ${n1(ey)}`, { f: CREMA }) + P(`M${n1(cx - 26)} ${n1(ey - 4)} H${n1(cx + 26)}`, { s: CREMA, w: 12 }) + S(1, p.svg, x, y), O(fx, fy));
}
// Tira de papel con texto.
function rotulo(ctx, id, r, x, y, resp, ancho = 1300, max = 96) {
  const o = typeof r === "string" ? { t: r } : r;
  const p = parrafo(o.t, { ancho, alto: 180, max, min: 40, c: col(o.color), g: 2.4 });
  const w = p.w / 2 + 56, a = p.h / 2 + 26;
  ctx.anim.push({ k: "salto", s: id, t: mom(o, resp) });
  if (o.hasta) ctx.anim.push({ k: "sale", s: id, t: mom({ palabra: o.hasta }, 0.8) });
  const X0 = Math.max(w + 20, Math.min(1900 - w, x));
  return S(1, G(id, P(`M${n1(-w)} ${n1(-a)} L${n1(w - 8)} ${n1(-a - 8)} L${n1(w)} ${n1(a)} L${n1(-w + 10)} ${n1(a + 6)} Z`, { f: CREMA, w: 7 }) + p.svg, O(0, 0)), X0, y);
}
function sello(ctx, id, o, x, y, k = 1, resp = 0.8) {
  const q = typeof o === "string" ? { t: o } : o, t = q.t || "NO CUADRA";
  const tam = 92 * k, w = anchoTx(t, tam, true) / 2 + 46 * k, a = 78 * k;
  ctx.anim.push({ k: "sello", s: id, t: mom(q, resp) });
  return S(1, G(id, P(`M${n1(-w)} ${n1(-a)} H${n1(w)} V${n1(a)} H${n1(-w)} Z`, { s: ROJO, w: 14 * k, f: "rgba(255,253,246,0.88)" }) + P(`M${n1(-w + 18 * k)} ${n1(-a + 18 * k)} H${n1(w - 18 * k)} V${n1(a - 18 * k)} H${n1(-w + 18 * k)} Z`, { s: ROJO, w: 5 * k }) + TX(0, tam * 0.34, t, { t: tam, m: true, c: ROJO }), O(0, 0)), x, y, q.giro ?? -7);
}
// Cosas que salen volando: billete, moneda o cualquier dibujo.
function vuelan(ctx, v, x, y, abre = 700) {
  const q = v.q || "billete";
  let s = "";
  for (let i = 0; i < 10; i++) {
    const X0 = x + (h(i + 2) - 0.5) * abre, Y0 = y + h(i) * 60;
    s += S(1, G("v" + i, q === "billete" ? billete(0, 0, -40 + h(i + 3) * 80, 1.1) : S(0.34, dibujo(q)), O(0, 0)), X0, Y0);
    ctx.anim.push({ k: "vuela", s: "v" + i, n: i, t: mom(v, 0.15) });
  }
  return s;
}

// ---------- Lugares (fondo quieto y suave; el suelo en y = 850) ----------
const ventana = (x, y, w, a) => R(x, y, w, a, { f: "#e3edf2", w: 5 }) + P(`M${x + w / 2} ${y} v${a} M${x} ${y + a / 2} h${w}`, { w: 4 }) + P(`M${x + 24} ${y + 30} l40 60 M${x + 60} ${y + 24} l30 46`, { w: 3, o: 0.35 });
const estante = (x, y, w, cosas, filas = 3) => {
  let s = R(x, y, w, filas * 190 + 20, { f: "#e6cfa4" });
  for (let j = 0; j < filas; j++) {
    s += R(x + 14, y + 14 + j * 190, w - 28, 168, { f: "#f4e6c8", w: 4 });
    const n = Math.max(1, Math.floor((w - 40) / 130));
    for (let i = 0; i < n; i++) s += S(0.42, dibujo(cosas[(i + j) % cosas.length]), x + 20 + ((w - 40) / n) * (i + 0.5), y + 119 + j * 190);
  }
  return s;
};
const columna = (x) => R(x - 46, 120, 92, 740, { f: "#efe9da", w: 5 }) + R(x - 66, 96, 132, 34, { f: "#e2dac6", w: 5 }) + R(x - 66, 836, 132, 30, { f: "#e2dac6", w: 5 }) + P(`M${x - 18} 140 V826 M${x + 18} 140 V826`, { w: 3, o: 0.5 });
const matera = (x) => P(`M${x - 50} 780 h100 l-14 92 h-72 z`, { f: "#c9704f" }) + P(`M${x} 780 C${x - 90} 720 ${x - 70} 620 ${x - 40} 600 C${x - 20} 660 ${x - 10} 720 ${x} 780 C${x + 10} 700 ${x + 30} 640 ${x + 70} 610 C${x + 80} 690 ${x + 40} 740 ${x} 780 C${x - 6} 680 ${x - 4} 600 ${x + 8} 570`, { f: "#9db088" });
const LUGAR = {
  papel: (d, sem) => manchas(d.manchas, sem),
  piso: (d, sem) => manchas(d.manchas, sem) + piso(850),
  tienda: (d, sem) => manchas(d.manchas, sem) + piso(850) + estante(70, 150, 560, d.estante || ["caja", "gaseosas", "regalo"]) + estante(1290, 150, 560, d.estante || ["regalo", "caja", "gaseosas"]) + R(700, 130, 520, 110, { f: AMAR, w: 5 }) + TX(960, 208, d.letrero || "TIENDA", { t: cabe(d.letrero || "TIENDA", 470, 84), g: 2 }),
  oficina: (d, sem) => manchas(d.manchas || ["azul", "arena"], sem) + piso(850, "#dfd2bb") + ventana(140, 150, 380, 420) + R(1400, 170, 340, 240, { f: "#e6cfa4", w: 5 }) + R(1424, 194, 292, 192, { f: CREMA, w: 4 }) + P("M1440 360 l80 -90 l60 60 l50 -50 l70 80", { w: 5, s: VERDE }) + R(1410, 560, 320, 300, { f: "#b9a483", w: 5 }) + P("M1410 660 h320 M1410 760 h320 M1550 610 h40 M1550 710 h40 M1550 810 h40", { w: 5 }) + matera(640),
  juzgado: (d, sem) => manchas(d.manchas || ["arena", "gris"], sem) + piso(850, "#d9c19a") + columna(130) + columna(1790) + R(330, 110, 1260, 90, { f: "#b98a5a", w: 5 }) + S(0.9, DIB.balanza(), 960, 330),
  calle: (d, sem) => {
    let s = manchas(d.manchas || ["azul", "rosa"], sem);
    const tonos = ["#f0ddd0", "#e6e8d8", "#e3e6e6", "#f3e6c0", "#e6dcea"];
    for (let i = 0; i < 6; i++) { const x = i * 330 - 30, a = 470 + h(sem + i) * 200, y = 860 - a; s += R(x, y, 310, a, { f: tonos[(i + sem) % 5], w: 5 }) + R(x + 120, 700, 90, 160, { f: "#a5764c", w: 4 }); for (let j = 0; j < Math.floor((a - 230) / 110); j++) s += P(`M${x + 46} ${y + 40 + j * 110} h70 v70 h-70 z M${x + 190} ${y + 40 + j * 110} h70 v70 h-70 z`, { f: "#cfe0ea", w: 4 }); }
    return s + piso(860, "#d8d2c4") + P("M-10 930 H1930", { w: 4, o: 0.5 });
  },
  puerto: (d, sem) => manchas(["azul", "arena"], sem) + P("M0 560 H1920 V860 H0 Z", { f: "#cfe0e8", w: 5 }) + [600, 660, 730, 800].map((y, j) => P(`M${60 + j * 90} ${y} q30 -18 60 0 t60 0 M${760 + j * 60} ${y} q30 -18 60 0 t60 0 M${1380 - j * 40} ${y} q30 -18 60 0 t60 0`, { s: "#7f9fb8", w: 4 })).join("") + S(1.9, DIB.barco(), 1500, 400) + P("M220 860 V170 M380 860 V170 M220 170 H860 L220 330 M380 170 L860 250 M760 180 V420", { w: 12 }) + S(0.62, DIB.contenedor(), 760, 480) + piso(850, "#cfcabb") + S(1.1, DIB.contenedor(), 150, 720),
  banco: (d, sem) => manchas(["gris", "azul"], sem) + piso(850, "#e0dccf") + columna(110) + columna(1810) + R(300, 90, 1320, 110, { f: "#e9e2d0", w: 5 }) + TX(960, 172, "BANCO", { t: 92, g: 2.4 }) + [420, 820, 1220].map((x, i) => R(x, 270, 300, 420, { f: "#e3edf2", w: 5 }) + R(x + 60, 230, 180, 64, { f: AMAR, w: 4 }) + TX(x + 150, 278, "CAJA " + (i + 1), { t: 48, g: 1.4 })).join(""),
  bodega: (d, sem) => manchas(["arena", "gris"], sem) + piso(850, "#d3cdbf") + estante(60, 150, 700, d.estante || ["caja", "cajas"]) + estante(1160, 150, 700, d.estante || ["cajas", "caja"]) + P("M0 90 H1920 M960 90 V190 M900 190 h120", { w: 8 }) + P("M900 190 l-40 60 h200 l-40 -60 z", { f: AMAR, w: 5 }),
  casa: (d, sem) => manchas(["rosa", "amarillo"], sem) + piso(850) + ventana(200, 160, 400, 330) + P("M1080 560 C1080 480 1760 480 1760 560 V830 H1080 Z", { f: "#a9b98f", w: 5 }) + P("M1030 650 C1030 600 1120 600 1120 660 V760 H1720 V660 C1720 600 1810 600 1810 650 V850 H1030 Z", { f: "#9db088", w: 5 }) + R(1260, 170, 260, 200, { f: "#e6cfa4", w: 5 }) + S(0.5, DIB.casa(), 1390, 280) + matera(760),
  fabrica: (d, sem) => manchas(["gris", "azul"], sem) + piso(850, "#cfcabb") + [160, 620, 1080, 1540].map((x) => P(`M${x} 160 l110 -70 v70 l110 -70 v70`, { w: 5 }) + R(x, 160, 220, 160, { f: "#e3edf2", w: 4 })).join("") + P("M0 640 H1920 V720 H0 Z", { f: "#8f979e", w: 5 }) + [100, 400, 700, 1000, 1300, 1600, 1860].map((x) => C(x, 680, 30, { f: "#c3cad0", w: 5 })).join("") + [180, 560, 940, 1320, 1700].map((x) => S(0.62, DIB[d.producto || "caja"](), x, 546)).join(""),
  noche: (d, sem) => {
    let s = `<rect width="1920" height="1080" fill="#39435c"/>` + C(1560, 210, 90, { f: "#f6e7b0", w: 5 }) + mancha(600, 300, 600, 260, "#4d5a78", 0.6);
    for (let i = 0; i < 26; i++) s += C(h(i) * 1920, h(i + 60) * 420, 3, { f: "#fff", w: 0 });
    for (let i = 0; i < 9; i++) { const x = i * 220 - 20, a = 240 + h(i + sem) * 280; s += R(x, 860 - a, 206, a, { f: "#2c3448", w: 5 }); for (let j = 0; j < 4; j++) if (h(i * 7 + j + sem) < 0.5) s += R(x + 40 + (j % 2) * 80, 900 - a + Math.floor(j / 2) * 100, 46, 46, { f: "#f6d98a", w: 4 }); }
    return s + piso(850, "#4b546b");
  },
  carcel: (d, sem) => `<rect width="1920" height="1080" fill="#cfcdc4"/>` + [0, 1, 2, 3, 4].map((j) => [0, 1, 2, 3, 4, 5, 6].map((i) => R(i * 300 - (j % 2) * 150, j * 170, 300, 170, { w: 3, o: 0.4 })).join("")).join("") + piso(850, "#b5b2a7"),
};
// Barras de la carcel y mostradores van delante de los personajes.
const barras = () => [80, 280, 480, 680, 880, 1080, 1280, 1480, 1680, 1860].map((x) => P(`M${x} -10 V1090`, { w: 34 }) + P(`M${x} -10 V1090`, { w: 22, s: "#9aa3ab" })).join("") + P("M-10 150 H1930 M-10 900 H1930", { w: 34 }) + P("M-10 150 H1930 M-10 900 H1930", { w: 22, s: "#9aa3ab" });
const mostradorSvg = (x = 480, w = 960, y = 780) => P(`M${x} ${y} h${w} v310 h${-w} z`, { f: "#c79b62" }) + R(x - 30, y - 34, w + 60, 46, { f: "#dfb87f" }) + P(`M${x + w * 0.33} ${y + 30} v250 M${x + w * 0.66} ${y + 30} v250`, { w: 4, o: 0.4 });
const estradoSvg = () => P("M560 560 H1360 L1400 1000 H520 Z", { f: "#a5764c" }) + R(520, 520, 880, 54, { f: "#b98a5a" }) + P("M640 640 h640 v280 h-640 z", { w: 5, o: 0.5 }) + S(0.5, DIB.balanza(), 960, 780);

// ---------- Tipos de escena ----------
const TIPO = {};

// momento: personajes y dibujos en un lugar, con un globo, un rotulo o cosas que vuelan.
TIPO.momento = (d, ctx) => {
  const cosas = d.cosas || falla(`"momento" necesita "cosas"`);
  if (cosas.length > 4) falla(`"momento" lleva como mucho 4 cosas (llegaron ${cosas.length})`);
  const lugar = d.lugar || (cosas.some((c) => esPersonaje(c.q)) ? "piso" : "papel");
  if (!LUGAR[lugar]) falla(`el lugar "${lugar}" no existe. Hay: ${Object.keys(LUGAR).join(", ")}`);
  const n = cosas.length, conPiso = lugar !== "papel";
  const XS = { 1: [960], 2: [560, 1370], 3: [400, 960, 1520], 4: [300, 740, 1180, 1620] }[n];
  const KP = { 1: 1.28, 2: 1.2, 3: 1.06, 4: 0.92 }[n], KD = { 1: 2.5, 2: 2.1, 3: 1.6, 4: 1.2 }[n];
  const POS = { izq: 430, centro: 960, der: 1490 };
  const detras = [], delante = [], sitios = [];
  cosas.forEach((c, i) => {
    const per = esPersonaje(c.q), x = typeof c.pos === "number" ? c.pos : POS[c.pos] ?? (c.pos === "estrado" ? 960 : XS[i]);
    const k = (per ? KP : KD) * (c.tam || 1);
    let y = per ? 1020 : conPiso && !c.arriba ? 985 - 150 * k : 560;
    if (c.arriba) y = 380;
    if (c.sobre === "mostrador") y = 752 - 150 * k;
    if (c.pos === "estrado") y = 900;
    if (typeof c.y === "number") y = c.y;
    sitios.push({ x, y, k, per });
    const svg = G("w" + i, pon(ctx, "c" + i, c, x, y, k, 0.05 + i * 0.26, i === 0));
    (c.sobre === "mostrador" || (c.delante && !c.pos) ? delante : detras).push([c.pos === "estrado" ? 0 : 1, svg]);
  });
  // Si al principio solo esta una parte, espera en el centro y mas grande; se corre a su sitio cuando entra lo demas.
  if (n > 1 && d.centra !== false && !d.mostrador && !cosas.some((c) => c.pos === "estrado" || c.sobre)) {
    const sube = { 2: 1.08, 3: 1.18, 4: 1.28 }[n];
    ctx.anim.push({ k: "centra", s: "w0", cosas: cosas.map((c, i) => ({ s: "w" + i, x: sitios[i].x, o: n1(sitios[i].x) + " " + (sitios[i].per || conPiso ? 1020 : 560), f: +Math.min(sube, Math.max(1, (sitios[i].per ? 1.34 : 2.3) / sitios[i].k)).toFixed(2), t: i === 0 && sinMom(c) ? 0.02 : mom(c, 0.05 + i * 0.26) })) });
  }
  let arte = detras.filter((z) => z[0] === 0).map((z) => z[1]).join("");
  if (lugar === "juzgado" && cosas.some((c) => c.pos === "estrado")) arte += estradoSvg();
  arte += detras.filter((z) => z[0] === 1).map((z) => z[1]).join("");
  if (d.mostrador) arte += mostradorSvg(...(Array.isArray(d.mostrador) ? d.mostrador : []));
  arte += delante.map((z) => z[1]).join("");
  if (lugar === "carcel" && d.barras !== false) arte += barras();
  if (d.vuelan) { const v = typeof d.vuelan === "string" ? { q: d.vuelan } : d.vuelan, s = sitios[v.de ?? 0]; arte += vuelan(ctx, v, s.x, s.per ? 560 : s.y - 40, 620); }
  const gs = Array.isArray(d.globo) ? d.globo : d.globo ? [d.globo] : [];
  gs.forEach((g, i) => {
    const s = sitios[g.de ?? Math.max(0, cosas.findIndex((c) => esPersonaje(c.q)))], cab = s.y - (s.per ? 560 * s.k : 150 * s.k);
    const hacia = g.lado ? (g.lado === "izq" ? -1 : 1) : s.x < 960 ? 1 : -1;
    // Con dos globos, cada uno va casi encima de quien habla, para que no se tapen.
    const dos = gs.length > 1;
    arte += `<g data-de="${g.de ?? Math.max(0, cosas.findIndex((c) => esPersonaje(c.q)))}" id="{{id}}-wg${i}">` + globo(ctx, "g" + i, g, s.x + hacia * (dos ? 150 : s.per ? 400 : 420), Math.max(130, cab - (dos ? 130 : 40)), s.x + hacia * (s.per ? 110 * s.k : 60), cab + (s.per ? 130 * s.k : 60), 0.35 + i * 0.3) + "</g>";
  });
  if (d.rotulo) { const abajo = (d.rotulo.pos || (gs.length ? "abajo" : "arriba")) === "abajo"; arte += rotulo(ctx, "rot", d.rotulo, 960, abajo ? 975 : 120, 0.3); }
  if (d.sello) arte += sello(ctx, "sel", d.sello, d.sello.x || 960, d.sello.y || 600, d.sello.tam || 1.25);
  const suave = lugar === "papel" || lugar === "piso" ? LUGAR[lugar](d, ctx.sem) : `<g data-layout-ignore="1">${LUGAR[lugar](d, ctx.sem)}</g>` + `<rect width="1920" height="1080" fill="${lugar === "noche" ? "#39435c" : PAPEL}" opacity="${lugar === "noche" ? 0.15 : 0.42}"/>`;
  return { fondo: papel() + suave, arte };
};

// tablero: el Inspector con un tablero blanco; de 1 a 4 pasos con flechas.
TIPO.tablero = (d, ctx) => {
  const pasos = d.pasos || [], n = pasos.length;
  if (n < 1 || n > 4) falla(`"tablero" lleva de 1 a 4 "pasos"`);
  const der = d.lado === "der", bx = der ? 70 : 600, cx = bx + 625;
  let a = P(`M${bx} 84 h1250 v740 h-1250 z`, { f: "#ffffff", s: "#6d7278", w: 20 }) + P(`M${bx} 84 h1250 v740 h-1250 z`, { w: 4 }) + P(`M${bx + 40} 826 h1170 v26 h-1170 z`, { f: "#b9bec4", w: 5 }) + P(`M${bx + 880} 820 h70 M${bx + 980} 820 h70`, { w: 14, s: ROJO }) + P(`M${bx + 1080} 820 h80`, { w: 14, s: AZUL });
  if (d.titulo) { const t = String(d.titulo).toUpperCase(), tam = cabe(t, 1120, 86, 48); a += TX(cx, 190, t, { t: tam, g: 2.4 }) + P(`M${cx - 420} 222 C${cx - 200} 208 ${cx + 180} 232 ${cx + 430} 214`, { s: ROJO, w: 9, x: 'id="{{id}}-sub" pathLength="1" stroke-dasharray="1 1"' }); ctx.anim.push({ k: "traza", s: "sub", t: { en: 0.06 } }); }
  const dx = 1190 / n, k = { 1: 1.5, 2: 1.35, 3: 1.05, 4: 0.82 }[n], y = d.titulo ? 440 : 390;
  pasos.forEach((p, i) => {
    const x = bx + 30 + dx * (i + 0.5), t = mom(p, 0.1 + (0.78 * i) / n);
    if (i && d.flechas !== false) { a += flecha(x - dx + 150 * k + 12, y + 10, x - 150 * k - 12, y + 10, AZUL, -34, "fl" + i); ctx.anim.push({ k: "traza", s: "fl" + i, t, antes: 0.35 }); }
    if (i) { a += S(1, G("h" + i, C(0, 0, 96 * k, { f: "none", s: "#c9bda3", w: 6, x: 'stroke-dasharray="20 20"' }) + TX(0, 96 * k * 0.36, "?", { t: 96 * k * 1.1, c: "#c9bda3", g: 3 }), O(0, 0)), x, y); ctx.anim.push({ k: "espera", s: "h" + i, t }); }
    const tx = parrafo(p.t || "", { ancho: dx - 40, alto: 150, max: n === 4 ? 52 : 66, min: 34, c: col(p.color), g: 1.7 });
    const dib = esPersonaje(p.dibujo) ? S(k * 0.5, p.dibujo === "inspector" ? inspector({ cara: p.cara || "listo" }) : FIG({ ...SEC[p.dibujo], cara: p.cara || "neutral" }), 0, 150 * k) : S(k, dibujo(p.dibujo, p));
    a += S(1, G("p" + i, dib + (p.t ? S(1, tx.svg, 0, 150 * k + 84) : "") + (p.nota ? S(1, parrafo(p.nota, { ancho: dx - 50, alto: 84, max: 36, min: 26, c: "#6a6358", g: 0.6 }).svg, 0, 150 * k + 96 + tx.h / 2 + 46) : "") + (p.marca ? S(0.62, DIB[p.marca](), 110 * k, -110 * k) : ""), O(0, 0)), x, y);
    ctx.anim.push({ k: "salto", s: "p" + i, t });
  });
  a += pon(ctx, "insp", { q: d.quien || "inspector", cara: d.cara || "habla", caras: d.caras, mira: der ? "izq" : "der", ...(d.quien && d.quien !== "inspector" ? { brazos: der ? "senala_izq" : "senala_der" } : der ? { lleva_izq: "puntero", brazos: "senala_izq" } : { lleva: "puntero" }) }, der ? 1620 : 300, 1040, 1.28, 0, true);
  if (d.sello) a += sello(ctx, "sel", d.sello, cx, 560, 1.3);
  return { fondo: papel() + manchas(d.manchas || ["gris"], ctx.sem) + piso(900), arte: a };
};

// hoja: un papel grande (cuentas, factura, recibo, carta, expediente, periodico, calendario, celular), lupa y sello.
TIPO.hoja = (d, ctx) => {
  const clase = d.clase || "cuentas", filas = d.renglones || [], der = d.lado === "der";
  let a = "", px = 690, oy = 505; // centro de la hoja
  if (clase === "celular") {
    a += `<rect x="430" y="40" width="520" height="1000" rx="70" fill="#3d3f4c" stroke="${INK}" stroke-width="7"/>` + R(464, 110, 452, 850, { f: "#e8f1f5", w: 5 }) + C(690, 1000, 22, { f: GRIS, w: 4 });
    let y = 170;
    filas.slice(0, 4).forEach((f, i) => { const mio = Array.isArray(f) && f[1]; const t = Array.isArray(f) ? f[1] || f[0] : f; const p = parrafo(t, { ancho: 350, alto: 200, max: 70, min: 44, g: 1.8 }); const w = Math.min(424, Math.max(160, p.w + 44)), x = mio ? 902 - w : 478; a += S(1, G("fi" + i, `<rect x="0" y="0" width="${n1(w)}" height="${n1(p.h + 44)}" rx="26" fill="${mio ? "#cfe8c4" : CREMA}" stroke="${INK}" stroke-width="5"/>` + S(1, p.svg, w / 2, p.h / 2 + 22), O(0, 0)), x, y); ctx.anim.push({ k: "salto", s: "fi" + i, t: mom(d.momentos && d.momentos[i], 0.08 + i * 0.22) }); y += p.h + 74; });
  } else if (clase === "calendario") {
    a += R(260, 120, 860, 820, { f: CREMA }) + R(260, 120, 860, 150, { f: ROJO }) + TX(690, 226, String(d.titulo || "").toUpperCase(), { t: cabe(String(d.titulo || ""), 800, 100), c: "#fff", g: 2 }) + P("M420 70 v110 M960 70 v110", { w: 26 });
    const marcas = d.marcas || [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 300 + i * 132, y = 310 + j * 150; a += R(x, y, 112, 124, { f: "#f6efdc", w: 4 }); }
    (marcas.length ? marcas : Array.from({ length: Number(d.tachar) || 12 }, (_, i) => i)).forEach((i) => { const x = 300 + (i % 6) * 132 + 56, y = 310 + Math.floor(i / 6) * 150 + 62; a += S(0.42, G("mk" + i, DIB.equis(), O(0, 0)), x, y); ctx.anim.push({ k: "salto", s: "mk" + i, t: { en: 0.05 + (0.8 * i) / Math.max(1, Number(d.tachar) || 12) } }); });
  } else if (clase === "periodico") {
    a += P("M230 70 L1130 50 L1150 1000 L250 1010 Z", { f: "#f1ede0" }) + TX(690, 160, d.nombre || "EL DIARIO", { t: 76, g: 2.2 }) + P("M280 190 H1100 M280 204 H1100", { w: 4 });
    const p = parrafo(String(d.titulo || "").toUpperCase(), { ancho: 800, alto: 260, max: 104, min: 54, g: 3 }); a += S(1, p.svg, 690, 340);
    a += R(290, 500, 400, 400, { f: "#dcd6c6", w: 5 }) + (d.dibujo ? S(1.25, esPersonaje(d.dibujo) ? S(0.55, FIG({ ...SEC[d.dibujo], cara: "triste" }), 0, 150) : dibujo(d.dibujo), 490, 700) : "") + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => P(`M730 ${530 + i * 50} h${330 - (i % 3) * 40}`, { w: 5, o: 0.6 })).join("");
    ctx.anim.push();
  } else {
    const borde = clase === "recibo" ? "M300 40 H1080 V960 l-65 40 l-65 -40 l-65 40 l-65 -40 l-65 40 l-65 -40 l-65 40 l-65 -40 l-65 40 l-65 -40 l-65 40 l-65 -40 Z" : "M250 60 L1110 36 L1140 985 L290 1010 Z";
    if (clase === "expediente") a += P("M200 40 H620 l40 60 H1180 V1020 H200 Z", { f: "#e0bd7e" });
    a += P(borde, { f: CREMA }) + (clase === "cuentas" ? P("M330 60 L360 1000", { s: "#e0a09a", w: 4, o: 0.7 }) : "");
    const tit = String(d.titulo || "").toUpperCase(); a += TX(690, 170, tit, { t: cabe(tit, 720, 84, 44), g: 2.2, c: clase === "factura" ? AZUL : INK }) + P("M400 206 C600 190 800 190 980 200", { w: 6 });
    const n = filas.length, paso = Math.min(150, 620 / Math.max(1, n));
    filas.forEach((f, i) => {
      const y = 320 + i * paso, [l, r, c] = Array.isArray(f) ? f : [f], tam = Math.min(64, paso * 0.52);
      const largo = Math.max(1, String(l).length + String(r || "").length + 2), tt = Math.min(tam, 720 / (largo * AM(false)));
      a += G("fi" + i, (r !== undefined && r !== null && r !== "" ? TX(340, y, l, { t: tt, a: "start", g: 1.2 }) + TX(1050, y, r, { t: tt * 1.05, a: "end", g: 1.6, c: col(c) }) : TX(690, y, l, { t: tt, g: 1.2 })) + P(`M340 ${y + 24} H1050`, { w: 2.5, o: 0.4 }), O(340, y));
      ctx.anim.push({ k: "escribe", s: "fi" + i, t: i === 0 && sinMom((d.momentos || [])[i]) ? 0.25 : mom((d.momentos || [])[i], 0.06 + (0.6 * i) / Math.max(1, n)) });
    });
    if (clase === "carta" || clase === "contrato") a += P("M700 900 c40 -70 60 60 100 -10 c20 -40 50 40 100 -10", { s: AZUL, w: 8, x: 'id="{{id}}-firma" pathLength="1" stroke-dasharray="1 1"' }) && "" ;
    if (d.firma) { a += P("M560 900 c40 -80 70 70 110 -10 c24 -50 60 50 120 -10", { s: AZUL, w: 9, x: 'id="{{id}}-firma" pathLength="1" stroke-dasharray="1 1"' }) + P("M520 930 H880", { w: 4 }); ctx.anim.push({ k: "traza", s: "firma", t: mom(d.firma, 0.6) }); }
  }
  ctx.anim.push({ k: "abajo", s: "hoja", t: 0.02 });
  let arte = `<g transform="${der ? "translate(540 0)" : ""}">` + G("hoja", a, O(px, 1000));
  if (d.lupa) {
    const L = d.lupa, lx = L.x || 760, ly = L.y || 320 + (L.renglon || 0) * Math.min(150, 620 / Math.max(1, filas.length)) + 10;
    const dentro = P("M120 110 L250 220", { w: 46 }) + P("M120 110 L250 220", { w: 32, s: "#7a5433" }) + C(0, 0, 178, { f: "#eaf3f7", w: 26, s: "#8a8f96" }) + C(0, 0, 178, { w: 5 }) + C(0, 0, 163, { w: 4 }) + (L.dibujo ? S(0.8, dibujo(L.dibujo), 0, 0) : S(1, parrafo(L.t || "", { ancho: 270, alto: L.t2 ? 140 : 200, max: 150, min: 40, c: col(L.color || "rojo"), g: 4 }).svg, 0, L.t2 ? -18 : 0) + (L.t2 ? TX(0, 92, L.t2, { t: cabe(L.t2, 240, 60), g: 1.4 }) : "")) + P("M-114 -80 C-98 -118 -60 -148 -20 -156", { s: "#ffffff", w: 14 });
    arte += S(1, G("lupa", dentro, O(0, 0)), lx, ly);
    ctx.anim.push({ k: "lupa", s: "lupa", t: mom(L, 0.4) });
  }
  if (d.sello) arte += sello(ctx, "sel", d.sello, d.sello.x || px, d.sello.y || (clase === "celular" ? 620 : 800), d.sello.tam || 1.2);
  arte += "</g>";
  if (d.quien !== false) arte += pon(ctx, "insp", { q: d.quien || "inspector", cara: d.cara || "sospecha", caras: d.caras, mira: der ? "der" : "izq", brazos: d.brazos || "piensa", entra: der ? "izq" : "der" }, der ? 330 : 1530, 1050, 1.3, 0.05);
  if (d.globo) arte += globo(ctx, "g0", d.globo, der ? 330 : 1530, 140, der ? 330 : 1500, 330, 0.5);
  return { fondo: papel() + manchas(d.manchas, ctx.sem) + piso(905), arte };
};

// cifra: un numero enorme que cuenta, con su unidad y un dibujo.
TIPO.cifra = (d, ctx) => {
  const v = String(d.valor), ancho = d.dibujo || d.inspector !== false ? 1180 : 1700, cx = d.dibujo || d.inspector !== false ? 700 : 960, tam = cabe(v, ancho - 80, 330, 120, true);
  let a = "";
  if (d.antes) a += S(1, G("antes", parrafo(d.antes, { ancho: ancho - 100, alto: 110, max: 80, min: 44, g: 2 }).svg, O(0, 0)), cx, 230);
  a += S(1, G("num", `<text id="{{id}}-numt" x="0" y="${n1(tam * 0.34)}" font-size="${n1(tam)}" text-anchor="middle" class="{{id}}-tx {{id}}-mk" style="fill:${col(d.color || "rojo")}">${v}</text>`, O(0, 0)), cx, 480);
  a += P(`M${cx - 420} 640 C${cx - 160} 616 ${cx + 160} 656 ${cx + 430} 626`, { s: INK, w: 12, x: 'id="{{id}}-sub" pathLength="1" stroke-dasharray="1 1"' });
  if (d.unidad) a += S(1, G("uni", parrafo(d.unidad, { ancho: ancho - 60, alto: 130, max: 110, min: 50, g: 2.6 }).svg, O(0, 0)), cx, 740);
  if (d.nota) a += S(1, G("nota", parrafo(d.nota, { ancho: ancho - 60, alto: 90, max: 62, min: 40, c: "#6a6358", g: 1 }).svg, O(0, 0)), cx, 890);
  ctx.anim.push({ k: "cuenta", s: "num", tx: "numt", t: d.momento ? mom(d.momento, 0.1) : mom(d, 0.1), v }, { k: "traza", s: "sub", t: { en: 0.3 } });
  if (d.antes) ctx.anim.push({ k: "ya", s: "antes", t: 0.02 });
  if (d.unidad) ctx.anim.push({ k: "salto", s: "uni", t: { en: 0.4 } });
  if (d.nota) ctx.anim.push({ k: "salto", s: "nota", t: { en: 0.65 } });
  if (d.dibujo) a += pon(ctx, "c0", { q: d.dibujo, cara: d.cara || "sorpresa", hace: d.hace, brazos: d.brazos }, 1560, esPersonaje(d.dibujo) ? 1040 : 600, esPersonaje(d.dibujo) ? 1.25 : 2.1, 0.02, true);
  else if (d.inspector !== false) a += pon(ctx, "c0", { q: "inspector", cara: d.cara || "sorpresa", brazos: d.brazos || "susto", mira: "izq" }, 1560, 1040, 1.3, 0.02, true);
  if (d.vuelan) a += vuelan(ctx, typeof d.vuelan === "string" ? { q: d.vuelan } : d.vuelan, 1560, 560, 600);
  return { fondo: papel() + manchas(d.manchas || ["rojo", "amarillo"], ctx.sem), arte: a };
};

// cadena: de 2 a 5 dibujos unidos por flechas (o en circulo).
TIPO.cadena = (d, ctx) => {
  const ps = d.pasos || [], n = ps.length;
  if (n < 2 || n > 5) falla(`"cadena" lleva de 2 a 5 "pasos"`);
  let a = "";
  if (d.titulo) { a += rotulo(ctx, "rot", { t: String(d.titulo).toUpperCase(), seg: 0.02 }, 960, 130, 0, 1400, 92); }
  const circ = d.circulo && n >= 3, k = circ ? 0.95 : { 2: 2, 3: 1.6, 4: 1.2, 5: 0.96 }[n], dx = 1780 / n;
  const pos = ps.map((_, i) => { if (circ) { const an = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [960 + 560 * Math.cos(an), 600 + 280 * Math.sin(an)]; } return [70 + dx * (i + 0.5), (d.titulo ? 560 : 500) + (d.zigzag === false || n < 4 ? 0 : i % 2 ? 60 : -40)]; });
  ps.forEach((p, i) => {
    const [x, y] = pos[i], t = i === 0 && sinMom(p) ? 0.1 : mom(p, 0.04 + (0.84 * i) / n);
    if (i || circ) { const [x0, y0] = pos[(i + n - 1) % n], L = Math.hypot(x - x0, y - y0), m = circ ? 170 : 150 * k + 16, ux = (x - x0) / L, uy = (y - y0) / L; if (i) { a += flecha(x0 + ux * m, y0 + uy * m, x - ux * m, y - uy * m, AZUL, circ ? -50 : -40, "fl" + i); ctx.anim.push({ k: "traza", s: "fl" + i, t, antes: 0.35 }); } else { a += flecha(x0 + ux * m, y0 + uy * m, x - ux * m, y - uy * m, ROJO, -50, "fl0"); ctx.anim.push({ k: "traza", s: "fl0", t: { en: 0.92 } }); } }
    const dib = esPersonaje(p.dibujo) ? S(k * 0.52, p.dibujo === "inspector" ? inspector({ cara: p.cara || "listo", brazos: p.brazos }) : FIG({ ...SEC[p.dibujo], cara: p.cara || "neutral", brazos: p.brazos }), 0, 150 * k) : S(k, dibujo(p.dibujo, p));
    if (i) { a += S(1, G("h" + i, C(0, 0, 100 * k, { f: "none", s: "#c9bda3", w: 6, x: 'stroke-dasharray="20 20"' }) + TX(0, 100 * k * 0.36, "?", { t: 100 * k * 1.1, c: "#c9bda3", g: 3 }), O(0, 0)), x, y); ctx.anim.push({ k: "espera", s: "h" + i, t }); }
    const q = parrafo(p.t || "", { ancho: circ ? 420 : dx - 40, alto: 150, max: 76, min: 38, c: col(p.color), g: 2.2 });
    a += S(1, G("p" + i, dib + S(1, q.svg, 0, 150 * k + 34 + q.h / 2) + (p.marca ? S(0.7, DIB[p.marca](), 120 * k, -100 * k) : "") + (d.numeros ? C(-130 * k, -130 * k, 44, { f: AMAR }) + TX(-130 * k, -130 * k + 22, i + 1, { t: 62, g: 2 }) : ""), O(0, 0)), x, y);
    ctx.anim.push({ k: "salto", s: "p" + i, t });
  });
  if (d.sello) a += sello(ctx, "sel", d.sello, 960, 560, 1.5);
  return { fondo: papel() + manchas(d.manchas, ctx.sem), arte: a };
};

// compara: la hoja partida en dos (lo que decian / lo que era).
TIPO.compara = (d, ctx) => {
  let a = P("M960 70 C950 300 972 620 958 1010", { w: 7, x: 'stroke-dasharray="26 22"' });
  [d.izq || falla('"compara" necesita "izq" y "der"'), d.der || falla('"compara" necesita "izq" y "der"')].forEach((p, i) => {
    const x = i ? 1440 : 480, t = i ? mom(p, 0.5) : sinMom(p) ? 0.02 : mom(p, 0.02), per = esPersonaje(p.dibujo);
    const dib = per ? S(0.95, G("d" + i + "-c", p.dibujo === "inspector" ? inspector({ cara: p.cara || "listo", brazos: p.brazos }, "d" + i) : FIG({ ...SEC[p.dibujo], cara: p.cara || "neutral", brazos: p.brazos }, "d" + i), O(0, 0)), x, 830) : S(1.75, G("d" + i + "-c", dibujo(p.dibujo, p), O(0, 150)), x, 530);
    if (i) { a += S(1, G("h1", TX(0, 130, "?", { t: 380, m: true, c: "#c9bda3" }), O(0, 0)), x, 540); ctx.anim.push({ k: "espera", s: "h1", t }); }
    if (per) ctx.anim.push({ k: "vive", s: "d" + i + "-c", cab: "d" + i + "-cab", n: i });
    else ctx.anim.push({ k: "mece", s: "d" + i + "-c", t });
    const tt = String(p.titulo || "").toUpperCase();
    a += G("l" + i, TX(x, 170, tt, { t: cabe(tt, 820, 96, 48), g: 2.6, c: col(p.color) }) + P(`M${x - 260} 204 C${x - 80} 190 ${x + 100} 214 ${x + 270} 196`, { s: p.color ? col(p.color) : INK, w: 8 }) + dib + (p.t ? S(1, parrafo(p.t, { ancho: 840, alto: 150, max: 70, min: 40, g: 2 }).svg, x, 930) : ""), O(x, 560));
    ctx.anim.push({ k: t === 0.02 ? "ya" : "salto", s: "l" + i, t });
    if (p.marca) { a += S(0.95, G("m" + i, dibujo(p.marca), O(0, 0)), x + 270, 360); ctx.anim.push({ k: "salto", s: "m" + i, t: typeof t === "number" ? { en: 0.35 } : t, mas: 0.7 }); }
  });
  if (d.sello) a += sello(ctx, "sel", d.sello, d.sello.x || 1440, d.sello.y || 560, 1.1);
  return { fondo: papel() + mancha(480, 560, 460, 380, d.izq.mancha || "verde", 0.5) + mancha(1440, 560, 460, 380, d.der.mancha || "rosa", 0.6), arte: a };
};

// pregunta: una pregunta grande con hasta 3 opciones y una cuenta atras en la pausa.
TIPO.pregunta = (d, ctx) => {
  const op = d.opciones || [], conI = d.inspector !== false, cx = conI ? 720 : 960, an = conI ? 1240 : 1700;
  let a = "";
  if (d.etiqueta) a += S(1, G("eti", R(-w2(d.etiqueta), -54, 2 * w2(d.etiqueta), 100, { f: AMAR }) + TX(0, 20, String(d.etiqueta).toUpperCase(), { t: 64, g: 2 }), O(0, 0)), cx, 130);
  const q = parrafo(d.t, { ancho: an - 60, alto: op.length ? 300 : 460, max: 128, min: 60, g: 3.4 });
  a += S(1, G("preg", q.svg, O(0, 0)), cx, op.length ? 350 : 440);
  ctx.anim.push({ k: "ya", s: "preg", t: 0.02 });
  if (d.etiqueta) ctx.anim.push({ k: "salto", s: "eti", t: 0.1 });
  op.forEach((o, i) => {
    const n = op.length, w = (an - 40) / n, x = cx - (an - 40) / 2 + w * (i + 0.5), bien = d.correcta === i, p = parrafo(o.t || o, { ancho: w - 90, alto: 150, max: 76, min: 38, g: 2 });
    a += S(1, G("op" + i, P(`M${n1(-w / 2 + 16)} -110 H${n1(w / 2 - 20)} V112 H${n1(-w / 2 + 12)} Z`, { f: CREMA }) + p.svg, O(0, 0)), x, 690);
    ctx.anim.push({ k: "salto", s: "op" + i, t: mom(o, 0.3 + i * 0.2) });
    if (bien) { a += S(1, P(`M${n1(-w / 2)} 0 C${n1(-w / 2)} -160 ${n1(w / 2)} -170 ${n1(w / 2 + 6)} -6 C${n1(w / 2)} 160 ${n1(-w / 2)} 170 ${n1(-w / 2 - 6)} 10 C${n1(-w / 2)} -90 ${n1(-w / 4)} -130 0 -146`, { s: ROJO, w: 12, x: 'id="{{id}}-ok" pathLength="1" stroke-dasharray="1 1"' }), x, 690); ctx.anim.push({ k: "traza", s: "ok", t: mom(d.respuesta, 0.9) }); }
  });
  if (d.cuenta !== false && d.cuenta !== undefined) {
    a += S(1, G("reloj", C(0, 0, 92, { f: CREMA, w: 12 }) + P("M0 -92 A92 92 0 1 1 -0.1 -92", { s: ROJO, w: 14, x: 'id="{{id}}-aro" pathLength="1" stroke-dasharray="1 1"' }) + [3, 2, 1].map((v) => `<g id="{{id}}-n${v}" opacity="0">${TX(0, 42, v, { t: 124, g: 4 })}</g>`).join(""), O(0, 0)), cx, op.length ? 930 : 860);
    ctx.anim.push({ k: "atras", s: "aro", t: 0 });
  }
  if (conI) a += pon(ctx, "c0", { q: "inspector", cara: d.cara || "sospecha", caras: d.caras, brazos: d.brazos || "piensa", mira: "izq" }, 1590, 1045, 1.3, 0.02, true);
  if (d.dibujo) a += pon(ctx, "c1", { q: d.dibujo }, conI ? 250 : 960, conI ? 880 : 300, 0.8, 0.3);
  return { fondo: papel() + manchas(d.manchas || ["azul", "amarillo"], ctx.sem) + S(1, TX(0, 0, "?", { t: 900, m: true, c: "#dfe6ea", x: 'opacity="0.55" data-layout-ignore="1"' }), cx + 60, 860), arte: a };
};
const w2 = (t) => Math.max(120, (String(t).length * 64 * 0.5) / 2 + 60);

// titulo: la tarjeta de un capitulo.
TIPO.titulo = (d, ctx) => {
  const p = parrafo(d.t, { ancho: 1000, alto: 360, max: 170, min: 80, m: true });
  let a = P("M170 130 L1760 100 L1790 960 L200 985 Z", { f: CREMA, w: 8 });
  for (let i = 0; i < 12; i++) a += C(240 + i * 128, 122 - i * 2.2, 15, { f: "#e9e2d0", w: 5 }) + P(`M${240 + i * 128} ${118 - i * 2.2} v-46`, { w: 7, s: "#8a8f96" });
  a += S(1, G("num", P("M-250 -62 H250 V54 H-250 Z", { f: AMAR }) + TX(0, 26, String(d.numero || "").toUpperCase(), { t: cabe(String(d.numero || ""), 440, 80), g: 2 }), O(0, 0)), 780, 300);
  a += S(1, G("tit", p.svg, O(0, 0)), 780, 560) + P("M360 780 C600 750 960 806 1210 766", { s: ROJO, w: 14, x: 'id="{{id}}-sub" pathLength="1" stroke-dasharray="1 1"' });
  ctx.anim.push({ k: "ya", s: "num", t: 0.02 }, { k: "salto", s: "tit", t: 0.18 }, { k: "traza", s: "sub", t: 0.5 });
  a += pon(ctx, "c0", d.dibujo && !esPersonaje(d.dibujo) ? { q: d.dibujo, seg: 0.3 } : { q: d.dibujo || "inspector", cara: "listo", brazos: "cadera", seg: 0.25, entra: "abajo" }, 1470, d.dibujo && !esPersonaje(d.dibujo) ? 600 : 1000, d.dibujo && !esPersonaje(d.dibujo) ? 1.8 : 1.25, 0.2);
  return { fondo: papel() + manchas(d.manchas, ctx.sem), arte: a };
};

// primer_plano: la cara grande del Inspector (o de otro) y un texto al lado.
TIPO.primer_plano = (d, ctx) => {
  const der = d.lado === "izq" ? 560 : 1330, tx = d.lado === "izq" ? 1340 : 580;
  const p = parrafo(d.t || "", { ancho: 860, alto: 520, max: 150, min: 60, g: 3.4, c: col(d.color) });
  let a = d.t ? S(1, G("txt", p.svg, O(0, 0)), tx, 520) : "";
  if (d.t) ctx.anim.push({ k: sinMom(d) ? "salto" : "salto", s: "txt", t: mom(d, 0.15) });
  a += pon(ctx, "c0", { q: d.quien || "inspector", cara: d.cara || "sospecha", caras: d.caras, brazos: d.brazos || "normal", mira: d.mira ?? (d.lado === "izq" ? "der" : "izq"), lleva: d.lleva }, d.t ? der : 960, 1780, 2.7, 0, true);
  if (d.sello) a += sello(ctx, "sel", d.sello, d.sello.x || tx, d.sello.y || 820, 1.2);
  ctx.anim.push({ k: "acerca", s: "todo", t: 0 });
  return { fondo: papel() + manchas(d.manchas || ["rosa", "amarillo"], ctx.sem), arte: G("todo", a, O(960, 540)) };
};

// muchos: el mismo dibujo repetido muchas veces (para que se vea una cantidad).
TIPO.muchos = (d, ctx) => {
  const n = Math.max(2, Math.min(60, Number(d.n) || 24)), cols = d.columnas || Math.ceil(Math.sqrt(n * 2.3)), filas = Math.ceil(n / cols), aw = 1760 / cols, ah = 740 / filas, k = Math.min(aw, ah) / 330;
  let a = "";
  for (let i = 0; i < n; i++) {
    const x = 80 + aw * ((i % cols) + 0.5), y = 250 + ah * (Math.floor(i / cols) + 0.5);
    a += S(k, G("m" + i, dibujo(Array.isArray(d.dibujo) ? d.dibujo[i % d.dibujo.length] : d.dibujo), O(0, 0)), x, y);
    ctx.anim.push({ k: "salto", s: "m" + i, t: i < (d.desde || 1) ? 0.02 : { en: 0.05 + (0.75 * i) / n } });
  }
  if (d.t) a += rotulo(ctx, "rot", { t: d.t, color: d.color, ...(d.rotulo || {}) }, 960, 130, 0.1, 1500, 110);
  if (d.sello) a += sello(ctx, "sel", d.sello, 960, 600, 1.6);
  return { fondo: papel() + manchas(d.manchas, ctx.sem), arte: a };
};

// linea: una linea de tiempo con 2 a 5 fechas.
TIPO.linea = (d, ctx) => {
  const ps = d.puntos || [], n = ps.length;
  if (n < 2 || n > 5) falla(`"linea" lleva de 2 a 5 "puntos"`);
  let a = d.titulo ? rotulo(ctx, "rot", { t: String(d.titulo).toUpperCase(), seg: 0.02 }, 960, 130, 0, 1400, 88) : "";
  const y = 620;
  a += P(`M90 ${y} C500 ${y - 24} 1300 ${y + 26} 1830 ${y - 6}`, { w: 11, x: 'id="{{id}}-hilo" pathLength="1" stroke-dasharray="1 1"' });
  ctx.anim.push({ k: "traza", s: "hilo", t: 0.1, dur: 1 });
  ps.forEach((p, i) => {
    const dx = 1740 / n, x = 90 + dx * (i + 0.5), t = i === 0 && sinMom(p) ? 0.3 : mom(p, 0.05 + (0.85 * i) / n);
    const q = parrafo(p.t || "", { ancho: dx - 30, alto: 220, max: 72, min: 38, g: 2, c: col(p.color) });
    a += S(1, G("p" + i, P("M0 0 v-40", { w: 8 }) + C(0, 0, 24, { f: p.color ? col(p.color) : ROJO }) + (p.dibujo ? S(0.78, esPersonaje(p.dibujo) ? S(0.52, FIG({ ...SEC[p.dibujo], cara: p.cara || "neutral" }), 0, 150) : dibujo(p.dibujo), 0, -190) : "") + TX(0, 100, p.fecha || "", { t: cabe(p.fecha || "", dx - 30, 84), m: true, c: ROJO }) + S(1, q.svg, 0, 140 + q.h / 2 + 10), O(0, 0)), x, y);
    ctx.anim.push({ k: "salto", s: "p" + i, t });
  });
  return { fondo: papel() + manchas(d.manchas, ctx.sem), arte: a };
};

// mapa: un mapa a tinta con puntos y rutas.
let mundo = null;
TIPO.mapa = (d, ctx) => {
  mundo ||= JSON.parse(fs.readFileSync(MUNDO, "utf8"));
  const e = mundo.escala, [lon0, lat0] = d.centro || falla('"mapa" necesita "centro": [longitud, latitud]'), ancho = Number(d.ancho) || 60, cos = Math.cos((lat0 * Math.PI) / 180), K = 1920 / (ancho * cos), alto = 1080 / K;
  const pr = ([lo, la]) => { let L = lo; while (L < lon0 - 180) L += 360; while (L > lon0 + 180) L -= 360; return [960 + (L - lon0) * cos * K, 540 - (la - lat0) * K]; };
  const x0 = lon0 - ancho / 2 - 8, x1 = lon0 + ancho / 2 + 8, y0 = lat0 - alto / 2 - 8, y1 = lat0 + alto / 2 + 8;
  let tierra = "", fron = "";
  const traza = (dl, off, cierra) => { const pts = []; let x = 0, y = 0, ult = null; for (let i = 0; i < dl.length; i += 2) { x += dl[i]; y += dl[i + 1]; const p = [960 + (x / e + off - lon0) * cos * K, 540 - (y / e - lat0) * K]; if (!ult || Math.hypot(p[0] - ult[0], p[1] - ult[1]) > 3) { pts.push(p); ult = p; } } if (pts.length < 3 && cierra) return ""; return "M" + pts.map((p) => Math.round(Math.max(-3000, Math.min(5000, p[0]))) + " " + Math.round(Math.max(-3000, Math.min(4000, p[1])))).join("L") + (cierra ? "Z" : ""); };
  for (const off of [-360, 0, 360]) {
    const ve = (b) => b[2] / e + off >= x0 && b[0] / e + off <= x1 && b[3] / e >= y0 && b[1] / e <= y1;
    for (const t of mundo.tierra) if (ve(t)) for (const r of t.slice(4)) if (Array.isArray(r)) tierra += traza(r, off, true);
    for (const t of mundo.paises) if (ve(t)) fron += traza(t[4], off, false);
  }
  let a = "";
  const pts = (d.puntos || []).map((p) => ({ ...p, xy: pr(p.lugar || falla('a un punto del mapa le falta "lugar": [longitud, latitud]')) }));
  (d.rutas || []).forEach((r, i) => {
    const A = pts[r.de], B = pts[r.a]; if (!A || !B) falla('"rutas" usa el puesto de los puntos: { "de": 0, "a": 1 }');
    const [ax, ay] = A.xy, [bx, by] = B.xy, L = Math.hypot(bx - ax, by - ay), cv = r.curva ?? -0.22, mx = (ax + bx) / 2 - (by - ay) * cv, my = (ay + by) / 2 + (bx - ax) * cv;
    a += P(`M${n1(ax)} ${n1(ay)} Q${n1(mx)} ${n1(my)} ${n1(bx)} ${n1(by)}`, { s: col(r.color || "rojo"), w: 11, x: `id="{{id}}-ru${i}" pathLength="1" stroke-dasharray="1 1"` });
    const t = mom(r, 0.2 + i * 0.35), dur = Math.max(1, Math.min(2.4, L / 500));
    ctx.anim.push({ k: "traza", s: "ru" + i, t, dur });
    if (r.dibujo) { const kf = []; for (let j = 0; j <= 12; j++) { const u = j / 12; kf.push([n1((1 - u) ** 2 * ax + 2 * u * (1 - u) * mx + u * u * bx), n1((1 - u) ** 2 * ay + 2 * u * (1 - u) * my + u * u * by)]); } a += G("mo" + i, S(r.tam || 0.62, dibujo(r.dibujo), 0, -40)); ctx.anim.push({ k: "ruta", s: "mo" + i, t, dur, kf }); }
  });
  pts.forEach((p, i) => {
    const [x, y] = p.xy, t = i === 0 && sinMom(p) ? 0.15 : mom(p, 0.08 + i * 0.25), tam = 56, w = anchoTx(p.t || "", tam) / 2 + 34, lado = p.lado || "abajo";
    const lx = lado === "izq" ? -w - 50 : lado === "der" ? w + 50 : 0, ly = lado === "arriba" ? -110 : lado === "abajo" ? 92 : 0;
    a += S(1, G("p" + i, (p.dibujo ? S(0.6, dibujo(p.dibujo), 0, -96) : "") + C(0, 0, 20, { f: ROJO, w: 6 }) + (p.t ? S(1, P(`M${n1(-w)} -46 H${n1(w)} V40 H${n1(-w)} Z`, { f: CREMA, w: 6 }) + TX(0, 18, p.t, { t: tam, g: 1.8 }), lx, ly) : ""), O(0, 0)), x, y);
    ctx.anim.push({ k: "salto", s: "p" + i, t });
  });
  if (d.titulo) a += rotulo(ctx, "rot", { t: d.titulo, seg: 0.1 }, 960, 110, 0.1, 1300, 80);
  return { fondo: `<rect width="1920" height="1080" fill="#d9e6ec"/>` + manchas(["azul", "verde"], ctx.sem), arte: `<path d="${tierra}" fill="#f3e6c4" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><path d="${fron}" fill="none" stroke="${INK}" stroke-width="1.8" opacity="0.45"/>` + a };
};

// ciudad: la ciudad desde arriba, con acercamiento a un lugar.
TIPO.ciudad = (d, ctx) => {
  const U = 46, ox = 960, oy = 40, c30 = 0.866, sem = Number(d.semilla) || ctx.sem || 1, hh = (i) => h(i + sem * 37);
  const q = (x, y, z = 0) => [ox + (x - y) * c30 * U, oy + (x + y) * 0.5 * U - z * U];
  const pol = (pts, f, w = 2.6) => `<path d="M${pts.map((p) => n1(p[0]) + " " + n1(p[1])).join(" L")} Z" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const tonos = [["#efe7d3", "#ddd2b8", "#c9bd9f"], ["#e6e8d8", "#cfd3bd", "#b7bda3"], ["#f0ddd0", "#dfc6b5", "#c9ad99"], ["#e3e6e6", "#ccd1d1", "#b3baba"]];
  const items = [];
  const casa = (x, y, w, l, z, t) => {
    const [a, b, c] = tonos[t];
    let s = pol([q(x, y + l), q(x + w, y + l), q(x + w, y + l, z), q(x, y + l, z)], b) + pol([q(x + w, y), q(x + w, y + l), q(x + w, y + l, z), q(x + w, y, z)], c) + pol([q(x, y, z), q(x + w, y, z), q(x + w, y + l, z), q(x, y + l, z)], a), v = "";
    const cua = (pp) => { v += `M${pp.map((m) => n1(m[0]) + " " + n1(m[1])).join(" L")} Z `; };
    for (let k = 0.35; k < z - 0.3; k += 0.62) { for (let i = 0.25; i < w - 0.2; i += 0.5) cua([q(x + i, y + l, k), q(x + i + 0.26, y + l, k), q(x + i + 0.26, y + l, k + 0.34), q(x + i, y + l, k + 0.34)]); for (let i = 0.25; i < l - 0.2; i += 0.5) cua([q(x + w, y + i, k), q(x + w, y + i + 0.26, k), q(x + w, y + i + 0.26, k + 0.34), q(x + w, y + i, k + 0.34)]); }
    items.push([x + y + w + l, s + P(v, { w: 1.6, f: "rgba(70,80,90,0.28)" })]);
  };
  const arbol = (x, y) => { const [a, b] = q(x, y); items.push([x + y + 0.4, P(`M${n1(a)} ${n1(b)} v-16`, { w: 4 }) + P(`M${n1(a - 16)} ${n1(b - 18)} c-10 -20 8 -36 16 -34 c14 -10 32 6 26 20 c8 14 -8 26 -20 20 c-8 4 -18 2 -22 -6 z`, { f: "#9db088", w: 2.4 })]); };
  const gente = (x, y, i) => { const [a, b] = q(x, y); items.push([x + y + 0.2, P(`M${n1(a)} ${n1(b)} l-3 -9 M${n1(a + 4)} ${n1(b)} l-1 -9`, { w: 2.2 }) + `<rect x="${n1(a - 4)}" y="${n1(b - 22)}" width="9" height="14" rx="4" fill="${["#b9cbd8", "#d9b5a8", "#b7c6a4", "#e0cf9d", "#c3b6cf"][i % 5]}" stroke="${INK}" stroke-width="2"/>` + C(a + 0.5, b - 28, 6, { f: "#f6d9bb", w: 2 })]); };
  const carro = (x, y, cl) => { const z = 0.3; items.push([x + y + 1, pol([q(x, y + 0.5), q(x + 1, y + 0.5), q(x + 1, y + 0.5, z), q(x, y + 0.5, z)], cl, 2.2) + pol([q(x + 1, y), q(x + 1, y + 0.5), q(x + 1, y + 0.5, z), q(x + 1, y, z)], cl, 2.2) + pol([q(x, y, z), q(x + 1, y, z), q(x + 1, y + 0.5, z), q(x, y + 0.5, z)], cl, 2.2) + pol([q(x + 0.2, y + 0.45, z), q(x + 0.75, y + 0.45, z), q(x + 0.68, y + 0.42, z + 0.25), q(x + 0.28, y + 0.42, z + 0.25)], "#dfe9ee", 2)]); };
  let suelo = `<rect x="-200" y="-200" width="2320" height="1480" fill="#efe9d6"/>`, lin = "";
  for (let i = -6; i <= 36; i += 4) { suelo += pol([q(i - 0.7, -10), q(i - 0.7, 40), q(i + 0.5, 40), q(i + 0.5, -10)], "#dcd5c0", 0) + pol([q(-10, i - 0.7), q(40, i - 0.7), q(40, i + 0.5), q(-10, i + 0.5)], "#dcd5c0", 0); lin += `M${q(i - 0.1, -10).map(n1).join(" ")} L${q(i - 0.1, 40).map(n1).join(" ")} M${q(-10, i - 0.1).map(n1).join(" ")} L${q(40, i - 0.1).map(n1).join(" ")} `; }
  suelo += P(lin, { w: 2, o: 0.5, x: 'stroke-dasharray="12 12"' });
  const foco = d.foco || {}, esParq = foco.dibujo === "parqueadero" || (!foco.dibujo && d.foco);
  let k = 0;
  for (let bx = -6; bx <= 32; bx += 4) for (let by = -6; by <= 32; by += 4) {
    const [px, py] = q(bx + 2, by + 2);
    if (px < -250 || px > 2170 || py < -200 || py > 1330) continue;
    k++;
    if (d.foco && bx === 10 && by === 10) {
      if (esParq) {
        let r = "";
        for (let i = 0; i < 6; i++) { r += `M${q(10.8 + i * 0.45, 10.8).map(n1).join(" ")} L${q(10.8 + i * 0.45, 11.7).map(n1).join(" ")} M${q(10.8 + i * 0.45, 12.2).map(n1).join(" ")} L${q(10.8 + i * 0.45, 13.1).map(n1).join(" ")} `; }
        items.push([20, pol([q(10.6, 10.6), q(13.3, 10.6), q(13.3, 13.3), q(10.6, 13.3)], "#cfcabb", 4) + P(r, { s: "#fff", w: 4 })]);
        carro(10.9, 10.9, "#c9a3a0"); carro(12.1, 12.5, "#9fb3c4");
      } else { const [a, b] = q(12, 12); items.push([24.5, pol([q(10.6, 10.6), q(13.3, 10.6), q(13.3, 13.3), q(10.6, 13.3)], "#e6dcc0", 3) + S(0.42, dibujo(foco.dibujo), a, b - 44)]); }
      continue;
    }
    const t = Math.floor(hh(k * 7) * 4);
    if (hh(k * 3) < 0.16) { for (let i = 0; i < 7; i++) arbol(bx + 0.8 + hh(k * 11 + i) * 2.4, by + 0.8 + hh(k * 13 + i) * 2.4); for (let i = 0; i < 5; i++) gente(bx + 0.8 + hh(k * 17 + i) * 2.4, by + 0.8 + hh(k * 19 + i) * 2.4, i + k); }
    else if (hh(k * 3) < 0.6) { casa(bx + 0.7, by + 0.7, 1.2, 2.6, 1 + hh(k) * 2.4, t); casa(bx + 2.1, by + 0.7, 1.2, 1.2, 0.9 + hh(k + 50) * 2.6, (t + 1) % 4); casa(bx + 2.1, by + 2.1, 1.2, 1.2, 0.8 + hh(k + 90) * 1.5, (t + 2) % 4); }
    else casa(bx + 0.7, by + 0.7, 2.6, 2.6, 1 + hh(k) * 2.6, t);
    for (let i = 0; i < 4; i++) gente(bx + 3.75 + hh(k * 23 + i) * 0.5, by + hh(k * 29 + i) * 4, i + k);
    for (let i = 0; i < 3; i++) gente(bx + hh(k * 31 + i) * 4, by + 3.7 + hh(k * 37 + i) * 0.4, i + k + 2);
    if (hh(k * 41) < 0.6) arbol(bx + 3.6, by + 0.5 + hh(k * 43) * 3);
    if (hh(k * 47) < 0.45) carro(bx + 4, by + hh(k * 53) * 3, ["#c9b48f", "#a8b7a0", "#c7a59a", "#a9b4c0"][k % 4]);
  }
  items.sort((a, b) => a[0] - b[0]);
  const [cx, cy] = q(12, 12);
  let ciu = suelo + items.map((i) => i[1]).join("");
  if (foco.letrero) { const tw = Math.max(90, String(foco.letrero).length * 10.6 + 24); ciu += G("let", P(`M${n1(cx)} ${n1(cy - 10)} v-70`, { w: 6 }) + R(cx - tw, cy - 138, tw * 2, 60, { f: AMAR, w: 4 }) + TX(cx, cy - 94, foco.letrero, { t: 38, g: 1 }), O(cx, cy)); ctx.anim.push({ k: "salto", s: "let", t: mom(foco, 0.25) }); }
  let arte = G("cam", ciu, O(cx, cy));
  if (d.foco && d.modo !== "quieta") ctx.anim.push({ k: "cam", s: "cam", t: d.modo === "aleja" ? 0.02 : mom(d.acerca, 0.06), z: d.modo === "aleja" ? -1 : 1, x: (d.tarjeta ? 860 : 960) - cx, y: 640 - cy, e: d.zoom || 2.3, dur: d.lento || 2 });
  else ctx.anim.push({ k: "paneo", s: "cam", t: 0 });
  if (d.circulo) { arte += P("M600 650 C580 420 1120 380 1150 640 C1170 870 620 900 590 690 C584 600 660 520 740 490", { s: ROJO, w: 13, x: 'id="{{id}}-cir" pathLength="1" stroke-dasharray="1 1"' }); ctx.anim.push({ k: "traza", s: "cir", t: mom(d.circulo, 0.5), dur: 0.6 }); }
  if (d.tarjeta) { const T = d.tarjeta, p1 = parrafo(T.l1 || "", { ancho: 560, alto: 90, max: 84, min: 44, g: 2 }), p2 = parrafo(T.l2 || "", { ancho: 560, alto: 110, max: 66, min: 40, c: ROJO, g: 1.8 }); arte += S(1, G("tar", R(-320, -130, 640, T.l2 ? 260 : 150, { f: CREMA }) + S(1, p1.svg, 0, -60) + (T.l2 ? S(1, p2.svg, 0, 52) : ""), O(-320, 0)), 1520, 300); ctx.anim.push({ k: "salto", s: "tar", t: mom(T, 0.55) }); }
  if (d.rotulo) arte += rotulo(ctx, "rot", d.rotulo, 960, 120, 0.2);
  if (d.sello) arte += sello(ctx, "sel", d.sello, d.sello.x || 870, d.sello.y || 640, 1.4);
  return { fondo: papel("#efe9d6"), arte };
};

// ---------- Entrada ----------
export const TIPOS = Object.keys(TIPO);
export function prepara(datos, contexto = {}) {
  const d = datos || {};
  if (!TIPO[d.tipo]) falla(`"tipo": "${d.tipo}" no existe. Hay: ${TIPOS.join(", ")}`);
  // Semilla de las manchas: sale del contenido, para que dos escenas seguidas no se vean iguales.
  const txt = JSON.stringify(d);
  let sem = 0;
  for (let i = 0; i < txt.length; i++) sem = (sem * 31 + txt.charCodeAt(i)) % 9973;
  const ctx = { anim: [], sem: (sem % 97) + 1 };
  const r = TIPO[d.tipo](d, ctx);
  return { tipo: d.tipo, fondo: r.fondo, arte: r.arte, movimientos: JSON.stringify(ctx.anim.filter(Boolean)).replace(/</g, "\\u003c") };
}

// ---------- Uso suelto ----------
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [op, a, b] = process.argv.slice(2);
  const cab = '<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Permanent+Marker&display=swap" rel="stylesheet"><style>html,body{margin:0;background:#fbf5e6}text{font-family:"Patrick Hand"}.x-mk{font-family:"Permanent Marker"}svg{display:block}[stroke-dasharray="1 1"]{stroke-dashoffset:0}</style>';
  const defs = '<defs><filter id="x-acua" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" seed="7" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="90"/><feGaussianBlur stdDeviation="6"/></filter></defs>';
  if (op === "--lista") console.log("Tipos: " + TIPOS.join(", ") + "\nPersonajes: inspector, " + Object.keys(SEC).join(", ") + "\nDibujos: " + Object.keys(DIB).join(", ") + "\nLugares: " + Object.keys(LUGAR).join(", ") + "\nCaras: " + CARAS.join(", ") + "\nBrazos: " + POSES.join(", "));
  else if (op === "--catalogo") {
    let s = "", i = 0;
    for (const k in DIB) { const x = 90 + (i % 12) * 160, y = 80 + Math.floor(i / 12) * 175; s += S(0.42, DIB[k](), x, y) + TX(x, y + 92, k, { t: 24, g: 0.3 }); i++; }
    const y0 = Math.ceil(i / 12) * 175 + 60;
    i = 0;
    for (const k in SEC) { const x = 110 + (i % 9) * 215, y = y0 + 320 + Math.floor(i / 9) * 350; s += S(0.5, FIG({ ...SEC[k] }), x, y) + TX(x, y + 34, k, { t: 26, g: 0.3 }); i++; }
    fs.writeFileSync(a, (cab + `<svg width="1960" height="2600" viewBox="0 0 1960 2600">${s}</svg>`).replaceAll("{{id}}", "x"));
  } else if (op === "--lamina") {
    // <escenas.json>: un arreglo de datos, o un archivo de escenas de un capitulo ("escenas": { id: { datos } }).
    const j = JSON.parse(fs.readFileSync(a, "utf8"));
    const lista = Array.isArray(j) ? j.map((d, i) => [String(i), d]) : Object.entries(j.escenas).filter(([, e]) => e.plantilla === "cuaderno").map(([id, e]) => [id, e.datos]);
    const col2 = 3, w = 640, a2 = 380;
    let s = "";
    lista.forEach(([id, d], i) => { let r; try { r = prepara(d); } catch (err) { console.error(id + ": " + err.message); r = { fondo: papel(), arte: TX(960, 540, err.message.slice(0, 60), { t: 60, c: ROJO }) }; } const x = (i % col2) * w, y = Math.floor(i / col2) * a2; s += `<svg x="${x}" y="${y}" width="${w - 4}" height="360" viewBox="0 0 1920 1080"><svg width="1920" height="1080" overflow="hidden">${r.fondo}${r.arte}</svg></svg><text x="${x + 6}" y="${y + 376}" font-size="18">${id} (${d.tipo})</text>`; });
    fs.writeFileSync(b, (cab + `<svg width="1920" height="${Math.ceil(lista.length / col2) * a2}">${defs}${s}</svg>`).replaceAll("{{id}}", "x"));
    console.log(`${lista.length} laminas, ${Math.ceil(lista.length / col2) * a2} px de alto`);
  }
}
