/* Der Lernweg: gemeinsame Funktionen für regelunterricht.html und die Leiste oben in jeder Aufgabe.
   Braucht vorher ru/wege.js. Häkchen bleiben nur im Browser auf diesem Gerät (localStorage „rhWeg“). */
window.RHWEG=(()=>{
const W=window.WEGE||{};
const hol=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}},merk=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* alle Schritte eines Themas in Reihenfolge: {n Kapitel, i Nummer im Kapitel, nr sichtbare Nummer wie 1.2 (Ziel zählt als nächstes Kapitel), von, id, art, f Datei, t Titel} */
function schritte(id){const w=W[id],r=[];if(!w)return r;
  w.l.forEach(k=>{const l=[];
    if(k.h&&!k.s.some(s=>s[2]==='e'))l.push({id:k.n+':HE',art:'e',heft:1,t:'Entdecke im Heft'});
    k.s.forEach(s=>l.push({id:k.n+':'+s[0],art:s[2],f:s[0],t:s[1],k:s[3],hn:s[4]}));
    if(k.h||k.m)l.push({id:k.n+':H',art:'h',t:k.m?'Projektmappe':'Im Heft üben'});
    l.forEach((s,i)=>r.push(Object.assign(s,{n:k.n,kt:k.t,e:k.e,i:i+1,nr:k.n+'.'+(i+1),von:l.length})))});
  w.z.forEach((s,i)=>r.push({id:'Z:'+s[0],art:s[2],f:s[0],t:s[1],k:s[3],n:'Z',kt:'Ziel',i:i+1,nr:(w.l.length+1)+'.'+(i+1),von:w.z.length}));
  return r}
function fertig(id,s){const a=(hol('rhWeg',{})[id]||{})[s.id];if(a!==undefined)return !!a;return !!(s.k&&hol(s.k,0))}
function setze(id,s,an){const a=hol('rhWeg',{});(a[id]=a[id]||{})[s.id]=an?1:0;merk('rhWeg',a)}
function loesche(id){const a=hol('rhWeg',{});delete a[id];merk('rhWeg',a);schritte(id).forEach(s=>{if(s.k)try{localStorage.removeItem(s.k)}catch(e){}})}
const kurs=()=>hol('rhKurs','E'),wort=id=>W[id].l[0].m?'Etappe':'Kapitel';
/* zählt im G-Kurs die E-Kurs-Kapitel nicht mit */
const pflicht=id=>schritte(id).filter(s=>!s.e||kurs()==='E');
const naechster=id=>pflicht(id).find(s=>!fertig(id,s));
const adresse=(id,s)=>{if(!s.f)return'regelunterricht.html#'+id+'/'+s.n;const [d,h]=s.f.split('#'),mehr=/#\d+\.\d/.test(s.f)||schritte(id).filter(x=>x.f===s.f).length>1;
  return(d[0]==='/'?d.slice(1):'ru/'+id+'/'+d)+(mehr?'?k='+s.n:'')+(h?'#'+h:'')};
return{W,wort,hol,merk,schritte,fertig,setze,loesche,kurs,pflicht,naechster,adresse}})();

