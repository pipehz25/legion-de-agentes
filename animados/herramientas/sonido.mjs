// sonido.mjs - Musica y efectos de sonido automaticos para los videos del Narrador.
//
// La biblioteca (animados/sonidos/: catalogo.json, efectos/*.mp3, musica/*.mp3) se genera UNA vez con
// ElevenLabs y se versiona, asi que todas las PCs la usan sin gastar. Cada video toma de ahi una musica
// y sus efectos y sale mezclado: voz, musica por debajo y un efecto en cada cambio de escena y en cada
// palabra que el guion marque, todo nivelado a -14 LUFS (lo que usa YouTube).
//
//   node animados/herramientas/sonido.mjs --saldo                         caracteres del mes (no gasta)
//   node animados/herramientas/sonido.mjs --catalogo                      efectos y musicas que hay
//   node animados/herramientas/sonido.mjs --biblioteca [ids] [--tope N]   genera lo que falte (gasta)
//   node animados/herramientas/sonido.mjs <carpeta-del-video> [--mp4 <ruta>]   mezcla un video ya hecho
//
// producir.mjs (Shorts y verticales) y largo-escenas.mjs (largos por escenas) lo llaman solos despues del
// render, en todo video del Narrador (entrega "narrador") que no diga "sonido": false. La mezcla parte
// siempre de la voz limpia (assets/narracion.wav o largo/voz-union.wav), asi que correrla dos veces da lo
// mismo. Sin biblioteca en la PC (no se ha hecho git pull), el video sale solo con voz y lo avisa.
//
// En el guion (todo opcional):
//   "sonido": {
//     "musica": "historia-intriga",     una del catalogo, o false para ninguna (sin esto: por formato y tema)
//     "musica_db": -12,                 cuanto mas baja que la voz (Shorts -12, largos -16 por defecto)
//     "transiciones": true,             un barrido en cada cambio de escena
//     "golpe_inicial": true,            un golpe en el cuadro 0
//     "efectos_db": 0,                  sube o baja todos los efectos
//     "efectos": [
//       { "palabra": "cañonazo", "efecto": "explosion" },        en esa palabra (la primera vez que se dice)
//       { "palabra": "rieron", "frase": "f4", "efecto": "risas" }, en esa palabra de esa frase
//       { "palabra": "oro", "vez": 2, "efecto": "monedas" },      la segunda vez que se dice
//       { "en": 12.5, "efecto": "ding", "db": -10 }               en ese segundo de la narracion
//     ]
//   }
//   "sonido": false                     el video sale solo con voz
//
// La clave de ElevenLabs es la misma de voz.mjs (ELEVENLABS_API_KEY o %USERPROFILE%\.legion\elevenlabs\
// clave.txt) y nunca se imprime. Necesita los permisos de efectos de sonido y de musica.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ff, filtroVolumen, FFMPEG } from "./largo.mjs";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const ANIMADOS = path.resolve(AQUI, "..");
const RAIZ = path.resolve(ANIMADOS, "..");
export const SONIDOS = path.join(ANIMADOS, "sonidos");
const CATALOGO = path.join(SONIDOS, "catalogo.json");
const MEDIDAS = path.join(SONIDOS, "medidas.json");
const VOZ_LUFS = -16; // la voz se lleva aqui antes de mezclar; la mezcla final va a -14
const EL_API = "https://api.elevenlabs.io/v1";
const EL_ARCHIVO_CLAVE = path.join(os.homedir(), ".legion", "elevenlabs", "clave.txt");

const rel = (p) => path.relative(RAIZ, p).replace(/\\/g, "/");
const r3 = (n) => Math.round(n * 1000) / 1000;
const leeJson = (ruta, porDefecto) => (fs.existsSync(ruta) ? JSON.parse(fs.readFileSync(ruta, "utf8")) : porDefecto);
const escribeJson = (ruta, datos) => fs.writeFileSync(ruta, JSON.stringify(datos, null, 2) + "\n", "utf8");

