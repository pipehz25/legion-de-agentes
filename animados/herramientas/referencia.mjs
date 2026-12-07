// referencia.mjs - Analiza un video de referencia para un encargo del Narrador (/encargo).
//
//   node animados/herramientas/referencia.mjs <url> [--canal 15] [--hasta 900]
//
// Baja los datos del video y de su canal, la transcripcion (subtitulos de la plataforma o, si no hay,
// whisper), la miniatura y una copia ligera del video para sacar hojas de cuadros y medir el ritmo.
//   --canal N   cuantas subidas recientes del canal se miran para la mediana de vistas (por defecto 15)
//   --hasta S   segundos del video que se analizan como maximo (por defecto 900 = 15 min)
// Salida en datos/narrador/referencias/<plataforma>-<id>/:
//   referencia.json    numeros del video y del canal, ritmo y gancho (es lo unico que se versiona)
//   transcripcion.txt  con marcas de tiempo
//   miniatura.jpg, cuadros/gancho.jpg (primeros 8 s) y cuadros/video-NN.jpg (todo el video)
// La copia del video y el audio se borran al terminar. Lo de terceros (transcripcion, cuadros,
// miniatura) no viaja por GitHub. Nada de esto se reutiliza en un video: solo sirve para entender
// el formato (animados/contenido/formatos/README.md).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const RAIZ = path.resolve(import.meta.dirname, "..", "..");
const WINDOWS = process.platform === "win32";
const BIN = path.join(RAIZ, "herramientas", "bin");
const args = process.argv.slice(2);
const opc = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const url = args.find((a) => /^https?:\/\//i.test(a));
const N_CANAL = Math.max(3, Math.min(30, Number(opc("--canal", 15)) || 15));
const HASTA = Math.max(60, Number(opc("--hasta", 900)) || 900);
if (!url) {
  console.error("Uso: node animados/herramientas/referencia.mjs <url> [--canal 15] [--hasta 900]");
  process.exit(1);
}

// Ejecutables: primero los de la Legion (herramientas/bin, los instala herramientas/instalar.ps1); si no, los del PATH (Mac).
const exe = (n) => {
  const propio = path.join(BIN, WINDOWS ? n + ".exe" : n);
  return fs.existsSync(propio) ? propio : n;
};
const YTDLP = exe("yt-dlp");
const FFMPEG = exe("ffmpeg");
const env = { ...process.env, DENO_DIR: path.join(RAIZ, "herramientas", "cache-deno") };
// En Windows la variable se llama Path: se busca su nombre real para no duplicarla.
const clavePath = Object.keys(env).find((k) => k.toUpperCase() === "PATH") || "PATH";
env[clavePath] = BIN + path.delimiter + (env[clavePath] || "");

const avisos = [];
const ultimas = (s, n = 4) => String(s || "").split(/\r?\n/).filter((l) => l.trim()).slice(-n).join(" | ");
function correr(cmd, a, opciones = {}) {
  const r = spawnSync(cmd, a, { encoding: "utf8", env, maxBuffer: 512 * 1024 * 1024, ...opciones });
  if (r.error) throw new Error(`No se pudo correr ${path.basename(cmd)}: ${r.error.message}`);
  return r;
}
const ytdlp = (a, opciones) => correr(YTDLP, ["--no-warnings", "--socket-timeout", "30", ...a], opciones);
const ffmpeg = (a, cwd) => correr(FFMPEG, ["-hide_banner", "-nostats", "-loglevel", "error", ...a], { cwd });
const hms = (s) => {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
const redondo = (x, d = 1) => (x == null || !isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);
const num = (n) => (n == null ? "?" : Number(n).toLocaleString("es-CO"));
const rel = (p) => path.relative(RAIZ, p).split(path.sep).join("/");

// ---------------------------------------------------------------- 1. Datos del video
const r1 = ytdlp(["-J", "--no-playlist", "--skip-download", url]);
if (r1.status !== 0) {
  console.error(
    "yt-dlp no pudo leer el video: " + ultimas(r1.stderr) +
    "\nRevisa el link (privado, borrado o con restriccion de edad). Si falla con todos los videos, la persona actualiza yt-dlp:" +
    "\n  powershell -NoProfile -ExecutionPolicy Bypass -File herramientas/instalar.ps1"
  );
  process.exit(1);
}
const info = JSON.parse(r1.stdout);
const plataforma = String(info.extractor_key || info.extractor || "web").toLowerCase().replace(/[^a-z0-9]/g, "") || "web";
const idVideo = String(info.id || "").replace(/[^A-Za-z0-9_-]/g, "") || Date.now().toString(36);
const dir = path.join(RAIZ, "datos", "narrador", "referencias", `${plataforma}-${idVideo}`);
const cuadros = path.join(dir, "cuadros");
fs.mkdirSync(cuadros, { recursive: true });
for (const f of fs.readdirSync(cuadros)) fs.rmSync(path.join(cuadros, f), { force: true });

const duracion = Number(info.duration) || null;
const analizado = duracion ? Math.min(duracion, HASTA) : HASTA;
if (duracion && duracion > HASTA) avisos.push(`El video dura ${hms(duracion)}: se analizaron solo los primeros ${hms(HASTA)} (--hasta).`);
const ancho0 = Number(info.width) || 0;
const alto0 = Number(info.height) || 0;
const orientacion = ancho0 && alto0 ? (alto0 > ancho0 ? "vertical" : "horizontal") : /\/shorts\//.test(url) ? "vertical" : "desconocida";
const vistas = info.view_count ?? null;
const suscriptores = info.channel_follower_count ?? null;
let publicado = null;
if (info.timestamp) publicado = new Date(info.timestamp * 1000);
else if (/^\d{8}$/.test(info.upload_date || "")) {
  const u = info.upload_date;
  publicado = new Date(`${u.slice(0, 4)}-${u.slice(4, 6)}-${u.slice(6, 8)}T12:00:00Z`);
}
const dias = publicado ? Math.max(1, (Date.now() - publicado.getTime()) / 86400000) : null;
if (suscriptores == null) avisos.push("La plataforma no dio los suscriptores del canal: mirarlos a mano.");

// Idioma original: el declarado o el de los subtitulos automaticos "-orig"
let idioma = String(info.language || "");
if (!idioma && info.automatic_captions) {
  const orig = Object.keys(info.automatic_captions).find((k) => k.endsWith("-orig"));
  if (orig) idioma = orig.replace(/-orig$/, "");
}
idioma = idioma.split("-")[0].toLowerCase();

// ---------------------------------------------------------------- 2. Subtitulos y miniatura
const baseRef = path.join(dir, "ref");
const pedirSubs = idioma ? ["--write-subs", "--write-auto-subs", "--sub-format", "json3", "--sub-langs", `^${idioma}(-.*)?$`] : [];
const r2 = ytdlp(["--no-playlist", "--skip-download", ...pedirSubs, "--write-thumbnail", "--convert-thumbnails", "jpg", "-o", baseRef + ".%(ext)s", url]);
if (r2.status !== 0) avisos.push("Subtitulos o miniatura: " + ultimas(r2.stderr, 2));
const archivosDir = () => fs.readdirSync(dir);
const miniOrigen = archivosDir().find((f) => /^ref\.(jpg|jpeg)$/i.test(f));
if (miniOrigen) fs.renameSync(path.join(dir, miniOrigen), path.join(dir, "miniatura.jpg"));
else avisos.push("No se pudo bajar la miniatura.");

// Palabras con su tiempo a partir de json3 (como clipero.ps1: los automaticos traen una palabra por segmento,
// los manuales frases que se reparten en el tiempo del segmento).
function palabrasJson3(ruta) {
  const j = JSON.parse(fs.readFileSync(ruta, "utf8"));
  const lista = [];
  for (const ev of j.events || []) {
    if (!ev.segs) continue;
    const ini = Number(ev.tStartMs) || 0;
    const finEv = ini + (Number(ev.dDurationMs) || 0);
    const segs = ev.segs.filter((s) => s.utf8 && s.utf8.trim());
    segs.forEach((s, k) => {
      const a = ini + (Number(s.tOffsetMs) || 0);
      let b = k + 1 < segs.length ? ini + (Number(segs[k + 1].tOffsetMs) || 0) : finEv;
      const ws = s.utf8.trim().replace(/\[\s*_+\s*\]/g, "***").split(/\s+/).filter(Boolean);
      if (b <= a) b = a + 400 * ws.length;
      ws.forEach((w, q) => lista.push({ t: Math.round((a + ((b - a) * q) / ws.length) / 10) / 100, w }));
    });
  }
  return lista.sort((x, y) => x.t - y.t);
}
// Lineas de transcripcion con marca de tiempo: corta en pausas, cada ~12 s o cada 30 palabras.
function lineas(palabras) {
  const out = [];
  let buf = [];
  let t0 = null;
  let prev = 0;
  for (const p of palabras) {
    if (t0 != null && (p.t - prev > 1.5 || p.t - t0 > 12 || buf.length >= 30)) {
      out.push(`[${hms(t0)}] ${buf.join(" ")}`);
      buf = [];
      t0 = null;
    }
    if (t0 == null) t0 = p.t;
    buf.push(p.w);
    prev = p.t;
  }
  if (buf.length) out.push(`[${hms(t0)}] ${buf.join(" ")}`);
  return out;
}

let palabras = null;
let origenTexto = null;
const sub = archivosDir().filter((f) => /^ref\..*\.json3$/.test(f)).sort((a, b) => a.length - b.length)[0];
if (sub) {
  palabras = palabrasJson3(path.join(dir, sub)).filter((p) => p.t <= analizado);
  origenTexto = "subtitulos de la plataforma";
}
for (const f of archivosDir()) if (/^ref\..*\.json3$/.test(f)) fs.rmSync(path.join(dir, f), { force: true });

// ---------------------------------------------------------------- 3. El canal: mediana de vistas de sus subidas recientes
function canal() {
  const base = String(info.channel_url || info.uploader_url || "").replace(/[?#].*$/, "").replace(/\/$/, "");
  if (!/youtube\.com\//.test(base)) return null;
  const pestana = orientacion === "vertical" && (duracion || 0) <= 180 ? "shorts" : "videos";
  const r = ytdlp(["--flat-playlist", "--skip-download", "--playlist-end", String(N_CANAL), "--print", "%(.{id,title,view_count,duration,url})j", `${base}/${pestana}`]);
  const lista = String(r.stdout || "")
    .split(/\r?\n/)
    .filter((l) => l.trim().startsWith("{"))
    .map((l) => {
      try {
        return JSON.parse(l);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
  if (!lista.length) {
    avisos.push(`No se pudo leer la pestana ${pestana} del canal: ` + ultimas(r.stderr, 2));
    return { pestana, mirados: 0 };
  }
  const v = lista.map((x) => x.view_count).filter((n) => typeof n === "number").sort((a, b) => a - b);
  const mediana = v.length ? (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2) : null;
  return {
    url: base,
    pestana,
    mirados: lista.length,
    mediana_vistas: mediana,
    veces_la_mediana: mediana && vistas != null ? redondo(vistas / mediana, vistas < mediana ? 2 : 1) : null,
    mas_vistos: lista
      .filter((x) => typeof x.view_count === "number")
      .sort((a, b) => b.view_count - a.view_count)
      .slice(0, 5)
      .map((x) => ({ titulo: x.title, vistas: x.view_count, duracion_s: x.duration ?? null, url: x.url || `https://www.youtube.com/watch?v=${x.id}` })),
  };
}
const datosCanal = canal();

// ---------------------------------------------------------------- 4. Copia ligera del video (solo para mirar)
const recorte = duracion && duracion > HASTA ? ["--download-sections", `*0-${Math.ceil(HASTA)}`] : [];
const r4 = ytdlp([
  "--no-playlist", "--quiet",
  "-f", "bv*[protocol=https]+ba[protocol=https]/bv*+ba/b",
  "-S", "res:360",
  "--merge-output-format", "mp4",
  ...recorte,
  "-o", path.join(dir, "baja.%(ext)s"),
  url,
]);
const baja = archivosDir().find((f) => /^baja\.(mp4|mkv|webm)$/.test(f));
if (!baja) avisos.push("No se pudo bajar la copia ligera del video (sin cuadros ni ritmo): " + ultimas(r4.stderr, 2));

// ---------------------------------------------------------------- 5. Transcripcion con whisper si la plataforma no trae subtitulos
function buscaWhisper() {
  const propio = path.join(BIN, "whisper", WINDOWS ? "whisper-cli.exe" : "whisper-cli");
  if (fs.existsSync(propio)) return propio;
  for (const d of (env[clavePath] || "").split(path.delimiter)) {
    for (const n of WINDOWS ? ["whisper-cli.exe"] : ["whisper-cli", "whisper-cpp"]) {
      if (d && fs.existsSync(path.join(d, n))) return path.join(d, n);
    }
  }
  return null;
}
function buscaModelo() {
  if (process.env.WHISPER_MODELO && fs.existsSync(process.env.WHISPER_MODELO)) return process.env.WHISPER_MODELO;
  const dm = path.join(RAIZ, "herramientas", "modelos");
  if (!fs.existsSync(dm)) return null;
  const m = fs.readdirSync(dm).find((f) => /^ggml-.*\.bin$/.test(f));
  return m ? path.join(dm, m) : null;
}
// whisper-cli no abre rutas con tildes en Windows: corre desde la raiz con rutas relativas (como voz.mjs).
const paraWhisper = (p) => {
  const r = path.relative(RAIZ, p);
  return r && !r.startsWith("..") && !path.isAbsolute(r) ? r : p;
};
let segmentos = null;
if (!palabras) {
  const WHISPER = buscaWhisper();
  const MODELO = buscaModelo();
  let fuenteAudio = baja ? path.join(dir, baja) : null;
  if (!fuenteAudio && WHISPER && MODELO) {
    ytdlp(["--no-playlist", "--quiet", "-f", "ba/worst", ...recorte, "-o", path.join(dir, "audio.%(ext)s"), url]);
    const a = archivosDir().find((f) => /^audio\./.test(f));
    if (a) fuenteAudio = path.join(dir, a);
  }
  if (!WHISPER || !MODELO) {
    origenTexto = "ninguno: la plataforma no trae subtitulos y whisper no esta instalado (herramientas/instalar.ps1)";
  } else if (!fuenteAudio) {
    origenTexto = "ninguno: no se pudo bajar el audio";
  } else {
    const wav = path.join(dir, "audio16.wav");
    ffmpeg(["-y", "-i", fuenteAudio, "-t", String(Math.ceil(analizado)), "-vn", "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wav], dir);
    const t0 = Date.now();
    const hilos = Math.max(1, Math.min(8, os.cpus().length - 2));
    const base = path.join(dir, "whisper");
    const r = correr(WHISPER, ["-m", paraWhisper(MODELO), "-f", paraWhisper(wav), "-l", idioma || "auto", "-t", String(hilos), "-oj", "-of", paraWhisper(base), "-np"], { cwd: RAIZ });
    if (r.status === 0 && fs.existsSync(base + ".json")) {
      const w = JSON.parse(fs.readFileSync(base + ".json", "utf8"));
      segmentos = (w.transcription || [])
        .map((s) => ({ t: Math.round((Number(s.offsets?.from) || 0) / 10) / 100, texto: String(s.text || "").trim() }))
        .filter((s) => s.texto && !/^[[(].*[\])]$/.test(s.texto));
      origenTexto = `whisper (${Math.round((Date.now() - t0) / 60000)} min): revisar nombres y cifras`;
    } else {
      origenTexto = "ninguno: whisper fallo (" + ultimas(r.stderr, 2) + ")";
    }
    for (const f of [wav, base + ".json"]) fs.rmSync(f, { force: true });
  }
  for (const f of archivosDir()) if (/^audio\./.test(f)) fs.rmSync(path.join(dir, f), { force: true });
}

// Transcripcion, palabras por minuto y lo que se dice en los primeros 8 s (el gancho)
let textoLineas = [];
let nPalabras = 0;
let ganchoTexto = "";
if (palabras && palabras.length) {
  textoLineas = lineas(palabras);
  nPalabras = palabras.length;
  ganchoTexto = palabras.filter((p) => p.t < 8).map((p) => p.w).join(" ");
} else if (segmentos && segmentos.length) {
  textoLineas = segmentos.map((s) => `[${hms(s.t)}] ${s.texto}`);
  nPalabras = segmentos.reduce((n, s) => n + s.texto.split(/\s+/).filter(Boolean).length, 0);
  ganchoTexto = segmentos.filter((s) => s.t < 8).map((s) => s.texto).join(" ");
}
if (textoLineas.length) fs.writeFileSync(path.join(dir, "transcripcion.txt"), textoLineas.join("\n") + "\n", "utf8");
else fs.rmSync(path.join(dir, "transcripcion.txt"), { force: true });

// ---------------------------------------------------------------- 6. Cuadros y ritmo (cortes de plano)
let ritmo = null;
const hojas = [];
if (baja) {
  const fuentes = WINDOWS
    ? [path.join(process.env.WINDIR || "C:\\Windows", "Fonts", "arialbd.ttf")]
    : ["/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/Library/Fonts/Arial Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"];
  const fuente = fuentes.find((f) => fs.existsSync(f));
  if (fuente) fs.copyFileSync(fuente, path.join(dir, "fuente.ttf"));
  const ancho = orientacion === "vertical" ? 180 : 320;
  // La marca de tiempo se dibuja antes de muestrear: asi cada cuadro lleva su propio tiempo (clipero.ps1, vistazo).
  const marca = fuente ? `,drawtext=fontfile=fuente.ttf:text='%{pts\\:hms}':x=4:y=4:fontsize=${ancho > 200 ? 20 : 16}:fontcolor=white:box=1:boxcolor=black@0.6` : "";
  const g = ffmpeg(["-y", "-t", "8", "-i", baja, "-an", "-vf", `scale=${ancho}:-2${marca},fps=2,tile=4x4`, "-frames:v", "1", "-q:v", "4", "cuadros/gancho.jpg"], dir);
  if (g.status === 0 && fs.existsSync(path.join(cuadros, "gancho.jpg"))) hojas.push("cuadros/gancho.jpg");
  else avisos.push("No salio la hoja del gancho: " + ultimas(g.stderr, 2));
  const cada = Math.max(1, Math.ceil(analizado / 60));
  const v = ffmpeg(["-y", "-i", baja, "-an", "-vf", `scale=${ancho}:-2${marca},fps=1/${cada},tile=6x5`, "-fps_mode", "vfr", "-q:v", "4", "cuadros/video-%02d.jpg"], dir);
  if (v.status !== 0) avisos.push("No salieron las hojas del video: " + ultimas(v.stderr, 2));
  for (const f of fs.readdirSync(cuadros).filter((f) => /^video-\d+\.jpg$/.test(f)).sort()) hojas.push("cuadros/" + f);

  // Cortes de plano (cambios de escena). Es aproximado: las animaciones y los textos que entran tambien cuentan.
  const c = ffmpeg(["-y", "-i", baja, "-an", "-vf", "scale=160:-2,select='gt(scene,0.3)',metadata=print:file=cortes.txt", "-f", "null", "-"], dir);
  const archivoCortes = path.join(dir, "cortes.txt");
  if (c.status === 0 && fs.existsSync(archivoCortes)) {
    const tiempos = [...fs.readFileSync(archivoCortes, "utf8").matchAll(/pts_time:([\d.]+)/g)].map((m) => Number(m[1]));
    ritmo = {
      cortes: tiempos.length,
      cortes_por_minuto: redondo(tiempos.length / (analizado / 60), 1),
      plano_medio_s: redondo(analizado / (tiempos.length + 1), 1),
      cortes_en_gancho: tiempos.filter((t) => t < 8).length,
      primeros_cortes_s: tiempos.slice(0, 20).map((t) => redondo(t, 1)),
      nota: "Aproximado: cuenta cambios fuertes de imagen (umbral 0,3); animaciones y textos que entran tambien suman.",
    };
  } else avisos.push("No se pudo medir el ritmo: " + ultimas(c.stderr, 2));
  for (const f of ["cortes.txt", "fuente.ttf", baja]) fs.rmSync(path.join(dir, f), { force: true });
}

// ---------------------------------------------------------------- 7. referencia.json
const vistasPorSuscriptor = vistas != null && suscriptores ? redondo(vistas / suscriptores, 1) : null;
const referencia = {
  url,
  plataforma,
  id: idVideo,
  titulo: info.title || null,
  canal: info.channel || info.uploader || null,
  canal_url: info.channel_url || info.uploader_url || null,
  suscriptores,
  publicado: publicado ? publicado.toISOString().slice(0, 10) : null,
  dias_publicado: dias ? Math.round(dias) : null,
  vistas,
  likes: info.like_count ?? null,
  comentarios: info.comment_count ?? null,
  vistas_por_suscriptor: vistasPorSuscriptor,
  vistas_por_dia: vistas != null && dias ? Math.round(vistas / dias) : null,
  criterio_replicable: {
    regla: "Mas de 10.000 vistas en un canal de menos de 10.000 suscriptores (criterio de Felipe, 2026-12-06)",
    cumple: vistas != null && suscriptores != null ? vistas > 10000 && suscriptores < 10000 : null,
  },
  duracion_s: duracion,
  orientacion,
  resolucion: ancho0 && alto0 ? `${ancho0}x${alto0}` : null,
  idioma: idioma || null,
  descripcion: info.description ? String(info.description).slice(0, 2000) : null,
  etiquetas: info.tags || [],
  capitulos: (info.chapters || []).map((c) => ({ titulo: c.title, inicio: hms(c.start_time) })),
  canal_contexto: datosCanal,
  transcripcion: {
    origen: origenTexto || "ninguno",
    archivo: textoLineas.length ? "transcripcion.txt" : null,
    palabras: nPalabras,
    palabras_por_minuto: nPalabras ? Math.round(nPalabras / (analizado / 60)) : null,
    gancho_8s: ganchoTexto || null,
  },
  ritmo,
  analizado_s: Math.round(analizado),
  archivos: {
    miniatura: fs.existsSync(path.join(dir, "miniatura.jpg")) ? "miniatura.jpg" : null,
    cuadros: hojas,
  },
  avisos,
  analizado_el: new Date().toISOString(),
};
fs.writeFileSync(path.join(dir, "referencia.json"), JSON.stringify(referencia, null, 2) + "\n", "utf8");

// ---------------------------------------------------------------- 8. Resumen para el orquestador
const tipo = orientacion === "vertical" && (duracion || 0) <= 180 ? "Short vertical" : `Video ${orientacion}`;
const cumple = referencia.criterio_replicable.cumple;
console.log(`Referencia: ${rel(dir)}`);
console.log(`  «${referencia.titulo}» de ${referencia.canal} (${num(suscriptores)} suscriptores)`);
console.log(
  `  ${num(vistas)} vistas en ${referencia.dias_publicado ?? "?"} dias` +
  (vistasPorSuscriptor != null ? `, ${String(vistasPorSuscriptor).replace(".", ",")} por suscriptor` : "") +
  (datosCanal?.veces_la_mediana != null ? `, ${String(datosCanal.veces_la_mediana).replace(".", ",")} veces la mediana del canal (${num(datosCanal.mediana_vistas)})` : "") +
  (cumple == null ? "" : cumple ? " -> cumple el criterio (+10.000 vistas, canal de -10.000)" : " -> no cumple el criterio (+10.000 vistas, canal de -10.000)")
);
console.log(`  ${tipo} de ${duracion ? hms(duracion) : "?"}, idioma ${idioma || "?"}; transcripcion: ${referencia.transcripcion.origen}` +
  (nPalabras ? ` (${nPalabras} palabras, ${referencia.transcripcion.palabras_por_minuto} por minuto)` : ""));
if (ritmo) console.log(`  Ritmo: ${ritmo.cortes} cortes, ${String(ritmo.cortes_por_minuto).replace(".", ",")} por minuto (un plano cada ${String(ritmo.plano_medio_s).replace(".", ",")} s); ${ritmo.cortes_en_gancho} en los primeros 8 s`);
console.log(`  Cuadros: ${hojas.length ? hojas.join(", ") : "ninguno"}${referencia.archivos.miniatura ? "; miniatura.jpg" : ""}`);
for (const a of avisos) console.log("  Aviso: " + a);
