// cuaderno-publica.mjs - Arma los envios de YouTube de un video de El Inspector Billete (el largo y sus Shorts).
//
//   node animados/herramientas/cuaderno-publica.mjs animados/propios/<id> largo <fecha ISO>
//   node animados/herramientas/cuaderno-publica.mjs animados/propios/<id> shorts <id de YouTube del largo> <fecha1,fecha2,...>
//
// Lee del guion el titulo, la descripcion y las fuentes; los capitulos, de salidas/narrador/<id>/meta.json; y lo demas, de
// animados/propios/<id>/publica.json:
//   { "cuenta": "inspector", "encargo": "enc-dinero-ilustrado", "hashtags": ["#A", "#B", "#C"], "etiquetas": [25],
//     "omitir_fuentes": ["wikipedia.org"], "fuente_corta": "DOJ (2012)", "keyword": "...",
//     "shorts": [{ "titulo", "texto", "etiquetas": [...] }], "comunes": [...], "hashtags_short": "#Shorts #A #B" }
// Las etiquetas de cada Short mas las comunes tienen que sumar 25 distintas (D-22). Todo sale privado.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const [carpeta, que, a, b] = process.argv.slice(2);
if (!carpeta || !["largo", "shorts"].includes(que)) { console.error("Uso: cuaderno-publica.mjs <carpeta> largo <fecha> | shorts <idLargo> <fechas>"); process.exit(1); }
const lee = (f) => JSON.parse(fs.readFileSync(f, "utf8").replace(/^﻿/, ""));
const id = path.basename(carpeta), raiz = process.cwd().replace(/\\/g, "/");
const guion = lee(path.join(carpeta, "guion.json")), P = lee(path.join(carpeta, "publica.json"));
const cfg = lee("legion/03-publicador/config.json"), aviso = (cfg.plataformas?.youtube || cfg.youtube).aviso || cfg.youtube.aviso;
if (!aviso) throw new Error("config.json no trae youtube.aviso");
const sal = `salidas/narrador/${id}`, desc = `${process.env.USERPROFILE.replace(/\\/g, "/")}/Downloads/Narrador-encargos/${P.encargo}/${id}`;
const tags = (t, q) => { const s = new Set(t.map((x) => x.toLowerCase())); const n = t.reduce((k, x) => k + x.length + (x.includes(" ") ? 2 : 0), 0) + t.length - 1; if (s.size !== 25 || t.length !== 25) throw new Error(`${q}: ${s.size} etiquetas distintas de ${t.length} (van 25)`); if (n > 500) throw new Error(`${q}: las etiquetas miden ${n} (maximo 500)`); return t; };
const base = { plataforma: "youtube", cuenta: P.cuenta, para_ninos: false, ia_realista: false, promocion_pagada: false, restriccion_edad: false, privacidad: "private" };
const titulo = (t) => { if (t.length > 100) throw new Error(`titulo de ${t.length} caracteres: ${t}`); return t; };
const guarda = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof o === "string" ? o : JSON.stringify(o, null, 2) + "\n"); console.log("escrito", f); };

if (que === "largo") {
  const pub = guion.publicacion, meta = lee(`${sal}/meta.json`), t = titulo(P.titulo || pub.titulo_youtube);
  const vistas = new Set(), fuentes = guion.fuentes.filter((f) => f.url && !(P.omitir_fuentes || []).some((o) => f.url.includes(o)) && !vistas.has(f.url) && vistas.add(f.url));
  const cuerpo = (P.texto || pub.descripcion).replace(/CONTENIDO EDUCATIVO, no es [^\n]*\n*/i, "").trim();
  const caps = meta.capitulos.map((c) => `${c.inicio} ${c.titulo}`).join("\n");
  const texto = `${cuerpo}\n\nCAPÍTULOS\n${caps}\n\nFUENTES\n${fuentes.map((f) => `- ${f.fuente}: ${f.url}`).join("\n")}\n\nContenido educativo, no es asesoría financiera.\n\n${aviso}\n\n${P.hashtags.join(" ")}`;
  if (texto.length > 4900) throw new Error(`la descripcion mide ${texto.length} caracteres (maximo 4900): usa omitir_fuentes`);
  guarda(`${sal}/youtube.json`, { clip: id, ...base, archivo: `${desc}/${id}.mp4`, formato: "largo", titulo: t, texto, etiquetas: tags(P.etiquetas, "largo"), miniatura: `${desc}/miniatura.jpg`, programado: a || null });
  const mp4 = `${desc}/${id}.mp4`, hash = fs.existsSync(mp4) ? crypto.createHash("sha256").update(fs.readFileSync(mp4)).digest("hex") : "pendiente";
  guarda(`${sal}/ficha-maestra.md`, `# FICHA MAESTRA — ${t}

- Content ID: ${id}
- Canal: El Inspector Billete (alias \`${P.cuenta}\`, canal_id UCpl8vN6BdCDx95vAyOifoCw)
- Proyecto: Narrador, encargo ${P.encargo}, formato dinero-ilustrado
- Formato: largo, 1920x1080, español, categoría Educación (27)
- Título: ${t}
- Descripción, etiquetas (25) y hashtags: \`youtube.json\`
- Keyword principal: ${P.keyword || P.etiquetas[0]}
- Capítulos: ${meta.capitulos.map((c) => `${c.inicio} ${c.titulo}`).join(" · ")}
- MP4: ${id}.mp4, SHA-256 ${hash}
- Miniatura: miniatura.jpg (dibujo propio, sin caras reales)
- Derechos: dibujos hechos con código, voz sintética, música y efectos propios; sin material de terceros
- Audiencia: no es para niños · IA realista: no · Promoción pagada: no · Restricción de edad: no
- Compliance: dinero, sin consejos y sin guía práctica; casos con condena y fuentes en la descripción
- Programado: ${a || "sin fecha"} (America/Bogota). Sube privado (D-22, D-36)
`);
} else {
  const fechas = (b || "").split(",").filter(Boolean);
  P.shorts.forEach((s, i) => {
    const n = i + 1;
    guarda(`${sal}/shorts/short-${n}.youtube.json`, { clip: `${id}-short-${n}`, ...base, archivo: `${desc}/shorts/short-${n}.mp4`, formato: "short", titulo: titulo(s.titulo), texto: `${s.texto}\n\n${a ? `Caso completo: https://www.youtube.com/watch?v=${a}\n\n` : ""}Fuentes: ${P.fuente_corta}. Dibujos recreados con fines educativos.\n\n${aviso}\n\n${P.hashtags_short}`, etiquetas: tags([...s.etiquetas, ...P.comunes], `short ${n}`), miniatura: `${raiz}/${sal}/shorts/short-${n}.jpg`, programado: fechas[i] || null });
  });
}