export function leeCatalogo() {
  return leeJson(CATALOGO, { efectos: [], musica: [], musica_por_defecto: {} });
}
const leeMedidas = () => leeJson(MEDIDAS, { musica: {}, efectos: {} });
export const archivoEfecto = (id) => path.join(SONIDOS, "efectos", `${id}.mp3`);
export const archivoMusica = (id) => path.join(SONIDOS, "musica", `${id}.mp3`);

// ---------- ffmpeg ----------
const FFPROBE = FFMPEG.replace(/ffmpeg(\.exe)?$/i, (m, ext) => "ffprobe" + (ext || ""));
export function duracionDe(archivo) {
  const r = spawnSync(FFPROBE, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", archivo], { encoding: "utf8" });
  const d = parseFloat(String(r.stdout).trim());
  if (!Number.isFinite(d) || d <= 0) throw new Error(`No pude leer la duracion de ${rel(archivo)}`);
  return d;
}
export function lufsDe(archivo) {
  const r = spawnSync(FFMPEG, ["-hide_banner", "-nostats", "-i", archivo, "-vn", "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const m = ((r.stderr || "").match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop();
  const v = m ? parseFloat(m.replace(/[^\d.-]/g, "")) : NaN;
  return Number.isFinite(v) && v > -70 ? v : null;
}
function picoDe(archivo) {
  const r = spawnSync(FFMPEG, ["-hide_banner", "-nostats", "-i", archivo, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
  const m = (r.stderr || "").match(/max_volume:\s*(-?[\d.]+) dB/);
  return m ? parseFloat(m[1]) : null;
}

// ---------- Que lleva cada video ----------
// Todo video del Narrador lleva sonido salvo que el guion diga "sonido": false; uno del Animador (videos
// de venta), solo si el guion trae "sonido".
export function sonidoActivo(guion, entrega) {
  if (guion.sonido === false) return false;
  return entrega === "narrador" || (guion.sonido && typeof guion.sonido === "object");
}

const opcionesDe = (guion) => (guion.sonido && typeof guion.sonido === "object" ? guion.sonido : {});

export function musicaPara(guion, catalogo = leeCatalogo()) {
  const s = opcionesDe(guion);
  if (s.musica === false) return null;
  const ids = new Set((catalogo.musica || []).map((m) => m.id));
  if (typeof s.musica === "string") {
    if (!ids.has(s.musica)) throw new Error(`"sonido.musica": "${s.musica}" no esta en animados/sonidos/catalogo.json (hay: ${[...ids].join(", ")}).`);
    return s.musica;
  }
  const pd = catalogo.musica_por_defecto || {};
  const tema = guion.estilo && guion.estilo.tema;
  const elegida = (pd.formato || {})[guion.formato] || (pd.tema || {})[tema] || pd.otro;
  return elegida && ids.has(elegida) ? elegida : null;
}

// Palabras comparables: sin tildes, sin signos, en minusculas.
const norma = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// Segundo (de la narracion) en que se dice una palabra o expresion. null si no se dice.
export function segundoDePalabra(tv, palabra, frase = null, vez = 1) {
  const buscadas = norma(palabra).split(" ").filter(Boolean);
  if (!buscadas.length) return null;
  const igual = (dicha, buscada) => dicha === buscada || (buscada.length >= 5 && dicha.startsWith(buscada));
  let encontradas = 0;
  for (const f of tv.frases || []) {
    if (frase && f.id !== frase) continue;
    const ps = (f.palabras || []).map((p) => ({ ...p, n: norma(p.texto) })).filter((p) => p.n);
    for (let i = 0; i + buscadas.length <= ps.length; i++) {
      if (buscadas.every((b, j) => igual(ps[i + j].n, b))) {
        encontradas++;
        if (encontradas >= vez) return ps[i].inicio;
      }
    }
  }
  return null;
}

// Los momentos de un Short (o vertical): un barrido en cada cambio de escena.
export function momentosShort(tv) {
  return (tv.escenas || []).slice(1).map((e) => ({ t: e.inicio - 0.08, efecto: "transicion", auto: true }));
}

// Lista final de efectos, en el tiempo de la narracion: golpe inicial + momentos automaticos (cambios de
// escena, capitulos) + los del guion. Los automaticos ceden ante los del guion y no se amontonan.
export function cuesDe({ guion, tv, momentos = [], avisos = [] }) {
  const s = opcionesDe(guion);
  const catalogo = leeCatalogo();
  const dbDe = new Map((catalogo.efectos || []).map((e) => [e.id, e.db]));
  const extra = Number(s.efectos_db) || 0;
  const manuales = [];
  for (const [i, e] of (Array.isArray(s.efectos) ? s.efectos : []).entries()) {
    if (!e || !dbDe.has(e.efecto)) {
      avisos.push(`sonido.efectos[${i}]: el efecto "${e && e.efecto}" no esta en el catalogo (se omite)`);
      continue;
    }
    let t = null;
    if (Number.isFinite(Number(e.en)) && e.en !== null && e.en !== "") t = Number(e.en);
    else if (e.palabra) {
      const dicha = segundoDePalabra(tv, e.palabra, e.frase || null, Math.max(1, Number(e.vez) || 1));
      if (dicha === null) {
        avisos.push(`sonido.efectos[${i}]: "${e.palabra}"${e.frase ? ` en ${e.frase}` : ""} no se dice en la narracion (se omite)`);
        continue;
      }
      t = dicha - 0.06; // en su palabra o un instante antes
    } else {
      avisos.push(`sonido.efectos[${i}]: le falta "palabra" o "en" (se omite)`);
      continue;
    }
    manuales.push({ t: Math.max(0, t), efecto: e.efecto, db: (Number.isFinite(Number(e.db)) ? Number(e.db) : dbDe.get(e.efecto)) + extra });
  }
  const autos = [];
  if (s.golpe_inicial !== false && dbDe.has("golpe")) autos.push({ t: 0, efecto: "golpe", auto: true });
  if (s.transiciones !== false) autos.push(...momentos.filter((m) => dbDe.has(m.efecto)));
  const lejos = (t, lista, margen) => lista.every((c) => Math.abs(c.t - t) >= margen);
  const elegidos = [...manuales];
  for (const a of autos.sort((x, y) => x.t - y.t)) {
    if (lejos(a.t, manuales, 0.8) && lejos(a.t, elegidos, 0.6)) elegidos.push({ t: Math.max(0, a.t), efecto: a.efecto, db: dbDe.get(a.efecto) + extra, auto: true });
  }
  return elegidos.sort((x, y) => x.t - y.t).map((c) => ({ ...c, t: r3(c.t) }));
}

// Numero estable a partir de un texto (para que cada video arranque la musica en otro punto, siempre igual).
function semillaDe(texto) {
  let h = 2166136261;
  for (const ch of String(texto)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}

// ---------- La mezcla ----------
// Reemplaza el audio de `mp4` por voz + musica + efectos, nivelado a -14 LUFS. El video no se recodifica.
// `voz` es la narracion limpia alineada con el video (empieza en el segundo 0 del MP4).
export function mezclaSonido({ mp4, voz, cues = [], musica = null, nivelMusica = -12, semilla = "", trabajo = null, avisos = [] }) {
  if (!fs.existsSync(mp4)) throw new Error(`No existe ${rel(mp4)}`);
  if (!fs.existsSync(voz)) throw new Error(`No existe la voz ${rel(voz)}`);
  const dur = duracionDe(mp4);
  const D = dur.toFixed(3);
  const medidas = leeMedidas();
  const fmt = "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo";
  const entradas = ["-i", voz];
  const filtros = [];
  const capas = ["[voz]"];
  let n = 1;

  const lufsVoz = lufsDe(voz);
  const gVoz = lufsVoz === null ? 0 : Math.max(-20, Math.min(20, VOZ_LUFS - lufsVoz));
  filtros.push(`[0:a]${fmt},volume=${gVoz.toFixed(2)}dB,apad=whole_dur=${D},atrim=end=${D}[voz]`);

  // Musica: una sola pieza, mas baja que la voz. Si es mas larga que el video arranca en un punto que
  // depende del video; si es mas corta, se encadena consigo misma con un fundido de 3 s.
  let musicaUsada = null;
  if (musica) {
    const arch = archivoMusica(musica);
    if (!fs.existsSync(arch)) avisos.push(`sonido: falta ${rel(arch)} (corre sonido.mjs --biblioteca o git pull); el video va sin musica`);
    else {
      const med = (medidas.musica || {})[musica] || {};
      const lufs = Number.isFinite(med.lufs) ? med.lufs : lufsDe(arch) ?? -16;
      const largo = Number.isFinite(med.duracion) ? med.duracion : duracionDe(arch);
      const g = (VOZ_LUFS + nivelMusica - lufs).toFixed(2);
      const fades = `afade=t=in:d=0.6,afade=t=out:st=${Math.max(0, dur - 2.5).toFixed(3)}:d=2.5`;
      if (largo >= dur + 1) {
        const holgura = Math.max(0, largo - dur - 1);
        const ini = holgura > 0 ? (semillaDe(semilla) % Math.floor(holgura * 10)) / 10 : 0;
        entradas.push("-ss", ini.toFixed(1), "-i", arch);
        filtros.push(`[${n}:a]${fmt},atrim=end=${D},asetpts=PTS-STARTPTS,volume=${g}dB,${fades}[mus]`);
        n++;
      } else {
        const xf = Math.min(3, largo / 4);
        const copias = Math.max(2, Math.ceil((dur - xf) / (largo - xf)));
        for (let i = 0; i < copias; i++) {
          entradas.push("-i", arch);
          filtros.push(`[${n + i}:a]${fmt}[m${i}]`);
        }
        let previa = "[m0]";
        for (let i = 1; i < copias; i++) {
          const sale = i === copias - 1 ? "[mcad]" : `[x${i}]`;
          filtros.push(`${previa}[m${i}]acrossfade=d=${xf.toFixed(2)}:c1=tri:c2=tri${sale}`);
          previa = sale;
        }
        filtros.push(`[mcad]atrim=end=${D},asetpts=PTS-STARTPTS,volume=${g}dB,${fades}[mus]`);
        n += copias;
      }
      capas.push("[mus]");
      musicaUsada = musica;
    }
  }

  // Efectos: un archivo por efecto distinto, repartido con asplit y corrido a su segundo.
  const validos = cues.filter((c) => c.t >= 0 && c.t < dur - 0.15);
  const faltan = [...new Set(validos.map((c) => c.efecto).filter((id) => !fs.existsSync(archivoEfecto(id))))];
  if (faltan.length) avisos.push(`sonido: faltan los efectos ${faltan.join(", ")} (corre sonido.mjs --biblioteca o git pull); van sin ellos`);
  const porEfecto = new Map();
  for (const c of validos) if (!faltan.includes(c.efecto)) (porEfecto.get(c.efecto) || porEfecto.set(c.efecto, []).get(c.efecto)).push(c);
  let k = 0;
  let puestos = 0;
  for (const [id, lista] of porEfecto) {
    entradas.push("-i", archivoEfecto(id));
    const salidas = lista.map((_, j) => `[e${k}_${j}]`).join("");
    filtros.push(`[${n}:a]${fmt}${lista.length > 1 ? `,asplit=${lista.length}` : ""}${salidas}`);
    lista.forEach((c, j) => {
      filtros.push(`[e${k}_${j}]volume=${Number(c.db).toFixed(2)}dB,adelay=delays=${Math.round(c.t * 1000)}:all=1[d${k}_${j}]`);
      capas.push(`[d${k}_${j}]`);
      puestos++;
    });
    n++;
    k++;
  }

  if (capas.length === 1) {
    avisos.push("sonido: sin musica ni efectos; solo se nivela la voz");
    filtros.push("[voz]anull[mez]");
  } else filtros.push(`${capas.join("")}amix=inputs=${capas.length}:normalize=0:duration=first:dropout_transition=0[mez]`);

  const propio = !trabajo;
  const dir = trabajo || fs.mkdtempSync(path.join(os.tmpdir(), "sonido-"));
  const wav = path.join(dir, "sonido-mezcla.wav");
  const tmp = mp4 + ".sonido.mp4";
  try {
    ff([...entradas, "-filter_complex", filtros.join(";"), "-map", "[mez]", "-c:a", "pcm_f32le", "-ar", "48000", wav]);
    const af = filtroVolumen(wav);
    ff(["-i", mp4, "-i", wav, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-t", D, "-movflags", "+faststart", tmp]);
    fs.renameSync(tmp, mp4);
  } finally {
    fs.rmSync(wav, { force: true });
    fs.rmSync(tmp, { force: true });
    if (propio) fs.rmSync(dir, { recursive: true, force: true });
  }
  return { musica: musicaUsada, efectos: puestos, lufs: lufsDe(mp4) };
}

// Un Short o vertical ya producido: su narracion, sus escenas y el guion.
export function sonidoDeShort({ carpeta, guion, mp4, avisos = [] }) {
  const tv = leeJson(path.join(carpeta, "tiempos.json"), null);
  if (!tv) throw new Error(`Falta ${rel(path.join(carpeta, "tiempos.json"))}: produce el video primero.`);
  const voz = path.resolve(carpeta, tv.audio || "assets/narracion.wav");
  const s = opcionesDe(guion);
  const cues = cuesDe({ guion, tv, momentos: momentosShort(tv), avisos });
  return mezclaSonido({ mp4, voz, cues, musica: musicaPara(guion), nivelMusica: Number.isFinite(Number(s.musica_db)) && s.musica_db !== null ? Number(s.musica_db) : -12, semilla: path.basename(carpeta), avisos });
}

// ---------- ElevenLabs (solo para hacer la biblioteca) ----------
function claveElevenlabs() {
  const clave = (process.env.ELEVENLABS_API_KEY || (fs.existsSync(EL_ARCHIVO_CLAVE) ? fs.readFileSync(EL_ARCHIVO_CLAVE, "utf8") : "")).trim();
  if (!clave || /[\x00-\x1f\x7f]/.test(clave) || clave.length < 20) {
    throw new Error("Falta la clave de ElevenLabs (o no es valida). Guardala con: powershell -NoProfile -ExecutionPolicy Bypass -File animados\\herramientas\\guardar-clave-elevenlabs.ps1  (no la pegues en el chat).");
  }
  return clave;
}
async function elevenlabs(ruta, opciones = {}) {
  const r = await fetch(EL_API + ruta, { ...opciones, headers: { "xi-api-key": claveElevenlabs(), ...(opciones.headers || {}) } });
  if (!r.ok) {
    let detalle = "";
    try {
      detalle = JSON.stringify((await r.json()).detail || "");
    } catch {}
    const pista = /payment/i.test(detalle)
      ? " (la suscripcion de ElevenLabs tiene un pago pendiente: hay que pagar la ultima factura en elevenlabs.io > Subscription)"
      : r.status === 401
        ? " (si la clave tiene permisos limitados, dale los de efectos de sonido y de musica en ElevenLabs)"
        : "";
    throw new Error(`ElevenLabs respondio ${r.status} en ${ruta.split("?")[0]}: ${detalle.slice(0, 300)}${pista}`);
  }
  return r;
}
async function saldo() {
  const s = await (await elevenlabs("/user/subscription")).json();
  return { plan: s.tier, usados: s.character_count, limite: s.character_limit, quedan: s.character_limit - s.character_count, renueva: s.next_character_count_reset_unix ? new Date(s.next_character_count_reset_unix * 1000).toISOString().slice(0, 10) : null };
}

// Cuanto cuesta, aproximado: efectos 40 creditos por segundo; musica ~350 por 76 s (medido el 2026-11-24).
const costoEfecto = (e) => Math.ceil(Number(e.segundos || 1) * 40);
const costoMusica = (m) => Math.ceil(Number(m.segundos || 60) * 4.7);

async function hazBiblioteca(pedidos, tope) {
  const catalogo = leeCatalogo();
  const quiere = (id) => !pedidos.length || pedidos.includes(id);
  const efectos = (catalogo.efectos || []).filter((e) => quiere(e.id) && !fs.existsSync(archivoEfecto(e.id)));
  const musicas = (catalogo.musica || []).filter((m) => quiere(m.id) && !fs.existsSync(archivoMusica(m.id)));
  const desconocidos = pedidos.filter((id) => ![...(catalogo.efectos || []), ...(catalogo.musica || [])].some((x) => x.id === id));
  if (desconocidos.length) throw new Error(`No estan en el catalogo: ${desconocidos.join(", ")}`);
  const estimado = efectos.reduce((s, e) => s + costoEfecto(e), 0) + musicas.reduce((s, m) => s + costoMusica(m), 0);
  if (!efectos.length && !musicas.length) {
    console.log("La biblioteca esta completa: no hay nada que generar.");
    return;
  }
  const antes = await saldo();
  console.log(`Por generar: ${efectos.length} efecto(s) y ${musicas.length} musica(s), unos ${estimado} caracteres. La cuenta lleva ${antes.usados} de ${antes.limite} (quedan ${antes.quedan}).`);
  if (estimado > tope) throw new Error(`Eso pasa el tope de ${tope} caracteres. Pide menos ids o sube --tope.`);
  if (estimado > antes.quedan) throw new Error("No alcanzan los caracteres que le quedan a la cuenta este mes.");
  fs.mkdirSync(path.join(SONIDOS, "efectos"), { recursive: true });
  fs.mkdirSync(path.join(SONIDOS, "musica"), { recursive: true });
  const medidas = leeMedidas();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sonido-bib-"));
  let gastado = 0;
  try {
    for (const e of efectos) {
      const r = await elevenlabs("/sound-generation?output_format=mp3_44100_128", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: e.prompt, duration_seconds: Number(e.segundos), prompt_influence: 0.5, model_id: "eleven_text_to_sound_v3" }),
      });
      const costo = Number(r.headers.get("character-cost")) || costoEfecto(e);
      gastado += costo;
      const crudo = path.join(tmp, `${e.id}.mp3`);
      fs.writeFileSync(crudo, Buffer.from(await r.arrayBuffer()));
      // Que suene desde el primer instante (el efecto se pone en su palabra) y con el pico a -1 dB.
      const sinSilencio = path.join(tmp, `${e.id}-2.wav`);
      ff(["-i", crudo, "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02", sinSilencio]);
      const pico = picoDe(sinSilencio);
      const g = pico === null ? 0 : -1 - pico;
      ff(["-i", sinSilencio, "-af", `volume=${g.toFixed(2)}dB,afade=t=out:st=${Math.max(0, duracionDe(sinSilencio) - 0.08).toFixed(3)}:d=0.08`, "-c:a", "libmp3lame", "-q:a", "3", archivoEfecto(e.id)]);
      (medidas.efectos ||= {})[e.id] = { duracion: r3(duracionDe(archivoEfecto(e.id))), costo, generado: new Date().toISOString().slice(0, 10) };
      escribeJson(MEDIDAS, medidas);
      console.log(`  efecto ${e.id}: ${medidas.efectos[e.id].duracion} s, ${costo} caracteres`);
    }
    for (const m of musicas) {
      const r = await elevenlabs("/music?output_format=mp3_44100_128", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: m.prompt, music_length_ms: Math.round(Number(m.segundos) * 1000), force_instrumental: true }),
      });
      const costo = Number(r.headers.get("character-cost")) || null;
      if (costo) gastado += costo;
      fs.writeFileSync(archivoMusica(m.id), Buffer.from(await r.arrayBuffer()));
      (medidas.musica ||= {})[m.id] = { duracion: r3(duracionDe(archivoMusica(m.id))), lufs: lufsDe(archivoMusica(m.id)), ...(costo ? { costo } : {}), generado: new Date().toISOString().slice(0, 10) };
      escribeJson(MEDIDAS, medidas);
      console.log(`  musica ${m.id}: ${medidas.musica[m.id].duracion} s, ${medidas.musica[m.id].lufs} LUFS${costo ? `, ${costo} caracteres` : ""}`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
    const despues = await saldo().catch(() => null);
    if (despues) console.log(`Gasto real: ${despues.usados - antes.usados} caracteres (quedan ${despues.quedan} este mes).`);
    else if (gastado) console.log(`Gasto aproximado: ${gastado} caracteres.`);
  }
}

// ---------- Desde la consola ----------
async function principal() {
  const args = process.argv.slice(2);
  const valor = (nombre) => {
    const i = args.indexOf(nombre);
    if (i < 0) return null;
    const v = args[i + 1];
    args.splice(i, 2);
    return v;
  };
  if (args.includes("--saldo")) {
    console.log(JSON.stringify(await saldo()));
    return;
  }
  if (args.includes("--catalogo")) {
    const c = leeCatalogo();
    const hay = (a) => (fs.existsSync(a) ? "" : "  (falta generarlo)");
    console.log("Efectos:");
    for (const e of c.efectos || []) console.log(`  ${e.id.padEnd(18)} ${e.uso}${hay(archivoEfecto(e.id))}`);
    console.log("Musica:");
    for (const m of c.musica || []) console.log(`  ${m.id.padEnd(18)} ${m.uso}${hay(archivoMusica(m.id))}`);
    return;
  }
  if (args.includes("--biblioteca")) {
    const tope = Number(valor("--tope")) || 4000;
    await hazBiblioteca(args.filter((a) => !a.startsWith("--")), tope);
    return;
  }
  const mp4Pedido = valor("--mp4");
  const carpeta = args.find((a) => !a.startsWith("--"));
  if (!carpeta) {
    console.error("Uso: node animados/herramientas/sonido.mjs <carpeta-del-video> [--mp4 <ruta>] | --biblioteca [ids] [--tope N] | --catalogo | --saldo");
    process.exit(1);
  }
  const dir = path.resolve(carpeta);
  const guion = leeJson(path.join(dir, "guion.json"), null);
  if (!guion) throw new Error(`No hay guion.json en ${rel(dir)}`);
  const nombre = path.basename(dir);
  const entrega = typeof guion.entrega === "string" ? guion.entrega : dir.startsWith(path.join(ANIMADOS, "propios")) ? "narrador" : "animador";
  const mp4 = path.resolve(mp4Pedido || path.join(RAIZ, "salidas", entrega, nombre, `${nombre}.mp4`));
  const avisos = [];
  let r;
  if (guion.tipo === "largo" && guion.orientacion === "horizontal") {
    const { sonidoDeLargo } = await import("./largo-escenas.mjs");
    r = sonidoDeLargo({ carpeta: dir, guion, mp4, avisos });
  } else {
    r = sonidoDeShort({ carpeta: dir, guion, mp4, avisos });
  }
  avisos.forEach((a) => console.log("  aviso: " + a));
  console.log(`Listo: ${rel(mp4)}  (musica ${r.musica || "ninguna"}, ${r.efectos} efecto(s), ${r.lufs} LUFS)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  principal().catch((e) => {
    console.error(String(e.message || e));
    process.exit(1);
  });
}
