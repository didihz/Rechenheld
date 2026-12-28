/* Fibo – Ablauf: Eingabe, Kamera, Rechenfragen, Karte, Garderobe, Lernstand. */
(()=>{
const F=FiboWelt,G=FiboGrafik,L=FiboLernen,Wg=FiboWeg,Ton=FiboTon,T=RHA.T,K=F.K,$=i=>document.getElementById(i),LVL=5,WELTZ=6;
const cv=$('bild'),c=cv.getContext('2d',{alpha:false}),ueb=$('ueber'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- Spielstand (nur auf diesem Gerät) ---- */
const LEER=()=>({v:1,L:null,mz:0,lv:{},hat:['fibo','rot'],skin:'fibo',cape:'rot',hut:'',endlos:0,blitz:{},tag:'',ton:true,musik:true,wo:1,gesehen:{},zeit:0});
let S=LEER();try{const a=JSON.parse(localStorage.getItem('rhFibo')||'null');if(a&&a.v==1)S=Object.assign(LEER(),a)}catch(e){}
function sichern(){try{localStorage.setItem('rhFibo',JSON.stringify(S))}catch(e){}}
function vorgabe(){const m=location.hash.match(/^#k([5-9])((?:-[a-z]{3})*)$/);if(!m)return null;return {k:+m[1],nur:m[2].split('-').filter(x=>T[x])}}
const VG=vorgabe();if(VG&&S.L){if(VG.nur.length)S.L.nur=VG.nur;if(VG.k!=S.L.k){S.L.k=VG.k}}
Ton.ton(S.ton);Ton.musikAn(S.musik);

/* ---- Bildgröße ---- */
let vw=800,vh=450,z=1,px=1,modus='titel',W=null,cam={x:0,y:0},zeit=0,halt=0,wackel=0,teilchen=[],aktiv=null,serie=0,lvinfo=null,pausiert=false,BL=null,schau=null;
function mass(){const b=$('buehne').getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);const w=Math.max(200,b.width),h=Math.max(150,b.height);z=Math.min(h/560,w/545);if(h>620&&w>900)z=Math.min(h/620,w/900);px=Math.min(d,2600/w);cv.width=Math.round(w*px);cv.height=Math.round(h*px);vw=w/z;vh=h/z}
addEventListener('resize',mass);addEventListener('orientationchange',()=>setTimeout(mass,250));

/* ---- Eingabe ---- */
const ein={l:0,r:0,j:0,jd:0,ad:0,od:0};
const TA={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',Space:'j',ArrowUp:'j',KeyW:'j',ShiftLeft:'a',ShiftRight:'a',KeyX:'a',KeyE:'o',Enter:'o',ArrowDown:'o',KeyS:'o'};
addEventListener('keydown',e=>{if(e.target.matches&&e.target.matches('input,textarea'))return;if(modus=='tresor'){tresorTaste(e);return}
 if((e.code=='Escape'||e.code=='KeyP')&&(modus=='spiel'||modus=='blitz')){e.preventDefault();pausiert?weiter():pause();return}
 const t=TA[e.code];if(!t||modus!='spiel'&&modus!='blitz'||pausiert)return;e.preventDefault();if(e.repeat)return;document.body.classList.remove('finger');Ton.start();
 if(modus=='blitz'){if(t=='j')blitzSpur(-1);if(t=='o')blitzSpur(1);return}
 if(t=='j'){ein.j=1;ein.jd=1}else if(t=='a')ein.ad=1;else if(t=='o')ein.od=1;else ein[t]=1});
addEventListener('keyup',e=>{const t=TA[e.code];if(t=='j')ein.j=0;if(t=='l'||t=='r')ein[t]=0});
addEventListener('blur',()=>{ein.l=ein.r=ein.j=0});
addEventListener('pointerdown',e=>{if(e.pointerType!='mouse')document.body.classList.add('finger');Ton.start()},true);
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('finger');
const lauf=$('lauf'),lp=new Map();
function laufen(){let l=0,r=0;for(const x of lp.values())x<0?l=1:r=1;ein.l=l&&!r?1:0;ein.r=r?1:0;lauf.children[0].classList.toggle('an',!!ein.l);lauf.children[1].classList.toggle('an',!!ein.r)}
const seite=e=>{const b=lauf.getBoundingClientRect();return e.clientX-(b.left+b.width/2)};
lauf.addEventListener('pointerdown',e=>{e.preventDefault();lauf.setPointerCapture(e.pointerId);lp.clear();lp.set(e.pointerId,seite(e));laufen()});
lauf.addEventListener('pointermove',e=>{if(lp.has(e.pointerId)){lp.set(e.pointerId,seite(e));laufen()}});
for(const n of ['pointerup','pointercancel','lostpointercapture'])lauf.addEventListener(n,e=>{lp.delete(e.pointerId);laufen()});
function taste(id,an,aus){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('an');an()});for(const n of ['pointerup','pointercancel'])b.addEventListener(n,()=>{b.classList.remove('an');aus&&aus()})}
taste('tSprung',()=>{ein.j=1;ein.jd=1},()=>{ein.j=0});taste('tStoss',()=>{ein.ad=1});taste('tOeffnen',()=>{ein.od=1});
$('buehne').addEventListener('pointerdown',e=>{if(modus=='blitz'&&!pausiert&&!e.target.closest('button')){const b=cv.getBoundingClientRect();blitzSpur((e.clientY-b.top)<BL.y*z?-1:1)}});
for(const n of ['touchmove','gesturestart'])document.addEventListener(n,e=>{if(!e.target.closest('#ueber'))e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if((modus=='spiel'||modus=='blitz')&&!pausiert)pause();sichern()}});
$('pause').onclick=()=>pause();

/* ---- Teilchen ---- */
function sprueh(x,y,n,f,o={}){if(ruhig)n=Math.min(n,4);for(let i=0;i<n&&teilchen.length<220;i++){const a=o.w??Math.random()*6.283,v=(o.v||180)*(.4+Math.random()*.8);teilchen.push({x,y,vx:Math.cos(a+(o.st?(Math.random()-.5)*o.st:0))*v,vy:Math.sin(a+(o.st?(Math.random()-.5)*o.st:0))*v-(o.auf||0),g:o.g??700,t:0,d:(o.d||.6)*(.7+Math.random()*.6),r:(o.r||5)*(.6+Math.random()*.8),f:Array.isArray(f)?f[i%f.length]:f,a:o.a||'k'})}}
const schrift=(x,y,s,f='#fff',g=22)=>teilchen.push({x,y,vx:0,vy:-60,g:0,t:0,d:1.1,s,f,r:g,a:'s'});
const BUNT=['#ff6b6b','#ffd43b','#51cf66','#4dabf7','#cc5de8'];

/* ---- Ansagen ---- */
function ansage(h,art='',d=2.4){const e=document.createElement('div');e.className=art;e.style.setProperty('--d',d+'s');e.innerHTML=h;const a=$('ansage');while(a.children.length>1)a.firstChild.remove();a.append(e);setTimeout(()=>e.remove(),d*1000)}

/* ---- Level starten ---- */
const lkey=(w,n)=>w+'-'+n;
function levelStart(w,n,o={}){zu();const kraft=F.kraefte(w);let par={welt:w,seed:w*101+n*17+3,stationen:n==1&&w==1?4:4+(n>3),teile:2,schwer:w*.62+n*.12,kraft};
 if(w==1)par.arten={1:['block'],2:['block','tuer'],3:['kanone','block','tuer'],4:['tresor','block','kanone','tuer']}[n];
 if(o.tag){const d=new Date(),s=d.getFullYear()*372+d.getMonth()*31+d.getDate();par={welt:s%WELTZ+1,seed:s*7919,stationen:5,teile:2,schwer:2,kraft:F.kraefte(6)}}
 if(o.endlos){const h=hoechste();par={welt:Math.max(1,Math.min(WELTZ,1+(Math.random()*Math.max(2,h.w)|0))),seed:Math.random()*1e9|0,stationen:40,teile:2,schwer:.8,endlos:true,kraft:F.kraefte(Math.max(2,h.w))}}
 W=n=='boss'?F.arena({welt:w,kraft}):F.level(par);
 lvinfo={w,n,...o,rg:0,rf:0,mzr:0,kraft0:S.L.kraft,meld:[],t0:performance.now()};modus='spiel';pausiert=false;serie=0;teilchen=[];aktiv=null;$('labels').innerHTML='';$('frage').hidden=true;
 cam.x=0;cam.y=F.BODEN*K+70-vh;$('hud').hidden=false;$('weg').hidden=n=='boss'||!!o.endlos;$('tasten').hidden=false;$('tStoss').hidden=!W.kraft.stoss;mass();hud();Ton.musik(W.welt,n=='boss');
 if(n=='boss'){ansage(`${BOSSN[w]}<small>Weich aus. Wenn er müde wird, triff die richtige Antwort!</small>`,'',3.4)}
 else{ansage(o.tag?'Level des Tages':o.endlos?'Endloslauf<small>Wie weit kommst du?</small>':`${G.WELTEN[w].name} · ${n}`,'',1.8);
  const neu={2:['doppel','Doppelsprung!','Drück in der Luft noch mal Sprung.'],3:['stoss','Kapenstoß!','Stoß zerschlägt Kisten und Gegner. (Tablet: „Stoß“, PC: Umschalt)'],4:['gleiten','Gleiten!','Halt Sprung in der Luft gedrückt.'],5:['herz','Ein Herz mehr!','Du hast jetzt vier Herzen.'],6:['magnet','Münzmagnet!','Münzen fliegen dir jetzt zu.']}[w];
  if(neu&&n==1&&!S.gesehen[neu[0]]&&!o.tag&&!o.endlos){S.gesehen[neu[0]]=1;setTimeout(()=>ansage(`Neue Kraft: ${neu[1]}<small>${neu[2]}</small>`,'auf',4.5),1700);Ton.spiel('gabe')}
  if(w==1&&n==1&&!S.lv['1-1'])setTimeout(()=>modus=='spiel'&&ansage(document.body.classList.contains('finger')?'Lauf mit ◀ ▶ und tippe auf Sprung':'Pfeiltasten laufen · Leertaste springt','hin',3.6),1900)}}
const BOSSN=['','Der Riesenklecks','Kristallkralle','Sturmschwinge','Frosti Frostklecks','Der Glutklecks','Der Fehlerteufel'];
function hud(){const h=W.h;$('herzen').innerHTML=Array.from({length:Math.max(h.max,h.herz)},(x,i)=>`<i class="herz${i<h.herz?'':' leer'}"></i>`).join('');$('hmuenzen').textContent=h.muenzen+lvinfo.mzr;
 $('hsterne').hidden=!!W.boss||!!lvinfo.endlos;$('hsterne').innerHTML=[0,1,2].map(i=>h.sterne.includes(i)?'<em>★</em>':'<s>★</s>').join('');$('hserie').hidden=serie<2;$('hserie').textContent='Serie '+serie}

/* ---- Rechenfragen ---- */
const WIE={block:'Spring von unten an die richtige Antwort',tuer:'Geh zur richtigen Tür und öffne sie',kanone:'Spring oben in die richtige Kanone'};
function kopf(a){const t=T[a.id];return `<span class="th" style="background:${t.col}">${t.name}</span><span class="stufe">${[1,2,3].map(i=>`<i class="${i<=a.l?'an':''}"></i>`).join('')}</span>`}
function hilfe(a,voll){const s=Wg.schritte(a.id,a.t)||[T[a.id].ex],b=Wg.bild(a.id,a.t);return `<div class="hilfe">${b||''}<div>${(voll?s:s.slice(0,Math.max(1,s.length-1)).slice(0,voll?9:s.length>2?2:1)).map(x=>`<p>${x}</p>`).join('')}</div></div>`}
function fragen(s){const a=L.aufgabe(S.L,s.a=='tresor');aktiv={s,a,t0:performance.now(),tipp:false,fertig:false};s.antw=s.a=='tresor'?null:a.o;s.auf=a;Ton.spiel('station');if(s.a!='tresor')zeigFrage()}
function zeigFrage(h=''){const {a,s}=aktiv,f=$('frage');f.className='';f.hidden=true;void f.offsetWidth;f.innerHTML=`<div class="kopf">${kopf(a)}<span class="wie">${WIE[s.a]||''}</span></div><div class="q">${teile(a.t.q)}</div>${h||`<div class="fuss"><button class="tipp" id="btipp">Tipp</button></div>`}`;f.hidden=false;const b=$('btipp');if(b)b.onclick=()=>{aktiv.tipp=true;Ton.spiel('klick');zeigFrage(hilfe(a,false))};labels()}
/* Zeichnung neben den Text setzen */
function teile(q){const m=q.match(/<svg class="fig".*?<\/svg>/s);return m?m[0]+`<span>${q.replace(m[0],'')}</span>`:`<span>${q}</span>`}
function labels(){const s=aktiv&&aktiv.s,b=$('labels');b.innerHTML='';if(!s||!s.antw)return;s.antw.forEach((h,i)=>{const d=document.createElement('div');d.innerHTML=h;d.dataset.i=i;const l=Wg.text(h).length;d.style.fontSize=(l>14?14.5:l>10?18:l>7?21:27)+'px';b.append(d)})}
function labelsLegen(){const s=aktiv&&aktiv.s;if(!s||!s.antw)return;const n=s.antw.length,yy={block:F.BLOCKU-34,tuer:F.BODEN*K-165,kanone:F.BODEN*K-51}[s.a];[...$('labels').children].forEach((d,i)=>{const x=(F.feld(W,s,i,n)-cam.x)*z,y=(yy-cam.y+(s.a=='block'?Math.sin(zeit*2.4+i)*2.5:0))*z;d.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${z})`;d.classList.toggle('aus',s.fehlt.includes(i))})}
function melde(m){for(const x of m){lvinfo.meld.push(x);if(x.art=='auf'){ansage(`${x.name}: Stufe ${x.l} geschafft!`,'auf',2.8);Ton.spiel('aufstieg');sprueh(W.h.x,W.h.y-40,40,BUNT,{v:420,d:1.1,a:'p'})}
 if(x.art=='ab')ansage(`Wir üben kurz eine Stufe leichter<small>${x.name}, Stufe ${x.l}</small>`,'hin',3);if(x.art=='basis')ansage(`Erst die Grundlage: ${x.name}<small>Das hilft dir bei ${x.vonName}.</small>`,'hin',3.4);if(x.art=='zurueckZu')ansage(`Jetzt wieder: ${x.name}`,'auf',2.6)}
 if(S.L.neueKlasse){ansage(`Neue Themen aus Klasse ${S.L.neueKlasse}!`,'auf',3);delete S.L.neueKlasse}}
const LOB=['Stark!','Genau!','Treffer!','Super!','Volltreffer!','Klasse!'];
function lohn(x,y,erst){if(erst){serie++;lvinfo.rg++;const b=8+Math.min(serie,6)*2;lvinfo.mzr+=b;schrift(x,y-46,serie>1?`Serie ${serie}! +${b}`:`${LOB[Math.random()*6|0]} +${b}`,'#ffe14d',26);sprueh(x,y,30,BUNT,{v:340,d:1,a:'p'});Ton.spiel('richtig',serie-1);
  if(serie==3){W.h.schild=1;ansage('3er-Serie: Schild für dich!','gut',1.9)}if(serie==5){W.h.magnet=20;ansage('5er-Serie: Münzmagnet!','gut',1.9)}if(serie==7){W.h.turbo=8;ansage('7er-Serie: Turbo!','gut',1.9)}}
 else{lvinfo.mzr+=3;schrift(x,y-46,'Geschafft! +3','#fff');Ton.spiel('richtig',0)}}
function antwort(d){const {s,a}=aktiv||{};if(!a||aktiv.fertig||d.s!==s)return;const ok=a.o[d.i]===a.t.ah,erst=s.versuche==0,dt=(performance.now()-aktiv.t0)/1000;
 if(ok){aktiv.fertig=true;if(erst)melde(L.werte(S.L,a,{ok:true,tipp:aktiv.tipp,dt}));else lvinfo.rf++;lohn(d.x,d.y,erst);F.richtig(W,s,d.i);halt=.05;
  $('labels').innerHTML='';const f=$('frage');f.classList.add('gut');f.innerHTML=`<div class="kopf">${kopf(a)}</div><div class="q">${teile(a.t.q)}</div>${erst&&!aktiv.tipp?`<div class="fuss">Richtig: <b>${a.t.ah}</b></div>`:hilfe(a,true)}`;const m=aktiv;setTimeout(()=>{if(aktiv===m||!aktiv){$('frage').hidden=true;aktiv=null}},erst?1500:6000)}
 else{if(erst){serie=0;melde(L.werte(S.L,a,{ok:false,tipp:aktiv.tipp,dt}))}else serie=0;F.falsch(W,s,d.i);Ton.spiel('falsch');sprueh(d.x,d.y,22,['#3b3fb5','#2f2a8c','#5c60d6'],{v:260});if(!ruhig)wackel=.2;
  const letzt=s.fehlt.length>=a.o.length-1;
  if(s.boss&&(letzt)){s.verloren=true;lvinfo.rf++;aktiv.fertig=true;$('labels').innerHTML='';const f=$('frage');f.innerHTML=`<div class="kopf">${kopf(a)}<span class="wie">So geht’s</span></div><div class="q">${teile(a.t.q)}</div>${hilfe(a,true)}`;const m=aktiv;setTimeout(()=>{if(aktiv===m){$('frage').hidden=true;aktiv=null}},5500)}
  else zeigFrage(hilfe(a,letzt||s.fehlt.length>1))}hud()}
/* Tresor: Ergebnis selbst eintippen */
let tz='';
function tresorAuf(s){if(!aktiv||aktiv.s!==s||aktiv.fertig)return;modus='tresor';ein.l=ein.r=ein.j=0;tz='';aktiv.t0=performance.now();const a=aktiv.a;aktiv.v=0;zeig(`<div class="karte tresor"><div><h2>Knack den Tresor!</h2><div class="kopf" style="display:flex;gap:8px;justify-content:center;align-items:center">${kopf(a)}</div><div class="grossq">${a.t.q}</div><div id="thilfe"><button class="tipp" id="ttipp">Tipp</button></div></div>
 <div><div class="anz" id="anz">?</div><div class="tast">${['7','8','9','⌫','4','5','6','−','1','2','3','OK','0',','].map(x=>`<button class="kn${x=='OK'?' ok':''}" data-t="${x}" ${x=='0'?'style="grid-column:span 2"':''}>${x}</button>`).join('')}</div><p style="font-size:14px">Einheit: ${a.t.unit||'keine'}</p></div></div>`,'dunkel');
 $('ttipp').onclick=()=>{aktiv.tipp=true;$('thilfe').innerHTML=hilfe(a,false)};ueb.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>tresorTipp(b.dataset.t))}
function tresorTaste(e){const m={Enter:'OK',Backspace:'⌫','-':'−','.':',',',':','};const t=m[e.key]||(/^\d$/.test(e.key)?e.key:'');if(t){e.preventDefault();tresorTipp(t)}}
function tresorTipp(t){if(!aktiv||aktiv.zu)return;const a=aktiv.a,anz=$('anz');if(!anz)return;anz.classList.remove('nein');Ton.spiel('klick');if(t=='⌫')tz=tz.slice(0,-1);else if(t=='−')tz=tz[0]=='−'?tz.slice(1):'−'+tz;else if(t!='OK'){if(tz.length<9&&!(t==','&&tz.includes(',')))tz+=t}
 else if(tz&&tz!='−'){const ok=L.pruefe(a,tz),erst=aktiv.v==0;aktiv.v++;if(erst)melde(L.werte(S.L,a,{ok,tipp:aktiv.tipp,dt:(performance.now()-aktiv.t0)/1000}));
  if(ok){aktiv.zu=true;anz.textContent=tz+' ✓';if(!erst)lvinfo.rf++;setTimeout(()=>tresorFertig(erst),450);return}
  serie=0;Ton.spiel('falsch');anz.textContent=tz;void anz.offsetWidth;anz.classList.add('nein');tz='';$('thilfe').innerHTML=hilfe(a,aktiv.v>1);if(aktiv.v>1){lvinfo.rf++;aktiv.zu=true;$('thilfe').insertAdjacentHTML('beforeend','<button class="kn klein" id="tweiter" style="margin-top:8px">Verstanden, weiter</button>');$('tweiter').onclick=()=>tresorFertig(false)}return}
 anz.textContent=tz||'?'}
function tresorFertig(erst){const s=aktiv.s;zu();modus='spiel';aktiv.fertig=true;s.gutx=erst;lohn(s.mx+K,F.BODEN*K-90,erst);if(erst){lvinfo.mzr+=10;for(let i=0;i<14;i++)W.obj.push({a:'muenze',x:s.mx+K-100+i%7*34,y:F.BODEN*K-170-(i/7|0)*36})}F.richtig(W,s,0);aktiv=null;hud()}

/* ---- Ereignisse der Welt ---- */
function ereignis(e){const p=G.WELTEN[W.welt];switch(e.n){
 case 'sprung':sprueh(e.x,e.y,5,p.staub,{v:90,d:.35,r:5,g:0});W.h.sq=-.2;break;case 'doppel':sprueh(e.x,e.y,12,'#fff',{v:150,d:.4,g:0,r:5});W.h.dr=6.28;break;
 case 'landung':sprueh(e.x,e.y,e.stark?9:4,p.staub,{v:120,d:.4,r:5,g:0});W.h.sq=e.stark?.3:.18;break;
 case 'muenze':sprueh(e.x,e.y,5,'#ffe066',{v:120,d:.35,g:0,r:3.5});hud();break;case 'stern':sprueh(e.x,e.y,26,['#ffe14d','#fff'],{v:300,d:.9,a:'s2',r:8});schrift(e.x,e.y-30,'Stern!','#ffe14d',28);halt=.07;hud();break;
 case 'besiegt':sprueh(e.x,e.y,16,['#3b5bdb','#12b886','#e64980'][e.x%3|0],{v:260,r:6});schrift(e.x,e.y-24,'Platsch!');halt=.06;break;
 case 'autsch':case 'tot':case 'sturz':serie=Math.max(0,serie);sprueh(e.x,Math.min(e.y,F.H*K)-20,12,'#ff8787',{v:240});if(!ruhig)wackel=.25;hud();if(e.n=='tot'&&lvinfo.endlos){Ton.spiel('tot');setTimeout(endlosEnde,900)}if(e.n=='sturz')Ton.spiel('autsch');break;
 case 'wieder':hud();if(e.blase)ansage('Schutzblase!<small>Sie hilft dir über diese Stelle.</small>','hin',2.2);break;case 'kiste':sprueh(e.x,e.y,12,['#e29a4b','#a9611f'],{v:240});break;case 'gabe':ansage({schild:'Schild',magnet:'Münzmagnet',turbo:'Turbo'}[e.g]+'!','gut',1.2);break;
 case 'stoss':sprueh(e.x-W.h.blick*20,e.y-22,10,['#fff','#ffe066'],{v:160,d:.35,g:0});break;case 'broesel':sprueh(e.x,e.y,8,'#ffe98a',{v:100});break;case 'puff':case 'knall':sprueh(e.x,e.y,24,['#fff','#ced4da'],{v:240,d:.7,g:-60,r:10});if(e.n=='knall'){sprueh(e.x,e.y,14,BUNT,{v:420});if(!ruhig)wackel=.3}break;
 case 'plopp':sprueh(e.x,e.y,18,BUNT,{v:220,g:0});break;case 'wandweg':for(let y=60;y<620;y+=60)sprueh(e.x,y,5,['#2f2a8c','#4e49c9'],{v:200,r:8});break;case 'platsch':sprueh(e.x,e.y-4,6,'#3b3fb5',{v:110,d:.35});break;
 case 'bums':if(!ruhig)wackel=.35;sprueh(e.x,e.y,18,p.staub,{v:280,g:200});break;case 'bosstreffer':halt=.12;if(!ruhig)wackel=.4;sprueh(e.x,e.y,50,['#3b3fb5','#ff6b6b','#ffd43b'],{v:460,r:8});break;case 'bossmuede':ansage('Er ist müde! Jetzt!','gut',1.4);break;case 'bosslacht':ansage('Er erholt sich. Gleich noch mal!','hin',1.8);break;case 'bosstot':Ton.spiel('aufstieg');for(let i=0;i<5;i++)setTimeout(()=>sprueh(e.x+(Math.random()-.5)*160,e.y-40-Math.random()*80,34,BUNT,{v:420,d:1.2,a:'p'}),i*380);break;
 case 'station':fragen(e.s);return;case 'antwort':antwort(e);return;case 'tresor':tresorAuf(e.s);return;case 'ziel':fertig();break}
 if(e.n!='sturz')Ton.spiel(e.n)}

/* ---- Bild ---- */
function kamera(dt){const h=W.h,a=W.stationen.find(s=>s.aktiv&&!s.offen),hoch=innerHeight>innerWidth;let zx=h.x-vw*.42+h.blick*vw*.07+h.vx*.18,zy=F.BODEN*K+70-vh;if(a&&!a.boss){const m=a.a=='tresor'?a.mx+K:a.mx;zx=vw>900?Math.min(h.x-vw*.4,m-vw/2+60):m-vw/2;if(Math.abs(h.x-(zx+vw/2))>vw/2-50)zx=h.x-vw/2+Math.sign(zx+vw/2-h.x)*(vw/2-60)}
 if(W.boss)zx=vw>22*K?11*K-vw/2:h.x*.6+W.boss.x*.4-vw/2;if(W.boss&&W.boss.phase=='frage'&&vw<=22*K)zx=Math.max(h.x-vw+50,Math.min(h.x-50,11*K-vw/2));
 if(h.y-zy<vh*.38&&!a)zy=h.y-vh*.38;const l=W.b*K-vw;zx=l<0?l/2:Math.max(0,Math.min(l,zx));cam.x+=(zx-cam.x)*Math.min(1,dt*6);cam.y+=(zy-cam.y)*Math.min(1,dt*(h.boden?6:3.2))}
function malen(){const h=W.h,t=zeit;c.setTransform(z*px,0,0,z*px,0,0);let wx=0,wy=0;if(wackel>0){wx=(Math.random()-.5)*wackel*34;wy=(Math.random()-.5)*wackel*34}
 const X=Math.round((cam.x+wx)*z*px)/(z*px),Y=Math.round((cam.y+wy)*z*px)/(z*px),sicht=(x,r=80)=>x>X-r&&x<X+vw+r;
 G.hintergrund(c,W.welt,X,cam.y-(F.BODEN*K+70-vh),vw,vh,t,z*px);
 for(const s of W.stationen){if(s.boss&&!(s.aktiv&&s.antw)||!sicht(s.mx,700))continue;if(s.a=='tresor')G.tresor(c,s.mx+K-X,F.BODEN*K-Y,t,s.offen,s.nah==0);else if(s.antw&&(!s.offen||s.t<.5||s.a!='block'))for(let i=0;i<s.antw.length;i++)G.antwort(c,W,s,i,s.antw.length,X,Y,t);else if(!s.antw&&s.a!='block')for(let i=0;i<3;i++)G.antwort(c,W,s,i,3,X,Y,t)}
 if(W.ziel)G.ziel(c,W.ziel+30-X,F.BODEN*K-Y,t);
 for(const o of W.obj)if(!o.weg&&o.a=='wind'&&sicht(o.x))G.wind(c,o,o.x-X,o.y-Y,t);
 G.boden(c,W,X,Y,vw,z*px);
 for(const o of W.obj){if(o.weg||!sicht(o.x,200))continue;const x=o.x-X,y=o.y-Y;if(o.a=='muenze')G.muenze(c,x,y,t);else if(o.a=='stern')G.stern(c,x,y,t,(S.lv[lkey(lvinfo.w,lvinfo.n)]||{st:[]}).st.includes(o.nr)&&!lvinfo.tag?14:21);else if(o.a=='gegner')G.gegner(c,o,x,y,h.x);else if(o.a=='feder')G.feder(c,x,y,o.t);else if(o.a=='faehre')G.faehre(c,o,x,y,t);else if(o.a=='gabe')G.gabe(c,o.g,x,y,t);else if(o.a=='fahne')G.fahne(c,x,y,o.s.aktiv||o.s.offen,t)}
 for(const s of W.stationen)if(!s.boss&&sicht(s.wx,200)&&(!s.offen||s.t<.7))G.tintenwand(c,s.wx-X,F.BODEN*K-Y,t,s.offen?Math.min(1,s.t/.7):0);
 if(W.boss&&(W.boss.phase!='tot'||W.boss.t<2.4))G.boss(c,W.boss,W.boss.x-X,W.boss.y-Y,t);
 if(W.boss&&W.boss.phase!='tot'&&W.boss.phase!='frage'){const b=W.boss,B=Math.min(320,vw*.5),by=innerHeight>innerWidth?96:44;for(let i=0;i<b.max;i++){G.rr(c,vw/2-B/2+i*B/b.max+3,by,B/b.max-6,14,7);G.fs(c,i<b.hp?'#ff4d5e':'#ffffff66',3)}}
 for(const d of W.drops)G.tropfen(c,d,d.x-X,d.y-Y);
 /* Held */
 if(!(h.verdeckt>0)&&!(h.tot>0&&h.tot<.7)&&!(h.unv>0&&h.stumm<=0&&Math.floor(t*14)%2)){const x=h.x-X,y=h.y-Y;
  if(h.stoss>0||h.turbo>0)for(let i=1;i<4;i++){c.globalAlpha=.24-i*.05;G.fibo(c,x-h.vx*.022*i,y-h.vy*.022*i,{...held(h)});c.globalAlpha=1}
  G.fibo(c,x,y,held(h));if(h.schild||h.blase>0){G.el(c,x,y-26,h.blase>0?46:39);c.fillStyle=h.blase>0?'#ffe06633':'#4dabf733';c.fill();c.lineWidth=3;c.strokeStyle=h.blase>0?'#ffe066':'#a5d8ff';c.stroke()}if(h.magnet>0&&h.magnet<30){c.globalAlpha=.35;G.el(c,x,y-24,56+Math.sin(t*8)*5);c.lineWidth=2;c.strokeStyle='#ff8787';c.stroke();c.globalAlpha=1}}
 teilchenMalen(X,Y);
 if(!W.boss&&lvinfo.endlos){c.font='800 24px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=6;c.strokeStyle=G.LI;c.fillStyle='#fff';const s=Math.max(0,Math.floor(h.x/K))+' m';if($('frage').hidden){c.strokeText(s,vw/2,34);c.fillText(s,vw/2,34)}}
 labelsLegen()}
const held=h=>({vx:h.vx,vy:h.vy,boden:h.boden,t:zeit,blick:h.blick,skin:S.skin,cape:S.cape,hut:S.hut,stoss:h.stoss,gleitet:h.gleitet,jubel:W.fertig,sq:h.sq||0,dreh:h.flug?h.flug.t*6.283:h.dr||0,aua:h.stumm>0||h.tot>0});
function teilchenMalen(X,Y){for(const p of teilchen){const a=1-p.t/p.d;c.globalAlpha=Math.min(1,a*1.6);if(p.a=='s'){c.font=`800 ${p.r}px "Baloo 2",sans-serif`;c.textAlign='center';c.lineWidth=6;c.lineJoin='round';c.strokeStyle=G.LI;c.fillStyle=p.f;c.strokeText(p.s,p.x-X,p.y-Y);c.fillText(p.s,p.x-X,p.y-Y)}else if(p.a=='p'){c.save();c.translate(p.x-X,p.y-Y);c.rotate(p.t*9+p.r);c.fillStyle=p.f;c.fillRect(-p.r,-p.r*.5,p.r*2,p.r);c.restore()}else if(p.a=='s2'){G.sternPfad(c,p.x-X,p.y-Y,p.r*a+2,p.t*5);c.fillStyle=p.f;c.fill()}else{G.el(c,p.x-X,p.y-Y,p.r*(.4+a*.6));c.fillStyle=p.f;c.fill()}}c.globalAlpha=1}
function teilchenSchritt(dt){for(const p of teilchen){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}teilchen=teilchen.filter(p=>p.t<p.d)}

/* ---- Hauptschleife: feste Schritte von 1/60 s ---- */
let alt=0,rest=0;const DT=1/60;
function takt(n){requestAnimationFrame(takt);const d=Math.min(.1,(n-alt)/1000||0);alt=n;bild(d)}
function bild(d){zeit+=pausiert?0:d;if(modus=='spiel'&&!pausiert){S.zeit+=d;if(halt>0)halt-=d;else{rest+=d;while(rest>=DT){rest-=DT;schritt()}}if(wackel>0)wackel-=d;if(W){kamera(d);malen()}}
 else if((modus=='spiel'||modus=='tresor')&&W)malen();else if(modus=='blitz'&&BL){if(!pausiert){S.zeit+=d;blitzSchritt(d)}blitzMalen()}else kulisse(d)}
function schritt(){F.schritt(W,ein,DT);ein.jd=ein.ad=ein.od=0;const h=W.h;if(h.sq)h.sq*=.82;if(h.dr>0)h.dr=Math.max(0,h.dr-.34);if(h.turbo>0&&Math.random()<.5)sprueh(h.x,h.y-20,1,'#ffe066',{v:60,d:.4,g:0,a:'s2'});
 const ev=W.ev;W.ev=[];for(const e of ev){if(modus!='spiel')break;ereignis(e)}teilchenSchritt(DT);
 const st=W.stationen.find(s=>s.aktiv&&!s.offen),o=st&&st.nah>=0&&(st.a=='tuer'||st.a=='tresor');if($('tOeffnen').hidden==!!o){$('tOeffnen').hidden=!o}
 if(o&&!document.body.classList.contains('finger')&&!st.hin){st.hin=1;ansage('Drück E oder ↓ zum Öffnen','hin',2)}
 if(W.ziel)$('weg').firstElementChild.style.width=Math.min(100,h.x/W.ziel*100)+'%';$('weg').style.visibility=$('frage').hidden?'':'hidden'}

/* ---- Kulisse hinter Titel und Karte ---- */
let kx=0,kweltz=1;
function kulisse(d){const w=kweltz;kx+=d*(modus=='titel'?90:14);c.setTransform(z*px,0,0,z*px,0,0);G.hintergrund(c,w,kx,0,vw,vh,zeit,z*px);
 if(!schau||schau.w!=w||schau.s!=z){schau={w,s:z,W:F.neueWelt({welt:w})};F.flach(schau.W,64)}const by=F.BODEN*K-(vh-(modus=='titel'?90:vh*.3>150?150:80));G.boden(c,schau.W,kx%(8*K)+K*8,by,vw,z*px);
 if(modus=='titel'){const y=vh-90;G.fibo(c,vw*.42,y,{vx:260,vy:0,boden:true,t:zeit,blick:1,skin:S.skin,cape:S.cape,hut:S.hut},2.1);for(let i=0;i<4;i++)G.muenze(c,vw*.42+120+i*52,y-46-Math.sin(i+1)*12,zeit+i*.3);G.gegner(c,{typ:'k',vx:60,t:zeit},vw*.42+400,y,0)}
 teilchenSchritt(d);teilchenMalen(0,0)}

/* ---- Bildschirme ---- */
function zeig(h,k=''){ueb.innerHTML=h;ueb.className='an '+k;ueb.scrollTop=0}
function zu(){ueb.className='';ueb.innerHTML=''}
function spielAus(){$('hud').hidden=$('weg').hidden=$('tasten').hidden=$('frage').hidden=true;$('labels').innerHTML='';$('ansage').innerHTML='';aktiv=null;W=null;BL=null;pausiert=false;mass()}
function titel(){modus='titel';spielAus();Ton.musik(1);kweltz=1;zeig(`<div class="titel"><h1>Fibo <span>und der Fehlerteufel</span></h1><button class="kn los" id="los">${S.L?'Weiterspielen':'Spielen'}</button></div>`,'titelan');$('los').onclick=()=>{Ton.start();Ton.spiel('gabe');S.L?karte():klasse()}}
function klasse(){zeig(`<div class="karte"><h2>In welcher Klasse bist du?</h2><div class="klassen">${[5,6,7,8,9].map(k=>`<button class="kn" data-k="${k}">${k}</button>`).join('')}</div><p>Der Fehlerteufel hat Tinte über das Rechenheft gekippt.<br>Fibo braucht dich!</p></div>`,'dunkel');ueb.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{S.L=L.neu(+b.dataset.k);if(VG)S.L.nur=VG.nur;sichern();levelStart(1,1)});if(VG){const b=ueb.querySelector(`[data-k="${VG.k}"]`);if(b)b.classList.add('los')}}
const schloss='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 10V7a6 6 0 0 1 12 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1zm3 0h6V7a3 3 0 0 0-6 0z"/></svg>',blitzS='<svg viewBox="0 0 24 24" fill="#fff" stroke="#2a1d3f" stroke-width="1.800" stroke-linejoin="round"><path d="M14 1 4 14h7l-2 9 11-14h-8z"/></svg>',teufelS='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 2c1 3 2 5 4 5a9 9 0 0 1 10 0c2 0 3-2 4-5 2 4 1 7-1 9a9 9 0 1 1-16 0C2 9 1 6 3 2zm3 10 1 4 4-2zm12 0-5 2 4 2z"/></svg>';
const frei=(w,n)=>w==1&&n==1||(n==1?!!S.lv[w-1+'-boss']:n=='boss'?!!S.lv[lkey(w,LVL)]:!!S.lv[lkey(w,n-1)]);
function hoechste(){for(let w=WELTZ;w>0;w--)if(frei(w,1))return {w};return {w:1}}
const sterneAlle=()=>Object.values(S.lv).reduce((a,x)=>a+(x.st?x.st.length:0),0);
function karte(w){modus='karte';spielAus();w=w||S.wo||1;S.wo=w;kweltz=w;Ton.musik(w);sichern();const naechstes=[1,2,3,4,5,'boss'].find(n=>frei(w,n)&&!S.lv[lkey(w,n)]);
 const p=n=>{const f=frei(w,n),l=S.lv[lkey(w,n)];return `<button class="punkt ${n=='boss'?'boss':''} ${f?'':'zu'} ${n===naechstes?'neu':''}" data-n="${n}" ${f?'':'aria-disabled="true"'} aria-label="${n=='boss'?BOSSN[w]:'Level '+n}">${n=='boss'?(f?teufelS:schloss)+'<u>Boss</u>':f?n:schloss}${f&&n!='boss'?`<small>${[0,1,2].map(i=>l&&l.st.includes(i)?'<em>★</em>':'★').join('')}</small>`:''}</button>`};
 const heute=tagH();
 zeig(`<div class="kopfz"><div><span class="pill"><i class="mz"></i>${S.mz}</span><span class="pill"><em>★</em>${sterneAlle()}</span><span class="pill">Rechenkraft ${S.L.kraft}</span></div><div><button class="kn klein" id="kstand">Lernstand</button><button class="kn klein" id="kgard">Garderobe</button><button class="kn klein" id="keinst">Einstellungen</button></div></div>
 <h2 class="weltn">${G.WELTEN[w].name}</h2>
 <div class="pfad"><button class="pf" id="zurueck" aria-label="Welt zurück" ${w>1?'':'style="visibility:hidden"'}>◀</button>${[1,2,3].map(p).join('')}<button class="punkt blitz ${frei(w,3)?'':'zu'}" data-n="blitz">${frei(w,3)?blitzS:schloss}<u>Blitz</u></button>${[4,5,'boss'].map(p).join('')}<button class="pf" id="vor" aria-label="Welt weiter" ${w<WELTZ?'':'style="visibility:hidden"'}>▶</button></div>
 <div class="extras"><button class="kn" id="ktag">Level des Tages${S.tag==heute?' ✓':''}</button><button class="kn" id="kend">Endloslauf${S.endlos?` · ${S.endlos} m`:''}</button></div>`,'karteoffen');
 ueb.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(b.classList.contains('zu')){Ton.spiel('kopf');hinweis(b.dataset.n=='1'?'Besiege zuerst den Boss der Welt davor.':'Schaffe zuerst das Level davor.');return}Ton.spiel('klick');const n=b.dataset.n;n=='blitz'?blitzStart(w):levelStart(w,n=='boss'?n:+n)});
 $('zurueck').onclick=()=>karte(w-1);$('vor').onclick=()=>karte(w+1);$('kstand').onclick=lernstand;$('kgard').onclick=()=>garderobe('hut');$('keinst').onclick=einstellungen;
 $('ktag').onclick=()=>levelStart(1,'tag',{tag:true});$('kend').onclick=()=>levelStart(1,'endlos',{endlos:true})}
function hinweis(s){ansage(s,'hin',1.8)}
const tagH=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function pause(){if(pausiert)return;pausiert=true;ein.l=ein.r=ein.j=0;zeig(`<div class="karte"><h2>Pause</h2><div class="reihe"><button class="kn los" id="pw">Weiter</button></div><div class="reihe"><button class="kn klein" id="pn">Neu starten</button><button class="kn klein" id="pt">Ton: ${S.ton?'an':'aus'}</button><button class="kn klein" id="pm">Musik: ${S.musik?'an':'aus'}</button><button class="kn klein" id="pk">Zur Karte</button></div></div>`,'dunkel');
 $('pw').onclick=weiter;$('pk').onclick=()=>{einloesen();karte()};$('pt').onclick=()=>{tonW();$('pt').textContent='Ton: '+(S.ton?'an':'aus')};$('pm').onclick=()=>{musikW();$('pm').textContent='Musik: '+(S.musik?'an':'aus')};$('pn').onclick=()=>{const i=lvinfo;einloesen();if(modus=='blitz')blitzStart(BL.w);else levelStart(i.w,i.n,{tag:i.tag,endlos:i.endlos})}}
function weiter(){zu();pausiert=false;alt=performance.now();rest=0}
function tonW(){S.ton=!S.ton;Ton.ton(S.ton);sichern()}function musikW(){S.musik=!S.musik;Ton.musikAn(S.musik);sichern()}
/* gesammelte Münzen gehen auch bei Abbruch nicht verloren */
function einloesen(){if(W&&lvinfo&&!lvinfo.bez){lvinfo.bez=true;S.mz+=W.h.muenzen+lvinfo.mzr}sichern()}
function fertig(){const i=lvinfo,h=W.h;einloesen();const k=lkey(i.w,i.n);let neuS=0,neuW='';
 if(!i.tag&&!i.endlos){const l=S.lv[k]||{st:[]};neuS=h.sterne.filter(x=>!l.st.includes(x)).length;if(i.n=='boss'&&!S.lv[k]&&i.w<WELTZ){neuW=G.WELTEN[i.w+1].name;S.wo=i.w+1}l.st=[...new Set([...l.st,...h.sterne])];S.lv[k]=l}
 let tb=0;if(i.tag&&S.tag!=tagH()){S.tag=tagH();tb=60;S.mz+=60}sichern();Ton.spiel('sieg');for(let q=0;q<4;q++)setTimeout(()=>W&&sprueh(W.h.x+(Math.random()-.5)*300,W.h.y-150-Math.random()*120,26,BUNT,{v:300,d:1.4,a:'p'}),q*260);
 const auf=i.meld.filter(m=>m.art=='auf'),n=i.rg+i.rf;setTimeout(()=>{if(!W)return;pausiert=true;const ende=i.n=='boss'&&i.w==WELTZ;
  zeig(`<div class="karte"><h2>${ende?'Du hast den Fehlerteufel besiegt!':i.n=='boss'?BOSSN[i.w]+' ist besiegt!':'Geschafft!'}</h2>${i.n=='boss'?'':`<div class="erg">${[0,1,2].map(x=>h.sterne.includes(x)?`<em style="--i:${x}">★</em>`:'<span>★</span>').join('')}</div>`}
  <p><span class="pill"><i class="mz"></i>+${h.muenzen+i.mzr+tb}</span> <span class="pill">Rechenkraft +${S.L.kraft-i.kraft0}</span></p>${n?`<p>${i.rg} von ${n} Aufgaben beim ersten Versuch richtig</p><div class="balk"><i style="width:0"></i></div>`:''}
  ${auf.length?`<p class="dick" style="color:#1b8a3c;font-size:18px">Aufgestiegen: ${auf.map(m=>`${m.name} ${'★'.repeat(m.l)}`).join(', ')}</p>`:''}${neuW?`<p class="dick" style="font-size:20px">Neue Welt offen: ${neuW}</p>`:''}
  <div class="reihe"><button class="kn klein" id="ek">Karte</button><button class="kn los" id="en">${i.n=='boss'||i.tag?'Weiter':'Nächstes Level'}</button><button class="kn klein" id="ew">Noch mal</button></div></div>`,'dunkel');
  setTimeout(()=>{const b=ueb.querySelector('.balk i');if(b)b.style.width=i.rg/n*100+'%'},300);$('ek').onclick=()=>karte();$('ew').onclick=()=>levelStart(i.w,i.n,{tag:i.tag});$('en').onclick=()=>{if(i.tag||i.n=='boss')karte();else levelStart(i.w,i.n==LVL?'boss':i.n+1)}},1300)}
function endlosEnde(){if(!W||!lvinfo.endlos)return;const m=Math.floor(W.h.x/K),neu=m>S.endlos;if(neu)S.endlos=m;einloesen();pausiert=true;zeig(`<div class="karte"><h2>${m} Meter!</h2>${neu?'<p class="dick" style="font-size:20px;color:#1b8a3c">Neuer Rekord!</p>':`<p>Dein Rekord: ${S.endlos} m</p>`}<p><span class="pill"><i class="mz"></i>+${W.h.muenzen+lvinfo.mzr}</span> ${lvinfo.rg} richtige Antworten</p><div class="reihe"><button class="kn klein" id="ek">Karte</button><button class="kn los" id="en">Noch ein Lauf</button></div></div>`,'dunkel');$('ek').onclick=()=>karte();$('en').onclick=()=>levelStart(1,'endlos',{endlos:true})}

/* ---- Garderobe ---- */
const LADEN={skin:[['fibo','Fibo',0],['polar','Polar',120],['mint','Minze',180],['nacht','Nacht',240],['pink','Pink',240],['galaxie','Galaxie',450],['gold','Gold',900]],cape:[['rot','Rot',0],['blau','Blau',60],['gruen','Grün',60],['schwarz','Schwarz',120],['regenbogen','Regenbogen',400]],hut:[['','Ohne',0],['kappe','Pi-Kappe',50],['blume','Blume',50],['brille','Brille',90],['kopfhoerer','Kopfhörer',140],['irokese','Irokese',200],['zauber','Zauberhut',260],['helm','Raumhelm',320],['doktor','Doktorhut',420],['krone','Krone',600]]};
function garderobe(t){modus='karte';zeig(`<div class="karte breit"><h2>Garderobe <span class="pill"><i class="mz"></i>${S.mz}</span></h2><div class="reihe" style="margin:0">${[['hut','Hüte'],['skin','Fell'],['cape','Umhang']].map(([k,n])=>`<button class="kn klein ${k==t?'an':''}" data-r="${k}">${n}</button>`).join('')}</div><div class="gitter">${LADEN[t].map(([k,n,p])=>{const h=!p||S.hat.includes(k);return `<button class="ding ${S[t]==k?'an':''}" data-d="${k}" data-p="${p}"><canvas width="168" height="168"></canvas>${h?n:`<span class="pill"><i class="mz"></i>${p}</span>`}</button>`}).join('')}</div><button class="kn" id="gz">Fertig</button></div>`,'dunkel');
 ueb.querySelectorAll('.ding').forEach(b=>{const x=b.querySelector('canvas').getContext('2d');x.scale(2,2);G.fibo(x,44,78,{vx:0,vy:0,boden:true,t:1,blick:1,skin:S.skin,cape:S.cape,hut:S.hut,[t]:b.dataset.d},1.08);b.onclick=()=>{const k=b.dataset.d,p=+b.dataset.p;if(p&&!S.hat.includes(k)){if(S.mz<p){Ton.spiel('kopf');hinweis(`Dir fehlen noch ${p-S.mz} Münzen.`);return}S.mz-=p;S.hat.push(k);Ton.spiel('gabe')}else Ton.spiel('klick');S[t]=k;sichern();garderobe(t)}});
 ueb.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>garderobe(b.dataset.r));$('gz').onclick=()=>karte()}

/* ---- Lernstand ---- */
function lernstand(){const l=S.L,ids=L.IDS.filter(i=>L.INFO[i].k<=Math.max(l.k,5)||l.tp[i].ok);
 zeig(`<div class="karte breit"><h2>Dein Lernstand</h2><p>${l.einst<L.EINSTUFUNG?`Fibo lernt dich noch kennen: ${l.einst} von ${L.EINSTUFUNG} Aufgaben.`:'Jeder Stern ist eine sichere Stufe.'}</p><div class="themen">${ids.map(i=>`<div class="tz ${l.einst>=L.EINSTUFUNG&&l.fokus.includes(i)?'jetzt':''}"><span class="sy" style="background:${T[i].col}">${T[i].sym}</span>${T[i].name}<span class="st">${[1,2,3].map(s=>s<=l.tp[i].ok?'<em>★</em>':'★').join('')}</span></div>`).join('')}</div>
 <details><summary>Für Lehrkräfte</summary><p>Klasse ${l.k} · rechnet etwa auf dem Stand von Klasse ${l.einst<L.EINSTUFUNG?'?':L.klasseVon(l).toFixed(1).replace('.',',')} · ${l.gesamt} Aufgaben, ${l.gesamt?Math.round(l.richtig/l.gesamt*100):0} % beim ersten Versuch richtig · ${Math.round(S.zeit/60)} Minuten gespielt</p>
 <p>Themen vorgeben (leer = automatisch):</p><div class="reihe" id="lt" style="gap:6px">${L.IDS.filter(i=>i!='bas').map(i=>`<button class="kn klein ${l.nur.includes(i)?'an':''}" data-i="${i}">${T[i].name}</button>`).join('')}</div><p style="margin-top:10px">Link für die Klasse: <b id="llink" style="-webkit-user-select:text;user-select:text;word-break:break-all"></b> <button class="kn klein" id="lqr">QR-Code</button></p></details>
 <div class="reihe"><button class="kn" id="gz">Zurück</button></div></div>`,'dunkel');
 const link=()=>`mathe-fibo.html#k${l.k}${l.nur.map(x=>'-'+x).join('')}`;const zl=()=>{$('llink').textContent='https://didihz.github.io/Rechenheld/'+link()};zl();
 ueb.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=b.dataset.i;l.nur=l.nur.includes(i)?l.nur.filter(x=>x!=i):[...l.nur,i];l.fokus=[];l.schlange=[];b.classList.toggle('an');zl();sichern()});$('lqr').onclick=()=>window.RHQR&&RHQR.show('Fibo und der Fehlerteufel',link());$('gz').onclick=()=>karte()}
function einstellungen(){zeig(`<div class="karte"><h2>Einstellungen</h2><div class="reihe"><button class="kn klein" id="et">Ton: ${S.ton?'an':'aus'}</button><button class="kn klein" id="em">Musik: ${S.musik?'an':'aus'}</button></div>
 <p style="margin-top:12px">Meine Klasse</p><div class="klassen">${[5,6,7,8,9].map(k=>`<button class="kn ${S.L.k==k?'an':''}" data-k="${k}">${k}</button>`).join('')}</div>
 <details><summary>Auf ein anderes Gerät umziehen</summary><p>Kopiere diesen Code und füge ihn dort hier ein.</p><textarea id="ecode" rows="3" aria-label="Spielstand-Code"></textarea><div class="reihe"><button class="kn klein" id="ekop">Kopieren</button><button class="kn klein" id="elad">Code laden</button></div></details>
 <details><summary>Von vorn anfangen</summary><p>Löscht den ganzen Spielstand auf diesem Gerät.</p><button class="kn klein" id="eweg">Alles löschen</button></details><div class="reihe"><button class="kn" id="gz">Zurück</button></div></div>`,'dunkel');
 $('ecode').value=btoa(unescape(encodeURIComponent(JSON.stringify(S))));$('et').onclick=()=>{tonW();einstellungen()};$('em').onclick=()=>{musikW();einstellungen()};$('gz').onclick=()=>karte();
 ueb.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k!=S.L.k){const a=S.L;S.L=L.neu(k);S.L.kraft=a.kraft;S.L.bl=a.bl;sichern()}einstellungen()});
 $('ekop').onclick=()=>{const t=$('ecode');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(()=>hinweis('Kopiert'),()=>hinweis('Bitte von Hand kopieren'))};
 $('elad').onclick=()=>{try{const a=JSON.parse(decodeURIComponent(escape(atob($('ecode').value.trim()))));if(a.v!=1||!a.L||!a.L.tp)throw 0;S=Object.assign(LEER(),a);sichern();karte();hinweis('Spielstand geladen')}catch(e){hinweis('Der Code passt nicht. Hast du alles kopiert?')}};
 let sicher=0;$('eweg').onclick=()=>{if(!sicher++){$('eweg').textContent='Wirklich löschen?';return}S=LEER();sichern();titel()}}

