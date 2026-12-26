/* Aufgabengenerator zu den Heften: Oberfläche für alle Themen.
   Das Thema steht in einer eigenen Datei (z. B. pythagoras.js) in window.GENERATOR:
   {titel, heftnamen, hefte (eigene Namen), kapitel:{A:{3:'…'},F:{…},S:{…},B:{B3:'…'}}, aufgaben:[{nr,heft,stern,titel,info,gen,e,zusatz,hilfe}]}
   Zählt das Brückenheft wie das Pflichtheft (1.1 statt B1.1), stehen seine Nummern ohne B da. Die Adresse ist dann #b-1-1.
   gen() liefert {bild, text, f:[Felder], tipps:[2], weg, tausch, platz}.
   Feld: Zahl {s, vor, nach, genau, auch, tol, fehler:[[Wert,Hinweis]]} · Bruch: paar:1 (Zähler) und paar:2 (Nenner) in zwei Feldern, un oder ob: fester Nenner oder Zähler · {teile:8, s:3}: 8 Teile zum Antippen · {term:'2x+3', frei, gl, auch:[…], fehler:[[Term,Hinweis]]} · {text:'x'} · {wahl:[…], s} · {gitter:[x,y], s:[a,b]} · {plan:'punkt'|'punkte'|'felder'|'gerade'|'saeulen', …} (siehe werkzeug.js) */
