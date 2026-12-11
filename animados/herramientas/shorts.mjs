// shorts.mjs - Saca Shorts verticales (1080x1920, 58 s como maximo) de un video largo ya terminado.
//
//   node animados/herramientas/shorts.mjs <id> [--dir <carpeta del MP4>] [--max 5]
//
// Lee el MP4, el .srt y meta.json (capitulos) del video en salidas/narrador/<id>/ (o en --dir,
// p. ej. Descargas\Narrador-videos\<id>), y por cada capitulo (el primero es el gancho) corta una
// ventana de hasta 58 s que termina en el final de una frase. Pone el video centrado sobre su propio
// fondo difuminado, el titulo arriba, subtitulos grandes abajo y «Video completo en el canal».
// Salida: <carpeta>/shorts/short-1.mp4 ... y shorts.md con titulo, descripcion y hashtags.
// No publica nada. Solo formato: no copia material de terceros, usa el video propio.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { textos } from "./idioma.mjs";

const raiz = path.resolve(import.meta.dirname, "..", "..");
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--dir" && args[args.indexOf(a) - 1] !== "--max");
const opc = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
if (!id) {
  console.error("Uso: node animados/herramientas/shorts.mjs <id> [--dir <carpeta>] [--max 5]");
  process.exit(1);
}
const dir = path.resolve(opc("--dir", path.join(raiz, "salidas", "narrador", id)));
const MAX = Number(opc("--max", 5));
const TOPE = 58;
const ffmpeg = path.join(raiz, "herramientas", "bin", "ffmpeg.exe");
const mp4 = path.join(dir, id + ".mp4");
const srtArchivo = path.join(dir, id + ".srt");
const metaArchivo = fs.existsSync(path.join(dir, "meta.json")) ? path.join(dir, "meta.json") : path.join(raiz, "salidas", "narrador", id, "meta.json");
for (const f of [mp4, srtArchivo, metaArchivo]) if (!fs.existsSync(f)) { console.error("Falta " + f); process.exit(1); }