/* ---- Blitzbahn: Kopfrechnen auf der Bleistift-Rakete ---- */
const TORE=15;
function blitzStart(w){zu();modus='blitz';pausiert=false;teilchen=[];lvinfo={w,n:'blitz'};W=null;BL={w,sp:1,y:0,x:0,v:250,nr:0,ok:0,serie:0,tor:null,mz:0,obj:[],klecks:0,t:0,falsch:[],warte:1.2};$('hud').hidden=false;$('herzen').innerHTML='';$('hsterne').hidden=true;$('tasten').hidden=true;$('weg').hidden=true;$('hserie').hidden=true;$('hmuenzen').textContent=0;mass();BL.y=spurY(1);Ton.musik(w,true);
 ansage(`Blitzbahn!<small>${document.body.classList.contains('finger')?'Tippe über oder unter die Rakete':'Pfeil hoch und runter'}</small>`,'',2.6);blitzTor()}
const spurY=s=>vh*.36+(s)*(vh*.52)/2;
function blitzSpur(d){if(!BL)return;const n=Math.max(0,Math.min(2,BL.sp+d));if(n!=BL.sp){BL.sp=n;Ton.spiel('sprung')}}
function blitzTor(){const b=L.blitz(S.L);BL.nr++;BL.tor={...b,x:BL.x+vw*.25+BL.v*(BL.nr==1?5:4.1-Math.min(1.5,BL.serie*.16)),t0:BL.t};BL.obj=BL.obj.filter(o=>o.x>BL.x-50);const s=Math.random()*3|0;for(let i=0;i<5;i++)BL.obj.push({x:BL.tor.x-BL.v*1.6+i*44-240,s});
 const f=$('frage');f.className='';f.innerHTML=`<div class="kopf"><span class="wie" style="margin:0 auto">${BL.nr} von ${TORE}</span></div><div class="q" style="font:800 34px/1.1 'Baloo 2',sans-serif">${b.q}</div>`;f.hidden=false}
