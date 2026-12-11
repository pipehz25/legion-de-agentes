// cuaderno-shorts.mjs - Shorts verticales de El Inspector Billete con la estetica del canal (hoja de cuaderno, titulo a
// marcador, subtitulos en tira amarilla y el Inspector abajo). Los de shorts.mjs (fondo borroso) no van en este canal.
//
//   node animados/herramientas/cuaderno-shorts.mjs animados/propios/<id> <video.mp4> <carpeta de salida> [solo-el-numero]
//
// Lee <carpeta>/shorts.json: [{ "titulo": ["20 CUPOS", "900 CARROS"], "tramos": [["f1", "f2"], ["f6", "f9"]],
//   "fondo": "verde" | "rojo" | "azul" | "amarillo", "cara": "sorpresa", "brazos": "susto" }]
// Cada tramo va de una frase a otra (seguidas en el guion); entre todos, 58 s como maximo. Deja short-1.mp4, short-2.mp4...
// Necesita ffmpeg en el PATH y Chrome.

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { AMAR, C, CREMA, INK, P, ROJO, S, TX, anchoTx, inspector, enMano } from "./cuaderno-dibujos.mjs";
import { DEFS, FONDOS, captura, rayos } from "./cuaderno-arte.mjs";

const [carpeta, mp4, salida, solo] = process.argv.slice(2);
if (!salida) { console.error("Uso: node animados/herramientas/cuaderno-shorts.mjs <carpeta del video> <video.mp4> <carpeta de salida> [n]"); process.exit(1); }
const pedidos = JSON.parse(fs.readFileSync(path.join(carpeta, "shorts.json"), "utf8"));
const frases = JSON.parse(fs.readFileSync(path.join(carpeta, "tiempos.json"), "utf8")).frases;
const TOPE = 58, X = 510, ALTO = 200;

// El fondo: rayos de color, hoja con espiral, titulo, marco del video y el Inspector.
function fondo(p, png) {
  let d = P("M34 96 L1046 84 L1052 1496 L28 1504 Z", { f: CREMA, w: 9 });
  for (let x = 96; x < 1010; x += 92) d += C(x, 104, 13, { f: "#ffffff", w: 5 }) + P(`M${x} 104 V52`, { w: 9, s: "#6d7278" }) + P(`M${x} 104 V52`, { w: 4, s: "#c9ced3" });
  const ls = p.titulo, tam = Math.min(150, ...ls.map((l) => (150 * 900) / anchoTx(l, 150, true)));
  const y0 = ls.length > 1 ? 262 : 330;
  ls.forEach((l, i) => { d += `<text x="540" y="${y0 + i * 150}" font-size="${tam.toFixed(0)}" text-anchor="middle" class="x-mk" style="fill:${i === ls.length - 1 ? ROJO : INK}">${l}</text>`; });
  d += `<rect x="24" y="466" width="1032" height="592" fill="${INK}"/>`;
  d += TX(X, 1400, "Video completo en el canal", { t: 58, g: 1.4 }) + P(`M${X - 300} 1424 C${X - 100} 1412 ${X + 120} 1434 ${X + 300} 1418`, { s: ROJO, w: 7 });
  const b = p.brazos || "cadera";
  d += S(1.15, inspector({ cara: p.cara || "listo", m: -0.3, brazos: b, lleva: b === "lleva" ? enMano("lupa") : "" }), 560, 2165);
  captura(`<svg width="1080" height="1920" viewBox="0 0 1080 1920">${DEFS}${rayos(540, 900, FONDOS[p.fondo || "verde"])}<g filter="url(#x-t0)">${d}</g></svg>`, 1080, 1920, png);
}

// Los subtitulos: de a pocas palabras, cada una en su momento. t ya viene en segundos del Short.
function trozos(palabras) {
  const ts = [];
  let act = null;
  for (const w of palabras) {
    const largo = act ? (act.texto + " " + w.texto).length : 0;
    if (!act || act.corta || largo > 20 || w.t - act.fin > 0.9) ts.push((act = { texto: w.texto, t: w.t, fin: w.fin }));
    else { act.texto += " " + w.texto; act.fin = w.fin; }
    act.corta = /[.!?…:]$/.test(w.texto);
  }
  return ts.map((z, i) => { const sig = ts[i + 1]?.t ?? Infinity; return { ...z, fin: sig - z.fin < 0.7 ? sig : z.fin + 0.25 }; });
}
const tira = (t, y) => {
  const tam = Math.min(108, (108 * 800) / (anchoTx(t, 108) * 0.76)), w = (anchoTx(t, tam) * 0.76) / 2 + 48, a = 76;
  return P(`M${X - w} ${y - a} L${X + w - 8} ${y - a - 7} L${X + w} ${y + a} L${X - w + 10} ${y + a + 6} Z`, { f: AMAR, w: 7 }) + TX(X, y + tam * 0.33, t, { t: tam, g: 2.6 });
};

