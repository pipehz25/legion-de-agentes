import fs from 'node:fs';
const t=fs.readFileSync('index.html','utf8');
const js=t.slice(t.indexOf('const INK'), t.indexOf('const main = document'));
const cab=`<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Permanent+Marker&display=swap" rel="stylesheet"><style>html,body{margin:0}text{font-family:"Patrick Hand";fill:#23201d}.marc{font-family:"Permanent Marker"}svg{display:block}</style>`;
const pag=(w,h,vb,cuerpo)=>`${cab}<svg id="s" width="${w}" height="${h}" viewBox="${vb}"></svg><script>${js}
const DEFS='<defs>'+FILTROS+ACUA+'</defs>';
document.getElementById('s').innerHTML=DEFS+(${cuerpo})();</script>`;
// Logo: el Inspector con la lupa en el ojo
fs.writeFileSync('logo.html', pag(800,800,'0 0 800 800',`()=>{
  let s='<rect width="800" height="800" fill="#4fb286"/>';
  let rayos=''; for(let i=0;i<24;i+=2){const a=i*Math.PI/12-0.13,b=(i+1)*Math.PI/12-0.13; rayos+='<path d="M400 420 L'+(400+900*Math.cos(a))+' '+(420+900*Math.sin(a))+' L'+(400+900*Math.cos(b))+' '+(420+900*Math.sin(b))+' Z" fill="#5fc398"/>';}
  s+=rayos;
  let d=[ [150,300,-24],[652,250,22],[682,560,-16],[128,540,18] ].map(p=>billete(p[0],p[1],p[2],1.25)).join('');
  d+=inspector('lg',{x:400,y:1226,k:1.78,ex:'listo',m:0.2});
  const cx=466, cy=466;
  d+=P('M'+(cx+84)+' '+(cy+86)+' L'+(cx+176)+' '+(cy+192),{w:46})+P('M'+(cx+84)+' '+(cy+86)+' L'+(cx+176)+' '+(cy+192),{w:30,s:'#8c5a2f'});
  d+=C(cx,cy,104,{f:'#eef7fb',w:34})+C(cx,cy,104,{w:20,s:'#f2c53d'})+C(cx,cy,91,{w:6});
  d+='<ellipse cx="'+cx+'" cy="'+(cy+6)+'" rx="34" ry="47" fill="#23201d"/><circle cx="'+(cx+14)+'" cy="'+(cy-16)+'" r="15" fill="#fff"/>';
  d+=P('M'+(cx-54)+' '+(cy-54)+' Q'+(cx)+' '+(cy-80)+' '+(cx+54)+' '+(cy-60),{w:18});
  d+=P('M'+(cx-72)+' '+(cy+30)+' Q'+(cx-64)+' '+(cy+54)+' '+(cx-46)+' '+(cy+66),{w:10,s:'#ffffff'});
  return s+'<g filter="url(#t0)">'+d+'</g>';
}`));
// Banner 2560x1440 (zona segura: x 507-2053, y 508-932)
fs.writeFileSync('banner.html', pag(2560,1440,'0 0 2560 1440',`()=>{
  let s='<g transform="scale(1.3334)">'+e3().replace(/<g id="rojo3"[\\s\\S]*$/,'')+'</g>';
  s=s.replace(/<g id="letrero"[\\s\\S]*?<\\/g>/,'');
  s+='<rect width="2560" height="1440" fill="#fbf5e6" opacity="0.28"/>';
  let d=P('M520 512 L2044 500 L2056 934 L508 944 Z',{f:'#fffdf6',w:9})+P('M536 528 L2030 516 L2040 918 L524 928 Z',{w:2.5,o:0.35});
  d+=TX(1370,668,'EL INSPECTOR',{t:120,g:3.5})+'<text x="1370" y="824" font-size="176" text-anchor="middle" class="marc" style="fill:#d4352b">BILLETE</text>'+TX(1290,900,'El dinero siempre deja huellas',{t:62,g:1.2});
  d+=inspector('bn',{x:740,y:930,k:0.68,ex:'listo',m:0.6,izq:[[-150,-230],[-120,-150]],der:[[190,-240],[232,-330]],obj:P('M232 -330 L262 -400',{w:26})+P('M232 -330 L262 -400',{w:16,s:'#8c5a2f'})+C(288,-462,64,{f:'#eef7fb',w:20})+C(288,-462,64,{w:12,s:'#f2c53d'})+TX(288,-436,'$',{t:84,g:3,c:'#2f7a3d'})});
  d+='<g transform="rotate(-7 1890 858)">'+P('M1758 816 h268 v84 h-268 z',{s:ROJO,w:9,f:'rgba(255,253,246,0.9)'})+'<text x="1892" y="875" font-size="41" text-anchor="middle" class="marc" style="fill:'+ROJO+'">NO CUADRA</text></g>';
  return s+'<g filter="url(#t0)">'+d+'</g>';
}`));
