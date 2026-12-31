/* Ein Abschnitt aus einem Erklärvideo: #1.2 = Video 1, Teil 2 · #1.2-3 = Teil 2 bis 3 · #1 = ganzes Video.
   So steht im Lernweg bei jedem Kapitel nur das Stück, das dazugehört. Braucht v, chat und VIDEOS aus der Seite.
   Teile in VIDEOS: [Beginn, Titel] oder [Beginn, Titel, Ende], wenn ein Teil früher aufhören soll. */
(()=>{
const A=/^#(\d+)\.(\d+)(?:-(\d+))?$/;let von=0,bis=0,vorher=0,amEnde=false;
function zeige(){
  const m=location.hash.match(A),n=m?+m[1]:0,T=m&&VIDEOS[n-1]&&VIDEOS[n-1][3],a=m?+m[2]:0,b=m?+(m[3]||m[2]):0,nav=document.getElementById('wahl');
  von=bis=0;amEnde=false;nav.hidden=VIDEOS.length<2||!!T;
  if(!T||!T[a-1]||!T[b-1])return;
  const naechster=T[b]?T[b][0]:0;
  von=T[a-1][0];bis=T[b-1][2]||(naechster?naechster-.3:0);vorher=von;
  document.getElementById('titel').textContent=T.slice(a-1,b).map(t=>t[1]).join(' · ');
  const box=document.getElementById('teile'),los=()=>{v.currentTime=von;v.play()},k=document.createElement('button'),g=document.createElement('button');
  k.type=g.type='button';k.textContent='▶ Abspielen';k.onclick=los;g.textContent='Ganzes Video';g.onclick=()=>{location.hash='#'+n};box.replaceChildren(k,g);
  const hin=()=>{if(von&&v.currentTime<von)v.currentTime=von};
  if(von){if(v.readyState)hin();else v.addEventListener('loadedmetadata',hin,{once:true})}
  chat.zeige(VIDEOS[n-1][0],[von,bis||1e4]);
}
/* am Ende des Teils anhalten, wie am Ende des Videos: Häkchen setzen und zum Chat */
v.addEventListener('timeupdate',()=>{const t=v.currentTime;
  if(bis&&!v.paused&&!v.seeking&&vorher<bis&&t>=bis&&t-vorher<1.5){amEnde=true;v.pause();if(document.fullscreenElement)document.exitFullscreen();else if(v.webkitDisplayingFullscreen)v.webkitExitFullscreen();v.dispatchEvent(new Event('ended'))}
  vorher=t});
/* danach noch einmal auf Start: wieder von vorn, außer jemand ist selbst gesprungen */
v.addEventListener('seeking',()=>{amEnde=false});
v.addEventListener('play',()=>{if(amEnde){amEnde=false;v.currentTime=von}});
addEventListener('hashchange',zeige);zeige();
})();
