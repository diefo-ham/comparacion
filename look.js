/* Appearance drawer, in Spanish or English (saved as cmp.look) */
{
const $=s=>document.querySelector(s);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* ---------- appearance: presets, colour wheel, tint, mode, text size, corners, heading style ---------- */
const root=document.documentElement;const X=(e,i)=>window.WLANG==='es'?e:i;
const DEF={ac:'#1e5a38',tint:8,mode:'',size:'m',shape:'soft',type:'serif',sky:'auto',wx:'auto'};
const PRE=[['Sage','#1e5a38',8],['Harbor','#24597a',10],['Clay','#a14d2a',9],['Plum','#5d3f86',10],['Rose','#9c3558',9],['Ink','#34383c',2]];
const SIZE={s:.92,m:1,l:1.1},SHAPE={crisp:[6,5],soft:[14,12],round:[24,18]};
let L=Object.assign({},DEF,ls.get('cmp.look',null)||ls.get('cmp0.look',null)||{ac:ls.get('cmp0.ac',DEF.ac),mode:ls.get('cmp0.mode','')});
const lin=h=>[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)});
const okHue=h=>{const [r,g,b]=lin(h),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return (Math.atan2(.0259040371*l+.7827717662*m-.808675766*s,1.9779984951*l-2.428592205*m+.4505937099*s)*180/Math.PI+360)%360};
const okHex=(Lc,C,h)=>{const a=C*Math.cos(h*Math.PI/180),b=C*Math.sin(h*Math.PI/180),l=(Lc+.3963377774*a+.2158037573*b)**3,m=(Lc-.1055613458*a-.0638541728*b)**3,s=(Lc-.0894841775*a-1.291485548*b)**3;
  return '#'+[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>{v=Math.max(0,Math.min(1,v));v=v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055;return Math.round(v*255).toString(16).padStart(2,'0')}).join('')};
