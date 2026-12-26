/* Förder-Kompass: Punkte einer Arbeit -> passende Heftnummern je Kind.
   Jedes Thema steht in einer eigenen Datei (z. B. pythagoras.js für Klasse 9, k5-groessen.js für Klasse 5, k6-brueche.js für Klasse 6). Alles bleibt im Speicher dieses Browsers. */
(function(){
const THEMEN=window.KOMPASS_THEMEN,$=q=>document.querySelector(q),SP='rechenheld-foerderkompass';
const MUSTER=!!window.KOMPASS_MUSTER;                      // Vorschau ohne Drucken und Dateien
const FARBE={rot:'von vorn',gelb:'üben',gruen:'sicher'},MAX=3;
/* Klasse 5 und 6 schreiben Seite und Titel zusammen in „aufgaben“, Klasse 9 holt die Titel aus dem Aufgabengenerator */
Object.values(THEMEN).forEach(t=>{
  t.klasse=t.klasse||9;t.namen=t.namen||{S:'Starterheft',B:'Brückenheft',A:'Arbeitsheft'};
  if(t.aufgaben){t.seiten={};t.nummern=[];Object.entries(t.aufgaben).forEach(([h,l])=>{t.seiten[h]={};Object.entries(l).forEach(([nr,[s,titel]])=>{t.seiten[h][nr]=s;t.nummern.push({id:h+':'+nr,heft:h,nr,titel})})})}
  t.bs=Object.fromEntries(t.bausteine.map(b=>[b.id,b]));t.nr=Object.fromEntries(t.nummern.map(n=>[n.id,n]));
});
/* TH, BS, NR gehören immer zur geöffneten Arbeit */
let TH,BS,NR,HEFT;
const nimm=a=>{TH=a?THEMEN[a.thema]:null;BS=TH?.bs;NR=TH?.nr;HEFT=TH?.namen};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Math.random().toString(36).slice(2,10);
const zahl=s=>{s=String(s??'').trim().replace(',','.');return /^\d+(\.\d+)?$/.test(s)?Number(s):null};
const de=x=>String(Math.round(x*100)/100).replace('.',',');

/* ---------- Speicher ---------- */
let st={arbeiten:[],akt:null},tab='punkte',sicht='kinder',thema=Object.keys(THEMEN)[0],speicherOk=true;
const arb=()=>st.arbeiten.find(a=>a.id===st.akt);
function lade(){try{const d=JSON.parse(localStorage.getItem(SP));if(d&&Array.isArray(d.arbeiten))st={arbeiten:d.arbeiten.map(sauber).filter(Boolean),akt:d.akt}}catch(e){}if(!arb())st.akt=st.arbeiten[0]?.id||null;thema=arb()?.thema||thema}
function sichere(){try{localStorage.setItem(SP,JSON.stringify(st));speicherOk=true}catch(e){speicherOk=false}}
/* Fremde oder alte Daten nur in bekannter Form übernehmen */
function sauber(a){
  if(!a||typeof a!=='object'||!Array.isArray(a.aufgaben)||!Array.isArray(a.kinder)||!Object.hasOwn(THEMEN,a.thema||''))return null;
  const {bs:BS,nr:NR}=THEMEN[a.thema];
  const g=Array.isArray(a.grenzen)?a.grenzen.map(Number):[],ok=g.length===2&&g[0]>0&&g[0]<g[1]&&g[1]<=100;
  const auf=a.aufgaben.map(x=>({id:String(x.id),n:String(x.n??'').slice(0,4),b:BS[x.b]?x.b:'',p:zahl(x.p)||0}));
  return{id:String(a.id||uid()),thema:a.thema,name:String(a.name||'Arbeit').slice(0,60),beispiel:!!a.beispiel,grenzen:ok?g:[50,85],aufgaben:auf,
    kinder:a.kinder.map(k=>({id:String(k.id||uid()),k:String(k.k??'').slice(0,4),e:!!k.e,
      p:Object.fromEntries(auf.map(x=>[x.id,String(k.p?.[x.id]??'').slice(0,5)]).filter(x=>x[1]!=='')),
      o:Object.fromEntries(Object.entries(k.o||{}).filter(([b,o])=>BS[b]&&o).map(([b,o])=>[b,{...(FARBE[o.f]?{f:o.f}:{}),...(Array.isArray(o.nr)?{nr:o.nr.filter(n=>NR[n])}:{}),...(typeof o.z==='boolean'?{z:o.z}:{})}]))}))};
}
function neueArbeit(v,beispiel){
  const auf=v.aufgaben.map(([n,b,p])=>({id:uid(),n,b,p}));
  const a={id:uid(),thema,name:v.name,beispiel:!!beispiel,grenzen:[50,85],aufgaben:auf,
    kinder:(v.kinder||[]).map(([k,e,p])=>({id:uid(),k,e:!!e,o:{},p:Object.fromEntries(p.map((x,i)=>[auf[i].id,x===null?'':de(x)]).filter(x=>x[1]))}))};
  st.arbeiten.push(a);st.akt=a.id;sichere();
}

/* ---------- Auswertung ---------- */
/* Punkte je Baustein. Leere Felder zählen nicht, eine 0 zählt. */
function stand(a,k){
  const r={};
  a.aufgaben.forEach(x=>{const w=zahl(k.p[x.id]);if(!x.b||!x.p||w===null||w>x.p)return;const s=r[x.b]=r[x.b]||{hat:0,von:0};s.hat+=w;s.von+=x.p});
  return r;
}
function farbe(a,s){const q=s.hat/s.von*100+1e-9;return q<a.grenzen[0]?'rot':q<a.grenzen[1]?'gelb':'gruen'}
const vorschlag=(b,f,e)=>f==='gruen'?[...b.gruen,...(e&&b.gruenE||[])]:b[f];
/* Alle Bausteine eines Kindes in der Reihenfolge der Kapitel, dazu die Auswahl für den Zettel */
function plan(a,k){
  const s=stand(a,k),L=TH.bausteine.filter(b=>s[b.id]).map(b=>{const o=k.o[b.id]||{},f=o.f||farbe(a,s[b.id]);
    return{b,s:s[b.id],f,nr:o.nr||vorschlag(b,f,k.e),neu:!!(o.f||o.nr),o}});
  const mit=L.filter(x=>x.nr.length),wahl=[...mit.filter(x=>x.f==='rot'),...mit.filter(x=>x.f==='gelb')].slice(0,MAX);
  const gut=mit.filter(x=>x.f==='gruen').reverse();       // Zusatz: das weiteste Kapitel zuerst
  wahl.push(...gut.slice(0,wahl.length?Math.min(1,MAX-wahl.length):2));
  L.forEach(x=>{x.z=x.nr.length>0&&(x.o.z??wahl.includes(x))});
  return L;
}

/* ---------- Anzeigen ---------- */
const fSpan=f=>`<span class="farbe ${f}">${FARBE[f]}</span>`;
const nrText=l=>{const g={};l.forEach(n=>(g[NR[n].heft]=g[NR[n].heft]||[]).push(NR[n].nr));return Object.entries(g).map(([h,n])=>`<span><a href="${TH.hefte[h]}#page=${TH.seiten[h][n[0]]}" target="_blank" rel="noopener">${HEFT[h]}</a> <b>${n.join(', ')}</b></span>`).join('')||'<span class="mut">Keine Aufgabe nötig</span>'};
function zeige(){
  const a=arb();nimm(a);
  $('#nav').hidden=!a;$('#unter').textContent=a?`${TH.titel} · ${a.name}`:`Mathe Klasse ${KLASSEN.join(', ').replace(/, (?=\d+$)/,' und ')}`;
  document.querySelectorAll('nav [data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tab));
  $('#aus').innerHTML=a?({arbeit:sArbeit,punkte:sPunkte,vorschlag:sVorschlag,zettel:sZettel})[tab](a):sStart();
}
/* Der Knopf in „Neue Arbeit“ zeigt den Test des dort gewählten Themas, sonst den der geöffneten Arbeit */
const testKnopf=t=>`<button class="btn" data-a="test" data-th="${t}">Test ansehen</button>`;
/* Gehört die Arbeit zum Abschlusstest aus dem Heft? */
const istTest=a=>a.aufgaben.length===TH.test.aufgaben.length&&TH.test.aufgaben.every(([n,b,p],i)=>{const x=a.aufgaben[i];return x.n===n&&x.b===b&&x.p===p});
const KLASSEN=[...new Set(Object.values(THEMEN).map(t=>t.klasse))].sort();
const themenwahl=()=>KLASSEN.map(n=>`<optgroup label="Klasse ${n}">${Object.entries(THEMEN).filter(([,t])=>t.klasse===n).map(([k,t])=>`<option value="${k}" ${k===thema?'selected':''}>${t.titel}</option>`).join('')}</optgroup>`).join('');
const kacheln=()=>`<div class="reihe"><label for="thema">Thema</label><select id="thema">${themenwahl()}</select>${testKnopf(thema)}</div><div class="start"><button data-a="neu-beispiel"><b>Beispiel ansehen</b>Sechs Kinder mit erfundenen Punkten im Abschlusstest</button><button data-a="neu-test"><b>Abschlusstest</b>Die Aufgaben aus dem Heft sind schon eingetragen</button><button data-a="neu-leer"><b>Eigene Arbeit</b>Du trägst deine Aufgaben selbst ein</button></div>`;
function sStart(){return `<h2>Neue Arbeit</h2>${kacheln()}<p style="margin-top:16px"><button class="btn" data-a="laden">Datei öffnen</button></p>${hinweis()}`}
const hinweis=()=>`<p class="mut">Alles bleibt auf diesem Gerät. Niemand sonst sieht deine Klasse.</p>`;

function sArbeit(a){
  const opt=w=>TH.bausteine.map(b=>`<option value="${b.id}" ${b.id===w?'selected':''}>${b.wahl}</option>`).join('')+`<option value="" ${w?'':'selected'}>Anderes</option>`;
  return `${st.arbeiten.length>1?`<div class="reihe"><label for="wahl">Arbeit</label><select id="wahl">${st.arbeiten.map(x=>`<option value="${esc(x.id)}" ${x===a?'selected':''}>${THEMEN[x.thema].titel}: ${esc(x.name)}</option>`).join('')}</select></div>`:''}
  <section class="karte"><div class="reihe"><label for="name">Name</label><input id="name" value="${esc(a.name)}" maxlength="60" autocomplete="off"></div>
  ${istTest(a)?`<div class="reihe">${testKnopf(a.thema)}<span class="mut">${TH.test.seite}</span></div>`:''}<div class="afl k"><span>Nr.</span><span>Was wird geprüft?</span><span>Punkte</span><span></span></div>
  ${a.aufgaben.map(x=>`<div class="afl" data-auf="${esc(x.id)}"><input data-f="n" value="${esc(x.n)}" maxlength="4" aria-label="Nummer der Aufgabe" autocomplete="off"><select data-f="b" aria-label="Was wird geprüft?">${opt(x.b)}</select><input data-f="p" value="${x.p?de(x.p):''}" inputmode="decimal" aria-label="Punkte" autocomplete="off"><button class="x" data-a="auf-weg" aria-label="Aufgabe ${esc(x.n)} löschen">✕</button></div>`).join('')}
  <div class="reihe" style="margin:12px 0 0"><button class="btn" data-a="auf-neu">＋ Aufgabe</button><span class="summe" id="summe">${summe(a)}</span></div></section>
  <section class="karte klein"><h3>Grenzen</h3><div class="reihe" style="margin:8px 0 0"><label><span class="farbe rot">Rot unter</span><span><input data-g="0" value="${a.grenzen[0]}" inputmode="numeric" autocomplete="off"> %</span></label><label><span class="farbe gruen">Grün ab</span><span><input data-g="1" value="${a.grenzen[1]}" inputmode="numeric" autocomplete="off"> %</span></label></div><p class="mut" id="gm" style="margin:8px 0 0">Dazwischen ist Gelb.</p></section>
  <p><button class="btn p" data-tab="punkte">Weiter zu den Punkten</button></p>
  <h2>Sichern</h2>
  <p>${speicherOk?'Alles wird auf diesem Gerät gespeichert.':'<b>Dieser Browser speichert nichts.</b>'} iPhone und iPad können die Daten löschen, wenn du die Seite länger als 7 Tage nicht öffnest. Sichere sie als Datei. Damit kannst du auch das Gerät wechseln.</p>
  <div class="reihe"><button class="btn" data-a="sichern">Als Datei sichern</button><button class="btn" data-a="laden">Datei öffnen</button><button class="btn" data-a="arb-weg">Arbeit löschen</button></div>
  <h2>Neue Arbeit</h2>${kacheln()}`;
}
const summe=a=>'Zusammen '+de(a.aufgaben.reduce((s,x)=>s+x.p,0))+' Punkte';

function sPunkte(a){
  if(!a.aufgaben.some(x=>x.p))return `<p>Trag zuerst deine Aufgaben ein.</p><button class="btn p" data-tab="arbeit">Zu den Aufgaben</button>`;
  const L=a.aufgaben.filter(x=>x.p);
  return `${a.beispiel?'<p class="mut">Beispiel mit erfundenen Punkten. Ändere sie ruhig.</p>':''}${istTest(a)?`<div class="reihe">${testKnopf(a.thema)}<span class="mut">Aufgaben und Lösungen zu dieser Tabelle</span></div>`:''}
  ${a.kinder.length?`<div class="scroll"><table class="pt"><thead><tr><th class="n">Kürzel${TH.ohneKurs?'':', Kurs'}</th>${L.map(x=>`<th><b>${esc(x.n)}</b>${x.b?BS[x.b].kurz:'Anderes'}<br>von ${de(x.p)}</th>`).join('')}<th>Summe</th><th></th></tr></thead><tbody>
  ${a.kinder.map(k=>`<tr data-kind="${esc(k.id)}"><td class="n"><input data-f="k" value="${esc(k.k)}" maxlength="4" aria-label="Kürzel" autocomplete="off" autocapitalize="characters">${TH.ohneKurs?'':`<button class="kurs" data-a="kurs" aria-pressed="${k.e}" aria-label="Kurs ${k.e?'E':'G'}, antippen zum Wechseln">${k.e?'E':'G'}</button>`}</td>${L.map(x=>`<td><input data-p="${esc(x.id)}" value="${esc(k.p[x.id]??'')}" class="${ungueltig(x,k)?'ung':''}" inputmode="decimal" maxlength="5" aria-label="${esc(k.k)}, Aufgabe ${esc(x.n)}, von ${de(x.p)} Punkten" autocomplete="off"></td>`).join('')}<td class="sm">${kSumme(a,k)}</td><td><button class="x" data-a="kind-weg" aria-label="${esc(k.k)} löschen">✕</button></td></tr>`).join('')}
  </tbody></table></div>
  <div class="reihe"><button class="btn p" data-tab="vorschlag">Zu den Vorschlägen</button><button class="btn" data-a="kind-neu">＋ Kind</button></div>
  <p class="mut">Leeres Feld: zählt nicht mit. Nicht gelöst: trag 0 ein.</p>`
  :`<section class="karte"><h3>Wie viele Kinder sind in der Klasse?</h3><div class="reihe" style="margin:10px 0 0"><input id="anz" value="25" inputmode="numeric" style="width:5rem;text-align:center" aria-label="Anzahl"><button class="btn p" data-a="klasse">Liste anlegen</button></div></section>`}
  <p class="mut"><b>Bitte keine Namen.</b> Nimm Nummern oder Kürzel und behalte die Liste dazu bei dir.</p>`;
}
const ungueltig=(x,k)=>{const r=k.p[x.id];if(!r)return false;const w=zahl(r);return w===null||w>x.p};
const kSumme=(a,k)=>{const w=a.aufgaben.map(x=>ungueltig(x,k)?null:zahl(k.p[x.id])).filter(v=>v!==null);return w.length?de(w.reduce((s,v)=>s+v,0)):'–'};

const mitPlan=a=>a.kinder.map(k=>({k,L:plan(a,k)})).filter(x=>x.L.length);
const nichts='<p>Noch keine Punkte eingetragen.</p><button class="btn p" data-tab="punkte">Zu den Punkten</button>';
function sVorschlag(a){
  const M=mitPlan(a);if(!M.length)return nichts;
  let o=`<div class="reihe"><div class="seg" role="group" aria-label="Ansicht"><button data-sicht="kinder" aria-pressed="${sicht==='kinder'}">Je Kind</button><button data-sicht="gruppen" aria-pressed="${sicht==='gruppen'}">Gruppen</button></div></div>`;
  if(sicht==='gruppen')return o+TH.bausteine.map(b=>{const g={rot:[],gelb:[],gruen:[]};M.forEach(({k,L})=>L.forEach(x=>x.b===b&&g[x.f].push(k.k)));
    return Object.values(g).some(x=>x.length)?`<section class="karte"><h3>${b.t}</h3>${Object.keys(g).map(f=>`<div class="gr">${fSpan(f)}<span>${g[f].map(esc).join(', ')||'–'}</span></div>`).join('')}</section>`:''}).join('');
  return o+`<p class="mut">Das Häkchen heißt: Das kommt auf den Zettel. Höchstens ${MAX} Schritte sind vorgewählt.</p><div class="kinder">${M.map(({k,L})=>karte(k,L)).join('')}</div><p style="margin-top:16px"><button class="btn p" data-tab="zettel">Zu den Zetteln</button></p>`;
}
const karte=(k,L)=>`<section class="karte" data-kind="${esc(k.id)}"><div class="kopf"><h3>${esc(k.k||'?')}</h3>${TH.ohneKurs?'':`<span class="mut">${k.e?'E-Kurs':'G-Kurs'}</span>`}</div>
${L.map(x=>`<div class="zeile" data-b="${x.b.id}"><label class="hk"><input type="checkbox" data-z ${x.z?'checked':''} ${x.nr.length?'':'disabled'} aria-label="${x.b.t} auf den Zettel"></label><div><div class="t"><span>${x.b.t}</span>${fSpan(x.f)}</div><div class="nr">${nrText(x.nr)}</div></div><button class="andern" data-a="andern" aria-label="${x.b.t} ändern">${x.neu?'Geändert':'Ändern'}</button></div>`).join('')}</section>`;

/* ---------- Zettel ---------- */
const hash=n=>(n.heft==='S'?'s-':'')+n.nr.toLowerCase().replace('.','-');
function qr(u){const q=qrcode(0,'M');q.addData(u);q.make();return q.createSvgTag({cellSize:4,margin:4,scalable:true})}
/* Klasse 9: Code zum Aufgabengenerator der ersten Nummer. Klasse 5 und 6: Code zur digitalen Aufgabe des ersten Schritts, der eine hat */
function code(W){
  if(TH.generator){const e=NR[W[0].n[0]];return `${qr(TH.generator+'#'+hash(e))}<span>Fertig? Hake ab!<br>Mehr Aufgaben wie ${e.nr}: Scanne den Code.</span>`}
  const d=W.find(x=>x.d)?.d;
  return d?`${qr(new URL(d[1],TH.digital).href)}<span>Fertig? Hake ab!<br>Am Tablet üben: Scanne den Code.<br>„${d[0]}“</span>`:'<span>Fertig? Hake ab!</span>';
}
/* Zusatzaufgaben stehen auf dem Zettel zuletzt */
function zettel(k,L){
  const Z=L.filter(x=>x.z),da=new Set();
  const W=[...Z.filter(x=>x.f!=='gruen'),...Z.filter(x=>x.f==='gruen')].map(x=>({t:x.b.t,d:x.b.digital,n:x.nr.filter(y=>!da.has(y)&&da.add(y))})).filter(x=>x.n.length);
  return `<article class="zt"><div class="oben"><div><h3>Deine nächsten Schritte</h3><span class="th">${TH.titel}</span></div><span class="kz">${esc(k.k||'?')}</span></div><ol>${W.map((x,i)=>`<li><b>${i+1}. ${x.t}</b>${x.n.map(y=>`<div class="a"><i></i><span>${HEFT[NR[y].heft]}</span><span><b>${NR[y].nr}</b> ${NR[y].titel}</span></div>`).join('')}</li>`).join('')}</ol><div class="unten">${code(W)}</div></article>`;
}
function sZettel(a){
  const M=mitPlan(a);if(!M.length)return nichts;
  const Z=M.filter(({L})=>L.some(x=>x.z));
  if(!Z.length)return '<p>Bei keinem Kind ist ein Häkchen gesetzt.</p><button class="btn p" data-tab="vorschlag">Zu den Vorschlägen</button>';
  return `<div class="reihe"><button class="btn p" data-a="druck">Drucken</button><span class="mut">${Z.length} Zettel, 4 auf jeder Seite. Ohne Punkte und ohne Farben.</span></div><div id="blatt">${Z.map(({k,L})=>zettel(k,L)).join('')}</div>`;
}

/* ---------- Test ansehen ---------- */
/* Die Lösungen liegen nur verschlüsselt in der Datei (AES-256-GCM, Schlüssel aus dem Passwort mit PBKDF2) */
/* Bisher nur bei Pythagoras. Die anderen Themen verweisen mit loesungSeite auf lehrerbereich/loesungen.html */
let loesBild='';
const loesHtml=()=>`<img class="tb" src="${loesBild}" width="460" height="440" alt="Lösungen zum Abschlusstest">`;
document.addEventListener('submit',async e=>{
  if(e.target.id!=='lf')return;e.preventDefault();
  const m=$('#lm'),k=e.target.querySelector('button'),pw=$('#lpw').value.trim().normalize('NFC'),b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  if(k.disabled)return;k.disabled=true;m.textContent='Wird geöffnet …';let t;
  try{const r=await fetch(THEMEN.pythagoras.test.loesung);if(!r.ok||!self.crypto?.subtle)throw 0;t=await r.json()}catch(x){m.textContent='Das Laden hat nicht geklappt. Bitte noch einmal versuchen.';k.disabled=false;return}
  try{
    const g=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
    const s=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b(t.salz),iterations:t.runden},g,{name:'AES-GCM',length:256},false,['decrypt']);
    loesBild=URL.createObjectURL(new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:b(t.iv)},s,b(t.daten))],{type:'image/webp'}));
  }catch(x){m.textContent='Das Passwort stimmt nicht.';k.disabled=false;$('#lpw')?.select();return}
  e.target.outerHTML=loesHtml();
});
function testZeigen(th){
  const t=THEMEN[th].test;
  $('#dlg').innerHTML=`<h3 id="dlgt">Abschlusstest ${THEMEN[th].titel}</h3><p class="mut">${t.seite}. ${t.hinweis}</p>
  ${t.bilder.map((b,i)=>`<img class="tb" src="${b}" width="892" height="1260" alt="Abschlusstest, Seite ${i+1} von ${t.bilder.length}">`).join('')}
  ${t.loesungSeite?`<p style="margin:14px 0 0"><a class="btn" href="${t.loesungSeite}" target="_blank" rel="noopener">🔒 Lösungen öffnen</a></p><p class="mut">${t.loesungHinweis||'Sie stehen am Ende der Lösungen zum Arbeitsheft.'}</p>`:`<details id="loes"><summary>🔒 Lösungen</summary>${loesBild?loesHtml():`<form id="lf"><input type="text" name="username" value="lehrkraft" autocomplete="username" hidden><label for="lpw">Passwort vom Lehrerbereich</label><p id="lm" class="mut" style="margin:0" role="status"></p><div class="reihe"><input id="lpw" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" required><button class="btn p">Öffnen</button></div></form>`}</details>`}
  <div class="reihe fuss">${MUSTER?'<button class="btn" data-a="test-druck">Drucken</button>':`<a class="btn" href="${t.pdf}" target="_blank" rel="noopener">Als PDF drucken</a>`}<button class="btn p" data-a="zu">Schließen</button></div>`;
  $('#dlg').showModal();$('#dlg').scrollTop=0;
}

