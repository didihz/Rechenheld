/* Fibo – Lernmotor: wählt Aufgaben aus lib/aufgaben.js, erkennt den Stand, stuft hoch und zurück.
   Alles bleibt auf dem Gerät. Kein Zugriff auf die Seite, damit man es einzeln testen kann. */
window.FiboLernen=(()=>{
const {T,R,P,sh,rd,f,fm,FH,gcd}=RHA;
/* Grundstufe unter den Themen aus dem Fundus: Kopfrechnen mit kleinen Zahlen */
const Q=(q,v,d)=>({q,chk:{t:'num',v},unit:'',distV:d,ah:f(v)});
T.bas={name:'Kopfrechnen',sym:'1·1',col:'#e03131',grp:'57',ex:'<b>Einmaleins:</b> 6 · 7 → 6 · 6 = 36, dann noch 6 dazu → <b>42</b>',
 gen(l){if(l==1){if(Math.random()<.5){const a=R(3,12),b=R(2,8);return Q(`${a} + ${b} =`,a+b,[a+b+1,a+b-1])}const b=R(2,8),a=b+R(2,11);return Q(`${a} − ${b} =`,a-b,[a-b+1,a-b-1])}
  if(l==2){const a=P([2,3,4,5,10]),b=R(2,9);return Q(`${b} · ${a} =`,a*b,[a*b+a,a*b-a,a+b])}
  const a=R(3,9),b=R(3,9);return Math.random()<.6?Q(`${a} · ${b} =`,a*b,[a*b+a,a*b-b,a*b+1]):Q(`${a*b} : ${a} =`,b,[b+1,b-1])}};
/* Klasse, Schwierigkeit (0 = Anfang Klasse 5) und Grundlagen je Thema */
const INFO={
 bas:{k:5,d:-1.3,v:[]}, nat:{k:5,d:0,v:['bas']},      gro:{k:5,d:.4,v:['nat']},  fla:{k:5,d:.6,v:['nat']},
 tei:{k:6,d:1,v:['nat']}, bru:{k:6,d:1.1,v:['tei','nat']}, dez:{k:6,d:1,v:['nat']}, dat:{k:6,d:1.3,v:['nat']},
 rat:{k:7,d:1.9,v:['nat']}, zuo:{k:7,d:2,v:['nat']}, dre:{k:7,d:2.1,v:['zuo','nat']}, pro:{k:7,d:2.2,v:['bru','dez']}, dri:{k:7,d:2.1,v:['nat','fla']},
 ter:{k:8,d:2.9,v:['rat','nat']}, gle:{k:8,d:3,v:['ter','rat']}, zin:{k:8,d:3.2,v:['pro']}, pri:{k:8,d:3,v:['fla']}, lin:{k:8,d:3.3,v:['ter','zuo']},
 pyt:{k:9,d:3.9,v:['fla','dri']}, kre:{k:9,d:3.9,v:['fla','dez']}};
const IDS=Object.keys(INFO),MAX=3;
const D=(id,l)=>INFO[id].d+(l-1)*.7;
const neu=k=>({v:1,k,th:k-5+.2,einst:0,tp:Object.fromEntries(IDS.map(i=>[i,{th:k-5+.2,ok:0,l:1,r:0,w:0,n:0,g:0,z:0,sperre:0}])),
  fokus:[],schlange:[],zeit:0,letzte:[],fragen:[],kraft:0,richtig:0,gesamt:0,tage:{},nur:[]});
const sig=x=>1/(1+Math.exp(-x));
const pRichtig=(th,d,g)=>g+(1-g)*sig(1.6*(th-d));
const EINSTUFUNG=7,SCHRITT=[.9,.75,.6,.5,.4,.35,.3];

/* ---- Antwortmöglichkeiten: typische Fehler als falsche Antworten ---- */
function auswahl(t,n=3){const o=[t.ah];
 if(t.chk.t=='num'){const v=t.chk.v,st=Number.isInteger(v)?(Math.abs(v)>=100?10:1):(Math.abs(rd(v*10)-v*10)>1e-9?.01:.1);
  for(const x of [...sh((t.distV||[]).slice(0,4)),v+st,v-st,v+2*st,v-2*st,v+5*st]){if(o.length>=n)break;if(!isFinite(x))continue;const xr=rd(x,5);if(v>=0&&xr<0&&!/−/.test(t.q))continue;
   const h=t.money?fm(xr)+' €':f(xr,5)+(t.unit?' '+t.unit:'');if(!o.includes(h))o.push(h)}}
 else{const gl=h=>{const m=t.frac&&!t.chk.red&&h.match(/>(-?\d+)<\/span><span>(-?\d+)</);return m?m[1]*t.chk.d==t.chk.n*m[2]:false};
  for(const h of sh(t.distH||[])){if(o.length>=n)break;if(!o.includes(h)&&!gl(h))o.push(h)}
  if(t.frac){let k=1;while(o.length<n&&k<8){const h=FH(t.chk.n+k,t.chk.d+k%2);if(!o.includes(h)&&!gl(h))o.push(h);k++}}}
 return sh(o)}

/* ---- welche Themen sind gerade erlaubt ---- */
function erlaubt(S,id){return S.nur.length?S.nur.includes(id):INFO[id].k<=S.k}
function sicher(S,id,l){return S.tp[id].ok>=l}
function reif(S,id){return S.nur.length||INFO[id].v.every(v=>S.tp[v].ok>=1)}
function fokusFuellen(S){
 S.fokus=S.fokus.filter(id=>S.tp[id].ok<MAX&&!S.tp[id].sperre&&(erlaubt(S,id)||S.tp[id].hilfe));
 let kand=IDS.filter(id=>erlaubt(S,id)&&!S.fokus.includes(id)&&S.tp[id].ok<MAX&&!S.tp[id].sperre&&reif(S,id));
 if(!kand.length&&!S.fokus.length)kand=IDS.filter(id=>erlaubt(S,id)&&S.tp[id].ok<MAX);
 if(!kand.length&&!S.fokus.length&&!S.nur.length&&S.k<9){S.k++;S.neueKlasse=S.k;return fokusFuellen(S)}
 kand.sort((a,b)=>wert(S,a)-wert(S,b));
 while(S.fokus.length<3&&kand.length)S.fokus.push(kand.shift())}
function wert(S,id){const t=S.tp[id];return Math.abs(t.th-D(id,t.l)-.7)+(t.pause>S.zeit?3:0)+(S.k-INFO[id].k)*.12+Math.random()*.25}

/* ---- nächste Fertigkeit wählen ---- */
function waehle(S){
 if(S.einst<EINSTUFUNG){
  const kand=IDS.filter(id=>erlaubt(S,id)&&!S.letzte.slice(S.nur.length?-1:-6).includes(id)),al=[];
  for(const id of (kand.length?kand:S.nur.length?S.nur:IDS))for(let l=1;l<=MAX;l++)al.push([id,l,Math.abs(D(id,l)-S.th)+Math.random()*.2]);
  al.sort((a,b)=>a[2]-b[2]);return {id:al[0][0],l:al[0][1],art:'einstufung'}}
 if(S.schlange.length){const i=S.schlange.findIndex(x=>x.ab<=S.zeit);if(i>=0){const x=S.schlange.splice(i,1)[0];return {id:x.id,l:x.l,art:x.art}}}
 fokusFuellen(S);
 const letzt=S.letzte.slice(-2),z=Math.random();
 const alt=IDS.filter(id=>S.tp[id].ok>0&&!letzt.includes(id)&&(!S.nur.length||S.nur.includes(id))).sort((a,b)=>(S.tp[a].z-S.tp[b].z));
 /* Erfolgsregler: nach mehreren Fehlern kommen bewusst machbare Aufgaben */
 const la=S.lauf||[],quote=la.length>3?la.reduce((a,x)=>a+x,0)/la.length:1;
 if(quote<.7&&z<.75){const s=[];for(const id of IDS)if(erlaubt(S,id)||S.tp[id].hilfe||S.tp[id].ok)for(let l=1;l<=Math.min(MAX,S.tp[id].l);l++){const x=S.tp[id].th-D(id,l);if(x>.7&&!letzt.includes(id)&&!S.tp[id].sperre)s.push([id,l,Math.abs(x-1.1)])}
  s.sort((a,b)=>a[2]-b[2]);if(s.length){const x=s[R(0,Math.min(3,s.length-1))];return {id:x[0],l:x[1],art:'sicherheit'}}}
 if(z<.25&&alt.length){const id=alt[R(0,Math.min(3,alt.length-1))];return {id,l:S.tp[id].ok,art:'wiederholung'}}
 let fo=S.fokus.filter(id=>!(letzt.length==2&&letzt[0]==id&&letzt[1]==id));if(!fo.length)fo=S.fokus;
 if(!fo.length){const id=P(S.nur.length?S.nur:IDS.filter(i=>erlaubt(S,i)));return {id,l:MAX,art:'wiederholung'}}
 const id=P(fo);return {id,l:S.tp[id].l,art:'fokus'}}

/* Eine Aufgabe holen. eingabe=true: Zahl selbst eintippen statt auswählen */
function aufgabe(S,eingabe){
 for(let v=0;v<12;v++){const w=waehle(S),a=baue(S,w,eingabe);if(a)return a}
 return baue(S,{id:'nat',l:1,art:'fokus'},eingabe)}
function baue(S,w,eingabe){
 for(let i=0;i<60;i++){const t=T[w.id].gen(w.l,w.l>1&&Math.random()<.2);t.q=t.q.replace(/= -(\d)/g,'= −$1');const schl=t.q.replace(/<svg.*?<\/svg>/g,'')+t.ah;
  if(i<40&&S.fragen.includes(schl))continue;
  if(i<30&&t.tr)continue;
  if(eingabe&&(t.chk.t!='num'||t.tr||String(t.chk.v).length>7))continue;
  const o=auswahl(t);if(o.length<2)continue;
  S.fragen.push(schl);if(S.fragen.length>40)S.fragen.shift();
  return {...w,t,o,eingabe:!!eingabe,name:T[w.id].name}}
 return null}

/* ---- Antwort auswerten. erg: {ok: beim ersten Versuch richtig, tipp, dt in s} → Meldungen ---- */
function werte(S,a,erg){
 const t=S.tp[a.id],m=[],g=a.eingabe?.03:.33,d=D(a.id,a.l),q=erg.ok?(erg.tipp?.6:1):0;
 const geraten=!erg.ok&&erg.dt<2;
 S.zeit++;S.gesamt++;t.n++;t.z=S.zeit;if(erg.ok){S.richtig++;t.g++}
 S.letzte.push(a.id);if(S.letzte.length>12)S.letzte.shift();
 const tag=new Date().toISOString().slice(0,10);S.tage[tag]=(S.tage[tag]||0)+1;
 S.kraft+=erg.ok?(a.eingabe?15:10)+a.l*2:4;
 if(a.art=='einstufung'){S.th+=erg.ok?SCHRITT[S.einst]*(erg.tipp?.2:a.eingabe?1:.75):-SCHRITT[S.einst];S.th=Math.max(-1.6,Math.min(S.k-5+1.6,S.th));S.einst++;
  for(const id of IDS)S.tp[id].th=S.th;
  if(S.einst==EINSTUFUNG){for(const id of IDS){const x=S.tp[id];x.ok=0;for(let l=1;l<=MAX;l++)if(D(id,l)<=S.th-.55)x.ok=l;x.l=Math.min(MAX,x.ok+1)}fokusFuellen(S);m.push({art:'eingestuft'})}
  return m}
 const K=(t.n<6?.55:.35)*(geraten?.4:1),dif=q-pRichtig(t.th,d,g);
 t.th+=K*dif;S.th+=K*.25*(q-pRichtig(S.th,d,g));S.lauf=[...(S.lauf||[]).slice(-7),erg.ok?1:0];
 if(a.l>=t.l||a.art=='wiederholung'){
  if(q==1){t.r++;t.w=0}else if(q>0){t.w=0}else{t.r=0;t.w+=geraten?.5:1}}
 else if(!erg.ok)t.w+=.5;
 if(!erg.ok)S.schlange.push({id:a.id,l:a.l,ab:S.zeit+1,art:'nochmal'});
 /* hoch */
 if(q==1&&a.l>=t.l&&t.ok<a.l&&(t.r>=3||(t.r>=2&&t.th-d>.7))){t.ok=a.l;t.l=Math.min(MAX,a.l+1);t.r=0;t.th=Math.max(t.th,d+.5);
  m.push({art:'auf',id:a.id,l:a.l,name:T[a.id].name});
  if(t.hilfe){delete t.hilfe;for(const i of IDS)if(S.tp[i].sperre==a.id){S.tp[i].sperre=0;S.tp[i].w=0;S.fokus.unshift(i);m.push({art:'zurueckZu',id:i,name:T[i].name})}}
  fokusFuellen(S)}
 /* zurück */
 if(t.w>=2){t.w=0;t.r=0;S.schlange=S.schlange.filter(x=>x.id!=a.id);
  if(a.l>1){t.l=a.l-1;t.ok=Math.min(t.ok,t.l-1);S.schlange.push({id:a.id,l:t.l,ab:S.zeit,art:'grundlage'});t.pause=S.zeit+14;S.fokus=S.fokus.filter(i=>i!=a.id);m.push({art:'ab',id:a.id,l:t.l,name:T[a.id].name})}
  else{const v=[...INFO[a.id].v].filter(i=>!S.tp[i].sperre).sort((x,y)=>S.tp[x].th-D(x,1)-(S.tp[y].th-D(y,1)))[0];
   if(v&&!t.hilfe){const x=S.tp[v];x.l=Math.max(1,Math.min(x.ok,2));x.ok=x.l-1;x.r=0;x.w=0;x.hilfe=1;t.sperre=v;S.fokus=S.fokus.filter(i=>i!=a.id&&i!=v);S.fokus.unshift(v);S.fokus.length=Math.min(3,S.fokus.length);
    S.schlange.push({id:v,l:x.l,ab:S.zeit,art:'grundlage'});m.push({art:'basis',id:v,von:a.id,name:T[v].name,vonName:T[a.id].name})}
   else if(t.hilfe){delete t.hilfe;for(const i of IDS)if(S.tp[i].sperre==a.id)S.tp[i].sperre=0}}}
 return m}

/* ---- freie Eingabe prüfen ---- */
function pruefe(a,s){s=String(s).replace(/[−–]/g,'-').replace(',','.');return /^-?\d*\.?\d+$/.test(s)&&Math.abs(+s-a.t.chk.v)<1e-7*Math.max(1,Math.abs(a.t.chk.v))}

/* ---- Blitz-Aufgaben: Kopfrechnen, das automatisch werden soll ---- */
function blitzArten(S){const a=['mal','mal','plus'];if(S.th>.4)a.push('durch','mal');if(S.th>1.6)a.push('minus','prozent');if(S.th>2.6)a.push('quadrat','negativ');return a}
function blitz(S){S.bl=S.bl||{};
 const schwach=Object.entries(S.bl).filter(e=>e[1]<0);
 if(schwach.length&&Math.random()<.4){const [k]=P(schwach);const [x,y]=k.split('x').map(Number);return bl(`${x} · ${y}`,x*y,[x*y+x,x*y-y,x*y+y],k)}
 const t=P(blitzArten(S)),a=R(2,9),b=R(2,9);
 if(t=='mal'){const x=R(S.th<.3?2:3,S.th>2?12:9),k=Math.min(x,b)+'x'+Math.max(x,b);return bl(`${x} · ${b}`,x*b,[x*b+x,x*b-b,x*b+b,x*b+1],k)}
 if(t=='plus'){const x=R(13,79),y=R(6,29);return bl(`${x} + ${y}`,x+y,[x+y+10,x+y-10,x+y+1])}
 if(t=='durch')return bl(`${a*b} : ${a}`,b,[b+1,b-1,b+2]);
 if(t=='minus'){const x=R(2,9),y=x+R(1,9);return bl(`${x} − ${y}`,x-y,[y-x,x-y-1,x-y+1])}
 if(t=='negativ')return bl(`−${a} · ${b}`,-a*b,[a*b,-a*b-a,-a-b]);
 if(t=='quadrat'){const x=R(4,15);return bl(`${x}²`,x*x,[2*x,x*x+x,x*x-1])}
 const p=P([10,20,25,50]),G=p==25?R(2,20)*4:R(2,30)*10;return bl(`${p} % von ${G}`,G*p/100,[G*p/10,G-p,G*p/100+2])}
function bl(q,v,d,k){const o=[v];for(const x of sh([...d,v+2,v+3]))if(o.length<3&&!o.includes(x)&&(x>0||v<0||/^−|−/.test(q)))o.push(x);return {q,v,k,o:sh(o).map(x=>({v:x,h:f(x)}))}}
function blitzWerte(S,b,ok){S.bl=S.bl||{};if(b.k)S.bl[b.k]=ok?Math.min(3,(S.bl[b.k]||0)+1):-1;if(ok)S.kraft+=2}

const klasseVon=S=>Math.max(5,Math.min(10,5+Math.max(0,S.th)));
return {INFO,IDS,MAX,D,neu,waehle,aufgabe,baue,auswahl,werte,pruefe,blitz,blitzWerte,erlaubt,sicher,klasseVon,EINSTUFUNG,pRichtig}
})();
