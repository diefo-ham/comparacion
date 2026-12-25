/* The world every page of Admissions lives in: a sky that follows the clock, tonight's real moon, weather that keeps changing (imagined, not a forecast),
   and campuses and cities whose windows light up as each application gets done. */
window.World=(()=>{
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}};
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
const SKY={night:['#0b1030','#1a2257','#3b3a7a','#7a5a94',1],dawn:['#1d2452','#43397a','#96587f','#f0a987',.4],day:['#0f3f66','#1e5e8e','#3d83ab','#a9d2d6',0],dusk:['#1c1640','#4b2a68','#97406a','#f0936a',.55]};
const LAND=Object.assign({plate:PLATE},CAMPUS,EUROPE),US={har:'harvard',col:'columbia',yal:'yale',nyu:'nyu'},EU={boc:'milan',fs:'frankfurt',klu:'hamburg',cu:'bremen',exc:'rochelle'},FOUR=['harvard','columbia','yale','nyu'],FIVE=['rochelle','frankfurt','hamburg','bremen','milan'];
const NAME={harvard:'Harvard',columbia:'Columbia',yale:'Yale',nyu:'NYU'};
const hub=()=>{try{return parent!==window&&parent.HUB?parent.HUB:null}catch(e){return null}};
const KEY=window.WORLD_KEY||'hub.look';let L={},ph='night',W='clear';
const phase=()=>{if(SKY[L.sky])return L.sky;const d=new Date(),h=d.getHours()+d.getMinutes()/60;return h<6||h>=19.5?'night':h<8.75?'dawn':h<15.5?'day':'dusk'};
/* weather: every 45 minutes the dice are rolled again, weighted by the season and by the city's own climate */
const WX={clear:['Clear','Despejado'],clouds:['Cloudy','Nublado'],rain:['Rain','Lluvia'],storm:['Thunder','Tormenta'],snow:['Snow','Nieve'],fog:['Fog','Niebla']},BL=27e5;
const SEAS=[{clear:16,clouds:18,rain:15,storm:5,snow:38,fog:8},{clear:30,clouds:24,rain:29,storm:10,snow:2,fog:5},{clear:44,clouds:20,rain:16,storm:18,snow:0,fog:2},{clear:20,clouds:27,rain:32,storm:7,snow:2,fog:12}];
const CLIM={hamburg:{rain:1.9,clouds:1.3},bremen:{rain:1.7,clouds:1.4},milan:{fog:4,snow:.5},rochelle:{snow:.12,clear:1.9,rain:1.4},frankfurt:{clouds:1.6,snow:.8},harvard:{snow:1.4},yale:{snow:1.1},columbia:{storm:1.3},nyu:{storm:1.3}};
const hs=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return ((h^h>>>15)>>>0)/4294967296};
function auto(city,t){const m=new Date(t).getMonth(),w=SEAS[Math.floor((m+1)%12/3)],c=CLIM[city]||{},e=Object.keys(WX).map(k=>[k,w[k]*(c[k]??1)]);let r=hs((city||'sky')+Math.floor(t/BL))*e.reduce((a,x)=>a+x[1],0);for(const [k,v] of e)if((r-=v)<0)return k;return 'clear'}
const cond=city=>WX[L.wx]?L.wx:auto(city,Date.now());
const GREY={night:'#2a3048',dawn:'#6a6076',day:'#66757f',dusk:'#483b53'},DIM={clear:0,clouds:30,rain:44,storm:62,snow:14,fog:36};
const tint=(c,w)=>DIM[w]?`color-mix(in oklab,${GREY[ph]} ${DIM[w]}%,${c})`:c,ground=w=>w==='snow'?`color-mix(in oklab,#fff 74%,${SKY[ph][2]})`:'#10132e';
/* inline sky for a scene that has a city, so each place gets its own weather */
const vars=city=>{const w=cond(city);return SKY[ph].slice(1,4).map((c,i)=>`--k${i+1}:${tint(c,w)}`).join(';')+`;--hl:${ground(w)}`};
function apply(){L=ls.get(KEY,{})||{};if(!L.wx&&L.snow==='on')L.wx='snow';ph=phase();W=cond('');SKY[ph].slice(0,4).forEach((c,i)=>root.style.setProperty('--k'+i,tint(c,W)));root.style.setProperty('--hl',ground(W));root.dataset.sky=ph;
  document.querySelectorAll('[data-city]').forEach(e=>{e.style.cssText=vars(e.dataset.city)});pills();if(calm.matches)cvs.forEach(o=>o.w=0);kick()}