/* ---------- Vorschlag ändern ---------- */
let offen=null;
function dialog(){
  const a=arb(),k=a.kinder.find(x=>x.id===offen.kind),x=plan(a,k).find(y=>y.b.id===offen.b),b=x.b,extra=new Set([...b.rot,...b.gelb,...b.gruen]),oben=$('#dlg').scrollTop;
  const gruppen=Object.keys(HEFT).map(h=>[h,TH.nummern.filter(n=>n.heft===h&&(h==='B'||b.kap&&n.nr.startsWith(b.kap+'.')||extra.has(n.id)))]).filter(g=>g[1].length);
  $('#dlg').innerHTML=`<h3 id="dlgt">${esc(k.k||'?')}: ${b.t}</h3><p class="mut">${de(x.s.hat)} von ${de(x.s.von)} Punkten</p>
  <div class="seg" role="group" aria-label="Farbe">${Object.keys(FARBE).map(f=>`<button data-farbe="${f}" aria-pressed="${f===x.f}">${fSpan(f)}</button>`).join('')}</div>
  ${gruppen.map(([h,l])=>`<h4>${HEFT[h]}</h4>${l.map(n=>`<label class="wl"><input type="checkbox" data-nr="${n.id}" ${x.nr.includes(n.id)?'checked':''}><span><b>${n.nr}</b> ${n.titel} <span class="mut">Seite ${TH.seiten[h][n.nr]}</span>${n.zusatz?' <span class="mut">Zusatz</span>':''}${n.e?' <span class="mut">E-Kurs</span>':''}</span></label>`).join('')}`).join('')}
  <div class="reihe fuss"><button class="btn" data-a="zurueck" ${x.neu?'':'disabled'}>Vorschlag zurückholen</button><button class="btn p" data-a="zu">Fertig</button></div>`;
  if(!$('#dlg').open)$('#dlg').showModal();$('#dlg').scrollTop=oben;
}
$('#dlg').addEventListener('close',()=>{if(!offen)return;const y=scrollY,o=offen;offen=null;zeige();scrollTo(0,y);$(`[data-kind="${CSS.escape(o.kind)}"] [data-b="${o.b}"] .andern`)?.focus({preventScroll:true})});

