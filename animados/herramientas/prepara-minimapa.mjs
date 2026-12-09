// prepara-minimapa.mjs - Prepara los datos de la plantilla "minimapa" antes de armarla (montaje.mjs lo
// llama solo: plantillas que tienen un herramientas/prepara-<plantilla>.mjs).
//
// Recorta el mapa base mundial (animados/plantillas/geo/mundo.json: Natural Earth 1:50m, dominio
// publico) a la zona que muestran las vistas, lo proyecta (equirectangular, con la longitud
// multiplicada por cos(latitud del centro)) y deja en datos._mm todo en coordenadas del dibujo:
//   { k, vistas: [{ cx, cy, w }], tramos: [{ puntos: [[x, y]...] }], lugares: [{ x, y }], policia: [{ x, y }],
//     geo: { tierra, lagos, paises, estados } (atributos "d" de SVG), decimales }
// Un lugar es [lon, lat] (lo recomendado) o el nombre de una ciudad grande de Natural Earth
// ("Miami", "Dallas, Texas", "Portland, US"); si el nombre no esta, se detiene y lo dice.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const ARCHIVO = path.resolve(AQUI, "..", "plantillas", "geo", "mundo.json");
const ANCHO = 1400; // pantalla de GPS
const ALTO = 760;
let mundo = null;
const leeMundo = () => (mundo ||= JSON.parse(fs.readFileSync(ARCHIVO, "utf8")));

const norma = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase();

// [lon, lat] de un lugar.
function lonLat(lugar, que) {
  if (Array.isArray(lugar) && lugar.length >= 2 && lugar.every((v) => Number.isFinite(Number(v)))) return [Number(lugar[0]), Number(lugar[1])];
  if (typeof lugar === "string" && lugar.trim()) {
    const [nombre, ...resto] = lugar.split(",");
    const pista = norma(resto.join(","));
    const M = leeMundo();
    const e = M.escala;
    const hallados = M.ciudades.filter((c) => norma(c[2]) === norma(nombre)).filter((c) => !pista || norma(c[3]) === pista || norma(c[4]) === pista);
    if (hallados.length) {
      hallados.sort((a, b) => a[5] - b[5]);
      return [hallados[0][0] / e, hallados[0][1] / e];
    }
    throw new Error(`minimapa: ${que} "${lugar}" no esta entre las ciudades del mapa base; usa [longitud, latitud].`);
  }
  throw new Error(`minimapa: ${que} necesita "lugar" ([longitud, latitud] o el nombre de una ciudad grande).`);
}

// Recorte de un anillo a un rectangulo (Sutherland-Hodgman).
function recortaAnillo(pts, [x0, y0, x1, y1]) {
  const lados = [
    (p) => p[0] >= x0,
    (p) => p[0] <= x1,
    (p) => p[1] >= y0,
    (p) => p[1] <= y1,
  ];
  const corta = [
    (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])],
    (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])],
    (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0],
    (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1],
  ];
  let salida = pts;
  for (let k = 0; k < 4 && salida.length; k++) {
    const entrada = salida;
    salida = [];
    for (let i = 0; i < entrada.length; i++) {
      const a = entrada[(i + entrada.length - 1) % entrada.length];
      const b = entrada[i];
      const ain = lados[k](a);
      const bin = lados[k](b);
      if (bin) {
        if (!ain) salida.push(corta[k](a, b));
        salida.push(b);
      } else if (ain) salida.push(corta[k](a, b));
    }
  }
  return salida;
}

// Recorte de una linea: tramos con algun punto dentro (con un punto de mas a cada lado).
function recortaLinea(pts, [x0, y0, x1, y1]) {
  const dentro = (p) => p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1;
  const tramos = [];
  let actual = null;
  for (let i = 0; i < pts.length; i++) {
    const vivo = dentro(pts[i]) || (i > 0 && dentro(pts[i - 1])) || (i + 1 < pts.length && dentro(pts[i + 1]));
    if (vivo) (actual ||= []).push(pts[i]);
    else if (actual) {
      if (actual.length > 1) tramos.push(actual);
      actual = null;
    }
  }
  if (actual && actual.length > 1) tramos.push(actual);
  return tramos;
}

// Deltas en centesimas de grado -> puntos [lon, lat].
function decodifica(d, e) {
  const pts = [];
  let x = 0;
  let y = 0;
  for (let i = 0; i < d.length; i += 2) {
    x += d[i];
    y += d[i + 1];
    pts.push([x / e, y / e]);
  }
  return pts;
}