function blitzSchritt(d){const b=BL;b.t+=d;b.x+=b.v*d;b.y+=(spurY(b.sp)-b.y)*Math.min(1,d*13);if(b.klecks>0)b.klecks-=d;const hx=b.x+vw*.25;teilchenSchritt(d);if(wackel>0)wackel-=d;
 if(Math.random()<.6)sprueh(vw*.25-70,b.y,1,['#ffa94d','#ffe066'],{v:90,w:3.14,st:1,g:0,d:.4});
 for(const o of b.obj)if(!o.weg&&o.s==b.sp&&Math.abs(o.x-hx)<34&&Math.abs(spurY(o.s)-b.y)<40){o.weg=true;b.mz++;Ton.spiel('muenze');$('hmuenzen').textContent=b.mz}
 const t=b.tor;if(t&&!t.zu&&hx>t.x){t.zu=true;const w=t.o[b.sp],ok=w.v===t.v;L.blitzWerte(S.L,t,ok);t.wahl=b.sp;if(ok){b.ok++;b.serie++;b.mz+=2;b.v=Math.min(520,b.v+16);Ton.spiel('richtig',b.serie);sprueh(vw*.25,b.y,26,BUNT,{v:380,a:'p'});schrift(vw*.25+60,b.y-40,b.serie>2?`Serie ${b.serie}!`:'Ja!','#ffe14d',28)}
  else{b.serie=0;b.v=Math.max(230,b.v-50);b.klecks=1;b.falsch.push(t.q+' = '+RHA.f(t.v));Ton.spiel('falsch');if(!ruhig)wackel=.3;$('frage').querySelector('.q').innerHTML=`${t.q} = <b style="color:#1b8a3c">${RHA.f(t.v)}</b>`}
  $('hmuenzen').textContent=b.mz;b.warte=ok?.25:1.5;}
 if(t&&t.zu){b.warte-=d;if(b.warte<=0){if(b.nr>=TORE)blitzEnde();else blitzTor()}}}