const meta = JSON.parse(fs.readFileSync(metaArchivo, "utf8"));
// Idioma del video (meta.json lo trae si no es espanol): textos del Short en ese idioma.
const tx = textos(meta.idioma || "es");
const aSeg = (t) => { const [h, m, r] = t.replace(",", ".").split(":"); return Number(h) * 3600 + Number(m) * 60 + Number(r); };
const aSrt = (s) => { const ms = Math.round(s * 1000); const p = (n, l = 2) => String(n).padStart(l, "0"); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const cues = fs.readFileSync(srtArchivo, "utf8").replace(/^﻿/, "").split(/\r?\n\r?\n/).map((b) => b.trim().split(/\r?\n/)).filter((l) => l.length >= 3)
  .map((l) => { const [a, b] = l[1].split(" --> "); return { ini: aSeg(a), fin: aSeg(b), texto: l.slice(2).join(" ") }; });
const duracion = meta.duracion_s || cues[cues.length - 1].fin;
const caps = (meta.capitulos || []).map((c) => ({ ...c, t: aSeg("00:" + c.inicio) }));

// Ventanas: cada capitulo, hasta TOPE s, terminando donde termina una frase (no a media frase).
// Los capitulos de meta.json vienen en segundos enteros: lo que manda es que el subtitulo empiece antes del siguiente.
const cierra = (t) => /[.!?…]["'»”’)]*$/.test(t.trim());
const ventanas = [];
for (let i = 0; i < caps.length && ventanas.length < MAX; i++) {
  const ini = Math.max(0, caps[i].t - 0.1);
  const tope = i + 1 < caps.length ? caps[i + 1].t : duracion;
  let dentro = cues.filter((c) => c.ini >= ini - 0.05 && c.ini < tope && c.fin <= ini + TOPE + 0.05);
  if (dentro.length < 3) continue;
  let n = dentro.length;
  while (n > 0 && !cierra(dentro[n - 1].texto)) n--;
  if (n >= 3 && dentro[n - 1].fin - ini >= 25) dentro = dentro.slice(0, n);
  const ultimo = dentro[dentro.length - 1].fin;
  const siguiente = cues.find((c) => c.ini >= ultimo - 0.01 && !dentro.includes(c));
  const fin = Math.max(ultimo + 0.05, Math.min(ultimo + 0.4, siguiente ? siguiente.ini - 0.03 : ultimo + 0.4));
  ventanas.push({ ini, fin, titulo: caps[i].titulo, cues: dentro });
}

const salida = path.join(dir, "shorts");
fs.mkdirSync(salida, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "shorts-"));
const fuente = "C\\:/Windows/Fonts/arialbd.ttf";
const envolver = (t, n) => { const w = t.split(" "); const l = []; let a = ""; for (const p of w) { if ((a + " " + p).trim().length > n) { l.push(a.trim()); a = p; } else a += " " + p; } if (a.trim()) l.push(a.trim()); return l.join("\n"); };
const informe = [`# Shorts de ${meta.titulo || id}`, "", "Formato 1080x1920, hasta 58 s. Se suben PRIVADOS primero y siguen legion/03-publicador/manual-youtube.md (aviso educativo una vez, 25 etiquetas, decisiones de audiencia, miniatura y canal). El Short debe mostrar el enlace al video completo con «Video relacionado».", ""];

ventanas.forEach((v, n) => {
  const k = n + 1;
  const srt = v.cues.map((c, j) => `${j + 1}\n${aSrt(c.ini - v.ini)} --> ${aSrt(Math.min(c.fin, v.fin) - v.ini)}\n${c.texto}\n`).join("\n");
  fs.writeFileSync(path.join(tmp, `s${k}.srt`), srt, "utf8");
  const titulo = (v.titulo === "Introducción" || v.titulo === tx.introduccion) ? (meta.titulo || id).split("?")[0] + (String(meta.titulo).includes("?") ? "?" : "") : v.titulo;
  fs.writeFileSync(path.join(tmp, `t${k}.txt`), envolver(titulo, 24), "utf8");
  fs.writeFileSync(path.join(tmp, `c${k}.txt`), tx.videoCompleto, "utf8");
  // Subtitulos con drawtext (libass no dibuja en esta PC): un texto por frase, con su tiempo.
  const cuesFiltro = v.cues.map((c, j) => {
    fs.writeFileSync(path.join(tmp, `q${k}_${j}.txt`), envolver(c.texto, 26), "utf8");
    const antes = j === 0 ? "v3" : `w${j - 1}`;
    const sal = j === v.cues.length - 1 ? "v" : `w${j}`;
    return `[${antes}]drawtext=fontfile='${fuente}':textfile=q${k}_${j}.txt:fontsize=58:fontcolor=white:borderw=6:bordercolor=black:line_spacing=14:x=(w-text_w)/2:y=1290:enable='between(t,${(c.ini - v.ini).toFixed(2)},${(Math.min(c.fin, v.fin) - v.ini).toFixed(2)})'[${sal}]`;
  });
  const filtro = [
    "[0:v]split=2[a][b]",
    "[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:6,eq=brightness=-0.25[fondo]",
    "[b]scale=1080:-2[fr]",
    "[fondo][fr]overlay=0:(H-h)/2-80[v1]",
    `[v1]drawtext=fontfile='${fuente}':textfile=t${k}.txt:fontsize=62:fontcolor=white:borderw=5:bordercolor=black:line_spacing=12:x=(w-text_w)/2:y=230[v2]`,
    `[v2]drawtext=fontfile='${fuente}':textfile=c${k}.txt:fontsize=40:fontcolor=white:borderw=4:bordercolor=black:x=(w-text_w)/2:y=1780[v3]`,
    ...cuesFiltro,
  ].join(";");
  const destino = path.join(salida, `short-${k}.mp4`);
  // -aac_coder fast: el codificador AAC por defecto (twoloop) se queda en un bucle sin fin con algunos
  // tramos de silencio exacto (paso con di-dmg, short-1, en el segundo 33). -nostats y el tiempo maximo
  // evitan que un render lento llene el bufer de stderr o se quede colgado horas.
  const r = spawnSync(ffmpeg, ["-y", "-nostats", "-loglevel", "warning", "-ss", String(v.ini), "-t", String(v.fin - v.ini), "-i", mp4, "-filter_complex", filtro, "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-aac_coder", "fast", "-b:a", "160k", "-movflags", "+faststart", destino], { cwd: tmp, encoding: "utf8", timeout: 20 * 60 * 1000, maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) { console.error(`short-${k} fallo${r.error ? " (" + r.error.code + ")" : ""}:\n` + (r.stderr || "").split("\n").slice(-8).join("\n")); process.exit(1); }
  const dur = (v.fin - v.ini).toFixed(0);
  console.log(`short-${k}: ${dur} s, ${titulo}`);
  informe.push(`## short-${k}.mp4 (${dur} s)`, "", `- **Titulo (60 letras o menos):** ${titulo.slice(0, 60)}`, `- **Descripcion:** ${v.cues.slice(0, 2).map((c) => c.texto).join(" ")} ${tx.videoCompleto}.`, `- **Hashtags:** ${tx.hashtagsShorts}`, `- **Empieza en el minuto:** ${Math.floor(v.ini / 60)}:${String(Math.floor(v.ini % 60)).padStart(2, "0")} del video largo`, "");
});
fs.writeFileSync(path.join(salida, "shorts.md"), informe.join("\n"), "utf8");
if (!process.env.SHORTS_KEEP) fs.rmSync(tmp, { recursive: true, force: true }); else console.log("tmp: " + tmp);
console.log(`${ventanas.length} Shorts en ${salida}`);
