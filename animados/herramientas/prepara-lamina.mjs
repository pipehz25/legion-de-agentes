// prepara-lamina.mjs - Prepara los datos de la plantilla "lamina" antes de armarla (montaje.mjs lo llama
// solo, como prepara-minimapa.mjs: plantillas que tienen un herramientas/prepara-<plantilla>.mjs).
//
// 1. Imagen propia del video: "img": "ilustraciones/c1-03.jpg" es relativa a la carpeta del video
//    (animados/propios/<id>/). Se copia a assets/laminas/ del proyecto que se esta armando (la carpeta del
//    video o, en un video largo por escenas, la del capitulo: <video>/largo/capitulos/<cap>/) y la
//    plantilla recibe "lamina_src". Con "foto" (Commons), montaje.mjs ya dejo "foto_src" y aqui solo se
//    copia a "lamina_src".
// 2. Fundido entre laminas: datos._laminas trae, de TODAS las laminas del guion que se arma, su imagen y su
//    movimiento ({ "<id>": { src, mov, foco } }). La plantilla busca en los tiempos cual escena va antes y,
//    si es otra lamina, funde desde ella (y si no dice "mov", alterna segun su puesto entre las laminas).
//
// montaje.mjs se corre siempre como `node montaje.mjs <carpeta>`: la carpeta del proyecto sale de ahi
// (asi montaje.mjs no cambia y las firmas de los capitulos que no usan laminas siguen iguales).
//
// Tambien exporta lo que usan une-escenas.mjs y largo-escenas.mjs para revisar las laminas antes de
// producir (revisaLamina) y para la firma de cada capitulo (imagenesLocales).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CACHE_IMAGENES = path.resolve(AQUI, "..", ".imagenes-cache");

export const MOVIMIENTOS = ["acerca", "aleja", "izquierda", "derecha", "sube", "baja"];
export const EFECTOS = ["lluvia", "polvo", "vela", "niebla"];
const EXT_IMAGEN = /\.(jpe?g|png|webp)$/i;
const EXT_FOTO = /\.(jpe?g|png|gif|tiff?|webp)$/i;

// La carpeta del video a partir de la del proyecto: <video>/largo/capitulos/<cap> (y
// <video>/largo/cuadro-miniatura) -> <video>; si no, la misma carpeta.
export function carpetaDelVideo(proyecto) {
  const partes = path.resolve(proyecto).split(path.sep);
  const i = partes.lastIndexOf("largo");
  return i > 0 && i < partes.length - 1 ? partes.slice(0, i).join(path.sep) : path.resolve(proyecto);
}

// "ilustraciones/c1-03.jpg" -> ruta absoluta dentro de la carpeta del video (o null si la ruta es rara).
function rutaLocal(carpetaVideo, img) {
  const limpia = String(img || "").replace(/\\/g, "/").trim();
  if (!limpia || limpia.startsWith("/") || /^[a-z]:/i.test(limpia) || limpia.split("/").includes("..")) return null;
  return path.join(carpetaVideo, ...limpia.split("/").filter(Boolean));
}

const efectosDe = (d) => (Array.isArray(d.efecto) ? d.efecto : d.efecto ? [d.efecto] : []);
const textoDe = (v) => (typeof v === "string" ? v : v && typeof v === "object" ? v.texto : "");

// Errores de los datos de una lamina (lista vacia si esta bien). Con carpetaVideo, revisa tambien que la
// imagen propia exista.
export function revisaLamina(datos, carpetaVideo = null) {
  const d = datos || {};
  const errores = [];
  const tieneImg = typeof d.img === "string" && d.img.trim();
  const tieneFoto = typeof d.foto === "string" && d.foto.trim();
  if (!tieneImg && !tieneFoto) errores.push('necesita "img" (imagen propia del video, p. ej. "ilustraciones/c1-03.jpg") o "foto" (archivo de Commons)');
  if (tieneImg && tieneFoto) errores.push('lleva "img" y "foto" a la vez: una sola imagen por lamina');
  if (tieneImg) {
    if (!EXT_IMAGEN.test(d.img)) errores.push(`"img" tiene que ser .jpg, .png o .webp (llego "${d.img}")`);
    const ruta = carpetaVideo ? rutaLocal(carpetaVideo, d.img) : null;
    if (carpetaVideo && !ruta) errores.push(`"img" tiene que ser una ruta dentro de la carpeta del video, sin ".." (llego "${d.img}")`);
    else if (ruta && !fs.existsSync(ruta)) errores.push(`no encuentro la imagen "${d.img}" en ${carpetaVideo}`);
  }
  if (tieneFoto && !EXT_FOTO.test(d.foto)) errores.push(`"foto" tiene que ser un archivo de imagen de Commons ("File:....jpg"; llego "${d.foto}")`);
  if (d.mov !== undefined && !MOVIMIENTOS.includes(d.mov)) errores.push(`"mov" es uno de ${MOVIMIENTOS.join(", ")} (llego "${d.mov}")`);
  for (const e of efectosDe(d)) if (!EFECTOS.includes(e)) errores.push(`"efecto" es uno de ${EFECTOS.join(", ")} (llego "${e}")`);
  if (d.foco !== undefined && !(Array.isArray(d.foco) && d.foco.length === 2 && d.foco.every((v) => Number.isFinite(Number(v)) && v >= 0 && v <= 1))) {
    errores.push('"foco" es [x, y], cada uno de 0 a 1 (p. ej. [0.5, 0.3])');
  }
  if (d.cita !== undefined) {
    if (!d.cita || typeof d.cita !== "object" || !String(d.cita.texto || "").trim()) errores.push('"cita" necesita { "texto", "autor", "fuente" }');
    else {
      if (String(d.cita.texto).length > 170) errores.push(`la cita pasa de 170 letras (${String(d.cita.texto).length}): acortala o usa la plantilla cita`);
      if (d.cita.lado !== undefined && !["abajo", "izquierda", "derecha"].includes(d.cita.lado)) errores.push(`cita.lado es "abajo", "izquierda" o "derecha" (llego "${d.cita.lado}")`);
    }
  }
  if (d.refran !== undefined) {
    const t = String(textoDe(d.refran) || "").trim();
    if (!t) errores.push('"refran" es un texto o { "texto", "fuente" }');
    else if (t.length > 110) errores.push(`el refran pasa de 110 letras (${t.length})`);
  }
  if (d.cita && d.refran) errores.push('"cita" y "refran" no van en la misma lamina (se tapan): parte la escena con un corte');
  if (d.rotulo !== undefined && (typeof d.rotulo !== "string" || d.rotulo.length > 40)) errores.push('"rotulo" es un texto de 40 letras o menos ("Ley 3 · Sonríe")');
  if (d.vela !== undefined && !(d.vela && typeof d.vela === "object")) errores.push('"vela" es { "x", "y", "radio" } (de 0 a 1)');
  return errores;
}