function blitzMalen(){const b=BL;if(!b)return;c.setTransform(z*px,0,0,z*px,0,0);const w=wackel>0?(Math.random()-.5)*wackel*30:0;c.translate(w,w);G.hintergrund(c,b.w,b.x*1.4,0,vw,vh,zeit,z*px);
 for(let i=0;i<3;i++){c.strokeStyle='#ffffff55';c.lineWidth=3;c.setLineDash([16,20]);c.lineDashOffset=b.x;c.beginPath();c.moveTo(0,spurY(i));c.lineTo(vw,spurY(i));c.stroke()}c.setLineDash([]);
 for(const o of b.obj)if(!o.weg)G.muenze(c,o.x-b.x,spurY(o.s),zeit);
 const t=b.tor;if(t){const x=t.x-b.x;t.o.forEach((o,i)=>{const y=spurY(i),r=Math.min(64,vh*.115),gut=t.zu&&o.v===t.v,sch=t.zu&&t.wahl==i&&!gut;c.globalAlpha=t.zu&&!gut&&!sch?.35:1;G.el(c,x,y,r*1.05,r);G.fs(c,gut?'#b2f2bb':sch?'#ffc9c9':'#fffdf7',9,G.AF[i]);G.el(c,x,y,r*1.05+5,r+5);G.fs(c,null,3);c.fillStyle=G.LI;c.textAlign='center';c.textBaseline='middle';c.font=`800 ${o.h.length>4?30:40}px "Baloo 2",sans-serif`;c.fillText(o.h,x,y+3);c.textBaseline='alphabetic';c.globalAlpha=1})}
 G.rakete(c,vw*.25,b.y,Math.max(-.4,Math.min(.4,(spurY(b.sp)-b.y)*.006))+Math.sin(zeit*3)*.03,zeit,{skin:S.skin,cape:S.cape,hut:S.hut});teilchenMalen(0,0)}
