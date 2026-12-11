// revisa-cuaderno.mjs - Revisa las escenas de un video con la plantilla "cuaderno" (El Inspector Billete) antes de montarlas.
//
//   node animados/herramientas/revisa-cuaderno.mjs animados/propios/<id> [c0.json c1.json ...]
// Sin archivos, revisa las escenas que ya estan en el guion. Necesita tiempos.json (la voz ya generada).
// Dice: errores de datos, palabras que no se dicen dentro de su escena, escenas muy largas o muy cortas,
// tipos repetidos seguidos y ratos largos sin el Inspector. Sale con codigo 1 si hay errores.

import fs from "node:fs";
import path from "node:path";
import { prepara } from "./prepara-cuaderno.mjs";

const [carpeta, ...archivos] = process.argv.slice(2);
if (!carpeta) { console.error("Uso: node animados/herramientas/revisa-cuaderno.mjs <carpeta-del-video> [capitulos.json ...]"); process.exit(1); }
const guion = JSON.parse(fs.readFileSync(path.join(carpeta, "guion.json"), "utf8"));
const tiempos = JSON.parse(fs.readFileSync(path.join(carpeta, "tiempos.json"), "utf8"));
const T = Object.fromEntries(tiempos.frases.map((f) => [f.id, f]));
const norma = (s) => String(s || "").normalize("NFD").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
const casa = (t, b) => t === b || (b.length > 3 && t.startsWith(b));
const partes = archivos.length ? archivos.map((a) => JSON.parse(fs.readFileSync(a, "utf8"))) : guion.capitulos.map((c) => ({ capitulo: c.id, escenas: c.escenas || {}, frases: c.frases, tarjeta: c.tarjeta }));
let errores = 0, avisos = 0, total = 0, sellos = 0;
const E = (t) => { errores++; console.log("ERROR  " + t); }, A = (t) => { avisos++; console.log("aviso  " + t); };
const usados = new Set(), cuenta = {};