/* ---------- Meldung mit Rückgängig ---------- */
let uhr;
function melde(t,vorher){const b=$('#toast');b.textContent=t;if(vorher){const k=document.createElement('button');k.textContent='Rückgängig';k.onclick=()=>{st=JSON.parse(vorher);sichere();b.textContent='';zeige()};b.append(k)}clearTimeout(uhr);uhr=setTimeout(()=>b.textContent='',vorher?8000:4000)}
function weg(t,tun){const v=JSON.stringify(st);tun();sichere();zeige();melde(t,v)}

/* ---------- Datei ---------- */
function alsDatei(){
  if(MUSTER)return melde('Das geht erst auf der Webseite, nicht in diesem Muster.');
  const a=arb(),l=document.createElement('a');
  l.href=URL.createObjectURL(new Blob([JSON.stringify({art:'foerder-kompass',arbeit:a})],{type:'application/json'}));
  l.download='Foerder-Kompass_'+(a.name.replace(/[^\wäöüÄÖÜß-]+/g,'-')||'Arbeit')+'.json';document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),6e4);
}
$('#datei').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;let a=null;
  try{const d=JSON.parse(await f.text());if(d.art==='foerder-kompass')a=sauber(d.arbeit)}catch(x){}
  if(!a)return melde('Diese Datei passt nicht zum Förder-Kompass.');
  a.id=uid();if(st.arbeiten.some(x=>x.name===a.name))a.name=(a.name.slice(0,50)+' (Datei)');st.arbeiten.push(a);st.akt=a.id;sichere();geh('punkte');melde('Datei geöffnet.');
});

