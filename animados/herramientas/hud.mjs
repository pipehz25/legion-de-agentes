// hud.mjs - Medidor de busqueda (HUD de estrellas) de los videos con un tema que lo trae (leonida).
//
// Es una capa encima de todas las escenas, como los subtitulos: montaje.mjs la arma con la plantilla
// animados/plantillas/hud.html y estos datos. Datos en la raiz del guion:
//   "hud": {
//     "estrellas": [{ "frase": "f41", "palabra": "FBI", "nivel": 3, "motivo": "El FBI entra al caso" }],
//     "avance": { "nivel": 5 }
//   }
//   nivel   de 0 a 5; se mantiene entre escenas y capitulos hasta el siguiente evento
//   palabra la palabra de la frase en que cambia (texto o numero desde 0); sin ella, al empezar la frase
//   motivo  obligatorio: el hecho con fuente que hace subir o bajar el medidor
//   avance  el parpadeo del gancho: esas estrellas parpadean en el primer capitulo (c0) y en c1 el
//           medidor vuelve a lo que digan los eventos (0 si no hay)
// "hud": false en la raiz lo quita del video; "hud": false en una escena lo oculta en esa escena. En
// las escenas "mision" y "veredicto" no sale (va dentro de la tarjeta), y despues de un veredicto
// "closed" ya no vuelve.
// En un video largo, largo-escenas.mjs le pasa a cada capitulo solo sus eventos y el nivel con que
// empieza ("inicial"); el avance, solo al primero.

const norma = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase();
const r3 = (n) => Math.round(n * 1000) / 1000;
const nivelDe = (v) => Math.max(0, Math.min(5, Math.round(Number(v) || 0)));

// Plantillas que dibujan el medidor dentro de su tarjeta: la capa se oculta mientras se ven.
export const CON_HUD_PROPIO = ["mision", "veredicto"];

// Momento (en segundos del proyecto) en que se dice `palabra` en la frase `f` de tiempos.json.
function momentoEnFrase(f, palabra) {
  if (palabra === undefined || palabra === null || palabra === "") return f.inicio;
  if (typeof palabra === "number") {
    const p = f.palabras[Math.max(0, Math.min(f.palabras.length - 1, palabra))];
    return p ? p.inicio : f.inicio;
  }
  const buscada = norma(String(palabra).trim().split(/\s+/)[0]);
  const i = f.palabras.findIndex((p) => {
    const t = norma(p.texto);
    return t === buscada || (buscada.length > 3 && t.startsWith(buscada));
  });
  return i >= 0 ? f.palabras[i].inicio : null;
}

// Eventos del HUD de un guion, ordenados como sus frases (sirve para el video entero).
export function eventosHud(guion) {
  const hud = guion && typeof guion.hud === "object" && guion.hud ? guion.hud : {};
  return Array.isArray(hud.estrellas) ? hud.estrellas.filter((e) => e && e.frase) : [];
}

// Para largo-escenas.mjs: lo que le toca a un capitulo. `previas` son los ids de las frases de los
// capitulos anteriores, `propias` los de este. Devuelve el "hud" del guion del capitulo.
export function hudDelCapitulo(guion, propias, previas, primero) {
  if (!guion || guion.hud === false) return guion && guion.hud === false ? false : undefined;
  const todos = eventosHud(guion);
  const orden = new Map(previas.map((id, i) => [id, i]));
  const enPropias = new Set(propias);
  // El nivel con que empieza: el del ultimo evento de los capitulos anteriores (en el orden de las frases).
  let inicial = 0;
  let ultimo = -1;
  for (const e of todos) {
    const i = orden.get(e.frase);
    if (i !== undefined && i >= ultimo) {
      ultimo = i;
      inicial = nivelDe(e.nivel);
    }
  }
  const hud = { inicial, estrellas: todos.filter((e) => enPropias.has(e.frase)) };
  const avance = guion.hud && guion.hud.avance;
  if (primero && avance && Number.isFinite(Number(avance.nivel))) hud.avance = { nivel: nivelDe(avance.nivel) };
  return hud;
}

