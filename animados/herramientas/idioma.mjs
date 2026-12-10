// idioma.mjs - Idioma de un video y textos fijos del motor en ese idioma.
//
// El idioma sale del guion ("idioma": "en") o, si el guion no lo dice, del formato que nombra
// ("formato": "real-life-heist" -> animados/contenido/formatos/real-life-heist.md, linea "idioma: en"
// de su cabecera). Sin ninguno de los dos, es espanol ("es"), y todo sale exactamente como siempre.
// Idiomas: "es" (por defecto), "en" (ingles de EE. UU.) y "pt" (portugues de Brasil). "en-US" o "en_us" cuentan como "en".
//
// Lo usan voz.mjs (whisper y la voz local), montaje.mjs (lang del html y window.__idioma, que leen
// las plantillas para los numeros: 1.234,5 en espanol y 1,234.5 en ingles), largo.mjs (tarjetas,
// descripcion, comentario de fuentes), largo-escenas.mjs (capitulos y meta.json) y shorts.mjs.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const FORMATOS = path.resolve(AQUI, "..", "contenido", "formatos");

export const IDIOMAS = ["es", "en", "pt"];

// "en", "EN", "en-US", "en_us" -> "en"; cualquier otra cosa que no se conozca -> null.
function normaIdioma(valor) {
  const corto = String(valor || "")
    .trim()
    .toLowerCase()
    .split(/[-_]/)[0];
  return IDIOMAS.includes(corto) ? corto : null;
}

// Idioma de la cabecera de un formato ("idioma: en   # comentario"). null si no lo dice.
function idiomaDelFormato(formato) {
  if (typeof formato !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(formato)) return null;
  const archivo = path.join(FORMATOS, formato + ".md");
  if (!fs.existsSync(archivo)) return null;
  const texto = fs.readFileSync(archivo, "utf8");
  const cabecera = texto.startsWith("---") ? texto.slice(3, texto.indexOf("\n---", 3)) : "";
  const m = cabecera.match(/^idioma:\s*([A-Za-z_-]+)/m);
  return m ? normaIdioma(m[1]) : null;
}

export function idiomaDe(guion) {
  if (guion && guion.idioma !== undefined && guion.idioma !== null && guion.idioma !== "") {
    const propio = normaIdioma(guion.idioma);
    if (!propio) throw new Error(`"idioma": "${guion.idioma}" no se conoce; usa "es" (por defecto), "en" o "pt".`);
    return propio;
  }
  return (guion && idiomaDelFormato(guion.formato)) || "es";
}

// Textos fijos que el motor pone por su cuenta (no los que escribe el guion).
const TEXTOS = {
  es: {
    capitulo: "Capítulo",
    introduccion: "Introducción",
    escenaPendiente: "Escena pendiente",
    capitulos: "CAPÍTULOS",
    fuentes: "FUENTES",
    imagenes: "IMÁGENES (Wikimedia Commons)",
    imagenesLibres: (n) => `- Además, ${n} imagen(es) de dominio público o CC0.`,
    avisoComentario: "La lista completa de fuentes, con sus enlaces, está en el comentario fijado.",
    fuentesDelVideo: "Fuentes de este video:",
    videoCompleto: "Video completo en el canal",
    notaPlano: "Esquema, no a escala",
    notaMinimapa: "Mapa esquemático",
    mision: "MISIÓN",
    hashtagsShorts: "#Shorts #Historia #Educativo",
    vozLocal: "es",
    whisper: "es",
  },
  en: {
    capitulo: "Chapter",
    introduccion: "Introduction",
    escenaPendiente: "Scene pending",
    capitulos: "CHAPTERS",
    fuentes: "SOURCES",
    imagenes: "IMAGES (Wikimedia Commons)",
    imagenesLibres: (n) => `- Plus ${n} public-domain or CC0 image${n === 1 ? "" : "s"}.`,
    avisoComentario: "Full list of sources in the pinned comment.",
    fuentesDelVideo: "Sources for this video:",
    videoCompleto: "Full video on the channel",
    notaPlano: "Diagram, not to scale",
    notaMinimapa: "Schematic map",
    mision: "MISSION",
    hashtagsShorts: "#Shorts #TrueCrime #History",
    vozLocal: "en-us",
    whisper: "en",
  },
  // Portugues de Brasil (D-35, canal en portugues de robos). Numeros como en espanol: 1.234,5.
  pt: {
    capitulo: "Capítulo",
    introduccion: "Introdução",
    escenaPendiente: "Cena pendente",
    capitulos: "CAPÍTULOS",
    fuentes: "FONTES",
    imagenes: "IMAGENS (Wikimedia Commons)",
    imagenesLibres: (n) => `- Além disso, ${n} imagem(ns) de domínio público ou CC0.`,
    avisoComentario: "A lista completa de fontes, com os links, está no comentário fixado.",
    fuentesDelVideo: "Fontes deste vídeo:",
    videoCompleto: "Vídeo completo no canal",
    notaPlano: "Esquema, sem escala",
    notaMinimapa: "Mapa esquemático",
    mision: "MISSÃO",
    hashtagsShorts: "#Shorts #História #CasosReais",
    vozLocal: "pt-br",
    whisper: "pt",
  },
};

// textos("en").capitulo -> "Chapter". Un idioma desconocido cae en espanol.
export function textos(idioma) {
  return TEXTOS[idioma] || TEXTOS.es;
}