(function(){
const TH=window.GENERATOR,$=q=>document.querySelector(q);
const lies=s=>{s=String(s).trim().replace(/\s/g,'').replace(/[−–]/g,'-').replace(',','.').replace(/^(-?\d{1,3})(\.\d{3}){2,}$/,x=>x.replace(/\./g,'')).replace(/((cm|dm|km|mm|m)[²³]?|kg|g|€|%|°|l|liter)$/i,'');return s===''?NaN:Number(s)};
const zahl=x=>window.WZ?WZ.g(x):String(Math.round(x*1e4)/1e4).replace('.',',').replace('-','−').replace(/^(−?)(\d{5,})/,(m,v,d)=>v+d.replace(/\B(?=(\d{3})+$)/g,'\u202f'));
const HN={A:'🏠 Arbeitsheft',F:'🧗 Aufbauheft',S:'⛺ Starterheft',B:'🌉 Brückenheft',...TH.hefte};
const E='<span class="ek">E-Kurs</span>';
const BO=!!TH.kapitel.B&&!('B1' in TH.kapitel.B);   // Brückenheft ohne „B“ vor der Nummer
let blatt=[],akt=null,fertigGezeigt=false;

/* ---------- Nummer verstehen ---------- */
function deute(roh){
  const m=String(roh).toUpperCase().replace(/AUFGABE|KAPITEL|NR\.?/g,'').replace(/[\s_]/g,'').replace(/[,;:\-]/g,'.').replace(/^([SFB])\./,'$1').replace(/\.$/,'').match(/^(S|F|B)?(\d+)(?:\.(\d+)[A-H]?)?$/);
  if(!m)return null;
  const k=(m[1]==='B'&&!BO?'B':'')+(+m[2]),nr=m[3]?k+'.'+(+m[3]):k;
  return{nr,kap:k,einzeln:!!m[3],wunsch:m[1]==='S'||m[1]==='F'||BO&&m[1]==='B'?m[1]:null};
}
function treffer(d,h){return TH.aufgaben.filter(a=>a.heft===h&&(d.einzeln?a.nr===d.nr:a.nr.split('.')[0]===d.kap))}
const hash=(nr,h)=>(h==='S'?'s-':h==='F'?'f-':h==='B'&&BO?'b-':'')+nr.toLowerCase().replace('.','-');

/* ---------- Aufgaben würfeln, ohne Doppelte ---------- */
function neu(a,schon){
  for(let i=0;i<60;i++){const t=a.gen(),k=t.key||t.text+'|'+(t.bild||'')+JSON.stringify(t.f.map(f=>f.s||f.text||f.term));if(!schon.has(k)){schon.add(k);t.von=a;return t}}
  return null;
}
function wuerfeln(){
  fertigGezeigt=false;
  blatt=akt.liste.map(a=>{const schon=new Set(),muster=neu(a,schon);const g={a,schon,muster,t:[]};for(let i=0;i<akt.n;i++){const t=neu(a,schon);if(t)g.t.push(t)}return g});
}

/* ---------- Anzeigen ---------- */
/* Feld mit Text davor und dahinter, auf Wunsch als Bruch untereinander */
function rahmen(f,k){
  const v=f.vor?`<span>${f.vor}</span>`:'',n=f.nach?`<span>${f.nach}</span>`:'',s='<i></i>';
  if(f.paar===1)return`<span class="fe">${v}<span class="bf">${k}${s}`;if(f.paar===2)return`${k}</span>${n}</span>`;
  if(f.un!==undefined)k=`<span class="bf">${k}${s}<span>${f.un}</span></span>`;if(f.ob!==undefined)k=`<span class="bf"><span>${f.ob}</span>${s}${k}</span>`;
  return`<span class="fe">${v}${k}${n}</span>`}
const buch=i=>i<26?String.fromCharCode(97+i)+')':(i+1)+')';
function feldHTML(f,i,minus){
  const br=f.br?'<span class="br"></span>':'';
  const name=(f.paar===1||f.un!==undefined?'Zähler':f.paar===2||f.ob!==undefined?'Nenner':f.vor||f.nach||'Antwort').replace(/<[^>]+>/g,'');
  if(f.gitter||f.plan)return br+feldbild(f,i);
  if(f.teile)return br+rahmen(f,`<span class="w teile" style="--w:${Math.min(54,Math.floor(270/f.teile))}px" data-i="${i}" role="group" aria-label="${name}">${Array.from({length:f.teile},(_,k)=>`<button type="button" aria-pressed="false" aria-label="Teil ${k+1}"></button>`).join('')}</span>`);
  if(f.wahl)return br+rahmen(f,`<span class="w" data-i="${i}" role="group" aria-label="${name}">${f.wahl.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</span>`);
  if(f.term)return br+rahmen(f,`<input data-i="${i}" class="t" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" aria-label="${name}">${/²/.test(f.term)?'<button type="button" class="hoch" data-hoch aria-label="hoch 2 einfügen">²</button>':''}`);
  return br+rahmen(f,`<input data-i="${i}" ${f.text?'class="k" maxlength="2" autocapitalize="off"':`inputmode="${minus||f.minus?'text':'decimal'}"`} autocomplete="off" aria-label="${name}">`);
}
function gitter(f,i,druck,loes){
  const [w,h]=[13,9],[x,y]=f.gitter,z=5;let s='';
  for(let a=0;a<=w;a++)s+=`M${a*z} 0V${h*z}`;for(let a=0;a<=h;a++)s+=`M0 ${a*z}H${w*z}`;
  const P=(a,b)=>`${a*z} ${(h-b)*z}`,[r,o]=f.s;
  return `<svg class="gitter" data-i="${i}" viewBox="-1 -1 ${w*z+2} ${h*z+2}" width="${(w*z+2)*(druck?1:1.35)}mm" role="img" aria-label="Karogitter mit Startpunkt"><path d="${s}" stroke="#b5c3d0" stroke-width=".25" fill="none"/><g class="zg">${loes?`<path d="M${P(x,y)}L${P(x+r,y)}L${P(x,y+o)}Z" fill="var(--g)" fill-opacity=".6" stroke="var(--t)" stroke-width=".7"/>`:''}</g><circle cx="${x*z}" cy="${(h-y)*z}" r="1.3" fill="#1d2430"/></svg>`;
}
/* Antippfeld: Punkt, Gerade oder Säulen */
const PX=(f,x)=>(x/f.xs-f.g[0])*f.e,PY=(f,y)=>(f.g[3]-y/f.ys)*f.eh;
function planTeil(f,w,c){
  if(f.plan==='saeulen')return w.map((v,i)=>v==null?'':`<rect x="${(i+.2)*f.e}" y="${PY(f,v)}" width="${f.e*.6}" height="${v/f.ys*f.eh}" fill="var(--m)" stroke="${c}" stroke-width=".55"/>`).join('');
  if(f.plan==='felder')return w.map(([x,y])=>`<rect x="${(x-f.g[0])*f.e}" y="${(f.g[3]-y-1)*f.eh}" width="${f.e}" height="${f.eh}" fill="var(--m)" stroke="${c}" stroke-width=".45"/>`).join('');
  let o='';
  if(f.plan==='gerade'&&w.length>1){const [[a,b],[p,q]]=w,m=p===a?null:(q-b)/(p-a),r=[];
    if(m===null)r.push([a,f.g[2]*f.ys],[a,f.g[3]*f.ys]);else{const n=b-m*a,l=f.g[2]*f.ys,h=f.g[3]*f.ys;[f.g[0]*f.xs,f.g[1]*f.xs].forEach(x=>{const y=m*x+n;if(y>=l&&y<=h)r.push([x,y])});if(m)[l,h].forEach(y=>{const x=(y-n)/m;if(x>=f.g[0]*f.xs&&x<=f.g[1]*f.xs&&!r.some(t=>Math.abs(t[0]-x)<1e-6))r.push([x,y])})}
    if(r.length>1)o+=`<path d="M${PX(f,r[0][0])} ${PY(f,r[0][1])}L${PX(f,r[1][0])} ${PY(f,r[1][1])}" stroke="${c}" stroke-width="1" fill="none"/>`}
  return o+w.map(p=>`<circle cx="${PX(f,p[0])}" cy="${PY(f,p[1])}" r="1.5" fill="${c}"/>`).join('');
}
const planLoes=f=>f.plan==='gerade'?(f.zeige||[[0,f.s[1]],[1,f.s[0]+f.s[1]]]):f.plan==='punkt'?[f.s]:f.s;
/* linie: Punkte, die in der Lösung verbunden werden */
const planZug=f=>f.linie?`<path d="M${f.linie.map(p=>PX(f,p[0])+' '+PY(f,p[1])).join('L')}" fill="none" stroke="var(--t)" stroke-width=".9"/>`:'';
function planbild(f,i,druck,loes){return `<svg class="gitter plan" data-i="${i}" viewBox="${f.vb.map(v=>v.toFixed(1)).join(' ')}" width="${(f.vb[2]*(druck?1.05:1.35)).toFixed(1)}mm" font-family="Fira Sans,system-ui,sans-serif" role="img" aria-label="Zeichenfeld zum Antippen">${f.grund}<g class="zg">${loes?planZug(f)+planTeil(f,planLoes(f),'var(--t)'):''}</g></svg>`}
const feldbild=(f,i,druck,loes)=>(f.plan?planbild:gitter)(f,i,druck,loes);
const loesbild=(t,druck)=>t.f.filter(f=>f.gitter||f.plan).map(f=>feldbild(f,0,druck,true).replace(/ data-i="0"/,'').replace('class="gitter','class="')).join('');
const teil=(t,mitte,b)=>`<div class="zwei">${b?`<span class="b">${b}</span>`:''}${t.bild||''}<div class="tx">${t.text?`<p>${t.text}</p>`:''}${mitte}</div></div>`;
const musterWeg=(g,druck)=>`<div class="weg">${g.muster.weg}${loesbild(g.muster,druck)}</div>`;
const musterHTML=(g,auf)=>`<details class="muster" ${auf?'open':''}><summary>Muster</summary>${teil(g.muster,musterWeg(g))}</details>`;
const sterne=n=>`<span aria-label="${n} von 3 Sternen" style="color:var(--h);white-space:nowrap">${'★'.repeat(n)}<span style="color:#c3cbd4">${'★'.repeat(3-n)}</span></span>`;

function zeige(){
  const einzel=akt.liste.length===1,a0=akt.liste[0];
  let o='';
  if(akt.auch.length>1)o+=`<div class="seg" role="group" aria-label="Heft">${akt.auch.map(h=>`<button data-heft="${h}" class="${h===akt.heft?'an':''}" aria-pressed="${h===akt.heft}">${HN[h]} <small>${TH.heftnamen[h]}</small></button>`).join('')}</div>`;
  o+=`<div class="kopf"><h2><span class="num">${akt.nr}</span> ${einzel?a0.titel:TH.kapitel[akt.heft][akt.kap]}</h2>${einzel?sterne(a0.stern)+(a0.zusatz?'<span class="ek">ZUSATZ</span>':'')+(a0.e?E:''):(a0.e?E:'')}<span>${akt.auch.length>1?'':HN[akt.heft]}</span></div>`;
  o+=`<div class="leiste"><button class="btn v" data-a="neu">🔄 Neue Zahlen</button><button class="btn" data-a="mehr">＋ Mehr Aufgaben</button><button class="btn" data-a="druck">🖨️ Drucken</button><span class="stand" id="stand" aria-live="polite"></span></div>`;
  let n=0;
  blatt.forEach((g,gi)=>{
    o+=`<section data-g="${gi}">`;
    if(!einzel)o+=`<h3 class="gt"><span class="num">${g.a.nr}</span> ${g.a.titel}</h3>`;
    if(g.a.info)o+=`<p class="info">${g.a.info}</p>`;
    if(g.a.hilfe)o+=`<p class="hilfe">${g.a.hilfe}</p>`;
    o+=musterHTML(g,einzel);
    g.t.forEach((t,ti)=>{o+=`<article class="auf" data-t="${ti}">${teil(t,`<div class="fz">${t.f.map((f,i)=>feldHTML(f,i,TH.minus&&g.a.heft!=='S')).join('')}</div>`,buch(n++))}<div class="akt"><button class="btn v" data-a="pruef">Prüfen</button><button class="btn" data-a="tipp">Tipp 1</button></div><p class="ms" aria-live="polite"></p><div class="hf"></div></article>`});
    o+='</section>';
  });
  o+='<div id="fertig"></div>';
  $('#aus').innerHTML=o;stand();
  document.querySelectorAll('.chip,.kap').forEach(c=>c.classList.toggle('an',c.dataset.h===akt.hash));
}
function stand(){
  const alle=blatt.flatMap(g=>g.t),ok=alle.filter(t=>t.ok).length;
  $('#stand').innerHTML=alle.map(t=>`<i class="${t.ok?'ok':''}"></i>`).join('')+` ${ok} von ${alle.length} richtig`;
  if(ok&&ok===alle.length&&!fertigGezeigt){fertigGezeigt=true;
    const L=TH.aufgaben.filter(a=>a.heft===akt.heft),w=L[L.indexOf(akt.liste[akt.liste.length-1])+1];
    $('#fertig').innerHTML=`<div class="fertig">🎉 Geschafft! Alles richtig.<button class="btn" data-a="neu">🔄 Noch einmal</button>${w?`<button class="btn" data-geh="${hash(w.nr,w.heft)}">Weiter mit ${w.nr} →</button>`:''}</div>`}
}

/* ---------- Terme lesen: 2x+3, 3·(a−2), x², 4a:2 ---------- */
function lesTerm(roh){
  const s=String(roh).toLowerCase().replace(/\s|€|cm|²cm/g,'').replace(/[−–]/g,'-').replace(/[·*×∙•]/g,'*').replace(/[:÷/]/g,'/').replace(/,/g,'.').replace(/\^2/g,'²');
  let i=0;const kl=()=>{const c=s[i];if(c==='('){i++;const a=su();if(s[i++]!==')')throw 0;return a}const z=s.slice(i).match(/^\d+(\.\d+)?/);if(z){i+=z[0].length;return()=>+z[0]}if(/[a-z]/.test(c||'')){i++;return v=>v[c]}throw 0};
  const ho=()=>{let a=kl();while(s[i]==='²'){i++;const b=a;a=v=>b(v)**2}return a};
  const vz=()=>{if(s[i]==='-'){i++;const a=vz();return v=>-a(v)}return ho()};
  const pr=()=>{let a=vz();for(;;){const c=s[i],b=a;if(c==='*'||c==='/'){i++;const d=vz();a=c==='*'?v=>b(v)*d(v):v=>b(v)/d(v)}else if(c&&/[a-z(\d]/.test(c)){const d=ho();a=v=>b(v)*d(v)}else return a}};
  const su=()=>{if(s[i]==='+')i++;let a=pr();while(s[i]==='+'||s[i]==='-'){const p=s[i++]==='+',b=a,d=pr();a=p?v=>b(v)+d(v):v=>b(v)-d(v)}return a};
  const l=su();let d=l;if(s[i]==='='){i++;const re=su();d=v=>l(v)-re(v)}if(i<s.length)throw 0;
  return{f:d,s,glied:s.replace(/\([^)]*\)/g,'k').replace(/([*/])-/g,'$1').split(/(?!^)[+\-]/).length,mal:/\d\*?[a-z²]*\*\d|\*[a-z]*\*?\d|\d\(|\/|([a-z])\*\1|([a-z])\2/.test(s)};
}
const PROBE=[2.37,-1.61,.73].map((w,k)=>Object.fromEntries('abcdefghijklmnopqrstuvwxyz'.split('').map((c,i)=>[c,w+Math.sin(i*1.7+k)*.9])));
function termGleich(a,b,gl){const q=PROBE.map(v=>[a.f(v),b.f(v)]);return q.every(([x,y])=>Math.abs(x-y)<1e-6)||!!gl&&q.every(([x,y])=>Math.abs(x+y)<1e-6)}
function pruefeTerm(f,w){
  let t;try{t=lesTerm(w)}catch(e){return[false,'Schreib den Term so: 2x+3']}
  if(!!f.gl!==/=/.test(t.s))return[false,f.gl?'Eine Gleichung braucht ein Gleichheitszeichen.':'Schreib nur den Term, ohne Gleichheitszeichen.'];
  const z=lesTerm(f.term);
  if([f.term,...(f.auch||[])].some(s=>termGleich(t,lesTerm(s),f.gl))){
    if(!f.frei&&!f.gl&&(t.glied>z.glied||t.mal&&!z.mal||/\(/.test(t.s)&&!/\(/.test(z.s)))return[false,'Der Wert stimmt. Schreib es noch kürzer.'];
    if(/\(/.test(z.s)&&!f.frei&&!/\(/.test(t.s))return[false,'Hier soll eine Klammer stehen.'];
    return[true]}
  for(const [q,h] of f.fehler||[])if(termGleich(t,lesTerm(q)))return[false,h];
  return[false];
}
/* ---------- Prüfen ---------- */
function wert(el,f){
  if(f.gitter||f.plan)return el.dataset.w?JSON.parse(el.dataset.w):null;
  if(f.teile)return String(el.querySelectorAll('[aria-pressed=true]').length||'')||null;
  if(f.wahl){const k=[...el.children].findIndex(b=>b.getAttribute('aria-pressed')==='true');return k<0?null:f.wahl[k]}
  return el.value.trim()||null;
}
function zahlOk(x,f){
  if([f.s,...(f.auch||[])].some(s=>Math.abs(x-s)<1e-6))return true;
  if(f.tol)return Math.abs(x-f.s)<=f.tol+1e-9;
  return f.genau!==undefined&&Math.abs(x-f.genau)<=.0101;   // letzte Stelle: kommt vom Runden
}
function pruefe(f,w){
  if(f.gitter){const [a,b]=w;return a[0]===f.s[0]&&b[1]===f.s[1]?[true]:[false,'Zähle die Kästchen noch einmal vom Punkt aus.']}
  if(f.plan==='punkt')return[w[0][0]===f.s[0]&&w[0][1]===f.s[1],w[0][0]===f.s[1]&&w[0][1]===f.s[0]?'Erst nach rechts oder links, dann nach oben oder unten.':'Zähle die Kästchen noch einmal ab 0.'];
  if(f.plan==='felder'||f.plan==='punkte'){const k=q=>q.join(),a=new Set(f.s.map(k)),x=w.filter(q=>!a.has(k(q))).length,d=f.s.length-w.length+x,n=f.plan==='felder'?['Kästchen','Kästchen']:['Punkt','Punkte'];return[!x&&!d,x?`${x} ${n[x>1?1:0]} ${x>1?'passen':'passt'} noch nicht. Tippe noch einmal darauf, dann ${x>1?'sind sie':'ist es'} weg.`.replace('ist es weg',n[0]==='Punkt'?'ist er weg':'ist es weg'):`Es ${d>1?'fehlen':'fehlt'} noch ${d} ${n[d>1?1:0]}.`]}
  if(f.plan==='gerade')return[w.every(p=>Math.abs(f.s[0]*p[0]+f.s[1]-p[1])<1e-6),f.hinweis||'Ein Punkt passt noch nicht. Tippe zwei neue Punkte.'];
  if(f.plan==='saeulen')return[w.every((v,i)=>v===f.s[i]),'Eine Säule passt noch nicht. Schau auf die Zahlen links.'];
  if(f.wahl)return[w===f.s,f.hinweis];
  if(f.text)return[w.toLowerCase()===f.text];
  if(f.term)return pruefeTerm(f,w);
  const x=lies(w);if(isNaN(x))return[false,'Schreib hier nur eine Zahl.'];
  if(zahlOk(x,f)||/^-?\d{1,3}\.\d{3}$/.test(String(w).trim())&&zahlOk(x*1000,f))return[true];
  for(const [z,t] of f.fehler||[])if(Math.abs(x-z)<.0101)return[false,t];
  const d=(String(w).split(/[.,]/)[1]||'').replace(/\D/g,'').length;
  if(f.genau!==undefined&&d<2&&Math.abs(x-f.genau)<=.5*10**-d+1e-9)return[false,'Fast! Schreib 2 Stellen nach dem Komma.'];
  return[false];
}
function checke(art,t){
  const els=[...art.querySelectorAll('[data-i]')],w=els.map((e,i)=>wert(e,t.f[i])),ms=art.querySelector('.ms');
  const f=t.f.slice();
  if(t.tausch){const[i,j]=t.tausch,k=q=>f[q].text||f[q].s,g=q=>f[q].text?String(w[q]||'').toLowerCase():lies(w[q]||'');if(g(i)===k(j)&&g(j)===k(i))[f[i],f[j]]=[f[j],f[i]]}
  let leer=0,falsch=0,hin='';
  els.forEach((e,i)=>{e.classList.remove('gut','schlecht');if(w[i]===null){leer++;return}const[r,h]=pruefe(f[i],w[i]);e.classList.add(r?'gut':'schlecht');if(!r){falsch++;hin=hin||h||''}});
  f.forEach((q,i)=>{if(falsch&&q.paar===1&&w[i]&&w[i+1]){const z=lies(w[i]),n=lies(w[i+1]);if(z!==q.s&&z*f[i+1].s===n*q.s)hin='Der Wert stimmt. Hier passt aber ein anderer Nenner.'}});
  t.ok=!leer&&!falsch;art.classList.toggle('ok',t.ok);
  ms.className='ms '+(falsch?'schlecht':t.ok?'gut':'');
  ms.textContent=t.ok?'Richtig!':falsch?(hin||'Noch nicht. Schau auf das rote Feld.'):(leer===els.length?'Trag zuerst deine Antwort ein.':'Bis hier richtig. Weiter so!');
  stand();
}
function tipp(art,t,knopf){
  const box=art.querySelector('.hf'),n=(t.tp||0)+1;t.tp=n;
  if(n<=t.tipps.length){box.insertAdjacentHTML('beforeend',`<div class="tp"><p>💡 ${t.tipps[n-1]}</p></div>`);knopf.textContent=n<t.tipps.length?'Tipp '+(n+1):'Lösung zeigen'}
  else{box.insertAdjacentHTML('beforeend',`<div class="weg">${t.weg}${loesbild(t)}</div>`);knopf.remove()}
}

/* ---------- Drucken ---------- */
function druckFeld(f){
  const br=f.br?'<span class="br"></span>':'';
  if(f.gitter||f.plan)return br+feldbild(f,0,true);
  if(f.teile)return br+rahmen(f,`<span class="teile">${'<b></b>'.repeat(f.teile)}</span>`);
  return br+rahmen(f,f.wahl?f.wahl.map(o=>`<span>☐ ${o}&ensp;</span>`).join(''):`<span class="lin ${f.text?'k':f.term?'t':''}"></span>`);
}
const karo=h=>`<svg class="karo" width="100%" height="${h+.3}mm"><defs><pattern id="kk" width="5mm" height="5mm" patternUnits="userSpaceOnUse"><path d="M0 0H18.9M0 0V18.9" stroke="#aebccb" stroke-width="1" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#kk)"/></svg>`;
function druckBau(){
  const einzel=akt.liste.length===1,kopf=`<span class="num">${akt.nr}</span> ${einzel?akt.liste[0].titel:TH.kapitel[akt.heft][akt.kap]}`;
  let n=0,m=0,o=`<h2>${kopf}</h2><p style="margin:0 0 3mm">${TH.titel} · Mehr Aufgaben zum ${HN[akt.heft].slice(HN[akt.heft].indexOf(' ')+1)}</p><div class="nd"><span>Name:</span><span>Datum:</span></div>`,l=`<div class="loes"><h2>Lösungen zu ${kopf}</h2>`;
  blatt.forEach(g=>{
    const a=g.a,titel=`<h3><span class="num">${a.nr}</span> ${a.titel} ${a.e?E:''}</h3>`;
    if(!einzel){o+=titel;l+=titel}
    if(a.info)o+=`<p class="info">${a.druck||a.info}</p>`;if(a.hilfe)o+=`<p class="hilfe">${a.hilfe}</p>`;
    o+=`<div class="muster"><b>Muster</b>${teil(g.muster,musterWeg(g,true))}</div>`;
    g.t.forEach(t=>{o+=`<div class="auf">${teil(t,`<div class="fz">${t.f.map(druckFeld).join('')}</div>`,buch(n++))}${t.platz?`${karo(t.platz)}`:''}</div>`;
      l+=`<div class="lz"><b class="b">${buch(m++)}</b><div>${t.weg}${t.f.some(f=>f.lb)?'<br>'+loesbild(t,1):''}</div></div>`});
    const z=g.t.map(t=>{const f=t.f[t.f.length-1];return f.paar?t.f[t.f.length-2]:f});
    if(z.length>1&&!g.t[0].tausch&&z.every(f=>typeof f.s==='number'&&!f.tol&&!f.wahl&&!f.teile))o+=`<p class="kontr"><b>Kontrolle:</b> ${z[0].paar||z[0].un!==undefined?'Die Zähler der letzten Brüche':z[0].ob!==undefined?'Die Nenner der letzten Brüche':z[0].vor?'Die letzten Ergebnisse':'Deine Ergebnisse'} von ${buch(n-g.t.length)} ${z.length>2?'bis':'und'} ${buch(n-1)} ergeben zusammen <b>${zahl(z.reduce((s,f)=>s+f.s,0))}</b>. <span style="white-space:nowrap">☐ stimmt</span></p>`;
  });
  o=o.replace(/Tippe (den Punkt|<b>[^<]*<\/b>|Z|die drei Bildpunkte|zwei Punkte) an\b/g,'Zeichne $1 ein');  // auf Papier wird gezeichnet
  $('#druck').innerHTML=o+l+'</div>';
}

/* ---------- Steuerung ---------- */
function geh(roh,setzen){
  const d=deute(roh),feld=$('#nr'),raus=t=>{$('#aus').innerHTML=`<div class="fehlt"><b>${t}</b></div>`;$('#alle').open=true;akt=null};
  if(!d)return raus('Schreib eine Nummer aus deinem Heft, zum Beispiel B3 oder 3.1.');
  const auch=(d.kap[0]==='B'?['B']:BO?['A','F','S','B']:['A','F','S']).filter(h=>treffer(d,h).length);
  feld.value=d.nr;
  if(!auch.length)return raus(`${d.nr} habe ich nicht gefunden. Tippe oben auf eine Nummer.`);
  const heft=auch.includes(d.wunsch)?d.wunsch:auch[0];
  let liste=treffer(d,heft);if(!d.einzeln)liste=liste.filter(a=>!a.zusatz);
  akt={nr:d.nr,kap:d.kap,heft,auch,liste,n:d.einzeln?4:2,hash:hash(d.nr,heft)};
  $('#alle').open=false;wuerfeln();zeige();
  if(setzen)try{if(location.hash.slice(1)!==akt.hash)history.replaceState(null,'','#'+akt.hash)}catch(e){}
}
function alleListe(){
  $('#liste').innerHTML=['S','B','A','F'].filter(h=>TH.kapitel[h]).map(h=>`<h3>${HN[h]}</h3>`+Object.entries(TH.kapitel[h]).map(([k,t])=>`<div class="kz"><button class="kap" data-h="${hash(k,h)}" data-geh="${hash(k,h)}">${k} ${t}</button><div class="chips">${TH.aufgaben.filter(a=>a.heft===h&&a.nr.split('.')[0]===k).map(a=>`<button class="chip ${a.zusatz?'z':''}" title="${a.titel}${a.zusatz?' (ZUSATZ)':''}" data-h="${hash(a.nr,h)}" data-geh="${hash(a.nr,h)}">${a.nr}${a.e?' <small>E</small>':''}</button>`).join('')}</div></div>`).join('')).join('')+(TH.aufgaben.some(a=>a.e)?'<p style="font-size:15px;margin:10px 0 0">Gestrichelter Rand: ZUSATZ &nbsp;·&nbsp; E: E-Kurs</p>':'');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b){const g=e.target.closest('svg.gitter');if(g&&g.closest('#aus .auf .fz'))gitterKlick(g,e);return}
  if(b.dataset.geh){geh(b.dataset.geh,1);window.scrollTo({top:0});return}
  if(b.dataset.heft){geh((b.dataset.heft==='A'?'':b.dataset.heft)+akt.nr,1);return}
  if(b.parentElement.classList.contains('teile')){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');b.parentElement.classList.remove('gut','schlecht');return}
  if(b.parentElement.classList.contains('w')){b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));b.parentElement.classList.remove('gut','schlecht');return}
  if('hoch' in b.dataset){const i=b.previousElementSibling,p=i.selectionStart??i.value.length;i.value=i.value.slice(0,p)+'²'+i.value.slice(p);i.focus();return}
  const a=b.dataset.a;if(!a)return;
  if(a==='neu'){wuerfeln();zeige();window.scrollTo({top:0});return}
  if(a==='mehr'){let neue=0;const sicher=merke();blatt.forEach(g=>{for(let i=0;i<(blatt.length>1?1:2);i++){const t=neu(g.a,g.schon);if(t){g.t.push(t);neue++}}});if(neue){fertigGezeigt=false;zeige();zurueck(sicher)}else{b.textContent='Mehr gibt es hier nicht';b.disabled=true}return}
  if(a==='druck'){druckBau();window.print();return}
  const art=b.closest('.auf'),t=blatt[b.closest('[data-g]').dataset.g].t[art.dataset.t];
  if(a==='pruef')checke(art,t);if(a==='tipp')tipp(art,t,b);
});
/* Eingaben behalten, wenn Aufgaben dazukommen */
const artikel=()=>[...document.querySelectorAll('#aus [data-g]')].flatMap(s=>[...s.querySelectorAll('.auf')].map(a=>[s.dataset.g+'/'+a.dataset.t,a]));
function merke(){return new Map(artikel().map(([k,a])=>[k,[...a.querySelectorAll('[data-i]')].map(e=>e.matches('.teile')?[...e.children].map(x=>x.getAttribute('aria-pressed')):e.matches('.w')?[...e.children].findIndex(x=>x.getAttribute('aria-pressed')==='true'):e.dataset.w||e.value||'')]))}
function zurueck(m){artikel().forEach(([k,a])=>{const w=m.get(k);if(!w)return;const[g,ti]=k.split('/'),t=blatt[g].t[ti],n=t.tp||0;
  a.querySelectorAll('[data-i]').forEach((e,i)=>{if(e.matches('.teile'))w[i].forEach((v,k)=>e.children[k].setAttribute('aria-pressed',v));else if(e.matches('.w')){if(w[i]>=0)e.children[w[i]].setAttribute('aria-pressed',true)}else if(e.matches('svg')){if(w[i]){e.dataset.w=w[i];gitterMal(e,JSON.parse(w[i]),t.f[i])}}else e.value=w[i]});
  t.tp=0;for(let i=0;i<n;i++)tipp(a,t,a.querySelector('[data-a=tipp]'));if(t.ok)checke(a,t)})}
function gitterMal(g,p,f){
  if(f.plan){g.querySelector('.zg').innerHTML=planTeil(f,p,'var(--t)');return}
  const z=5,h=9,[x,y]=f.gitter,q=(a,b)=>`${a*z} ${(h-b)*z}`,[r,o]=p;
  g.querySelector('.zg').innerHTML=(r?`<path d="M${q(x,y)}L${q(x+r[0],y)}" stroke="var(--t)" stroke-width=".9"/>`:'')+(o?`<path d="M${q(x,y)}L${q(x,y+o[1])}" stroke="var(--t)" stroke-width=".9"/>`:'')+(r&&o?`<path d="M${q(x+r[0],y)}L${q(x,y+o[1])}" stroke="#b3372c" stroke-width="1"/>`:'');
}
function gitterKlick(g,e){
  const art=g.closest('.auf'),f=blatt[g.closest('[data-g]').dataset.g].t[art.dataset.t].f[g.dataset.i],r=g.getBoundingClientRect();
  if(f.plan)return planKlick(g,f,f.vb[0]+(e.clientX-r.left)/r.width*f.vb[2],f.vb[1]+(e.clientY-r.top)/r.height*f.vb[3]);
  const gx=Math.round(((e.clientX-r.left)/r.width*67-1)/5)-f.gitter[0],gy=9-Math.round(((e.clientY-r.top)/r.height*47-1)/5)-f.gitter[1];
  const p=g._p||(g._p=g.dataset.w?JSON.parse(g.dataset.w):[null,null]);
  if(gx>0&&gx>=gy)p[0]=[gx,0];else if(gy>0)p[1]=[0,gy];else return;
  g.classList.remove('gut','schlecht');gitterMal(g,p,f);if(p[0]&&p[1])g.dataset.w=JSON.stringify(p);
}
function planKlick(g,f,mx,my){
  const p=g._p||(g._p=g.dataset.w?JSON.parse(g.dataset.w):[]),grenz=(v,a,b)=>Math.max(a,Math.min(b,v)),y=grenz(f.g[3]-Math.round(my/f.eh),f.g[2],f.g[3])*f.ys;
  if(f.plan==='saeulen'){const i=grenz(Math.floor(mx/f.e),0,f.s.length-1);for(let k=0;k<f.s.length;k++)if(p[k]===undefined)p[k]=null;p[i]=y}
  else if(f.plan==='felder'||f.plan==='punkte'){const k=f.plan==='felder',q=k?[grenz(f.g[0]+Math.floor(mx/f.e),f.g[0],f.g[1]-1),grenz(f.g[3]-1-Math.floor(my/f.eh),f.g[2],f.g[3]-1)]:[grenz(f.g[0]+Math.round(mx/f.e),f.g[0],f.g[1]),y],i=p.findIndex(v=>v[0]===q[0]&&v[1]===q[1]);if(i<0)p.push(q);else p.splice(i,1)}
  else{const x=grenz(f.g[0]+Math.round(mx/f.e),f.g[0],f.g[1])*f.xs;if(f.plan==='punkt'||p.length>1)p.length=0;if(!p.some(q=>q[0]===x&&q[1]===y))p.push([x,y])}
  g.classList.remove('gut','schlecht');gitterMal(g,p,f);
  if(f.plan==='gerade'?p.length>1:p.length&&!p.includes(null))g.dataset.w=JSON.stringify(p);else delete g.dataset.w;
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.fz input')){e.preventDefault();const a=e.target.closest('.auf'),L=[...a.querySelectorAll('input')],n=L[L.indexOf(e.target)+1];if(n&&!n.value)n.focus();else a.querySelector('[data-a=pruef]').click()}});
document.addEventListener('input',e=>{if(e.target.matches('.fz input'))e.target.classList.remove('gut','schlecht')});
$('#suche').addEventListener('submit',e=>{e.preventDefault();geh($('#nr').value,1);$('#nr').blur()});
window.addEventListener('hashchange',()=>location.hash.length>1&&geh(location.hash.slice(1)));
window.addEventListener('beforeprint',()=>{if(akt)druckBau()});
alleListe();
if(location.hash.length>1)geh(location.hash.slice(1));else $('#alle').open=true;
window.GENTEST={gleich:(a,b)=>termGleich(lesTerm(a),lesTerm(b)),blatt:()=>blatt,neu:a=>a.gen(),pruefe,deute,treffer};
})();