function blitzEnde(){const b=BL,alt=S.blitz[b.w]||0,neu=b.ok>alt;if(neu)S.blitz[b.w]=b.ok;S.mz+=b.mz;sichern();pausiert=true;Ton.spiel('sieg');zeig(`<div class="karte"><h2>${b.ok} von ${TORE} Toren!</h2><p>${neu?'<b>Neuer Rekord!</b>':'Dein Rekord: '+alt}</p><p><span class="pill"><i class="mz"></i>+${b.mz}</span></p>${b.falsch.length?`<p>Merk dir:</p><p>${[...new Set(b.falsch)].slice(0,4).map(x=>`<span class="chip">${x}</span>`).join(' ')}</p>`:''}<div class="reihe"><button class="kn klein" id="ek">Karte</button><button class="kn los" id="en">Noch mal</button></div></div>`,'dunkel');$('ek').onclick=()=>karte(b.w);$('en').onclick=()=>blitzStart(b.w)}

window.FIBO={get S(){return S},get W(){return W},get aktiv(){return aktiv},get modus(){return modus},get BL(){return BL},ein,levelStart,blitzStart,karte,bild,schritt,sichern,kamera,stopp:()=>{takt=()=>{}}};
mass();titel();requestAnimationFrame(takt);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{schau=null});
})();