export function prepara(datos, contexto = {}) {
  const M = leeMundo();
  const e = M.escala;
  const avisos = [];
  // Vistas de la camara.
  const pedidas = Array.isArray(datos.vistas) && datos.vistas.length ? datos.vistas : null;
  if (!pedidas) throw new Error('minimapa necesita "vistas": [{ "centro": [lon, lat], "ancho": grados }]');
  const vistasLL = pedidas.map((v, i) => {
    const c = lonLat(v.centro, `vistas[${i}].centro`);
    const ancho = Number(v.ancho);
    if (!(ancho > 0)) throw new Error(`minimapa: vistas[${i}] necesita "ancho" (grados de longitud que se ven), p. ej. 4`);
    if (ancho > 30) avisos.push(`vistas[${i}] muestra ${ancho} grados: el minimapa es para escala de ciudad o region (linea roja del formato)`);
    return { c, ancho };
  });
  const lat0 = vistasLL.reduce((s, v) => s + v.c[1], 0) / vistasLL.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const P = ([lon, lat]) => [lon * k, -lat];

  // Ruta: un objeto o una lista de tramos.
  const listaTramos = Array.isArray(datos.ruta) ? datos.ruta : datos.ruta ? [datos.ruta] : [];
  const tramos = listaTramos.map((t, i) => {
    if (!Array.isArray(t.puntos) || t.puntos.length < 2) throw new Error(`minimapa: ruta${listaTramos.length > 1 ? `[${i}]` : ""} necesita "puntos" (2 o mas [lon, lat])`);
    return { puntos: t.puntos.map((p, j) => P(lonLat(p, `ruta.puntos[${j}]`))) };
  });
  const lugares = (datos.lugares || []).slice(0, 5).map((l, i) => {
    const [x, y] = P(lonLat(l.lugar, `lugares[${i}]`));
    return { x, y };
  });
  if ((datos.lugares || []).length > 5) avisos.push("lugares: caben 5; los demas no salen");
  const policia = (datos.policia || []).slice(0, 4).map((l, i) => {
    const [x, y] = P(lonLat(l.lugar, `policia[${i}]`));
    return { x, y };
  });

  // Zona que se recorta: todas las vistas (con su alto), mas un margen.
  const vistas = vistasLL.map((v) => {
    const [cx, cy] = P(v.c);
    return { cx, cy, w: v.ancho * k };
  });
  let caja = [Infinity, Infinity, -Infinity, -Infinity];
  for (const v of vistas) {
    const h = (v.w * ALTO) / ANCHO;
    caja = [Math.min(caja[0], v.cx - v.w / 2), Math.min(caja[1], v.cy - h / 2), Math.max(caja[2], v.cx + v.w / 2), Math.max(caja[3], v.cy + h / 2)];
  }
  const mx = (caja[2] - caja[0]) * 0.35 + 0.2;
  const my = (caja[3] - caja[1]) * 0.35 + 0.2;
  const recorte = [caja[0] - mx, caja[1] - my, caja[2] + mx, caja[3] + my];
  // En grados, para descartar rapido con las cajas del mapa base (y = -lat).
  const ll = [recorte[0] / k, -recorte[3], recorte[2] / k, -recorte[1]];
  const toca = (g) => !(g[2] / e < ll[0] || g[0] / e > ll[2] || g[3] / e < ll[1] || g[1] / e > ll[3]);

  // Detalle: un punto cada ~1,2 px de la vista mas cercana.
  const wMin = Math.min(...vistas.map((v) => v.w));
  const tol = (wMin / ANCHO) * 1.2;
  const decimales = Math.max(1, Math.min(5, Math.ceil(-Math.log10((wMin / ANCHO) * 0.5))));
  const f = (n) => Number(n.toFixed(decimales));
  const ralea = (pts, cerrado) => {
    const out = [];
    for (const p of pts) {
      const u = out.at(-1);
      if (!u || Math.abs(p[0] - u[0]) + Math.abs(p[1] - u[1]) > tol) out.push(p);
    }
    if (!cerrado && pts.length && out.at(-1) !== pts.at(-1)) out.push(pts.at(-1));
    return out;
  };
  const dPoli = (pts) => "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z";
  const dLinea = (pts) => "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L");

  const poligonos = (lista) => {
    const partes = [];
    for (const g of lista) {
      if (!toca(g)) continue;
      for (const anillo of g.slice(4)) {
        const pts = ralea(recortaAnillo(decodifica(anillo, e).map(P), recorte), true);
        if (pts.length >= 3) partes.push(dPoli(pts));
      }
    }
    return partes.join("");
  };
  const lineas = (lista) => {
    const partes = [];
    for (const g of lista) {
      if (!toca(g)) continue;
      for (const tramo of recortaLinea(decodifica(g[4], e).map(P), recorte)) {
        const pts = ralea(tramo, false);
        if (pts.length >= 2) partes.push(dLinea(pts));
      }
    }
    return partes.join("");
  };
  const geo = { tierra: poligonos(M.tierra), lagos: poligonos(M.lagos), paises: lineas(M.paises), estados: lineas(M.estados) };
  for (const a of avisos) console.warn("Aviso: minimapa: " + a);
  return { ...datos, _mm: { k, lat0, vistas, tramos, lugares, policia, geo, decimales } };
}