const lum=h=>{const c=lin(h);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
let hue=okHue(L.ac);
const WG='conic-gradient('+Array.from({length:13},(_,i)=>okHex(.62,.14,i*30)).join(',')+')';
function applyLook(){const s=root.style,r=SHAPE[L.shape]||SHAPE.soft;
  s.setProperty('--ac',L.ac);s.setProperty('--on-ac',lum(L.ac)>.38?'#111':'#fff');s.setProperty('--tint',L.tint+'%');s.setProperty('--zoom',SIZE[L.size]||1);
  s.setProperty('--r',r[0]+'px');s.setProperty('--r2',r[1]+'px');s.setProperty('--hf',L.type==='sans'?'"Instrument Sans",system-ui,sans-serif':'Literata,Georgia,serif');
  if(L.mode)root.dataset.theme=L.mode;else delete root.dataset.theme;ls.set('cmp.look',L);if(window.World)World.apply();paintLook()}
const seg=(k,lab,o)=>`<h3>${lab}</h3><div class="seg lkseg">${o.map(([v,l])=>`<button data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
function buildLook(){const lk=$('#look');
  lk.innerHTML=`<header><h2 id="lookh">${X("Apariencia","Appearance")}</h2><button class="x" data-lk="close" aria-label="${X("Cerrar","Close")}">✕</button></header>
  <h3>${X("Combinaciones","Presets")}</h3><div class="presets">${PRE.map(([n,c,t])=>`<button class="pre" data-pre="${n}"><i style="background:linear-gradient(160deg,color-mix(in oklab,${c} ${t*2+8}%,#f3f4f1),color-mix(in oklab,${c} ${t+2}%,#f3f4f1))"><b></b><em style="background:${c}"></em></i>${n}</button>`).join('')}</div>
  <h3>Color</h3><div class="wheelrow"><div class="wheel" id="wheel" role="slider" tabindex="0" aria-label="Accent hue" aria-valuemin="0" aria-valuemax="359" style="--wg:${WG}"><span id="knob"></span><span class="core"></span></div>
  <div class="wside"><b id="hexl"></b><p>${X("Arrastra por el anillo o usa las flechas.","Drag around the ring, or use the arrow keys.")}</p><label class="ghost exact"><input type="color" id="pick" aria-label="Exact colour">${X("Color exacto","Exact colour")}</label></div></div>
  <h3>${X("Tinte del fondo","Background tint")} <span id="tintv"></span></h3><input type="range" id="tint" min="0" max="24" step="1" aria-label="Background tint"><div class="rl"><span>${X("Papel","Paper")}</span><span>${X("Intenso","Wash")}</span></div>
  ${seg('mode',X('Modo','Mode'),[['','Auto'],['light',X('Día','Day')],['dark',X('Noche','Night')]])}
  ${seg('sky',X('Cielo','Sky'),[['auto',X('Reloj','Clock')],['dawn',X('Alba','Dawn')],['day',X('Día','Day')],['dusk',X('Tarde','Dusk')],['night',X('Noche','Night')]])}
  <h3>${X('Clima','Weather')} <span>${X('imaginado, no es pronóstico','imagined, not a forecast')}</span></h3><div class="seg lkseg lkgrid">${[['auto',X('Cambia','Changing')],...Object.keys(World.WX).map(k=>[k,World.WX[k][X(1,0)]])].map(([v,l])=>`<button data-k="wx" data-v="${v}">${l}</button>`).join('')}</div>
  ${seg('size',X('Tamaño del texto','Text size'),[['s',X('Chico','Small')],['m','Normal'],['l',X('Grande','Large')]])}
  ${seg('shape',X('Esquinas','Corners'),[['crisp',X('Rectas','Crisp')],['soft',X('Suaves','Soft')],['round',X('Redondas','Round')]])}
  ${seg('type',X('Títulos','Headings'),[['serif','Serif'],['sans','Sans']])}
  <div class="lkf"><button class="ghost" data-lk="reset">${X("Volver al original","Reset to default")}</button></div>`;
  lk.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.lk==='close')return closeLook();
    if(d.lk==='reset'){L=Object.assign({},DEF);hue=okHue(L.ac);applyLook();return}
    if(d.pre){const p=PRE.find(x=>x[0]===d.pre);L.ac=p[1];L.tint=p[2];hue=okHue(L.ac);applyLook();return}
    if(d.k){L[d.k]=d.v;applyLook()}});
  const wh=$('#wheel'),setHue=h=>{hue=(h+360)%360;L.ac=okHex(.46,.12,hue);applyLook()};
  const fromPt=e=>{const r=wh.getBoundingClientRect();setHue(Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI)};
  wh.addEventListener('pointerdown',e=>{wh.setPointerCapture(e.pointerId);fromPt(e);wh.onpointermove=fromPt});
  wh.addEventListener('pointerup',()=>{wh.onpointermove=null});wh.addEventListener('pointercancel',()=>{wh.onpointermove=null});
  wh.addEventListener('keydown',e=>{const s={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[e.key];if(s){e.preventDefault();setHue(hue+s)}});
  $('#pick').oninput=e=>{L.ac=e.target.value;hue=okHue(L.ac);applyLook()};
  $('#tint').oninput=e=>{L.tint=+e.target.value;applyLook()}}
function paintLook(){const lk=$('#look');if(lk.hidden||!lk.firstChild)return;
  lk.querySelectorAll('[data-pre]').forEach(b=>{const p=PRE.find(x=>x[0]===b.dataset.pre);b.setAttribute('aria-pressed',p[1]===L.ac&&p[2]===L.tint)});
  lk.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(L[b.dataset.k])===b.dataset.v));
  const k=$('#knob'),a=hue*Math.PI/180;k.style.left=75+64*Math.sin(a)+'px';k.style.top=75-64*Math.cos(a)+'px';k.style.background=L.ac;
  $('#wheel').setAttribute('aria-valuenow',Math.round(hue));$('#hexl').textContent=L.ac.toUpperCase();$('#pick').value=L.ac;$('#tint').value=L.tint;$('#tintv').textContent=L.tint?L.tint+'%':'off'}
function openLook(){let lk=$('#look');if(lk.dataset.l!==window.WLANG){lk.innerHTML='';const n=lk.cloneNode(false);lk.replaceWith(n);n.dataset.l=window.WLANG;lk=n;buildLook()}lk.hidden=false;$('#scrim').hidden=false;$('#gear').setAttribute('aria-expanded','true');paintLook();lk.querySelector('.x').focus()}
function closeLook(){$('#look').hidden=true;$('#scrim').hidden=true;$('#gear').setAttribute('aria-expanded','false');$('#gear').focus()}
$('#gear').onclick=openLook;$('#scrim').onclick=closeLook;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#look').hidden)closeLook()});
addEventListener('storage',e=>{if(e.key==='cmp.look'){L=Object.assign({},DEF,ls.get('cmp.look',{}));hue=okHue(L.ac);applyLook()}});
addEventListener('wx',e=>{L.wx=e.detail;paintLook()});
applyLook();
}
