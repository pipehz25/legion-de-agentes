// cuaderno-arte.mjs - Logo, banner y miniaturas de El Inspector Billete (D-37), con los dibujos de cuaderno-dibujos.mjs.
//
//   node animados/herramientas/cuaderno-arte.mjs canal <carpeta>                       perfil-800x800.png y banner-2560x1440.jpg
//   node animados/herramientas/cuaderno-arte.mjs miniatura <datos.json> <salida.jpg>   miniatura de 1280x720
// Datos de la miniatura: { "lineas": ["OSOS QUE", "LAVAN PLATA"], "colores": ["#fff", "#ffd84a"], "dibujo": "oso_roto",
//   "sello": "NO CUADRA", "cara": "sorpresa", "brazos": "susto", "fondo": "verde" | "rojo" | "azul" | "amarillo" }
// Usa Chrome para la captura y ffmpeg (herramientas/bin en el PATH) para el JPG.

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { AMAR, C, CREMA, DIB, INK, P, R, ROJO, S, TX, anchoTx, billete, enMano, inspector } from "./cuaderno-dibujos.mjs";
import { prepara } from "./prepara-cuaderno.mjs";

const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((r) => fs.existsSync(r));
export const DEFS = '<defs><filter id="x-t0" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="3" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
const CAB = '<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Permanent+Marker&family=Luckiest+Guy&display=swap" rel="stylesheet"><style>html,body{margin:0;overflow:hidden}text{font-family:"Patrick Hand"}.x-mk{font-family:"Permanent Marker"}.gordo{font-family:"Luckiest Guy"}svg{display:block}[stroke-dasharray="1 1"]{stroke-dashoffset:0}</style>';
export const FONDOS = { verde: ["#3f9f76", "#57bd90"], rojo: ["#c43a2f", "#d9543f"], azul: ["#2a5f9e", "#3c7cc0"], amarillo: ["#e2a92b", "#f2c350"] };

export function captura(svg, w, h, salida, transparente = false) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cuaderno-"));
  const html = path.join(dir, "a.html"), png = path.join(dir, "a.png");
  fs.writeFileSync(html, (CAB + svg).replaceAll("{{id}}", "x"));
  spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", ...(transparente ? ["--default-background-color=00000000"] : []), "--virtual-time-budget=8000", `--window-size=${w},${h}`, `--screenshot=${png}`, "file:///" + html.replace(/\\/g, "/")], { stdio: "ignore" });
  if (!fs.existsSync(png)) throw new Error("Chrome no dejo la captura.");
  fs.mkdirSync(path.dirname(path.resolve(salida)), { recursive: true });
  if (/\.jpe?g$/i.test(salida)) execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-q:v", "2", salida]);
  else fs.copyFileSync(png, salida);
  console.log(`${salida} (${Math.round(fs.statSync(salida).size / 1024)} KB)`);
}
export const rayos = (cx, cy, [a, b], n = 24) => {
  let s = `<rect x="-100" y="-100" width="4000" height="3000" fill="${a}"/>`;
  for (let i = 0; i < n; i += 2) { const p = (i * 2 * Math.PI) / n - 0.13, q = ((i + 1) * 2 * Math.PI) / n - 0.13; s += `<path d="M${cx} ${cy} L${cx + 3000 * Math.cos(p)} ${cy + 3000 * Math.sin(p)} L${cx + 3000 * Math.cos(q)} ${cy + 3000 * Math.sin(q)} Z" fill="${b}"/>`; }
  return s;
};
const lupaGrande = (x, y, k, dentro = "") => S(k, P("M62 66 L150 170", { w: 46 }) + P("M62 66 L150 170", { w: 30, s: "#8c5a2f" }) + C(0, 0, 92, { f: "#eef7fb", w: 34 }) + C(0, 0, 92, { w: 20, s: "#f2c53d" }) + C(0, 0, 79, { w: 6 }) + dentro, x, y);
const selloSvg = (t, x, y, k, giro) => { const tam = 92 * k, w = anchoTx(t, tam, true) / 2 + 46 * k, a = 80 * k; return S(1, R(-w, -a, 2 * w, 2 * a, { s: ROJO, w: 16 * k, f: "rgba(255,253,246,0.95)" }) + R(-w + 18 * k, -a + 18 * k, 2 * w - 36 * k, 2 * a - 36 * k, { s: ROJO, w: 5 * k }) + TX(0, tam * 0.34, t, { t: tam, m: true, c: ROJO }), x, y, giro); };