/* a small button that names the weather; each tap asks for the next kind */
const IC={clear:'<circle cx="10" cy="10" r="4.500" fill="currentColor"/><path d="M10 1.500v2.500M10 16v2.500M1.500 10H4M16 10h2.500M4 4l1.700 1.700M14.300 14.300L16 16M4 16l1.700-1.700M14.300 5.700L16 4"/>',clouds:'<path d="M5.500 15a3.500 3.500 0 0 1 .3-7A4.500 4.500 0 0 1 14.500 8.500 3.300 3.300 0 0 1 14.500 15z" fill="currentColor"/>',rain:'<path d="M5.500 11.500a3.200 3.200 0 0 1 .3-6.300A4.300 4.300 0 0 1 14 5.700a3 3 0 0 1 .3 5.800z" fill="currentColor"/><path d="M7 14l-1 3.500M10.500 14l-1 3.500M14 14l-1 3.500"/>',storm:'<path d="M5.500 11a3.200 3.200 0 0 1 .3-6.300A4.300 4.300 0 0 1 14 5.200a3 3 0 0 1 .3 5.800z" fill="currentColor"/><path d="M11 11.500l-3 4h3l-1.500 3.500"/>',snow:'<path d="M10 2v16M3 6l14 8M3 14l14-8"/>',fog:'<path d="M3 6h14M5 10h12M3 14h12"/>'};
const es=()=>window.WLANG==='es'?1:0;
function pills(){const w=cond('');document.querySelectorAll('.wxp').forEach(b=>{const n=WX[w][es()],a=!WX[L.wx];b.innerHTML=`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[w]}</svg><span>${n}</span>`;b.title=es()?(a?'El clima cambia solo. Toca para elegir otro.':'Clima fijo. Toca para cambiarlo.'):(a?'The weather changes by itself. Tap to pick another.':'Weather held here. Tap to change it.');b.setAttribute('aria-label',`${es()?'Clima':'Weather'}: ${n}. ${b.title}`)})}
document.addEventListener('click',e=>{if(!e.target.closest('.wxp'))return;const k=Object.keys(WX),i=k.indexOf(L.wx),n=WX[L.wx]?(i===k.length-1?'auto':k[i+1]):k[(k.indexOf(cond(''))+1)%k.length];const v=Object.assign({},ls.get(KEY,{}),{wx:n});try{localStorage.setItem(KEY,JSON.stringify(v))}catch(_){}dispatchEvent(new CustomEvent('wx',{detail:n}));apply();if(ls.get(KEY,{}).wx!==n){L.wx=n}});
/* windows: a share of them is lit */
const cache={};
function windows(svg,f){if(f==null)return svg;const re=/fill="#ffd98a"(?: opacity="[^"]*")?|fill="#000" opacity="0\.28"/g,all=svg.match(re)||[],real=all.filter(x=>!x.includes('".16"')).length,ord=[...Array(real).keys()].sort((a,b)=>(a*7919+13)%101-(b*7919+13)%101||a-b),rk=[];ord.forEach((v,i)=>rk[v]=i);let i=0;const on=Math.round(real*Math.max(0,Math.min(1,f)));
  return svg.replace(re,m=>{if(m.includes('".16"'))return m;return rk[i++]<on?(m.includes('#000')?'fill="#ffd98a" opacity="0.85"':m):'fill="#0d1026" opacity="0.6"'})}
const land=(k,f)=>{const key=k+':'+(f==null?'x':Math.round(f*50));return cache[key]||(cache[key]=`<svg class="wl" viewBox="0 0 300 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${windows(LAND[k],f)}</svg>`)};
const hills=()=>`<svg class="wh" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70Q150 20 330 58T680 44T1000 52T1200 34V120H0z" fill="var(--k1)" opacity=".55"/><path d="M0 92Q200 56 420 84T820 76T1200 84V120H0z" fill="var(--hl)"/></svg>`;
/* the moon as it really is on a given day */
const SYN=29.530588853,age=d=>(((+d-Date.UTC(2000,0,6,18,14))/864e5/SYN)%1+1)%1;
const moonName=p=>p<.03||p>.97?'New moon':p<.22?'Waxing crescent':p<.28?'First quarter':p<.47?'Waxing gibbous':p<.53?'Full moon':p<.72?'Waning gibbous':p<.78?'Last quarter':'Waning crescent';
function moon(d,cls='mn'){const n=new Date(+d);if(!n.getHours())n.setHours(22);const p=age(n),k=Math.cos(2*Math.PI*p),wax=p<.5,rx=Math.abs(k)*20;
  return `<svg class="${cls}" viewBox="-22 -22 44 44" role="img" aria-label="${moonName(p)}"><title>${moonName(p)}</title><circle r="20" fill="currentColor" opacity=".16"/><path d="M0-20A20 20 0 0 ${wax?1:0} 0 20A${rx.toFixed(2)} 20 0 0 ${wax?(k>0?0:1):(k>0?1:0)} 0-20z" fill="currentColor"/><g fill="#8d86a8" opacity=".2"><circle cx="-6" cy="-7" r="4"/><circle cx="6" cy="2" r="5.500"/><circle cx="-5" cy="9" r="3"/><circle cx="9" cy="-10" r="2"/></g></svg>`}