// Imagenes propias (img) que piden las laminas de un conjunto de escenas: [rutaRelativa, ...] sin repetir.
export function imagenesLocales(escenas) {
  const lista = [];
  for (const e of Object.values(escenas || {})) {
    if (e && e.plantilla === "lamina" && e.datos && typeof e.datos.img === "string" && e.datos.img.trim()) lista.push(e.datos.img.replace(/\\/g, "/").trim());
  }
  return [...new Set(lista)].sort();
}

// Ruta (relativa al proyecto) de una foto de Commons ya bajada, como la deja montaje.mjs (assets/fotos/).
let fichas = null;
function srcDeFoto(nombre) {
  if (!fichas) {
    fichas = fs.existsSync(CACHE_IMAGENES)
      ? fs
          .readdirSync(CACHE_IMAGENES)
          .filter((n) => n.endsWith(".json"))
          .map((n) => {
            try {
              return JSON.parse(fs.readFileSync(path.join(CACHE_IMAGENES, n), "utf8"));
            } catch {
              return null;
            }
          })
          .filter(Boolean)
      : [];
  }
  const limpio = (s) => String(s).replace(/^(File|Archivo):/i, "").replace(/_/g, " ").trim().toLowerCase();
  const f = fichas.find((x) => limpio(x.titulo) === limpio(nombre));
  return f && f.archivo && !f.no_libre ? "assets/fotos/" + f.archivo : null;
}

// Copia la imagen propia al proyecto (si cambio) y devuelve su ruta relativa dentro de el.
function copiaLocal(proyecto, img) {
  const video = carpetaDelVideo(proyecto);
  // Primero en el mismo proyecto (un Short armado en la carpeta del video); si no, en la del video.
  const origen = [rutaLocal(proyecto, img), rutaLocal(video, img)].find((r) => r && fs.existsSync(r));
  if (!origen) throw new Error(`lamina: no encuentro la imagen "${img}" en ${video}`);
  const partes = String(img).replace(/\\/g, "/").split("/").filter(Boolean);
  const destino = path.join(proyecto, "assets", "laminas", ...partes);
  if (path.resolve(origen) !== path.resolve(destino)) {
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    const a = fs.statSync(origen);
    if (!fs.existsSync(destino) || fs.statSync(destino).size !== a.size || fs.statSync(destino).mtimeMs < a.mtimeMs) fs.copyFileSync(origen, destino);
  }
  return ["assets", "laminas", ...partes].join("/");
}

export function prepara(datos, contexto = {}) {
  const errores = revisaLamina(datos);
  if (errores.length) throw new Error("lamina: " + errores.join("; "));
  const proyecto = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
  const salida = { ...datos };
  if (datos.img) salida.lamina_src = copiaLocal(proyecto, datos.img);
  else {
    if (!datos.foto_src) throw new Error(`lamina: la foto "${datos.foto}" no llego preparada (tiene que estar en animados/.imagenes-cache/).`);
    salida.lamina_src = datos.foto_src;
  }
  // Todas las laminas del guion que se arma, para el fundido y la alternancia del movimiento.
  const laminas = {};
  for (const [id, e] of Object.entries((contexto.guion && contexto.guion.escenas) || {})) {
    if (!e || e.plantilla !== "lamina" || !e.datos) continue;
    let src = null;
    try {
      src = e.datos.img ? copiaLocal(proyecto, e.datos.img) : e.datos.foto ? srcDeFoto(e.datos.foto) : null;
    } catch {
      src = null;
    }
    laminas[id] = { src, ...(e.datos.mov ? { mov: e.datos.mov } : {}), ...(Array.isArray(e.datos.foco) ? { foco: e.datos.foco } : {}) };
  }
  salida._laminas = laminas;
  return salida;
}