for (const p of partes) {
  const cap = guion.capitulos.find((c) => c.id === p.capitulo);
  if (!cap) { E(`el capitulo "${p.capitulo}" no esta en el guion`); continue; }
  const esc = p.escenas || {}, orden = [];
  const abre = (id, t, f) => { if (orden.length && orden.at(-1).id === id) return; if (orden.some((o) => o.id === id)) E(`${id}: aparece en dos sitios distintos`); if (!esc[id]) E(`${p.capitulo} ${f}: la escena "${id}" no esta en "escenas"`); orden.push({ id, t, f, palabras: [] }); };
  // El motor (escenas.mjs) exige que cada corte estrene escena: no puede ser la inicial de ninguna frase ni repetirse.
  const estrenan = (p.frases || []).flatMap((f) => (f.cortes || []).map((c) => ({ f: f.id, e: c.escena }))), iniciales = new Set((p.frases || []).map((f) => f.escena));
  estrenan.forEach((k, i) => { if (iniciales.has(k.e) || estrenan.findIndex((o) => o.e === k.e) !== i) E(`${k.f}: el corte lleva a ${k.e}, que ya usa otra frase (los cortes estrenan escena; la frase siguiente necesita la suya)`); });
  for (const g of cap.frases) {
    const f = (p.frases || []).find((x) => x.id === g.id), tf = T[g.id];
    if (!f) { E(`${p.capitulo}: falta la frase ${g.id}`); continue; }
    if (!tf) { E(`${g.id}: no esta en tiempos.json`); continue; }
    if (!f.escena) { E(`${g.id}: sin "escena"`); continue; }
    const ps = tf.palabras.map((w) => ({ t: w.inicio, n: norma(w.texto) }));
    abre(f.escena, tf.inicio, g.id);
    const cortes = [];
    for (const c of f.cortes || []) {
      let i = -1;
      if (c.palabra === "fin") i = ps.length;
      else if (typeof c.palabra === "number") i = c.palabra;
      else { const b = norma(String(c.palabra).split(/\s+/)[0]); i = ps.findIndex((w) => w.n === b); if (i < 0) i = ps.findIndex((w) => casa(w.n, b)); }
      if (i < 0 || i > ps.length) E(`${g.id}: el corte "${c.palabra}" no se dice en la frase`);
      else if (cortes.length && i <= cortes.at(-1).i) E(`${g.id}: los cortes no van en orden ("${c.palabra}")`);
      else cortes.push({ i, escena: c.escena });
    }
    let k = 0;
    ps.forEach((w, i) => { while (k < cortes.length && cortes[k].i === i) abre(cortes[k++].escena, w.t, g.id); orden.at(-1).palabras.push(w.n); });
    while (k < cortes.length) abre(cortes[k++].escena, tf.fin, g.id);
  }
  for (const id of Object.keys(esc)) {
    if (usados.has(id)) E(`${id}: el id se repite en otro capitulo`); usados.add(id);
    if (id !== p.tarjeta && !orden.some((o) => o.id === id)) E(`${id}: ninguna frase la usa`);
  }
  const ultima = cap.frases.at(-1), finCap = (T[ultima.id]?.fin || 0) + Number(ultima.pausa_despues || guion.pausa_capitulo || 0.5);
  let antes = "", visto = orden[0]?.t || 0;
  orden.forEach((o, i) => {
    const e = esc[o.id]; if (!e) return;
    total++;
    const d = e.datos || {}, dur = (orden[i + 1]?.t ?? finCap) - o.t, txt = JSON.stringify(d);
    cuenta[d.tipo] = (cuenta[d.tipo] || 0) + 1;
    if (e.plantilla !== "cuaderno") E(`${o.id}: la plantilla es "${e.plantilla}" (en este canal todo es "cuaderno")`);
    try { prepara(d); } catch (err) { E(`${o.id}: ${err.message}`); }
    if (dur > 6.2) A(`${o.id}: dura ${dur.toFixed(1)} s (parte la frase con un corte)`);
    if (dur < 1.5) A(`${o.id}: dura ${dur.toFixed(1)} s (muy corta)`);
    const busca = (v) => { if (Array.isArray(v)) v.forEach(busca); else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { if ((k === "palabra" || k === "hasta") && typeof x === "string") { const b = norma(x.split(/\s+/)[0]); if (!o.palabras.some((w) => casa(w, b))) E(`${o.id}: "${x}" no se dice en esa escena (se oye: ${o.palabras.slice(0, 14).join(" ")}...)`); } else busca(x); } };
    busca(d);
    if (d.tipo !== "momento" && d.tipo === antes) A(`${o.id}: dos "${d.tipo}" seguidas`);
    antes = d.tipo;
    const insp = d.tipo === "tablero" ? !d.quien || d.quien === "inspector" : ["hoja", "primer_plano"].includes(d.tipo) ? d.quien === undefined || d.quien === "inspector" : ["pregunta", "cifra"].includes(d.tipo) ? d.inspector !== false && !(d.tipo === "cifra" && d.dibujo) : /"inspector"/.test(txt);
    if (insp) visto = o.t + dur; else if (o.t + dur - visto > 40) { A(`${o.id}: ${(o.t + dur - visto).toFixed(0)} s sin ver al Inspector`); visto = o.t + dur; }
    if (/NO CUADRA/.test(txt)) { sellos++; console.log(`sello  ${o.id} (${o.f})`); }
    const n = (d.cosas || d.pasos || d.renglones || d.opciones || d.puntos || []).length + (d.globo ? (Array.isArray(d.globo) ? d.globo.length : 1) : 0) + ["rotulo", "sello", "vuelan", "lupa", "quien", "mostrador", "unidad", "antes", "nota", "titulo", "cuenta", "circulo", "tarjeta", "foco", "izq", "der", "rutas"].filter((k) => d[k]).length + (txt.match(/"caras"/g) || []).length + (d.tipo === "muchos" ? 3 : 0) + (d.tipo === "hoja" ? 1 : 0);
    if (n < 2) A(`${o.id}: solo pasa ${n} cosa (tipo ${d.tipo})`);
  });
  console.log(`${p.capitulo}: ${orden.length} escenas, ${(finCap - (orden[0]?.t || 0)).toFixed(0)} s, una cada ${((finCap - (orden[0]?.t || 0)) / Math.max(1, orden.length)).toFixed(1)} s`);
}
console.log(`${total} escenas: ${Object.entries(cuenta).map(([k, v]) => `${k} ${v}`).join(", ")}; ${sellos} con NO CUADRA. ${errores} errores, ${avisos} avisos.`);
process.exit(errores ? 1 : 0);
