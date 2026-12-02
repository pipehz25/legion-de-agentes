// Demostracion de n8n para los socios. Se sirve en /n8n, solo con sesion iniciada (app/n8n/route.ts).
// Copia de la pagina de claude.ai "n8n en la Legion", con un enlace de vuelta a Mission Control.
export const N8N_HTML = String.raw`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>n8n en la Legión</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap" rel="stylesheet">
<style>
/* VOICE work: a demo the partners click through to see what we can build with what we already pay
   IDEA a working simulator: a phone on the left, the n8n flow lighting up on the right
   PICTURE the phone conversation itself, advancing step by step, beside the chain of n8n nodes
   COLOUR white ground, black ink, metro line colours per use (red sales, blue alerts, green content); night #0e1116
   TYPE Figtree 800 for titles + Figtree for text
   LAYOUT modest title, scenario tabs, then phone | explanation + controls + flow; below, who builds what and where to start */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#0e1116);--ink:light-dark(#111418,#eef0f3);--soft:light-dark(#59616e,#a3abb8);--rule:light-dark(#dfe3e8,#2a3039);--panel:light-dark(#f3f5f7,#161b22);--red:light-dark(#e6261f,#ff5a4f);--blue:light-dark(#0a5cff,#5b93ff);--amber:#ffb400;--green:light-dark(#00a05a,#25c47d)}
:root[data-theme=light]{color-scheme:light}
:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:16px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Figtree,system-ui,sans-serif;overflow-x:clip}
.band{padding-block:clamp(24px,3.5vw,48px);padding-left:max(5vw,16px);padding-right:max(5vw,16px)}
.wrap{max-width:1180px;margin:0 auto}
h1{font-weight:800;font-size:clamp(30px,4vw,44px);line-height:1.05;letter-spacing:-.02em;margin:0 0 10px;text-wrap:balance}
h2{font-weight:800;font-size:clamp(22px,2.4vw,30px);line-height:1.1;letter-spacing:-.015em;margin:0 0 14px;text-wrap:balance}
.lead{font-size:18px;max-width:64ch;margin:0}
.muted{color:var(--soft);font-size:14px}
button{font:inherit;color:inherit;cursor:pointer}
button:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
/* tabs */
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 22px}
.tab{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 14px 8px 12px;border:1.5px solid var(--rule);border-radius:12px;background:var(--bg);text-align:left;line-height:1.2}
.tab i{width:14px;height:14px;border-radius:50%;background:var(--c);flex:none}
.tab b{font-weight:800;font-size:15px;display:block}
.tab small{font-size:13px;color:var(--soft)}
.tab:hover{border-color:var(--c)}
.tab[aria-selected=true]{border-color:var(--c);background:color-mix(in srgb,var(--c) 12%,var(--bg));box-shadow:inset 0 0 0 1px var(--c)}
/* stage */
.stage{display:grid;grid-template-columns:340px minmax(0,1fr);grid-template-areas:"phone say" "phone ctrl" "phone flow";grid-template-rows:auto auto 1fr;gap:18px 32px;align-items:start}
.phonebox{grid-area:phone;display:flex;justify-content:center}
.phone{width:100%;max-width:340px;height:620px;border-radius:44px;background:#15181d;padding:11px;box-shadow:0 18px 40px -18px rgba(0,0,0,.45),inset 0 0 0 2px #2b3038}
.screen{height:100%;border-radius:34px;overflow:hidden;display:flex;flex-direction:column;background:var(--scr);color:#111}
.ph-head{background:var(--appc);color:var(--appink);padding:22px 18px 12px;border-bottom:1px solid rgba(0,0,0,.08)}
.ph-head b{display:block;font-size:16px;font-weight:800;line-height:1.2}
.ph-head span{font-size:13px;opacity:.85}
.msgs{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;scroll-behavior:smooth}
.b{max-width:84%;padding:8px 11px;border-radius:14px;font-size:14px;line-height:1.38;white-space:pre-line;box-shadow:0 1px 0 rgba(0,0,0,.1)}
.b.me{align-self:flex-end;background:var(--mebg);color:var(--meink);border-bottom-right-radius:4px}
.b.bot,.b.them{align-self:flex-start;background:#fff;border-bottom-left-radius:4px}
.b.them{background:#f0f1f3}
.b.sys{align-self:center;background:rgba(17,20,24,.07);color:#4a515c;font-size:13px;text-align:center;box-shadow:none;max-width:92%}
.kb{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.kb span{flex:1 1 auto;text-align:center;font-size:13px;font-weight:600;padding:6px 10px;border-radius:8px;background:rgba(47,134,201,.12);color:#1d5f94}
.b.new{animation:pop .4s ease-out both}
@keyframes pop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
/* explanation and controls */
.say{grid-area:say;border-left:6px solid var(--c);padding:4px 0 4px 18px}
.say .n{font-size:14px;color:var(--soft);font-weight:600}
.say p{font-size:19px;line-height:1.45;margin:4px 0 0;max-width:60ch}
.ctrl{grid-area:ctrl;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ctrl button{min-height:44px;padding:0 16px;border-radius:10px;border:1.5px solid var(--rule);background:var(--bg);font-weight:600}
.ctrl button.go{background:var(--ink);color:var(--bg);border-color:var(--ink);min-width:9em}
.ctrl button:disabled{opacity:.4;cursor:default}
.dots{display:flex;gap:6px;margin-left:6px}
.dots i{width:9px;height:9px;border-radius:50%;background:var(--rule)}
.dots i.on{background:var(--c)}
/* flow */
.flow{grid-area:flow;background:var(--panel);border-radius:14px;padding:16px 18px}
.flow h3{margin:0 0 2px;font-size:16px;font-weight:800}
.flow .muted{margin:0 0 12px}
.nodes{list-style:none;margin:0;padding:0}
.node{position:relative;display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:10px;border:1.5px solid var(--rule);background:var(--bg);margin-bottom:16px;transition:opacity .3s,border-color .3s}
.node:last-child{margin-bottom:0}
.node::after{content:"";position:absolute;left:29px;top:100%;width:3px;height:17px;background:var(--rule)}
.node:last-child::after{display:none}
.node .k{flex:none;width:34px;height:34px;border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:800;background:var(--rule);color:var(--soft)}
.node b{display:block;font-size:15px;font-weight:600;line-height:1.25}
.node small{font-size:13px;color:var(--soft)}
.node.off{opacity:.45}
.node.done .k{background:color-mix(in srgb,var(--c) 22%,var(--bg));color:var(--ink)}
.node.done::after{background:var(--c)}
.node.on{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 25%,transparent)}
.node.on .k{background:var(--c);color:#fff}
/* build panel */
.build{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border-top:2px solid var(--ink)}
.build div{padding:14px 20px 6px 0}
.build h3{margin:0 0 4px;font-size:16px;font-weight:800}
.build p{margin:0;font-size:15px}
.chip{display:inline-block;font-size:13px;font-weight:700;padding:3px 10px;border-radius:12px;white-space:nowrap;vertical-align:middle}
.chip.hoy{background:color-mix(in srgb,var(--green) 18%,transparent);color:var(--green)}
.chip.semana{background:color-mix(in srgb,var(--amber) 25%,transparent);color:light-dark(#8a5a00,#ffcf5a)}
.chip.falta{background:color-mix(in srgb,var(--red) 14%,transparent);color:var(--red);white-space:normal}
.btitle{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:12px}
.btitle h2{margin:0}
/* start list */
.start{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
.start li{border-bottom:1px solid var(--rule)}
.start button{width:100%;display:grid;grid-template-columns:2em minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 4px;border:0;background:none;text-align:left;min-height:52px}
.start button:hover b{text-decoration:underline}
.start .num{font-weight:800;font-size:20px;color:var(--soft)}
.start b{font-weight:800}
.start small{display:block;color:var(--soft);font-size:14px}
.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(10em,1fr));border-top:2px solid var(--ink)}
.figs div{padding:14px 16px 4px 0}
.figs b{display:block;font-size:clamp(26px,3vw,36px);font-weight:800;line-height:1.05;white-space:nowrap}
.figs span{font-size:14px;color:var(--soft)}
.two{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:28px 56px}
ol.ask{margin:0;padding-left:22px}
ol.ask li{padding:5px 0}
ul.no{margin:0;padding-left:20px}
ul.no li{padding:4px 0}
.alt{background:var(--panel)}
@media(max-width:900px){.two{grid-template-columns:minmax(0,1fr)}}
@media(max-width:700px){
.stage{grid-template-columns:minmax(0,1fr);grid-template-areas:"phone" "say" "ctrl" "flow";grid-template-rows:auto}
.phone{height:500px}
.build{grid-template-columns:minmax(0,1fr)}
.build div{border-bottom:1px solid var(--rule);padding-right:0}
.start button{grid-template-columns:2em minmax(0,1fr)}
.start .chip{grid-column:2;justify-self:start}
.say p{font-size:17px}
}
@media(prefers-reduced-motion:reduce){.b.new{animation:none}.msgs{scroll-behavior:auto}.node{transition:none}}
</style>
</head>
<body>

<header class="band" style="padding-bottom:0">
<div class="wrap">
<p style="margin:0 0 14px;font-size:15px"><a href="/" style="color:inherit;font-weight:600">&larr; Mission Control</a></p>
<h1>Así funcionaría n8n en la Legión</h1>
<p class="lead">Elige un caso y dale a <b>Siguiente</b>. A la izquierda, lo que se ve en el celular; a la derecha, lo que hace n8n por dentro. Todo sale del n8n que ya pagamos.</p>
<div class="tabs" id="tabs" role="tablist" aria-label="Casos"></div>
</div>
</header>

<section class="band" style="padding-top:0" id="stage-band">
<div class="wrap stage" id="stage">
<div class="phonebox">
<div class="phone"><div class="screen" id="screen">
<div class="ph-head"><b id="ph-title">Legión de Agentes</b><span id="ph-sub">WhatsApp</span></div>
<div class="msgs" id="msgs" aria-live="polite"></div>
</div></div>
</div>
<div class="say" id="say"><div class="n" id="say-n">Paso 1</div><p id="say-p">Cargando el caso…</p></div>
<div class="ctrl">
<button type="button" id="b-prev">Anterior</button>
<button type="button" class="go" id="b-next">Siguiente</button>
<button type="button" id="b-play">Reproducir</button>
<button type="button" id="b-reset">Reiniciar</button>
<span class="dots" id="dots" aria-hidden="true"></span>
</div>
<div class="flow">
<h3>Por dentro, en n8n</h3>
<p class="muted" id="flow-sub">Cada caja es un nodo del flujo.</p>
<ol class="nodes" id="nodes"></ol>
</div>
</div>
</section>

<section class="band alt">
<div class="wrap">
<div class="btitle"><h2 id="build-h">Para crearlo</h2><span class="chip" id="build-chip"></span></div>
<div class="build">
<div><h3>Felipe</h3><p id="build-f"></p></div>
<div><h3>Santiago</h3><p id="build-s"></p></div>
<div><h3>Claude</h3><p id="build-c"></p></div>
</div>
</div>
</section>

<section class="band">
<div class="wrap two">
<div>
<h2>Por dónde empezar</h2>
<ol class="start" id="start"></ol>
<p class="muted">Toca un caso para verlo arriba.</p>
</div>
<div>
<h2>Lo que cuesta</h2>
<div class="figs">
<div><b>100 USD</b><span>al mes, ya pagados</span></div>
<div><b>4</b><span>asistentes hechos para copiar</span></div>
<div><b>~770</b><span>ejecuciones al mes de los flujos sin IA (estimado)</span></div>
</div>
<p class="muted">Solo los casos con asistente (vender, «FUENTES» y mensajes de creadores) gastan créditos de IA. Los avisos van por Telegram porque es gratis; WhatsApp cobra cada mensaje que inicia la empresa.</p>
<h2 style="margin-top:26px">Lo que n8n no hace</h2>
<ul class="no">
<li>Los videos: las escenas las diseña Claude y se dibujan en la PC.</li>
<li>Publicar con reglas propias: las reglas viven en <b>publicar.ps1</b>; n8n solo avisa y anota.</li>
<li>Nada fuera de las APIs oficiales (D-08): ni «me gusta» automáticos ni mensajes masivos.</li>
</ul>
</div>
</div>
</section>

<section class="band alt">
<div class="wrap">
<h2>Falta confirmar antes de arrancar</h2>
<ol class="ask">
<li>Cuántas ejecuciones trae el plan al mes y cuántas van usadas.</li>
<li>Qué mide un crédito de IA, si lo que sobra se pierde al renovar y qué día se renueva.</li>
<li>Si se pueden conectar más cuentas sin pagar otro asistente.</li>
</ol>
<p class="muted">Los mensajes, clientes y horarios de la demostración son ejemplos. Las fuentes de Shackleton son las reales del video. Las tareas (C10, F8…) son las del roadmap. 2 de diciembre de 2026.</p>
</div>
</section>

<script>
{
const C={red:'var(--red)',blue:'var(--blue)',green:'var(--green)',amber:'var(--amber)'};
const APP={
WhatsApp:{c:'#0f6e5f',ink:'#fff',me:'#d9fdd3',meInk:'#111',scr:'#ece5dd'},
Telegram:{c:'#2f86c9',ink:'#fff',me:'#dcefff',meInk:'#111',scr:'#dfe8ef'},
Instagram:{c:'#ffffff',ink:'#111',me:'#3b5bfd',meInk:'#fff',scr:'#ffffff'}
};
const S=[
{id:'resumen',name:'Resumen del día',unit:'Avisos · sin IA',col:'blue',
nodes:[['T','Schedule Trigger','todos los días a las 7:30 a. m.'],['MC','Mission Control','lee tareas y turnos de anoche'],['{}','Code','arma un mensaje para cada uno'],['TG','Telegram','se lo manda a cada socio']],
steps:[
{who:'Celular de Felipe',app:'Telegram',head:'Bot de la Legión',node:0,add:[{f:'sys',x:'7:30 a. m.'}],say:'Cada mañana, a la misma hora, n8n se despierta solo. Nadie tiene que abrir nada.'},
{node:1,add:[{f:'sys',x:'n8n lee en Mission Control las tareas de Felipe y lo que hicieron los turnos de anoche'}],say:'Lee las tareas de cada uno y el último ciclo de cada PC. No gasta uso de Claude.'},
{node:2,add:[{f:'sys',x:'n8n arma un mensaje corto para cada socio'}],say:'Arma un mensaje distinto para Felipe y para Santiago, solo con lo de cada uno.'},
{node:3,add:[{f:'bot',x:'Buenos días, Felipe. Tus 3 prioridades de hoy:\n1. F8 Lanzar el Instagram de la Legión\n2. F6 Crear las cuentas de Instagram de urbano y risas\n3. F4 Dejar al día la bandeja de TikTok'},{f:'bot',x:'Anoche: /legion dejó 6 borradores en TikTok y el Narrador terminó «Shackleton y el Endurance» (7:23).',b:['Abrir Mission Control']}],say:'A Felipe le llega un solo mensaje con lo suyo, y Santiago recibe el de él. Así arrancan el día sin preguntar nada.'}],
build:{f:'Nada: solo se une al bot de Telegram.',s:'Crea el bot con @BotFather (2 minutos) y pega su clave en n8n.',c:'Agrega la lectura en Mission Control y deja el flujo listo para importar.',st:'hoy'}},
{id:'lalo',name:'Video nuevo de Lalo',unit:'Contenido · sin IA',col:'green',
nodes:[['RSS','RSS Feed Trigger','canal de YouTube de Lalo'],['MC','Mission Control','anota la fuente nueva'],['TG','Telegram','aviso a Santiago'],['PC','PC de Santiago','/turno-lalo corta los clips']],
steps:[
{who:'Celular de Santiago',app:'Telegram',head:'Bot de la Legión',node:0,add:[{f:'sys',x:'YouTube: Lalo Ocampo subió un video nuevo'}],say:'YouTube publica gratis un aviso (RSS) cada vez que un canal sube algo. n8n lo vigila solo.'},
{node:1,add:[{f:'sys',x:'n8n lo anota como fuente nueva del espacio lalo'}],say:'Queda anotado en Mission Control como fuente autorizada nueva.'},
{node:2,add:[{f:'bot',x:'Lalo subió un video nuevo hace 12 minutos. El turno lo corta en la próxima vuelta.',b:['Ver video']}],say:'Te enteras primero, sin buscarlo. Sirve igual para los creadores que sigue el Cazador.'},
{node:3,add:[{f:'bot',x:'Turno de Lalo: 3 clips nuevos listos para aprobar.'}],say:'La PC corta los clips en su siguiente turno. Más adelante, n8n podría lanzar el turno apenas sale el video.'}],
build:{f:'Nada.',s:'Nada más que unirse al bot.',c:'Deja el flujo de RSS listo para importar.',st:'hoy'}},
{id:'video',name:'Video listo',unit:'Avisos · sin IA',col:'blue',
nodes:[['GH','GitHub Trigger','commit del turno del Narrador'],['MC','Mission Control','marca el video como listo'],['TG','Telegram','aviso con botones'],['MC','Mission Control','anota «programar»'],['PC','PC que produce','publicar.ps1 completar']],
steps:[
{who:'Celular de Santiago',app:'Telegram',head:'Bot de la Legión',node:0,add:[{f:'sys',x:'GitHub: «Narrador (turno): Shackleton y el Endurance, los 28 que volvieron (7:23)»'}],say:'El turno del Narrador termina el video y lo sube a GitHub, como siempre. Ese commit enciende el flujo.'},
{node:1,add:[{f:'sys',x:'n8n marca el video como listo en Mission Control'}],say:'Mission Control se entera solo: nadie lo anota a mano.'},
{node:2,add:[{f:'bot',x:'Video listo: «Shackleton y el Endurance» (7:23). Está privado en YouTube para que lo revises.',b:['Programar','Dejar privado']}],say:'Te llega el aviso. Revisas el video privado en YouTube, como pide el manual (D-22).'},
{node:3,add:[{f:'me',x:'Programar'},{f:'bot',x:'Anotado. La PC lo programa en su próximo turno.'}],say:'Tocas el botón y n8n lo anota en Mission Control.'},
{node:4,add:[{f:'bot',x:'Programado para el sábado a las 6:00 p. m. El manual de YouTube pasó sin errores.'}],say:'La PC que tiene el video y las credenciales corre publicar.ps1 completar, que revisa todas las reglas antes de programar.'}],
build:{f:'Nada.',s:'Crea un token de GitHub de solo lectura y lo pone en n8n.',c:'Deja el flujo del aviso listo. El botón de programar necesita además un cambio en el turno de la PC.',st:'semana'}},
{id:'vender',name:'Vender por WhatsApp',unit:'Unidad B · con IA',col:'red',
nodes:[['WA','WhatsApp Trigger','llega un mensaje'],['IA','AI Agent','el vendedor: diagnóstico'],['CAL','Google Calendar','agenda la llamada'],['MC','Mission Control','guarda el prospecto'],['TG','Telegram','aviso a los socios']],
steps:[
{who:'Celular del dueño de una veterinaria',app:'WhatsApp',head:'Legión de Agentes',node:0,add:[{f:'sys',x:'Vio en Instagram el video del Animador para veterinarias'},{f:'me',x:'VETERINARIA'}],say:'El dueño de una veterinaria vio el video de venta y escribió la palabra del final. Ese mensaje enciende el flujo.'},
{node:1,add:[{f:'bot',x:'¡Hola! Soy el asistente de Legión de Agentes. Te hago 4 preguntas rápidas para ver qué podemos automatizar. ¿Cuántos mensajes de clientes reciben al día?'},{f:'me',x:'Como 40, casi todos por WhatsApp'}],say:'Es el asistente que ya pagamos, con otras instrucciones. Empieza el diagnóstico (tarea C10). Las preguntas las define Felipe.'},
{node:1,add:[{f:'bot',x:'¿Qué es lo que más se les olvida o les quita tiempo?'},{f:'me',x:'Los recordatorios de vacunas. Los hacemos a mano y se nos pasan.'}],say:'Cada respuesta queda guardada. Con esto ya se sabe qué agente venderle: recordatorios de vacunas por WhatsApp.'},
{node:2,add:[{f:'bot',x:'Eso lo resolvemos. ¿Te sirve una llamada de 20 minutos el jueves a las 10 a. m.?'},{f:'me',x:'Sí, perfecto'},{f:'bot',x:'Listo, quedó agendada. Te llega la invitación al correo.'}],say:'n8n crea la cita en el calendario de la Legión (tarea S7). Nadie tuvo que contestar a mano.'},
{node:3,add:[{f:'sys',x:'n8n guarda el prospecto y sus respuestas en Mission Control'}],say:'El prospecto aparece en Mission Control con sus respuestas. De ahí sale el borrador de la propuesta, que ustedes aprueban antes de enviarla.'},
{who:'Celular de Felipe',app:'Telegram',head:'Bot de la Legión',node:4,add:[{f:'bot',x:'Nuevo prospecto: veterinaria. Unos 40 mensajes al día. Quiere recordatorios de vacunas. Llamada: jueves a las 10 a. m.',b:['Ver en Mission Control']}],say:'A los dos les llega el aviso. La llamada la hace una persona: el asistente solo prepara el terreno.'}],
build:{f:'Escribe las 4 o 5 preguntas del diagnóstico y revisa cómo habla el asistente.',s:'Copia el asistente de WhatsApp que ya existe y lo conecta al número de la Legión.',c:'Escribe las instrucciones del vendedor y deja el flujo listo para importar.',st:'falta',falta:'un número de WhatsApp para la Legión'}},
{id:'creador',name:'Mensaje de un creador',unit:'Derechos · con IA',col:'green',
nodes:[['IG','Instagram','mensaje nuevo en una cuenta de clips'],['IA','AI Agent','lo clasifica y responde'],['TG','Telegram','urgente a Felipe'],['MC','Mission Control','pone la fuente en pausa']],
steps:[
{who:'Bandeja de Legión Urbana',app:'Instagram',head:'Mensajes · Legión Urbana',node:0,add:[{f:'them',x:'Hola. Soy del equipo de un creador que ustedes recortan. ¿Quién les dio permiso para subir estos clips?'}],say:'Escribe el equipo de un creador. Hoy ese mensaje se puede quedar días sin leer, y es el mayor riesgo de derechos.'},
{node:1,add:[{f:'sys',x:'La IA lo clasifica: derechos, urgente'}],say:'El asistente de Instagram que ya pagamos lee el mensaje y decide de qué se trata.'},
{node:1,add:[{f:'me',x:'Gracias por escribir. Una persona del equipo te responde hoy mismo.'}],say:'Como es de derechos, el asistente no negocia ni promete nada: solo avisa que responde una persona.'},
{who:'Celular de Felipe',app:'Telegram',head:'Bot de la Legión',node:2,add:[{f:'bot',x:'Urgente: el equipo de un creador escribió a Legión Urbana por derechos. Su fuente quedó en pausa hasta que respondas.',b:['Ver mensaje']}],say:'A Felipe le llega el aviso al instante. Los permisos con creadores son su tarea (D-09).'},
{node:3,add:[{f:'sys',x:'Mission Control: fuente en pausa'}],say:'La fuente queda en pausa, como pide la regla de freno del modelo de costos. Lo mismo pasa si el reclamo llega por correo de YouTube.'}],
build:{f:'Decide qué se le responde a cada creador.',s:'Conecta las cuentas de clips al asistente de Instagram.',c:'Escribe las instrucciones para clasificar, deja el flujo listo y hace que el Clipero respete la pausa.',st:'falta',falta:'las cuentas de Instagram de urbano y risas (F6)'}},
{id:'fuentes',name:'«Comenta FUENTES»',unit:'Contenido · con IA',col:'green',
nodes:[['IG','Instagram','comentario nuevo'],['IF','IF','¿dice FUENTES?'],['GH','GitHub','lee fuentes.md del video'],['IG','Instagram','mensaje privado con las fuentes'],['MC','Mission Control','suma la conversación']],
steps:[
{who:'Celular de una seguidora',app:'Instagram',head:'Comentarios · Shackleton y el Endurance',node:0,add:[{f:'sys',x:'Video: ¿cómo volvieron vivos los 28 hombres del Endurance?'},{f:'them',x:'andres_mar: ¿y el barco lo encontraron?'},{f:'me',x:'FUENTES'}],say:'Al final del video la voz dice: «comenta FUENTES y te las mando». Una seguidora lo comenta.'},
{node:1,add:[{f:'sys',x:'n8n revisa el comentario: dice FUENTES'}],say:'n8n filtra: solo responde a quien escribió la palabra. Los demás comentarios no gastan créditos.'},
{node:2,add:[{f:'sys',x:'n8n lee las fuentes del video en GitHub'}],say:'Cada video del Narrador ya tiene su archivo de fuentes verificadas en el repositorio. No hay que escribir nada nuevo.'},
{head:'Mensajes · cuenta de supervivencia',node:3,add:[{f:'bot',x:'¡Hola! Estas son las fuentes del video de Shackleton:'},{f:'bot',x:'1. Royal Geographical Society: cronología de la expedición\n2. Scott Polar Research Institute (Universidad de Cambridge)\n3. UK Antarctic Heritage Trust: el hallazgo del Endurance en 2022\n…y 11 fuentes más.'},{f:'me',x:'¡Gracias! Qué historia.'}],say:'Le llega un mensaje privado con las fuentes reales del video. Es una función oficial de Meta y muestra que nuestro contenido está verificado.'},
{node:4,add:[{f:'sys',x:'Mission Control: +1 conversación en este video'}],say:'Mission Control cuenta cuántas personas pidieron fuentes por video: una señal más de qué temas enganchan.'}],
build:{f:'Deja como profesional la cuenta de Instagram de la línea y aprueba el texto del mensaje.',s:'Conecta la cuenta a la app de Meta y al asistente de Instagram.',c:'Deja el flujo listo y propone la frase «comenta FUENTES» para el cierre de los guiones.',st:'falta',falta:'las cuentas de Instagram de las líneas propias'}}
];
const LBL={hoy:'Se puede empezar hoy',semana:'Esta semana'};
const chipText=b=>b.st==='falta'?'Falta '+b.falta:LBL[b.st];
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let cur=0,step=0,timer=null;

function view(sc,i){let who,app,head,list=[];for(let k=0;k<=i;k++){const st=sc.steps[k];const nw=st.who||who,na=st.app||app,nh=st.head||head;if(nw!==who||na!==app||nh!==head)list=[];who=nw;app=na;head=nh;for(const m of st.add)list.push(Object.assign({isNew:k===i},m))}return{who,app,head,list}}

const tabs=$('tabs');
S.forEach((sc,i)=>{const b=el('button','tab');b.type='button';b.setAttribute('role','tab');b.style.setProperty('--c',C[sc.col]);b.append(el('i'));const t=el('span');t.append(el('b',null,sc.name),el('small',null,sc.unit));b.append(t);b.addEventListener('click',()=>pick(i,true));tabs.append(b)});
const start=$('start');
const order=['resumen','lalo','video','vender','creador','fuentes'];
order.forEach((id,n)=>{const i=S.findIndex(s=>s.id===id);const sc=S[i];const li=el('li');const b=el('button');b.type='button';b.append(el('span','num',String(n+1)));const t=el('span');t.append(el('b',null,sc.name),el('small',null,sc.unit));b.append(t);b.append(el('span','chip '+sc.build.st,chipText(sc.build)));b.addEventListener('click',()=>{pick(i,true);$('stage-band').scrollIntoView({behavior:'smooth',block:'start'})});li.append(b);start.append(li)});

function render(){
const sc=S[cur],st=sc.steps[step],v=view(sc,step),a=APP[v.app];
[...tabs.children].forEach((b,i)=>b.setAttribute('aria-selected',String(i===cur)));
const stage=$('stage');stage.style.setProperty('--c',C[sc.col]);
const scr=$('screen');scr.style.setProperty('--appc',a.c);scr.style.setProperty('--appink',a.ink);scr.style.setProperty('--mebg',a.me);scr.style.setProperty('--meink',a.meInk);scr.style.setProperty('--scr',a.scr);
$('ph-title').textContent=v.head;$('ph-sub').textContent=v.who+' · '+v.app;
const box=$('msgs');box.replaceChildren();
for(const m of v.list){const d=el('div','b '+m.f+(m.isNew?' new':''),m.x);if(m.b){const k=el('div','kb');m.b.forEach(t=>k.append(el('span',null,t)));d.append(k)}box.append(d)}
box.scrollTop=box.scrollHeight;
$('say-n').textContent='Paso '+(step+1)+' de '+sc.steps.length;$('say-p').textContent=st.say;
const nodes=$('nodes');nodes.replaceChildren();
sc.nodes.forEach((n,j)=>{const li=el('li','node '+(j<st.node?'done':j===st.node?'on':'off'));li.append(el('span','k',n[0]));const t=el('span');t.append(el('b',null,n[1]),el('small',null,n[2]));li.append(t);nodes.append(li)});
$('flow-sub').textContent='Cada caja es un nodo del flujo. '+(sc.unit.includes('con IA')?'Este caso gasta créditos de IA.':'Este caso no usa IA.');
const dots=$('dots');dots.replaceChildren();sc.steps.forEach((_,j)=>dots.append(el('i',j<=step?'on':'')));
$('b-prev').disabled=step===0;$('b-next').disabled=step===sc.steps.length-1;
$('b-play').textContent=timer?'Pausar':'Reproducir';
$('build-h').textContent='Para crear «'+sc.name.replace(/[«»]/g,'')+'»';
const ch=$('build-chip');ch.className='chip '+sc.build.st;ch.textContent=chipText(sc.build);
$('build-f').textContent=sc.build.f;$('build-s').textContent=sc.build.s;$('build-c').textContent=sc.build.c;
}
function stop(){if(timer){clearInterval(timer);timer=null}}
function pick(i,setHash){stop();cur=i;step=0;if(setHash&&location.hash!=='#'+S[i].id){try{location.hash=S[i].id}catch(e){}}render()}
function next(){const n=S[cur].steps.length;if(step<n-1){step++;render()}if(step>=n-1&&timer){stop();render()}}
function prev(){if(step>0){step--;render()}}
$('b-next').addEventListener('click',()=>{stop();next()});
$('b-prev').addEventListener('click',()=>{stop();prev()});
$('b-reset').addEventListener('click',()=>{stop();step=0;render()});
$('b-play').addEventListener('click',()=>{if(timer){stop();render();return}const atEnd=step>=S[cur].steps.length-1;if(atEnd)step=0;timer=setInterval(next,2800);if(!atEnd)next();render()});
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight'){stop();next()}else if(e.key==='ArrowLeft'){stop();prev()}});
function fromHash(){const h=location.hash.slice(1);const i=S.findIndex(s=>s.id===h);if(i>=0&&i!==cur)pick(i,false)}
window.addEventListener('hashchange',fromHash);
const h0=S.findIndex(s=>s.id===location.hash.slice(1));
cur=h0>=0?h0:S.findIndex(s=>s.id==='vender');
render();
}
</script>
</body>
</html>
`;
