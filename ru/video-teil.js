/* Ein Abschnitt aus einem Erklärvideo: #1.2 = Video 1, Teil 2 · #1.2-3 = Teil 2 bis 3 · #1 = ganzes Video.
   So steht im Lernweg bei jedem Kapitel nur das Stück, das dazugehört. Braucht v, chat und VIDEOS aus der Seite.
   Teile in VIDEOS: [Beginn, Titel] oder [Beginn, Titel, Ende], wenn ein Teil früher aufhören soll. */
(()=>{
const A=/^#(\d+)\.(\d+)(?:-(\d+))?$/;let von=0,bis=0,vorher=0,amEnde=false,uhr;
/* Schlussbild: blendet weich über das Video, statt hart zu stoppen */
const st=document.createElement('style');st.textContent=`.vt{position:relative}.vt-ende{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:12px;border-radius:16px;background:var(--l,#ecf7f1);color:var(--g,#1f7a4d);text-align:center;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s}
.vt-ende.da{opacity:1;visibility:visible;transition:opacity 1s ease-in-out}.vt-ende b{font:900 1.4rem/1.2 Nunito,system-ui,sans-serif}.vt-ende div{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.vt-ende button{min-height:48px;padding:8px 18px;font:800 1rem Nunito,system-ui,sans-serif;color:var(--g,#1f7a4d);background:#fff;border:2px solid var(--g,#1f7a4d);border-radius:14px;cursor:pointer}.vt-ende button.voll{background:var(--g,#1f7a4d);color:#fff}.vt-ende button:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.vt-ende,.vt-ende.da{transition:none}}`;document.head.append(st);
const huelle=document.createElement('div'),bild=document.createElement('div');huelle.className='vt';bild.className='vt-ende';v.before(huelle);huelle.append(v,bild);
bild.innerHTML='<b role="status"></b><div><button type="button" class="voll">💬 Zu den Fragen</button><button type="button">↻ Noch einmal</button></div>';
const [fragen,nochmal]=bild.querySelectorAll('button'),RUHIG=matchMedia('(prefers-reduced-motion:reduce)').matches;
fragen.onclick=()=>document.getElementById('chat').scrollIntoView({behavior:RUHIG?'auto':'smooth',block:'start'});
nochmal.onclick=()=>{amEnde=false;v.currentTime=von;v.play()};
const blende=an=>{bild.classList.toggle('da',an);bild.firstChild.textContent=an?'✓ Teil geschafft!':''};
function zeige(){
  const m=location.hash.match(A),n=m?+m[1]:0,T=m&&VIDEOS[n-1]&&VIDEOS[n-1][3],a=m?+m[2]:0,b=m?+(m[3]||m[2]):0,nav=document.getElementById('wahl');
  von=bis=0;amEnde=false;clearTimeout(uhr);blende(false);delete v.dataset.teil;nav.hidden=VIDEOS.length<2||!!T;
  if(!T||!T[a-1]||!T[b-1])return;
  v.dataset.teil='1';
  const naechster=T[b]?T[b][0]:0;
  von=T[a-1][0];bis=T[b-1][2]||(naechster?naechster-.3:0);vorher=von;
  document.getElementById('titel').textContent=T.slice(a-1,b).map(t=>t[1]).join(' · ');
  const box=document.getElementById('teile'),los=()=>{v.currentTime=von;v.play()},k=document.createElement('button'),g=document.createElement('button');
  k.type=g.type='button';k.textContent='▶ Abspielen';k.onclick=los;g.textContent='Ganzes Video';g.onclick=()=>{location.hash='#'+n};box.replaceChildren(k,g);
  const hin=()=>{if(von&&v.currentTime<von)v.currentTime=von};
  if(von){if(v.readyState)hin();else v.addEventListener('loadedmetadata',hin,{once:true})}
  chat.zeige(VIDEOS[n-1][0],[von,bis||1e4]);
}
/* am Ende des Teils: nach dem letzten Satz ausblenden, dann anhalten, wie am Ende des Videos (Häkchen setzen). Im Vollbild erst kurz stehen lassen */
v.addEventListener('timeupdate',()=>{const t=v.currentTime;
  if(bis&&!v.paused&&!v.seeking&&t>=bis-.6&&t<bis+.5)blende(true);
  if(bis&&!v.paused&&!v.seeking&&vorher<bis&&t>=bis&&t-vorher<1.5){amEnde=true;v.pause();uhr=setTimeout(()=>{if(document.fullscreenElement)document.exitFullscreen();else if(v.webkitDisplayingFullscreen)v.webkitExitFullscreen()},900);v.dispatchEvent(new Event('ended'))}
  vorher=t});
/* danach noch einmal auf Start: wieder von vorn, außer jemand ist selbst gesprungen */
v.addEventListener('seeking',()=>{amEnde=false;clearTimeout(uhr);blende(false)});
v.addEventListener('ended',()=>{if(v.dataset.teil)blende(true)});
v.addEventListener('play',()=>{if(amEnde){amEnde=false;v.currentTime=von}});
addEventListener('hashchange',zeige);zeige();
})();