function canal(dir) {
  // Logo: el Inspector, con la lupa sobre un ojo.
  let d = [[128, 300, -24], [676, 262, 22], [704, 520, -16], [104, 560, 18]].map((p) => billete(p[0], p[1], p[2], 1.3)).join("");
  d += S(1.72, inspector({ cara: "listo", m: 0.1 }), 400, 1206);
  const ojo = `<ellipse cx="6" cy="6" rx="27" ry="38" fill="${INK}"/><circle cx="17" cy="-10" r="12" fill="#fff"/>` + P("M-46 -42 Q4 -66 52 -44", { w: 16 }) + P("M-62 24 Q-56 46 -40 56", { w: 9, s: "#ffffff" });
  d += lupaGrande(470, 440, 0.8, ojo);
  captura(`<svg width="800" height="800" viewBox="0 0 800 800">${DEFS}${rayos(400, 420, ["#4fb286", "#5fc398"])}<g filter="url(#x-t0)">${d}</g></svg>`, 800, 800, path.join(dir, "perfil-800x800.png"));

  // Banner 2560x1440 (zona segura: x 507-2053, y 508-932).
  const c = prepara({ tipo: "ciudad", modo: "quieta", semilla: 1 });
  let b = `<g transform="scale(1.3334)">${c.fondo}${c.arte}</g><rect width="2560" height="1440" fill="#fbf5e6" opacity="0.3"/>`;
  let f = P("M520 512 L2044 500 L2056 934 L508 944 Z", { f: CREMA, w: 9 }) + P("M536 528 L2030 516 L2040 918 L524 928 Z", { w: 2.5, o: 0.35 });
  f += TX(1270, 668, "EL INSPECTOR", { t: 120, g: 3.5 }) + `<text x="1270" y="824" font-size="172" text-anchor="middle" class="x-mk" style="fill:${ROJO}">BILLETE</text>` + TX(1240, 900, "El dinero siempre deja huellas", { t: 62, g: 1.2 });
  f += S(0.68, inspector({ cara: "listo", m: 0.6, brazos: "lleva", lleva: enMano("lupa") }), 668, 930);
  f += S(1.0, DIB.oso_roto ? DIB.oso_roto({}) : DIB.oso({}), 1880, 760) + selloSvg("NO CUADRA", 1880, 884, 0.4, -5);
  b += `<g filter="url(#x-t0)">${f}</g>`;
  captura(`<svg width="2560" height="1440" viewBox="0 0 2560 1440">${DEFS}${b}</svg>`, 2560, 1440, path.join(dir, "banner-2560x1440.jpg"));
}

// Texto de miniatura: letra gruesa con borde negro.
const gordo = (t, x, y, tam, c) => `<text x="${x}" y="${y}" font-size="${tam}" class="gordo" style="fill:${c};stroke:${INK};stroke-width:${tam * 0.17};paint-order:stroke;stroke-linejoin:round">${t}</text>`;
function miniatura(datos, salida) {
  const lineas = datos.lineas, colores = datos.colores || ["#ffffff", "#ffd84a"];
  let s = DEFS + rayos(960, 700, FONDOS[datos.fondo || "verde"]), d = "";
  const k = datos.tam || 2.15;
  d += S(k, DIB[datos.dibujo || "oso_roto"]({}), datos.x || 430, datos.y || 770);
  (datos.billetes || [[120, 560, -30], [800, 640, 24], [880, 900, -18], [90, 900, 40], [760, 480, 12]]).forEach((p) => { d += billete(p[0], p[1], p[2], 1.7); });
  d += S(datos.tamInspector || 2.05, inspector({ cara: datos.cara || "sorpresa", m: -0.8, brazos: datos.brazos || "lleva_izq", lleva_izq: datos.brazos && datos.brazos !== "lleva_izq" ? "" : enMano("lupa", -1) }), datos.xi || 1500, datos.yi || 1640);
  if (!datos.brazos || datos.brazos === "lleva_izq") d += TX(datos.xl || 925, datos.yl || 955, "$", { t: 190, g: 8, c: "#2f7a3d" });
  s += `<g filter="url(#x-t0)">${d}</g>`;
  const tam = datos.letra || 210;
  lineas.forEach((t, i) => { s += gordo(t, 60, 215 + i * tam * 1.02, tam, colores[i] || colores.at(-1)); });
  if (datos.sello !== false) s += selloSvg(datos.sello || "NO CUADRA", datos.xs || 985, datos.ys || 552, datos.ks || 0.95, -7);
  captura(`<svg width="1280" height="720" viewBox="0 0 1920 1080">${s}</svg>`, 1280, 720, salida);
}

const [op, a, b] = process.argv.slice(2);
if (!/cuaderno-arte\.mjs$/.test(process.argv[1] || "")) { /* lo importa otra herramienta */ }
else if (op === "canal" && a) canal(a);
else if (op === "miniatura" && b) miniatura(JSON.parse(fs.readFileSync(a, "utf8")), b);
else console.error("Uso: cuaderno-arte.mjs canal <carpeta> | miniatura <datos.json> <salida.jpg>");
