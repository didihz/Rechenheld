/* Zeichnungen für Flächen und Körper, gemeinsam für mehrere Themen. Baut auf werkzeug.js auf.
   Alle Maße sind echte Längen aus der Aufgabe, die Bilder passen sich in die Breite ein. */
window.FO=(function(){
const {g,HELL,MIT,T_,INK,svg,pf,poly,L,T,PT,breit,karo}=WZ;
/* Rahmen um Punkte und Texte. txt = [[x,y,text,anker,größe,fett]] */
function rahmen(o,pts,txt=[]){
  let x0=1/0,x1=-1/0,y0=1/0,y1=-1/0;const nimm=(x,y)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)};
  pts.forEach(p=>nimm(...p));
  txt.forEach(([x,y,t,a='middle',s=4.2,f=0])=>{const b=breit(t,s),l=a==='start'?x:a==='end'?x-b:x-b/2;nimm(l,y-s*.8);nimm(l+b,y+s*.25);o+=T(x,y,t,a,s,f)});
  return svg(x0-1,y0-1,x1-x0+2,y1-y0+2,o);
}
const passt=(w,h,W=46,H=27)=>Math.min(W/w,H/h);
/* Drehsinn eines Vielecks: 1 oder -1 */
const dreh=P=>Math.sign(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0));
/* Text außen an der Kante p-q; d = Drehsinn der Figur */
function an(p,q,t,d,s=4.2){
  const n=Math.hypot(q[0]-p[0],q[1]-p[1]),c=[(p[0]+q[0])/2,(p[1]+q[1])/2],nx=(q[1]-p[1])*d/n,ny=(p[0]-q[0])*d/n;
  const w=1.8+(Math.abs(nx)<=.4?Math.abs(nx)*breit(t,s)/2:0);
  return[c[0]+nx*w,c[1]+ny*w+(ny>.4?3.1:ny<-.4?0:1.4),t,nx>.4?'start':nx<-.4?'end':'middle',s];
}
const mitte=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length];
/* Vieleck mit Beschriftung. seiten = Texte je Kante (null = ohne). o.h = [x,y oben,y unten,Text]: Höhe als Strichlinie */
function eck(P,seiten=[],o={}){
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),k=passt(w,h,o.W,o.H),ky=Math.max(k,13/h),Q=P.map(p=>[p[0]*k,p[1]*ky]),m=dreh(Q);
  let s=poly(Q,o.f||HELL)+(o.innen?poly(o.innen.map(p=>[p[0]*k,p[1]*ky]),MIT):'');const txt=[],pts=Q.slice();
  seiten.forEach((t,i)=>{if(t)txt.push(an(Q[i],Q[(i+1)%Q.length],t,m))});
  if(o.h){const [x,a,b]=[o.h[0]*k,o.h[1]*ky,o.h[2]*ky],[,,,t,seite]=o.h,r=seite==='links'?-1:1;
    if(o.lang)s+=L(o.lang[0]*k,b,o.lang[1]*k,b,.4,'1.4 1.2');
    s+=L(x,a,x,b,.5,'1.6 1.2')+pf(`M${x+r*3} ${b}V${b-3}H${x}`,'none',.4)+PT(x+r*1.4,b-1.4,.45);if(t)txt.push([x+r*1.4,b-(b-a)*.4+1,t,r>0?'start':'end',4.2,1])}
  (o.teil||[]).forEach(([a,b,c,d])=>{s+=L(a*k,b*ky,c*k,d*ky,.5,'1.6 1.2')});
  if(o.mass){const [a,b,t]=o.mass;s+=L(-3,a*ky,-3,b*ky,.35)+L(-4,a*ky,-2,a*ky,.35)+L(-4,b*ky,-2,b*ky,.35);txt.push([-4.6,(a+b)*ky/2+1.4,t,'end'])}
  (o.loch||[]).forEach(p=>{s+=poly(p.map(q=>[q[0]*k,q[1]*ky]),'#fff')});
  (o.txt||[]).forEach(([x,y,t,a,z,f])=>txt.push([x*k,y*ky+1.4,t,a,z,f]));
  return rahmen(s,pts,txt);
}
const rechteck=(a,b,la,lb)=>eck([[0,0],[a,0],[a,b],[0,b]],[null,lb,la]);
/* Parallelogramm: g unten, Höhe h, um v verschoben */
const para=(gr,h,v,lg,lh,lb)=>eck([[v,0],[gr+v,0],[gr,h],[0,h]],[null,lb,lg],{h:[v,0,h,lh]});
/* Dreieck: Spitze über x. x>g oder x<0: Höhe liegt außen */
const dreieck=(gr,h,x,lg,lh,ll,lr)=>eck([[x,0],[gr,h],[0,h]],[lr,lg,ll],{h:lh?[x,0,h,lh,x>gr*.5&&x<=gr?'links':'']:null,lang:x>gr?[gr,x]:null});
/* Trapez: a unten, c oben, c beginnt bei x */
const trapez=(a,c,h,x,la,lc,lh,ll,lr)=>eck([[x,0],[x+c,0],[a,h],[0,h]],[lc,lr,la,ll],{h:lh?[x,0,h,lh]:null});
/* Figuren auf Karopapier: F = [[Punkte in Kästchen, Farbe]], w × h Kästchen */
function raster(w,h,F,o={}){const e=o.e||(w>12?4:5);let s=karo(w,h,e);F.forEach(([P,f])=>s+=poly(P.map(p=>[p[0]*e,p[1]*e]),f||'var(--m)'));(o.str||[]).forEach(([a,b,c,d])=>s+=L(a*e,b*e,c*e,d*e,.6,'1.6 1.2'));(o.txt||[]).forEach(([x,y,t])=>s+=T(x*e,y*e+1.5,t,'middle',4.4,1));return svg(-1,-1,w*e+2,h*e+2,s,1.25)}
/* ---------- Körper ---------- */
/* Prisma als Schrägbild. P = Grundfläche (vorne), nach hinten um t. o.steht: Grundfläche liegt unten */
function prisma(P,t,o={}){
  const [dx,dy]=[t*.5*Math.SQRT1_2,-t*.5*Math.SQRT1_2],H=P.map(p=>[p[0]+dx,p[1]+dy]),alle=P.concat(H),xs=alle.map(p=>p[0]),ys=alle.map(p=>p[1]);
  const k=o.k||passt(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),o.W||44,o.H||30),V=P.map(p=>[p[0]*k,p[1]*k]),R=H.map(p=>[p[0]*k,p[1]*k]),n=P.length,m=mitte(V),d=dreh(V);
  /* Eine Seitenfläche ist zu sehen, wenn sie nach hinten rechts oben zeigt */
  const sicht=V.map((a,i)=>{const b=V[(i+1)%n],nx=(b[1]-a[1])*d,ny=-(b[0]-a[0])*d;return nx-ny>1e-6});
  let hin='',vor='';
  sicht.forEach((s,i)=>{const j=(i+1)%n,v=(i+n-1)%n;if(s)vor+=poly([V[i],V[j],R[j],R[i]],o.seite||'#fff',.55);else hin+=L(...R[i],...R[j],.4,'1.4 1.2');if(!s&&!sicht[v])hin+=L(...V[i],...R[i],.4,'1.4 1.2')});
  const txt=[],s=poly(V,o.f||MIT)+vor+hin;
  (o.seiten||[]).forEach((t,i)=>{if(t)txt.push(an(V[i],V[(i+1)%n],t,d))});
  if(o.tiefe){const i=o.ti??V.reduce((b,p,i)=>p[0]+p[1]>V[b][0]+V[b][1]?i:b,0);txt.push([(V[i][0]+R[i][0])/2+1.6,(V[i][1]+R[i][1])/2+3,o.tiefe,'start',4.2])}
  let extra='';if(o.h){const [x,a,b,t]=o.h.map((v,i)=>i<3?v*k:v);extra=L(x,a,x,b,.5,'1.6 1.2')+pf(`M${x+2.6} ${b}V${b-2.6}H${x}`,'none',.4);txt.push([x+1.3,(a+b)/2+2.6,t,'start',4,1])}
  if(o.mass){const [a,b,t]=o.mass;extra+=L(-3,a*k,-3,b*k,.35)+L(-4,a*k,-2,a*k,.35)+L(-4,b*k,-2,b*k,.35);txt.push([-4.6,(a+b)*k/2+1.4,t,'end'])}
  if(o.name)txt.push([m[0],m[1]+1.6,o.name,'middle',4.6,1]);
  return rahmen(s+extra,V.concat(R),txt);
}
/* Quader: breit b, tief t, hoch h mit Beschriftung */
const quader=(b,t,h,lb,lt,lh,o={})=>prisma([[0,0],[b,0],[b,h],[0,h]],t,{seiten:[null,null,lb,lh],tiefe:lt,ti:2,f:HELL,...o});
/* Regelmäßiges n-Eck als Grundfläche */
const neck=(n,r=10)=>Array.from({length:n},(_,i)=>{const w=(i+.5)/n*2*Math.PI;return[Math.sin(w)*r,Math.cos(w)*r]});
/* Netz: Mantel aus Rechtecken der Breiten s und der Höhe h, Grundflächen oben und unten bei Rechteck Nr. i
   o.karo: Kästchen zeigen (1 Einheit = 1 Kästchen) */
