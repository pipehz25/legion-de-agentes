// revisa-pantallas.mjs - Busca en un largo por escenas lo que las hojas de cuadros muestran tarde.
//
//   node animados/herramientas/revisa-pantallas.mjs <id>                  antes de exportar (usa guion.json y tiempos.json)
//   node animados/herramientas/revisa-pantallas.mjs <id> --vacio <seg>    despues de exportar: <seg> es un segundo del MP4 con
//                                                                        la pantalla vacia (solo fondo, HUD y subtitulo)
//
// Antes: titulares cuya primera linea se dice mas de 1,3 s despues de entrar (la pantalla queda vacia: «todo_al_inicio: true»)
// y eslabones de cadena de mas de 16 letras (se salen de la caja). Despues: tramos de 1,5 s o mas sin nada en pantalla.
// Solo lee y avisa. Horizontal (1920x1080).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const raiz = path.resolve(import.meta.dirname, "..", "..");
const [id, modo, seg] = process.argv.slice(2);
if (!id) { console.error("Uso: node animados/herramientas/revisa-pantallas.mjs <id> [--vacio <seg>]"); process.exit(1); }

if (modo === "--vacio") {
  const ffmpeg = path.join(raiz, "herramientas", "bin", "ffmpeg.exe");
  const mp4 = path.join(raiz, "salidas", "narrador", id, id + ".mp4");
  const ref = path.join(os.tmpdir(), `vacio-${process.pid}.png`);
  const caja = "scale=480:270,crop=480:200:0:24"; // sin el medidor de arriba ni el subtitulo de abajo
  spawnSync(ffmpeg, ["-v", "error", "-y", "-ss", seg, "-i", mp4, "-frames:v", "1", "-vf", caja, ref]);
  const r = spawnSync(ffmpeg, ["-v", "error", "-i", mp4, "-loop", "1", "-i", ref, "-filter_complex",
    `[0:v]fps=4,${caja},format=gray[a];[1:v]fps=4,format=gray[b];[a][b]blend=all_mode=difference:shortest=1,lut=y='if(gt(val,40),255,0)',signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-`,
    "-f", "null", "-"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  fs.rmSync(ref, { force: true });
  let t = 0, desde = null, n = 0;
  const cierra = (fin) => { if (desde !== null && fin - desde >= 1.5) { n++; console.log(`${desde.toFixed(2)} - ${fin.toFixed(2)} (${(fin - desde).toFixed(1)} s vacio)`); } desde = null; };
  for (const l of (r.stdout || "").split("\n")) {
    const a = l.match(/pts_time:([\d.]+)/); if (a) { t = Number(a[1]); continue; }
    const b = l.match(/YAVG=([\d.]+)/); if (!b) continue;
    if (Number(b[1]) < 0.35) { if (desde === null) desde = t; } else cierra(t);
  }
  cierra(t);
  console.log(`${n} tramo(s) vacio(s)`);
} else {
  const d = path.join(raiz, "animados", "propios", id);
  const g = JSON.parse(fs.readFileSync(path.join(d, "guion.json"), "utf8"));
  const T = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(d, "tiempos.json"), "utf8")).frases.map((f) => [f.id, f]));
  const limpia = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  let n = 0;
  for (const c of g.capitulos || []) {
    for (const [k, e] of Object.entries(c.escenas || {})) if (e.plantilla === "cadena") for (const x of e.datos.eslabones || []) if (String(x.texto).length > 16) { n++; console.log(`${c.id} ${k}: eslabon de ${x.texto.length} letras «${x.texto}» (como mucho 16)`); }
    for (const f of c.frases || []) {
      const q = T[f.id]; if (!q) continue;
      const tramos = [{ e: f.escena, w: 0 }, ...(f.cortes || []).map((x) => ({ e: x.escena, w: typeof x.palabra === "number" ? x.palabra : q.palabras.findIndex((p) => limpia(p.texto) === limpia(x.palabra)) }))];
      for (const s of tramos) {
        const D = c.escenas[s.e]?.plantilla === "titular" ? c.escenas[s.e].datos : null;
        if (!D?.lineas || D.todo_al_inicio) continue;
        const entra = s.w > 0 ? q.palabras[s.w]?.inicio : q.inicio;
        const dice = q.palabras.slice(Math.max(0, s.w)).find((p) => limpia(p.texto) === limpia(D.lineas[0].split(/[\s-]+/)[0]));
        if (dice && dice.inicio - entra > 1.3) { n++; console.log(`${c.id} ${f.id} ${s.e}: el titular espera ${(dice.inicio - entra).toFixed(1)} s; ponle "todo_al_inicio": true`); }
      }
    }
  }
  console.log(`${n} aviso(s)`);
}