fs.mkdirSync(salida, { recursive: true });
pedidos.forEach((p, k) => {
  const n = k + 1;
  if (solo && Number(solo) !== n) return;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cshort-"));
  const tramos = [], palabras = [];
  let T = 0;
  for (const [a, b] of p.tramos) {
    const i = frases.findIndex((f) => f.id === a), j = frases.findIndex((f) => f.id === b);
    if (i < 0 || j < i) throw new Error(`short ${n}: tramo ${a}-${b} no existe`);
    const ini = Math.max(0, frases[i].inicio - 0.1), fin = Math.min(frases[j].fin + (b === p.tramos.at(-1)[1] ? 0.5 : 0.15), (frases[j + 1]?.inicio ?? Infinity) - 0.06);
    for (let q = i; q <= j; q++) for (const w of frases[q].palabras) palabras.push({ texto: w.texto, t: w.inicio - ini + T, fin: w.fin - ini + T });
    tramos.push([ini, fin]);
    T += fin - ini;
  }
  if (T > TOPE) throw new Error(`short ${n}: dura ${T.toFixed(1)} s (maximo ${TOPE})`);
  const png = path.join(dir, "fondo.png");
  fondo(p, png);
  const ts = trozos(palabras);
  const todo = path.join(dir, "subs.png");
  captura(`<svg width="1080" height="${ALTO * ts.length}" viewBox="0 0 1080 ${ALTO * ts.length}"><defs><filter id="x-t0" filterUnits="userSpaceOnUse" x="0" y="0" width="1080" height="${ALTO * ts.length}"><feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="3" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#x-t0)">${ts.map((z, i) => tira(z.texto, ALTO * (i + 0.5))).join("")}</g></svg>`, 1080, ALTO * ts.length, todo, true);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", todo, "-vf", `untile=1x${ts.length}`, "-start_number", "0", path.join(dir, "s%03d.png")]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", `color=black@0:s=1080x${ALTO},format=rgba`, "-frames:v", "1", path.join(dir, "nada.png")]);
  // Una pista con los subtitulos: cada imagen, lo que dura.
  const lista = []; let en = 0;
  const pon = (a, d) => { if (d > 0.02) lista.push(`file '${a}'\nduration ${d.toFixed(3)}`); };
  ts.forEach((z, i) => { pon("nada.png", z.t - en); const f = Math.min(z.fin, T); pon(`s${String(i).padStart(3, "0")}.png`, f - Math.max(z.t, en)); en = Math.max(en, f); });
  pon("nada.png", T - en + 0.5);
  fs.writeFileSync(path.join(dir, "subs.txt"), lista.join("\n") + "\n");
  const m = tramos.length;
  const fil = tramos.map(([a, b], i) => `[1:v]trim=${a.toFixed(3)}:${b.toFixed(3)},setpts=PTS-STARTPTS,scale=1016:572[v${i}];[1:a]atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=${(b - a - (i === m - 1 ? 0.35 : 0.08)).toFixed(3)}:d=${i === m - 1 ? 0.35 : 0.08}[a${i}]`).join(";")
    + `;${tramos.map((_, i) => `[v${i}][a${i}]`).join("")}concat=n=${m}:v=1:a=1[v][au];[0:v][v]overlay=32:476:shortest=1[b];[2:v]fps=30,format=rgba[s];[b][s]overlay=0:1104:eof_action=pass,format=yuv420p[o]`;
  const out = path.resolve(salida, `short-${n}.mp4`);
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-loop", "1", "-framerate", "30", "-i", png, "-i", path.resolve(mp4), "-f", "concat", "-safe", "0", "-i", path.join(dir, "subs.txt"), "-filter_complex", fil, "-map", "[o]", "-map", "[au]", "-t", T.toFixed(2), "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", out], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`short ${n}: ${r.stderr.slice(-800)}`);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`short-${n}: ${T.toFixed(1)} s, ${ts.length} subtitulos, ${p.titulo.join(" / ")}`);
});