function netz(s,h,G,i,o={}){
  const w=s.reduce((a,b)=>a+b,0),ho=Math.max(...G.map(p=>p[1])),x=s.slice(0,i).reduce((a,b)=>a+b,0),x2=o.unten===undefined?x:s.slice(0,o.unten).reduce((a,b)=>a+b,0);
  const k=o.karo?(o.e||4):passt(w,h+2*ho,58,38),Q=(X,Y)=>[X*k,Y*k];let t=o.karo?karo(w,h+2*ho,k):'',a=0;
  s.forEach(b=>{t+=poly([Q(a,ho),Q(a+b,ho),Q(a+b,ho+h),Q(a,ho+h)],o.karo?HELL:HELL);a+=b});
  if(!o.ohneOben)t+=poly(G.map(p=>Q(x+p[0],ho-p[1])),MIT);if(!o.ohneUnten)t+=poly(G.map(p=>o.beideOben?Q(x2+p[0],ho-p[1]):Q(x2+p[0],ho+h+p[1])),MIT);
  return svg(-1,-1,w*k+2,(h+2*ho)*k+2,t);
}
/* Würfel in Schichten: b × t je Schicht, n Schichten */
function wuerfel(b,t,n){
  const e=6,d=2.7;let s='';
  for(let y=0;y<n;y++)for(let z=t-1;z>=0;z--)for(let x=0;x<b;x++){const X=x*e+z*d,Y=(n-1-y)*e-z*d;
    s+=poly([[X,Y],[X+e,Y],[X+e,Y+e],[X,Y+e]],y%2?HELL:MIT,.35)+poly([[X,Y],[X+d,Y-d],[X+e+d,Y-d],[X+e,Y]],'#fff',.35)+poly([[X+e,Y],[X+e+d,Y-d],[X+e+d,Y+e-d],[X+e,Y+e]],'var(--g)',.35)}
  return svg(-1,-t*d-1,b*e+t*d+2,n*e+t*d+2,s);
}
/* Rechtwinklige Stücke x bei Höhe h: Seite s passt genau. h: [[x,s],…] */
const STUECK={2.4:[[.7,2.5],[1.8,3],[3.2,4]],3:[[4,5]],4:[[3,5],[7.5,8.5]],6:[[2.5,6.5],[4.5,7.5],[8,10]],8:[[6,10],[15,17]],12:[[5,13],[9,15],[16,20]]};
/* ---------- Karofeld, Punkte, Symmetrie ---------- */
const RAD=Math.PI/180,X=(u,k,o=[0,0])=>[o[0]+k*Math.cos(u*RAD),o[1]-k*Math.sin(u*RAD)],HALO=(s,f='#fff')=>`<g paint-order="stroke" stroke="${f}" stroke-width="1.2" stroke-linejoin="round">${s}</g>`,ROT=WZ.ROT,reihe=n=>Array.from({length:n},(_,i)=>i);
/* Karofeld w × h, y nach oben. m = Inhalt in Kästchen-Koordinaten */
const feld=(w,h,m,e=6)=>{const p=([x,y])=>[x*e,(h-y)*e];return{innen:karo(w,h,e)+m(p,e),vb:[-1.5,-1.5,w*e+3,h*e+3],e,eh:e,xs:1,ys:1,g:[0,w,0,h],lb:1}},vieleck=(P0,p,f=HELL)=>poly(P0.map(p),f,.8),nam=(l,p,n)=>{const Q=l.map(p),m=Q.length>2?[0,1].map(i=>Q.reduce((a,q)=>a+q[i],0)/Q.length):0;return HALO(Q.map(([x,y],i)=>{const d=m?Math.hypot(x-m[0],y-m[1]):1,[a,b]=m?[(x-m[0])/d*3.4,(y-m[1])/d*3.4]:[x<3?2.6:-2.2,y<5?4:-3];return T(x+a,y+b+1.4,n[i],'middle',4,1)}).join(''))};
/* Figuren als Eckenlisten um den Mittelpunkt. Achsen und Drehungen rechnet sym() aus den Ecken aus */
const nE=(n,r=12,a=90)=>reihe(n).map(i=>X(a+i*360/n,r)),stern=(n,r=13,k=.45)=>reihe(2*n).map(i=>X(90+i*180/n,i%2?r*k:r)),wind=n=>reihe(n).flatMap(i=>{const a=90+i*360/n;return[X(a,13.5),X(a+70/n,4.5)]});
const FI={Quadrat:nE(4,14,45),Rechteck:[[-14,-7],[14,-7],[14,7],[-14,7]],'gleichseitiges Dreieck':nE(3,14),'gleichschenkliges Dreieck':[[0,-14],[8,11],[-8,11]],Raute:[[0,-9],[14,0],[0,9],[-14,0]],Parallelogramm:[[-8,-7],[15,-7],[8,7],[-15,7]],Drachen:[[0,-14],[9,-4],[0,14],[-9,-4]],Trapez:[[-7,-7],[7,-7],[14,8],[-14,8]],Fünfeck:nE(5),Sechseck:nE(6),Achteck:nE(8,13,22.5),'Stern mit 5 Zacken':stern(5),'Stern mit 6 Zacken':stern(6,13,.58),'Stern mit 4 Zacken':stern(4,14,.4),Pfeil:[[-14,-3],[2,-3],[2,-9],[14,0],[2,9],[2,3],[-14,3]],Doppelpfeil:[[-15,0],[-7,-8],[-7,-3],[7,-3],[7,-8],[15,0],[7,8],[7,3],[-7,3],[-7,8]],Kreuz:[[-4,-13],[4,-13],[4,-4],[13,-4],[13,4],[4,4],[4,13],[-4,13],[-4,4],[-13,4],[-13,-4],[-4,-4]],Treppe:[[-13,-9],[0,-9],[0,-3],[13,-3],[13,9],[0,9],[0,3],[-13,3]],Blitz:[[-3,-14],[8,-14],[2,-3],[9,-3],[-7,14],[-1,1],[-8,1]],'schiefes Dreieck':[[-13,9],[14,9],[5,-10]],'Windrad mit 3 Flügeln':wind(3),'Windrad mit 4 Flügeln':wind(4),'Windrad mit 5 Flügeln':wind(5),Haken:[[-11,-12],[-3,-12],[-3,5],[12,5],[12,12],[-11,12]]};
const mitteP=l=>{let a=0,x=0,y=0;l.forEach(([p,q],i)=>{const [r,s]=l[(i+1)%l.length],k=p*s-r*q;a+=k;x+=(p+r)*k;y+=(q+s)*k});return[x/3/a,y/3/a]},gleichM=(a,b)=>a.every(p=>b.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<.05));
const sym=l=>{const [mx,my]=mitteP(l),Q=l.map(([x,y])=>[x-mx,y-my]),ax=[];for(let h=0;h<360;h++){const u=h*RAD,c=Math.cos(u),s=Math.sin(u);if(gleichM(Q.map(([x,y])=>[x*c+y*s,x*s-y*c]),Q))ax.push(h/2)}let n=1;for(let k=2;k<=12;k++){const c=Math.cos(2*Math.PI/k),s=Math.sin(2*Math.PI/k);if(gleichM(Q.map(([x,y])=>[x*c-y*s,x*s+y*c]),Q))n=k}return{Q,ax,n}};
const SY=Object.fromEntries(Object.entries(FI).map(([k,l])=>[k,sym(l)])),strich=(a,k=18)=>L(-k*Math.cos(a*RAD),-k*Math.sin(a*RAD),k*Math.cos(a*RAD),k*Math.sin(a*RAD),.8,'2.4 1.4',ROT),fig=(n,ax=[],o='')=>svg(-19,-19,38,38,poly(SY[n].Q,HELL,.8)+ax.map(a=>strich(a)).join('')+o,1);
return{ort:X,halo:HALO,feld,vieleck,nam,SY,strich,fig,rahmen,passt,eck,rechteck,para,dreieck,trapez,raster,prisma,quader,neck,netz,wuerfel,STUECK};
})();
/* Stehende Körper mit regelmäßiger Grundfläche und andere Körper für „Prisma oder nicht?“ */
(function(){
const {svg,poly,pf,L,HELL,MIT}=WZ;
const ecken=(n,r)=>Array.from({length:n},(_,i)=>{const w=(i+(n%2?.25:.5)+.08)/n*2*Math.PI;return[Math.cos(w)*r,Math.sin(w)*r*.36]});
const vorn=(P,i)=>{const n=P.length,a=P[i],b=P[(i+1)%n];return b[0]<a[0]};
/* Säule: n-Eck unten und oben, oben mit Faktor f verkleinert (f = 1: Prisma, f = 0: Pyramide) */
FO.saeule=function(n,h,f=1,r=12){
  const U=ecken(n,r),O=U.map(p=>[p[0]*f,p[1]*f-h]);let hin='',vor='';
  for(let i=0;i<n;i++){const j=(i+1)%n,v=vorn(U,i);if(v)vor+=poly(f?[U[i],U[j],O[j],O[i]]:[U[i],U[j],O[0]],HELL);else hin+=L(...U[i],...U[j],.4,'1.4 1.2');
    if(!v&&!vorn(U,(i+n-1)%n))hin+=L(...U[i],...O[i],.4,'1.4 1.2')}
  return svg(-r-1,-h-r*.36-1,2*r+2,h+r*.72+2,vor+(f?poly(O,MIT):'')+hin);
};
const ell=(y,r,f=HELL)=>`<ellipse cx="0" cy="${y}" rx="${r}" ry="${r*.3}" fill="${f}" stroke="var(--t)" stroke-width=".55"/>`,bogen=r=>pf(`M${-r} 0A${r} ${r*.3} 0 0 1 ${r} 0`,'none',.4,'1.4 1.2');
FO.zylinder=(r,h)=>svg(-r-1,-h-r*.3-1,2*r+2,h+r*.6+2,pf(`M${-r} ${-h}V0A${r} ${r*.3} 0 0 0 ${r} 0V${-h}`,HELL)+bogen(r)+ell(-h,r,MIT));
FO.kegel=(r,h)=>svg(-r-1,-h-1,2*r+2,h+r*.3+2,pf(`M0 ${-h}L${-r} 0A${r} ${r*.3} 0 0 0 ${r} 0Z`,HELL)+bogen(r));
FO.kugel=r=>svg(-r-1,-r-1,2*r+2,2*r+2,`<circle r="${r}" fill="${HELL}" stroke="var(--t)" stroke-width=".55"/>`+bogen(r)+pf(`M${-r} 0A${r} ${r*.3} 0 0 0 ${r} 0`,'none',.55));
/* Quader auf Karopapier, roh gezeichnet: b, h in Kästchen, schräg (dx, dy). fehl: Ecke hinten rechts oben verschoben */
FO.karoQuader=function(b,h,d,o={}){
  const e=o.e||5,q=d*Math.SQRT1_2,X=1,Y=1+q,s=o.fehl||0,p=(x,y)=>[(X+x)*e,(Y+y)*e],v=[p(0,0),p(b,0),p(b,h),p(0,h)],r=[p(q,-q),p(b+q+s,-q),p(b+q,h-q),p(q,h-q)],W=Math.ceil(b+q+s+2+(o.txt?1.6:0)),H=Math.ceil(h+q+2);
  let t=WZ.karo(W,H,e)+poly([v[0],v[1],r[1],r[0]],'#fff')+poly([v[1],r[1],r[2],v[2]],'#fff')+poly(v,HELL);
  t+=L(...v[3],...r[3],.4,'1.4 1.2')+L(...r[3],...r[2],.4,'1.4 1.2')+L(...r[3],...r[0],.4,'1.4 1.2');
  if(o.txt)t+=WZ.T((v[2][0]+r[2][0])/2+1.5,(v[2][1]+r[2][1])/2+3.4,o.txt,'start',4.2,1);
  return svg(-1,-1,W*e+2,H*e+2,t,1.25);
};
})();
/* Würfelnetze und Quadernetze */
(function(){
const {R,P,svg,poly,T,karo,HELL,MIT}=WZ,F=FO;
/* Netz falten: Würfel über die Quadrate rollen. Ergebnis je Quadrat: Nummer der Fläche (gegenüber = 5 − n) */
const falte=l=>{const k=(x,y)=>x+','+y,da=new Map(l.map((q,i)=>[k(...q),i])),fl=Array(l.length),los=[[0,[0,1,2,3,4,5]]];/* unten, hinten, rechts, links, vorn, oben */
  while(los.length){const [i,[u,h,r,li,v,o]]=los.pop();if(fl[i]!==undefined)continue;fl[i]=u;const [x,y]=l[i];[[0,-1,[h,o,r,li,u,v]],[0,1,[v,u,r,li,o,h]],[1,0,[r,h,o,u,v,li]],[-1,0,[li,h,u,o,v,r]]].forEach(([dx,dy,w])=>{const j=da.get(k(x+dx,y+dy));if(j!==undefined&&fl[j]===undefined)los.push([j,w])})}return fl};
const figur=n=>{const l=[[0,0]];while(l.length<n){const [x,y]=P(l),[a,b]=P([[1,0],[-1,0],[0,1],[0,-1]]);if(!l.some(q=>q[0]===x+a&&q[1]===y+b))l.push([x+a,y+b])}const mx=Math.min(...l.map(q=>q[0])),my=Math.min(...l.map(q=>q[1]));return l.map(([x,y])=>[x-mx,y-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])};
/* 2 × 2 gilt nie als Netz: Dort ließe sich nicht falten */
const block=l=>l.some(([x,y])=>[[1,0],[0,1],[1,1]].every(([a,b])=>l.some(q=>q[0]===x+a&&q[1]===y+b))),gut=l=>l.length===6&&!block(l)&&new Set(falte(l)).size===6;
const maxi=(l,i)=>Math.max(...l.map(q=>q[i]))+1,zn=(l,f,t,e=6)=>{const w=maxi(l,0),h=maxi(l,1);return svg(-1,-1,w*e+2,h*e+2,l.map(([x,y],i)=>poly([[x*e,y*e],[x*e+e,y*e],[x*e+e,y*e+e],[x*e,y*e+e]],f?f(i):HELL,.5)+(t?T(x*e+e/2,y*e+e/2+1.6,t(i),'middle',4.4,1):'')).join(''),1.1)};
/* Quadernetz: a breit, b tief, c hoch, Rechteck V in der Mitte */
const qnetz=(a,b,c,o={})=>{const w=2*a+2*b,h=c+2*b,e=o.e||F.passt(w,h,54,40),l=[['L',0,b,b,c,HELL],['V',b,b,a,c,MIT],['R',a+b,b,b,c,HELL],['H',a+2*b,b,a,c,MIT],['O',b,0,a,b,'#fff'],['U',b,b+c,a,b,'#fff']];return svg(-1,-1,w*e+2,h*e+2,(o.karo?karo(w,h,e):'')+l.map(([n,x,y,p,q,f])=>poly([[x*e,y*e],[(x+p)*e,y*e],[(x+p)*e,(y+q)*e],[x*e,(y+q)*e]],o.karo?f+'" fill-opacity=".55':f)+((o.weg||'').includes(n)?'':T((x+p/2)*e,(y+q/2)*e+1.5,n,'middle',4.2,1))).join(''),o.k||1.1)};
FO.wn={falte,figur,block,gut,maxi,zn};FO.qnetz=qnetz;
})();
