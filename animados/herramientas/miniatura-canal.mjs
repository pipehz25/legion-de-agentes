// miniatura-canal.mjs - Miniatura de un video largo con la plantilla de su canal (animados/marca/canal.html) y el dibujo
// de sus protagonistas (salidas/narrador/<id>/arte-miniatura.jpg: ilustracion o caricatura hecha con IA, nunca foto real;
// como se hace, en la receta del formato, p. ej. robo-con-mecanismo.md sec. 7).
//
// Uso:
//   node animados/herramientas/miniatura-canal.mjs <id> --canal=plano-del-golpe [--l1=...] [--l2=...] [--dato=...] [--sello=...]
//        [--sin-arte] [--sin-envio] [--<otro>=...]
//   - l1 y l2 salen de guion.json ("miniatura": { "texto": "L1 | L2" }) si no se dan.
//   - Cualquier otro --clave=valor pasa tal cual a la plantilla (p. ej. --estrellas=5 en getaway-kings).
//   - Escribe salidas/narrador/<id>/miniatura-<sufijo>.jpg (plano-del-golpe: miniatura-plano.jpg; getaway-kings:
//     miniatura-gk.jpg) y la pone como "miniatura" de salidas/narrador/<id>/youtube.json, salvo con --sin-envio.
//   - Sin arte-miniatura.jpg (o con --sin-arte) arma la miniatura solo con texto y lo avisa.
//   Si el video ya esta privado o programado en YouTube, la miniatura nueva se pone con
//   publicar.ps1 completar -Plataforma youtube -Datos <youtube.json> -NuevaMiniatura.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith("--"));
const op = {};
for (const a of args.filter((a) => a.startsWith("--"))) {
  const i = a.indexOf("=");
  if (i < 0) op[a.slice(2)] = true;
  else op[a.slice(2, i)] = a.slice(i + 1);
}
const SUFIJO = { "plano-del-golpe": "plano", "getaway-kings": "gk" };
const canal = op.canal;
if (!id || !canal || !SUFIJO[canal]) {
  console.error(`Uso: node animados/herramientas/miniatura-canal.mjs <id> --canal=<${Object.keys(SUFIJO).join("|")}> [--l1=] [--l2=] [--dato=] [--sello=]`);
  process.exit(1);
}

const dir = path.join(raiz, "salidas", "narrador", id);
const fileUrl = (p) => "file:///" + p.replace(/\\/g, "/");
const leer = (p) => JSON.parse(readFileSync(p, "utf8").replace(/^\uFEFF/, ""));

// Textos: los que se den o los de guion.json
let [l1, l2] = [op.l1, op.l2];
const rutaGuion = path.join(raiz, "animados", "propios", id, "guion.json");
if ((l1 === undefined || l2 === undefined) && existsSync(rutaGuion)) {
  const t = String(leer(rutaGuion).miniatura?.texto || "").split("|").map((s) => s.trim());
  if (l1 === undefined) l1 = t[0] || "";
  if (l2 === undefined) l2 = t[1] || "";
}
if (!l1 && !l2) {
  console.error("Faltan los textos: da --l1= y --l2= o pon miniatura.texto («L1 | L2») en guion.json");
  process.exit(1);
}

const rutaArte = path.join(dir, "arte-miniatura.jpg");
const conArte = !op["sin-arte"] && existsSync(rutaArte);
if (!conArte && !op["sin-arte"]) console.error(`Aviso: no hay ${path.relative(raiz, rutaArte)}; la miniatura sale sin los protagonistas dibujados.`);

const reservados = new Set(["canal", "l1", "l2", "sin-arte", "sin-envio"]);
const p = new URLSearchParams({ canal, pieza: "miniatura", l1: l1 || "", l2: l2 || "" });
for (const [k, v] of Object.entries(op)) if (!reservados.has(k) && v !== true) p.set(k, v);
if (conArte) p.set("arte", fileUrl(rutaArte));
const url = fileUrl(path.join(raiz, "animados", "marca", "canal.html")) + "?" + p.toString().replace(/\+/g, "%20");

const chrome = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const ffLocal = path.join(raiz, "herramientas", "bin", "ffmpeg.exe");
const ffmpeg = existsSync(ffLocal) ? ffLocal : "ffmpeg";
const png = path.join(dir, `miniatura-${SUFIJO[canal]}.png`);
const jpg = path.join(dir, `miniatura-${SUFIJO[canal]}.jpg`);
execFileSync(chrome, ["--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1280,720", "--virtual-time-budget=9000", `--screenshot=${png}`, url], { stdio: "ignore" });
if (!existsSync(png)) {
  console.error("Chrome no dejo la captura");
  process.exit(1);
}
execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", png, "-q:v", "2", jpg]);
unlinkSync(png);
const kb = Math.round(statSync(jpg).size / 1024);
if (kb > 2000) {
  console.error(`La miniatura pesa ${kb} KB y YouTube acepta hasta 2 MB`);
  process.exit(1);
}

const rel = path.relative(raiz, jpg).replace(/\\/g, "/");
const rutaEnvio = path.join(dir, "youtube.json");
if (!op["sin-envio"] && existsSync(rutaEnvio)) {
  const envio = leer(rutaEnvio);
  envio.miniatura = rel;
  writeFileSync(rutaEnvio, JSON.stringify(envio, null, 2) + "\n");
}
console.log(JSON.stringify({ ok: true, miniatura: rel, kb, con_arte: conArte, l1, l2 }));