/* ---------- Steuerung ---------- */
function geh(t){tab=t;zeige();scrollTo(0,0)}
const kindVon=el=>arb().kinder.find(k=>k.id===el.closest('[data-kind]')?.dataset.kind);
const freiesKuerzel=a=>{let i=1;while(a.kinder.some(k=>k.k==='K'+i))i++;return 'K'+i};
const kind=a=>a.kinder.push({id:uid(),k:freiesKuerzel(a),e:false,p:{},o:{}});
const TUN={
  'neu-beispiel'(){const t=THEMEN[thema];neueArbeit({...t.test,name:'Beispiel',kinder:t.beispiel},true);geh('punkte')},
  'neu-test'(){neueArbeit(THEMEN[thema].test);geh('punkte')},
  'neu-leer'(){neueArbeit({name:'Meine Arbeit',aufgaben:THEMEN[thema].bausteine.filter(b=>b.kap&&!b.e).slice(0,4).map((b,i)=>[String(i+1),b.id,8])});geh('arbeit')},
  laden(){$('#datei').click()},sichern:alsDatei,
  'arb-weg'(){weg('Arbeit gelöscht.',()=>{st.arbeiten=st.arbeiten.filter(x=>x!==arb());st.akt=st.arbeiten[0]?.id||null})},
  'auf-neu'(){const a=arb(),l=a.aufgaben[a.aufgaben.length-1];a.aufgaben.push({id:uid(),n:String(a.aufgaben.length+1),b:l?.b||TH.bausteine[0].id,p:4});sichere();zeige()},
  'auf-weg'(el){const i=el.closest('[data-auf]').dataset.auf;weg('Aufgabe gelöscht.',()=>{const a=arb();a.aufgaben=a.aufgaben.filter(x=>x.id!==i)})},
  klasse(){const a=arb(),n=Math.min(40,Math.max(1,Math.round(zahl($('#anz').value)||25)));for(let i=0;i<n;i++)kind(a);sichere();zeige()},
  'kind-neu'(){kind(arb());sichere();zeige();const l=document.querySelectorAll('.pt [data-f=k]');l[l.length-1].focus()},
  'kind-weg'(el){const k=kindVon(el);weg(`${k.k} gelöscht.`,()=>{const a=arb();a.kinder=a.kinder.filter(x=>x!==k)})},
  kurs(el){const k=kindVon(el);k.e=!k.e;sichere();el.textContent=k.e?'E':'G';el.setAttribute('aria-pressed',k.e);el.setAttribute('aria-label',`Kurs ${k.e?'E':'G'}, antippen zum Wechseln`)},
  andern(el){offen={kind:kindVon(el).id,b:el.closest('[data-b]').dataset.b};dialog()},
  zurueck(){const o=ueber();delete o.f;delete o.nr;sichere();dialog()},
  test(el){testZeigen(el.dataset.th)},
  'test-druck'(){$('#dlg').close();melde('Im Muster geht das nicht. Das PDF zum Drucken liegt im Chat.')},
  zu(){$('#dlg').close()},
  druck(){if(MUSTER)return melde('Drucken geht erst auf der Webseite, nicht in diesem Muster.');window.print()}
};
const ueber=()=>{const k=arb().kinder.find(x=>x.id===offen.kind);return k.o[offen.b]=k.o[offen.b]||{}};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tab)geh(d.tab);
  else if(d.sicht){sicht=d.sicht;zeige()}
  else if(d.farbe){const o=ueber();o.f=d.farbe;delete o.nr;sichere();dialog();$(`#dlg [data-farbe=${d.farbe}]`).focus()}
  else if(d.a)TUN[d.a](b);
});
document.addEventListener('input',e=>{
  const el=e.target,d=el.dataset,a=arb();if(!a)return;
  if(el.id==='name'){a.name=el.value.trim()||'Arbeit';$('#unter').textContent=`${TH.titel} · ${a.name}`}
  else if(d.p){const k=kindVon(el),x=a.aufgaben.find(y=>y.id===d.p),w=el.value.trim();if(w)k.p[d.p]=w;else delete k.p[d.p];
    const u=ungueltig(x,k);el.classList.toggle('ung',u);el.setAttribute('aria-invalid',u);el.closest('tr').querySelector('.sm').textContent=kSumme(a,k)}
  else if(d.f==='k'){kindVon(el).k=el.value.trim()}
  else if(el.closest('[data-auf]')){const x=a.aufgaben.find(y=>y.id===el.closest('[data-auf]').dataset.auf);x[d.f]=d.f==='p'?zahl(el.value)||0:el.value.trim();if(d.f==='p')el.classList.toggle('ung',!x.p);$('#summe').textContent=summe(a)}
  else if(d.g){const g=[...document.querySelectorAll('[data-g]')].map(i=>zahl(i.value)),ok=g[0]>0&&g[0]<g[1]&&g[1]<=100;if(ok)a.grenzen=g;$('#gm').textContent=ok?'Dazwischen ist Gelb.':'Das passt noch nicht: Rot muss kleiner sein als Grün, höchstens 100.'}
  else return;
  sichere();
});
document.addEventListener('change',e=>{
  const el=e.target,d=el.dataset;
  if(el.id==='wahl'){st.akt=el.value;sichere();zeige()}
  else if(el.id==='thema'){thema=el.value;el.parentElement.querySelector('[data-a=test]').dataset.th=thema}
  else if('z' in d){const k=kindVon(el),b=el.closest('[data-b]').dataset.b;(k.o[b]=k.o[b]||{}).z=el.checked;sichere()}
  else if(d.nr){ueber().nr=[...document.querySelectorAll('#dlg [data-nr]:checked')].map(i=>i.dataset.nr);sichere();dialog();$(`#dlg [data-nr="${d.nr}"]`).focus()}
  else if(d.p&&el.classList.contains('ung')){const x=arb().aufgaben.find(y=>y.id===d.p);melde(`Aufgabe ${x.n}: Trag eine Zahl von 0 bis ${de(x.p)} ein.`)}
});
/* Eingabetaste: nächstes Punktefeld */
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.matches('.pt input'))return;e.preventDefault();const L=[...document.querySelectorAll('.pt [data-p]')],i=L.indexOf(e.target);const n=i<0?e.target.closest('tr').querySelector('[data-p]'):L[i+1];if(n){n.focus();n.select()}else e.target.blur()});
lade();zeige();
window.KOMPASSTEST={plan,farbe,sauber,st:()=>st};
})();