/* sky canvas: stars, thin cloud, the odd shooting star, snow */
const cvs=new Set();let raf=0,lt=0;const R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function draw(o,t){const cv=o.cv,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const d=Math.min(2,devicePixelRatio||1);if(o.w!==w||o.h!==h){cv.width=w*d;cv.height=h*d;o.w=w;o.h=h}
  const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
  const now=cond(cv.dataset.c||''),x=o.x||(o.x={});for(const k in WX){const g=k===now?1:0;x[k]=x[k]==null||calm.matches?g:x[k]+(g-x[k])*.035}
  const wet=x.rain+x.storm,cover=Math.min(1,x.clouds*.75+wet*.92+x.snow*.35+x.fog*.7),a=SKY[ph][4]*(1-cover);
  if(a>.02){c.fillStyle='#eef1ff';const n=Math.min(260,Math.round(w*h/3600));for(let i=0;i<n;i++){const y=R(i+900)*h*.78;c.globalAlpha=a*(.35+.5*R(i+50))*(1-y/h*.8)*(calm.matches?1:.75+.25*Math.sin(t/900+i));c.beginPath();c.arc(R(i)*w,y,.5+R(i+300)*1.1,0,7);c.fill()}
    if(ph==='night'&&cover<.3&&!calm.matches){const T=13e3,k=Math.floor(t/T),e=(t%T)/900;if(e<1){const x=w*(.2+.6*R(k)),y=h*(.06+.2*R(k+7)),x1=x+e*220,y1=y+e*80,g=c.createLinearGradient(x1-90,y1-33,x1,y1);g.addColorStop(0,'#fff0');g.addColorStop(1,'#fff');c.globalAlpha=1-e;c.strokeStyle=g;c.lineWidth=1.6;c.beginPath();c.moveTo(x1-90,y1-33);c.lineTo(x1,y1);c.stroke()}}}
  const T=calm.matches?0:t/1000;
  /* a rainbow, when daylight comes back after rain */
  if(now==='clear'&&ph!=='night'&&!WX[L.wx]&&/rain|storm/.test(auto(cv.dataset.c||'',Date.now()-BL))){['#ff6b6b','#ffb15e','#ffe66d','#6fd08c','#5aa9ff','#a57bff'].forEach((k,i)=>{c.strokeStyle=k;c.globalAlpha=.26*x.clear;c.lineWidth=5;c.beginPath();c.arc(w*.68,h*1.02,Math.min(w*.42,h*.82)-i*5,Math.PI,0);c.stroke()})}
  /* clouds: pale wisps in good weather, a darker bank when it rains */
  const puff=(X,Y,s)=>{c.beginPath();for(const [p,q,r] of [[-1.5,.15,.62],[-.7,-.2,.86],[.2,-.42,1],[1,-.1,.8],[1.7,.2,.55]]){c.moveTo(X+p*s+r*s,Y+q*s);c.arc(X+p*s,Y+q*s,r*s,0,7)}c.rect(X-1.6*s,Y+.1*s,3.4*s,.62*s);c.fill()};
  const nb=Math.max(5,Math.round(w/190));for(let i=0;i<nb;i++){const sp=w+520,X=((R(i+3)*sp+T*(5+R(i)*7)*(1+x.storm*2.5))%sp)-260,Y=h*(.05+.22*R(i+20)),s=30+R(i+9)*44;
    if(cover>.04){c.fillStyle=ph==='night'||wet>.5?'#141a2e':'#fff';c.globalAlpha=(wet>.5?.3:ph==='night'?.26:.17)*cover;puff(X,Y,s)}
    if(ph!=='night'&&x.clear>.1&&i<5){c.save();c.translate(X,h*(.14+.42*R(i+20)));c.scale(1,.16);const r=90+R(i+9)*110,g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#ffffff40');g.addColorStop(1,'#fff0');c.globalAlpha=x.clear;c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}}
  if(x.snow>.02){c.fillStyle='#fff';const n=Math.min(130,Math.round(w*h/5600))*x.snow;for(let i=0;i<n;i++){const z=.4+R(i+70)*.9,Y=(R(i+500)*h+T*z*26)%(h+12)-6,X=(R(i+200)*w+Math.sin(T*.5*z+i)*16+w)%w;c.globalAlpha=(.3+.5*z*.7)*x.snow;c.beginPath();c.arc(X,Y,z*1.9,0,7);c.fill()}}
  if(wet>.02){const n=Math.min(260,w*h/3300)*(x.rain*.75+x.storm),sl=.12+x.storm*.2;c.strokeStyle='#d5e4ff';c.lineCap='round';for(let i=0;i<n;i++){const z=.55+R(i+41)*.7,l=9+z*13,Y=(R(i+610)*h+T*z*640)%(h+40)-20,X=(((R(i+220)*(w+200)-Y*sl)%(w+60))+w+60)%(w+60)-30;c.globalAlpha=(.16+z*.22)*Math.min(1,wet);c.lineWidth=.7+z*.6;c.beginPath();c.moveTo(X,Y);c.lineTo(X-l*sl,Y+l);c.stroke()}
    c.lineWidth=1;for(let i=0;i<n/7;i++){const e=(T*1.7+R(i+77))%1,X=R(i+880+Math.floor(T*1.7+R(i+77))*13)*w,Y=h*(.86+.12*R(i+31));c.globalAlpha=.42*(1-e)*Math.min(1,wet);c.beginPath();c.ellipse(X,Y,1+e*7,.5+e*2,0,0,7);c.stroke()}}
  /* lightning: one soft flash at a time, seconds apart */
  if(x.storm>.4&&!calm.matches){const P=8.5,k=Math.floor(T/P),e=(T%P)-R(k+5)*4;if(e>0&&e<.55&&R(k+90)>.25){const f=1-e/.55;c.globalAlpha=.16*f*x.storm;c.fillStyle='#dfe7ff';c.fillRect(0,0,w,h);if(e<.3){let X=w*(.12+.76*R(k+33)),Y=0;c.globalAlpha=.9*f;c.strokeStyle='#fdf7d8';c.shadowColor='#cdd8ff';c.shadowBlur=14;c.lineWidth=2;c.beginPath();c.moveTo(X,Y);for(let i=0;i<8;i++){X+=(R(k*9+i)-.5)*46;Y+=h*.075;c.lineTo(X,Y);if(i===4){c.lineTo(X+30,Y+h*.09);c.moveTo(X,Y)}}c.stroke();c.shadowBlur=0}}}
  if(x.fog>.02){for(let i=0;i<7;i++){const X=((R(i+15)*w*1.6+T*(6+i*2))%(w*1.8))-w*.4,Y=h*(.42+i*.09),r=w*.42+120;c.save();c.translate(X,Y);c.scale(1,.13);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#e4e9f3');g.addColorStop(1,'#e4e9f300');c.globalAlpha=.3*x.fog;c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}}
  c.globalAlpha=1}
function loop(t){raf=0;cvs.forEach(o=>{if(!document.contains(o.cv))cvs.delete(o)});if(t-lt>38){lt=t;cvs.forEach(o=>draw(o,t))}if(cvs.size&&!calm.matches&&!document.hidden)raf=requestAnimationFrame(loop)}
const kick=()=>{if(calm.matches)cvs.forEach(o=>draw(o,0));else if(!raf&&cvs.size&&!document.hidden)raf=requestAnimationFrame(loop)};
const mount=el=>{(el||document).querySelectorAll('canvas.sk').forEach(cv=>{if(![...cvs].some(o=>o.cv===cv))cvs.add({cv,w:0,h:0})});kick()};
document.addEventListener('visibilitychange',kick);addEventListener('resize',()=>{if(calm.matches)kick()});
const cv='<canvas class="sk" aria-hidden="true"></canvas>',cvOf=c=>`<canvas class="sk" data-c="${c}" aria-hidden="true"></canvas>`;
/* a strip of scenery: which lands stand on the horizon, and how lit each one is */
function strip(el,ks,fr,extra=''){const k=JSON.stringify([ks,(fr||[]).map(f=>f==null?null:Math.round(f*50)),extra]);if(el.dataset.k===k)return;el.dataset.k=k;const city=ks.length===1&&LAND[ks[0]]&&ks[0]!=='plate'?ks[0]:'';if(city){el.dataset.city=city;el.style.cssText=vars(city)}else if('city'in el.dataset){delete el.dataset.city;el.style.cssText=''}
  el.innerHTML=(city?cvOf(city):cv)+hills()+(ks==='bridge'?`<svg class="wb" viewBox="${innerWidth<700?'0 0 470 150':'0 0 900 150'}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${windows(BRIDGE,fr[0])}</svg>`:`<div class="wr n${ks.length}">${ks.map((x,i)=>`<span>${land(x,fr?fr[i]:null)}</span>`).join('')}</div>`)+extra;mount(el)}
/* a string of lights with one bulb a day, up to the last deadline */
function garland(t,marks,add,fmt){const ds=Object.keys(marks).filter(d=>d>=t).sort();if(!ds.length)return '';const last=ds[ds.length-1],N=20;let d=add(last,1-N);if(d>t)d=t;const days=[];for(;d<=last&&days.length<40;d=add(d,1))days.push(d);const n=days.length,X=i=>(i+.5)/n*100,Y=x=>14+24*Math.sin(Math.PI*((x/100*3)%1));
  const col=['#ff6b6b','#ffd166','#5fd39a','#6fb7ff','#ff9f5a'];let wire='M0 14';for(let x=1;x<=100;x++)wire+=`L${x} ${Y(x).toFixed(1)}`;let row=0;
  return `<div class="gar" role="img" aria-label="${ds.map(x=>`${fmt(x)}: ${marks[x].join(', ')}`).join('. ')}"><svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="${wire}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.400" vector-effect="non-scaling-stroke"/></svg>${days.map((x,i)=>{const m=marks[x],now=x===t,past=x<t,lb=now||m,ed=i>n*.9?' r':m&&marks[add(x,1)]?' r':'';const low=m&&marks[add(x,-1)]?' low':'';return `<i class="${past?'out':''}${now?' tdy':''}${m?' due':''}" style="left:${X(i)}%;top:${Y(X(i)).toFixed(1)}px;--b:${col[i%5]};--dl:${(i%7)*.4}s">${lb?`<b class="${ed}${low}">${now?'Today':fmt(x)}${m?`<u>${m.join(', ')}</u>`:''}</b>`:''}</i>`}).join('')}</div>`}
/* the header of each tracker */
function tracker(src){const H=hub();if(H)root.classList.add('inhub');const el=document.createElement('header');el.className='thero';document.querySelector('.shell').before(el);
  const up=()=>{try{const pg=location.hash.slice(1)||'start',f=window.HUBX?HUBX.feed():null,all=f&&f.total?f.done/f.total:0,slim=!!document.querySelector('#main .flow')||pg==='vb'||pg==='cal';el.classList.toggle('slim',slim);
      if(src==='us'){const S=prog(HUBX.plan()),fr=k=>(S.find(s=>US[s.id]===k)||{}).f??all,k=US[pg];strip(el,k?[k]:FOUR,k?[fr(k)]:FOUR.map(fr),k&&H&&H.data?`<button class="tdat" data-wd="${k}">See ${NAME[k]}’s data</button>`:'')}
      else if(src==='aid')US[pg]?strip(el,[US[pg]],[null]):strip(el,'bridge',[all]);
      else EU[pg]?strip(el,[EU[pg]],[null]):strip(el,FIVE,FIVE.map(()=>.25+all*.75))}catch(e){}};
  el.onclick=e=>{const b=e.target.closest('[data-wd]');if(b&&H)H.data(b.dataset.wd)};
  new MutationObserver(up).observe(document.querySelector('#main'),{childList:true});addEventListener('hashchange',()=>setTimeout(up,0));up()}
/* how far each US application is, from the plan */
const prog=P=>P.schools.map(s=>{const its=P.items.filter(x=>(x.pgs.includes(s.id)||x.pgs.includes('cmn'))&&!x.sub&&x.pgs[0]!=='wait'),d=its.filter(x=>x.st==='done').length,sent=(P.items.find(x=>x.id===s.sub)||{}).st==='done';return {id:s.id,name:s.name,due:s.due,sent,left:its.filter(x=>x.st!=='done'&&x.st!=='wait').length,f:sent?1:its.length?d/its.length:0}});
apply();addEventListener('storage',e=>{if(e.key===KEY)apply()});setInterval(()=>{if(phase()!==ph||cond('')!==W||document.querySelector('[data-city]'))apply()},6e4);
return {pill:()=>{setTimeout(pills,0);return '<button class="wxp"></button>'},vars,cvOf,cond,WX,apply,mount,moon,land,hills,strip,garland,tracker,prog,cv,US,EU,FOUR,FIVE,night:()=>SKY[ph][4]};
})();