// Para el sonido: cada cambio del medidor en el tiempo de `tiempos` (de la narracion completa o de un
// capitulo), con el nivel de antes. Las frases que no esten en `tiempos` se saltan.
export function cambiosHud(guion, tiempos) {
  if (!guion || guion.hud === false) return [];
  const frases = new Map((tiempos.frases || []).map((f) => [f.id, f]));
  const lista = [];
  for (const e of eventosHud(guion)) {
    const f = frases.get(e.frase);
    if (!f) continue;
    const t = momentoEnFrase(f, e.palabra);
    lista.push({ t: r3(Math.max(0.05, (t === null ? f.inicio : t) - 0.05)), nivel: nivelDe(e.nivel) });
  }
  lista.sort((x, y) => x.t - y.t);
  let antes = nivelDe(guion.hud && guion.hud.inicial);
  for (const c of lista) {
    c.antes = antes;
    antes = c.nivel;
  }
  return lista;
}

// Plan del HUD de un proyecto (un Short o un capitulo): cuando cambia el nivel, cuando se oculta y
// con cuantas estrellas empieza. `ventanas` son las escenas con su inicio y su fin (las de montaje),
// `pedidas` las escenas del guion ({ id: { plantilla, datos, hud } }).
export function planHud({ guion, tiempos, ventanas, pedidas, total }) {
  const hud = guion && typeof guion.hud === "object" && guion.hud ? guion.hud : {};
  const avisos = [];
  const frases = new Map((tiempos.frases || []).map((f) => [f.id, f]));
  const eventos = [];
  for (const e of eventosHud(guion)) {
    const f = frases.get(e.frase);
    if (!f) continue; // es de otro capitulo
    if (!String(e.motivo || "").trim()) avisos.push(`hud: el cambio a ${e.nivel} en ${e.frase} no tiene "motivo" (tiene que estar en las fuentes)`);
    let t = momentoEnFrase(f, e.palabra);
    if (t === null) {
      avisos.push(`hud: "${e.palabra}" no esta en ${e.frase}; el cambio a ${e.nivel} va al empezar la frase`);
      t = f.inicio;
    }
    eventos.push({ t: r3(Math.max(0.05, t - 0.05)), nivel: nivelDe(e.nivel) });
  }
  eventos.sort((a, b) => a.t - b.t);
  const inicial = nivelDe(hud.inicial);
  let avance = null;
  if (hud.avance && Number.isFinite(Number(hud.avance.nivel))) {
    let fin = total;
    if (hud.avance.hasta && frases.get(hud.avance.hasta)) fin = frases.get(hud.avance.hasta).inicio;
    if (eventos.length) fin = Math.min(fin, eventos[0].t);
    avance = { nivel: nivelDe(hud.avance.nivel), fin: r3(fin) };
  }
  // Ventanas en que el HUD no se ve.
  const ocultas = [];
  let cerrado = null;
  for (const v of ventanas) {
    const p = pedidas[v.id] || {};
    const datos = p.datos || {};
    const oculta = p.hud === false || datos.hud === false || CON_HUD_PROPIO.includes(p.plantilla);
    if (p.plantilla === "veredicto" && datos.tipo === "closed" && cerrado === null) cerrado = v.inicio;
    if (oculta) ocultas.push([r3(v.inicio), r3(v.fin)]);
  }
  if (cerrado !== null) ocultas.push([r3(cerrado), r3(total)]);
  // Se juntan las que se tocan.
  ocultas.sort((a, b) => a[0] - b[0]);
  const juntas = [];
  for (const o of ocultas) {
    const u = juntas.at(-1);
    if (u && o[0] <= u[1] + 0.05) u[1] = Math.max(u[1], o[1]);
    else juntas.push([...o]);
  }
  const nivelEn = (t) => {
    let n = inicial;
    for (const e of eventos) if (e.t <= t + 0.01) n = e.nivel;
    return avance && t < avance.fin ? Math.max(n, avance.nivel) : n;
  };
  return { datos: { inicial, eventos, avance, ocultas: juntas, total: r3(total) }, nivelEn, avisos };
}