/* ---------- Leiste in den Aufgaben ---------- */
(()=>{
const m=decodeURIComponent(location.pathname).match(/\/ru\/([^/]+)\/([^/]+\.html)$/);if(!m||!RHWEG.W[m[1]])return;
const R=RHWEG,id=m[1],w=R.W[id];
const css=`#rhweg{all:initial;display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;align-self:stretch;flex:none;padding:7px max(12px,env(safe-area-inset-left,0px));background:#0f4f4a;color:#fff;font:800 15px/1.25 Nunito,"Fira Sans",system-ui,sans-serif}
#rhweg *{box-sizing:border-box;font:inherit;margin:0;letter-spacing:0;text-transform:none;box-shadow:none}#rhweg a,#rhweg button{flex:none;width:auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:4px 14px;border-radius:12px;border:2px solid #ffffff55;background:none;color:#fff;text-decoration:none;cursor:pointer;white-space:nowrap}
#rhweg a:focus-visible,#rhweg button:focus-visible,#rhwegend:focus-visible{outline:3px solid #ffd84d;outline-offset:2px}
#rhweg .wo{flex:1;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis}#rhweg .wo .ti{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rhweg .wo small{display:block;font-size:13px;font-weight:700;color:#c9f0ea;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#rhweg button.an{background:#fff;color:#0f5b2e;border-color:#fff}#rhweg .we{background:#ffd84d;border-color:#ffd84d;color:#1e293b}
#rhwegend{display:flex;align-items:center;justify-content:center;min-height:52px;margin:12px 0;padding:8px 18px;border-radius:14px;background:#ffd84d;color:#1e293b;font:900 18px/1.25 Nunito,"Fira Sans",system-ui,sans-serif;text-decoration:none;text-align:center}
@media(max-width:560px){#rhweg .lang{display:none}#rhweg a,#rhweg button{padding:4px 11px}}@media print{#rhweg,#rhwegend{display:none!important}}`;
let leiste;
function zeige(){
  const S=R.schritte(id),q=new URLSearchParams(location.search).get('k'),datei=m[2]+location.hash;
  const p=S.filter(s=>s.f===datei),o=S.filter(s=>s.f&&s.f===m[2]),nr=(location.hash.match(/^#(\d+)/)||[,1])[1],ganz=S.filter(s=>s.f&&s.f.startsWith(m[2]+'#'+nr+'.')),e=S.filter(s=>s.f&&s.f.split('#')[0]===m[2]),l=p.length?p:o.length?o:ganz.length?ganz:e,s=l.find(x=>String(x.n)===q)||l[0];
  if(!leiste){const st=document.createElement('style');st.textContent=css;document.head.append(st);leiste=document.createElement('div');leiste.id='rhweg';leiste.setAttribute('role','navigation');leiste.setAttribute('aria-label','Lernweg');
    /* Seiten, die genau den Bildschirm füllen, werden um die Leiste kürzer. Rand der Seite ausgleichen */
    const B=document.body,H=innerHeight,voll=[...B.children].flatMap(x=>[x,...x.children]).filter(x=>!/SCRIPT|STYLE/.test(x.tagName)&&Math.abs(x.offsetHeight-H)<2&&getComputedStyle(x).position!=='fixed'),c=getComputedStyle(B);
    leiste.style.cssText='width:auto;margin:-'+c.paddingTop+' -'+c.paddingRight+' '+(parseFloat(c.paddingTop)?'14px':'0')+' -'+c.paddingLeft;
    B.prepend(leiste);
    setTimeout(()=>voll.forEach(x=>{const h='calc(100dvh - '+leiste.offsetHeight+'px)';x.style.minHeight='0';x.style.height=x.style.maxHeight=h}))}
  leiste.innerHTML='';
  const neu=(tag,k,t)=>{const x=document.createElement(tag);if(k)x.className=k;x.innerHTML=t;leiste.append(x);return x};
  const z=neu('a','','←<span class="lang">&nbsp;Zum Weg</span>');z.href='../../regelunterricht.html#'+id+(s?'/'+s.n:'');z.setAttribute('aria-label','Zurück zum Weg');
  if(!s){neu('span','wo',w.t);return}
  neu('span','wo','<span class="ti">'+s.nr+' '+s.t+'</span><small>'+(s.n==='Z'?'🏁 Ziel':R.wort(id)+' '+s.n)+' · Schritt '+s.i+' von '+s.von+'</small>');
  const b=neu('button','','');b.type='button';
  const mal=()=>{const an=R.fertig(id,s);b.className=an?'an':'';b.innerHTML=an?'✓<span class="lang">&nbsp;Geschafft</span>':'○<span class="lang">&nbsp;Geschafft?</span>';b.setAttribute('aria-pressed',an);b.setAttribute('aria-label','Geschafft')};
  b.onclick=()=>{R.setze(id,s,!R.fertig(id,s));mal()};mal();
  const P=R.pflicht(id),i=P.findIndex(x=>x.id===s.id),n=i<0?R.naechster(id):P[i+1];
  const ziel='../../'+(n?R.adresse(id,n):'regelunterricht.html#'+id),wort=!n?'Zum Weg':n.nr+' '+n.t;
  const we=neu('a','we',n?'<span class="lang">Weiter&nbsp;</span>→':'🏁');we.href=ziel;we.setAttribute('aria-label',n?'Weiter: '+wort:'Zum Weg');we.title=wort;
  /* großer Knopf auf der Schlussseite einer Aufgabe */
  const ende=()=>{mal();const f=document.querySelector('main .ende');if(!f||document.getElementById('rhwegend'))return;const a=document.createElement('a');a.id='rhwegend';a.href=ziel;a.textContent=n?'Weiter: '+wort+' →':'🏁 Zurück zum Weg';f.after(a)};
  if(zeige.o)zeige.o.disconnect();const h=document.querySelector('main');if(h){zeige.o=new MutationObserver(ende);zeige.o.observe(h,{childList:true,subtree:true});ende()}
  const v=document.querySelector('video');if(v)v.onended=()=>{(p.length?[s]:[s,...ganz]).forEach(x=>R.setze(id,x,true));mal()};
}
const los=()=>{zeige();addEventListener('hashchange',zeige)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',los):los();
})();
