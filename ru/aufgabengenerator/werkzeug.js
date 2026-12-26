/* Gemeinsame Bausteine für die Themen des Aufgabengenerators: Zufall, Zahlen, Felder, Zeichnungen */
window.WZ=(function(){
/* ---------- Zufall und Zahlen ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)],MIX=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const r4=x=>Math.round(x*1e6)/1e6,rd=x=>Math.round((x+1e-9)*100)/100,glatt=x=>Math.abs(x-rd(x))<1e-7;
/* Klasse 8 schreibt 1.500 wie in den Heften, die anderen 1500. Klasse „k5z“ (große Zahlen in Klasse 5): 1 500 */
const PUNKT=/\bk8\b/.test(document.documentElement.className),AB=/\bk5z\b/.test(document.documentElement.className)?/^(−?)(\d{4,})/:/^(−?)(\d{5,})/;
const tsd=s=>PUNKT?s.replace(/^(−?)(\d{4,})/,(m,v,d)=>v+d.replace(/\B(?=(\d{3})+$)/g,'.')):s.replace(AB,(m,v,d)=>v+d.replace(/\B(?=(\d{3})+$)/g,'\u202f'));
const g=x=>tsd(String(r4(x)).replace('.',',').replace('-','−')),f2=x=>tsd(rd(x).toFixed(2).replace('.',',').replace('-','−')),z=x=>glatt(x)?g(x):f2(x);
const B=s=>`<b>${s}</b>`,RUND='Runde auf 2 Stellen nach dem Komma.',NAME=()=>P(['Ben','Mia','Can','Lea','Tom','Ela']);
const bru=(a,b)=>`<span class="bru"><span>${a}</span><span>${b}</span></span>`,gross=s=>`<span class="gross">${s}</span>`;
/* Rechenzeile: n = Rechnung = Ergebnis (≈, wenn gerundet) */
const zl=(n,r,x,e='')=>`${n?n+' = ':''}${r} ${glatt(x)&&!/π/.test(r)?'=':'≈'} ${B(z(x)+(e?' '+e:''))}`;
/* ---------- Felder ---------- */
const N=(vor,s,nach='',o={})=>({vor,s:r4(s),nach,...o}),E=(vor,x,nach='',o={})=>({vor,s:rd(x),genau:x,nach,...o}),W=(vor,wahl,s,hinweis,o={})=>({vor,wahl,s,hinweis,...o}),br={br:1};
/* ---------- Zeichnen (Einheit mm) ---------- */
const INK='#1d2430',T_='var(--t)',HELL='var(--l)',MIT='var(--m)',ROT='#b3372c';
const svg=(x,y,b,h,o,k=1.18)=>`<svg viewBox="${[x,y,b,h].map(v=>v.toFixed(1)).join(' ')}" width="${(b*k).toFixed(1)}mm" font-family="Fira Sans,system-ui,sans-serif" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`;
const pf=(d,f='none',s=.55,da='',c=T_)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${s}"${da?` stroke-dasharray="${da}"`:''}/>`;
const q2=v=>+v.toFixed(2);
const poly=(p,f=HELL,s,da)=>pf('M'+p.map(q=>q2(q[0])+' '+q2(q[1])).join('L')+'Z',f,s,da);
const L=(a,b,c,d,s,da,col)=>pf(`M${q2(a)} ${q2(b)}L${q2(c)} ${q2(d)}`,'none',s,da,col);
const T=(x,y,t,a='middle',s=4.2,b=0,c=INK)=>`<text x="${q2(x)}" y="${q2(y)}" text-anchor="${a}" font-size="${s}" fill="${c}"${b?' font-weight="700"':''}>${t}</text>`;
const C=(x,y,r,f=HELL,s=.55,da='')=>`<circle cx="${q2(x)}" cy="${q2(y)}" r="${q2(r)}" fill="${f}" stroke="${T_}" stroke-width="${s}"${da?` stroke-dasharray="${da}"`:''}/>`;
const PT=(x,y,r=1.1,f=INK)=>`<circle cx="${q2(x)}" cy="${q2(y)}" r="${r}" fill="${f}"/>`;
const breit=(t,s=4.2)=>String(t).replace(/<[^>]+>/g,'').length*s*.64;
/* Pfeil von a nach b */
const pfeil=(a,b,c,d,s=.5)=>{const n=Math.hypot(c-a,d-b),u=(c-a)/n*2,v=(d-b)/n*2;return L(a,b,c,d,s)+pf(`M${q2(c-u-v*.5)} ${q2(d-v+u*.5)}L${q2(c)} ${q2(d)}L${q2(c-u+v*.5)} ${q2(d-v-u*.5)}`,'none',s)};
const karo=(b,h,e=5,x=0,y=0)=>{let s='';for(let i=0;i<=b;i++)s+=`M${x+i*e} ${y}v${h*e}`;for(let i=0;i<=h;i++)s+=`M${x} ${y+i*e}h${b*e}`;return `<path d="${s}" stroke="#b5c3d0" stroke-width=".25" fill="none"/>`};
/* Koordinatensystem. ys, xs = Wert je Kästchen */
function ks(x0,x1,y0,y1,o={}){
  const e=o.e||6,xs=o.xs||1,ys=o.ys||1,eh=o.eh||e,X=x=>(x/xs-x0)*e,Y=y=>(y1-y/ys)*eh,b=(x1-x0)*e,h=(y1-y0)*eh;
  let s='';for(let i=x0;i<=x1;i++)s+=`M${q2(X(i*xs))} 0V${q2(h)}`;for(let i=y0;i<=y1;i++)s+=`M0 ${q2(Y(i*ys))}H${b}`;
  let t=`<path d="${s}" stroke="#b5c3d0" stroke-width=".25" fill="none"/>`+pfeil(0,Y(0),b+4,Y(0),.6)+pfeil(X(0),h,X(0),-4,.6);
  const sx=o.nx||1,sy=o.ny||1;
  for(let i=x0;i<=x1;i++)if(i&&i%sx===0)t+=T(X(i*xs),Y(0)+4.3,g(i*xs),'middle',3.2);
  for(let i=y0;i<=y1;i++)if(i&&i%sy===0)t+=T(X(0)-1.3,Y(i*ys)+1.1,g(i*ys),'end',3.2);
  if(x0>=0&&y0>=0)t+=T(X(0)-1.3,Y(0)+1.1,'0','end',3.2);
  t+=o.xn?T(b+4,Y(0)+(y0<0?-2:8.6),o.xn,'end',3.8):T(b+3,Y(0)-1.6,'x','middle',4.2,1);
  t+=o.yn?T(X(0)+2.5,-2.2,o.yn,'start',3.8):T(X(0)+3,-1.8,'y','middle',4.2,1);
  const vb=[x0<0?-2:-9,-7,b+(x0<0?8:15),h+7+(y0<0?3:o.xn?10:6)];
  const k={X,Y,b,h,e,eh,xs,ys,vb,innen:t,g:[x0,x1,y0,y1],plus(q){this.innen+=q;return this},
   gerade(m,n,c=T_,da='',txt=''){const p=[];const lo=x0*xs,hi=x1*xs,lu=y0*ys,ho=y1*ys;[[lo,m*lo+n],[hi,m*hi+n]].forEach(q=>q[1]>=lu-1e-9&&q[1]<=ho+1e-9&&p.push(q));if(m)[lu,ho].forEach(y=>{const x=(y-n)/m;if(x>=lo&&x<=hi&&!p.some(q=>Math.abs(q[0]-x)<1e-6))p.push([x,y])});if(p.length>1){const[q,w]=p;this.innen+=L(X(q[0]),Y(q[1]),X(w[0]),Y(w[1]),.95,da,c)}return this},
   zug(l,s=.95){this.innen+=pf('M'+l.map(q=>q2(X(q[0]))+' '+q2(Y(q[1]))).join('L'),'none',s);return this},
   kurve(l){/* glatte Linie, waagrecht an Hoch- und Tiefpunkten */const n=l.length,st=l.map((p,i)=>{if(!i||i===n-1)return 0;const a=p[1]-l[i-1][1],b2=l[i+1][1]-p[1];return a*b2<=0?0:2*a*b2/(a+b2)});let d=`M${q2(X(l[0][0]))} ${q2(Y(l[0][1]))}`;for(let i=1;i<n;i++){const p=l[i-1],q=l[i],w=(q[0]-p[0])/3;d+=`C${q2(X(p[0]+w))} ${q2(Y(p[1]+st[i-1]/3))} ${q2(X(q[0]-w))} ${q2(Y(q[1]-st[i]/3))} ${q2(X(q[0]))} ${q2(Y(q[1]))}`}this.innen+=pf(d,'none',.95);return this},
   punkt(x,y,t='',dx=2.6,dy=-1.6){this.innen+=PT(X(x),Y(y),1.2)+(t?T(X(x)+dx,Y(y)+dy,t,'middle',4.2,1):'');return this},
   stufe(x,y,dx,dy,l=1){this.innen+=L(X(x),Y(y),X(x+dx),Y(y),.8,'',ROT)+L(X(x+dx),Y(y),X(x+dx),Y(y+dy),.8,'',ROT)+(l?T(X(x+dx/2),Y(y)+(dy>0?4:-1.4),g(dx),'middle',3.6,1,ROT)+T(X(x+dx)+1.2,Y(y+dy/2)+1.2,g(Math.abs(dy)),'start',3.6,1,ROT):'');return this},
   svg(f=1.18){return svg(...vb,this.innen,f)}};
  return k}
/* Antippfeld auf einem Koordinatensystem: art 'punkt' (s=[x,y]), 'gerade' (s=[m,n]), 'saeulen' (s=[Höhen]), 'punkte' (s=[[x,y],…]) oder 'felder' (s=[[x,y],…] = Kästchen mit der Ecke unten links) */
const plan=(art,s,k,o={})=>({plan:art,s,grund:k.innen,vb:k.vb,e:k.e,eh:k.eh,xs:k.xs,ys:k.ys,g:k.g,lb:k.lb,...o});
/* Säulendiagramm. d = [[Name,Wert]], o: ys (Wert je Linie), max (Linien), mn (Start der Achse), titel, leer (Säulen, die fehlen) */
function saeulen(d,o={}){
  const ys=o.ys||1,mn=o.mn||0,n=o.max||Math.ceil(Math.max(...d.map(q=>q[1]))/ys)-mn/ys,e=o.e||(n>10?3.6:5),w=o.w||Math.max(13,...d.map(q=>breit(q[0],3.6)+2)),Y=v=>(n-(v-mn)/ys)*e,b=w*d.length,sy=o.ny||(n>8&&!o.jede?2:1);
  let t='';for(let i=0;i<=n;i++){t+=`<path d="M0 ${q2(i*e)}H${b}" stroke="#b5c3d0" stroke-width=".25"/>`;if((n-i)%sy===0)t+=T(-1.6,i*e+1.2,g(mn+(n-i)*ys),'end',3.4)}
  d.forEach(([a,v],i)=>{if(!(o.leer||[]).includes(i))t+=poly([[i*w+w*.2,n*e],[i*w+w*.2,Y(v)],[i*w+w*.8,Y(v)],[i*w+w*.8,n*e]],MIT);t+=T(i*w+w/2,n*e+4.6,a,'middle',3.6)});
  t+=L(0,0,0,n*e,.6)+L(0,n*e,b,n*e,.6);if(o.titel)t+=T(b/2,-3,o.titel,'middle',3.8,1);
  const l=2+breit(g(mn+n*ys),3.4),vb=[-l,o.titel?-8:-3,b+l+1,n*e+(o.titel?15:10)];
  return{innen:t,vb,e:w,eh:e,xs:1,ys,g:[0,d.length,0,n],svg:(f=1.18)=>svg(...vb,t,f)}}
/* Balkendiagramm (waagrecht) */
function balken(d,o={}){const xs=o.xs||10,n=o.max||Math.ceil(Math.max(...d.map(q=>q[1]))/xs),e=o.e||8,h=7,w=Math.max(...d.map(q=>breit(q[0],3.6)))+2;let t='';
  for(let i=0;i<=n;i++)t+=`<path d="M${i*e} 0V${h*d.length}" stroke="#b5c3d0" stroke-width=".25"/>`+T(i*e,h*d.length+4.4,g(i*xs),'middle',3.4);
  d.forEach(([a,v],i)=>{t+=poly([[0,i*h+1.2],[v/xs*e,i*h+1.2],[v/xs*e,i*h+h-1.2],[0,i*h+h-1.2]],MIT)+T(-1.6,i*h+h/2+1.3,a,'end',3.6)});
  t+=L(0,0,0,h*d.length,.6)+(o.xn?T(n*e/2,h*d.length+9,o.xn,'middle',3.6):'');return svg(-w-1,-1,w+n*e+6,h*d.length+(o.xn?12:7),t)}
/* Kreisdiagramm: t = [[Name, Anteil, Farbe]] */
const ORT=(a,r)=>[Math.sin(a*2*Math.PI)*r,-Math.cos(a*2*Math.PI)*r];
const sektor=(a,b,r,f)=>{const p=ORT(a,r),q=ORT(b,r);return b-a>.9999?C(0,0,r,f):pf(`M0 0L${q2(p[0])} ${q2(p[1])}A${r} ${r} 0 ${b-a>.5?1:0} 1 ${q2(q[0])} ${q2(q[1])}Z`,f)};
function torte(t,r=19){let a=0,o='',x=r;t.forEach(([n,v,f])=>{o+=sektor(a,a+v,r,f);const m=a+v/2,[p,q]=ORT(m,v<.2?r+3:r*.6);if(v<.2){o+=T(p,q+1.3,n,p<0?'end':'start',3.8);x=Math.max(x,Math.abs(p)+breit(n,3.8))}else o+=T(p,q+1.3,n,'middle',3.8);a+=v});return svg(-x-1,-r-5,2*x+2,2*r+10,o)}
/* Würfel mit Buchstaben darüber: l = [[Augen,Text]] */
const AUG=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],wuerf=l=>svg(-1,-6,l.length*16-1,20,l.map(([n,t],i)=>`<rect x="${i*16}" y="0" width="12" height="12" rx="2" fill="#fff" stroke="var(--t)" stroke-width=".6"/>`+AUG[n].map(k=>`<circle cx="${i*16+3+(k%3)*3}" cy="${3+Math.floor(k/3)*3}" r="1.2" fill="var(--t)"/>`).join('')+T(i*16+6,-1.6,t,'middle',4.2,1)).join(''));
/* Strichliste */
const strich=n=>{let o='',x=0;for(let i=1;i<=n;i++){if(i%5===0){o+=L(x-9.6,7.6,x-1.2,1.4,.7);x+=2.4}else{o+=L(x,1,x,8,.7);x+=2.6}}return svg(-1,0,x+1,9,o,1)};
/* Tabelle mit Kopfzeile */
const tab=(kopf,z)=>`<table class="wt"><tr>${kopf.map(k=>`<th>${k}</th>`).join('')}</tr>${z.map(q=>`<tr>${q.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
/* Zahlengerade von a bis b. o: punkte [[x,Text]], sprung [von,nach], halb (kleine Striche), n (jede n-te Zahl), e (mm je Schritt) */
function zg(a,b,o={}){const e=o.e||(b-a>14?5.2:8),X=x=>(x-a)*e,n=o.n||1;let s=pfeil(-3,0,X(b)+5,0,.6);
  for(let i=a;i<=b;i++)s+=L(X(i),-1.6,X(i),1.6,i?.45:.8)+(i%n===0?T(X(i),6,g(i),'middle',b-a>14?2.9:3.5,i===0):'');
  if(o.halb)for(let i=a;i<b;i++)s+=L(X(i+.5),-1,X(i+.5),1,.3);
  let oben=4;
  (o.punkte||[]).forEach(([x,t])=>{s+=pfeil(X(x),-7,X(x),-2,.6)+T(X(x),-8.4,t,'middle',4.4,1);oben=13});
  if(o.sprung){const [p,q]=o.sprung,r=q>p?1:-1,h=Math.min(9,4+Math.abs(q-p)*.7);s+=pf(`M${X(p)} -2.4C${X(p)} ${-h-3} ${X(q)} ${-h-3} ${X(q)} -2.6`,'none',.8,'',ROT)+pf(`M${X(q)-1.5-r*.3} -4.6L${X(q)} -2.4L${X(q)+1.5-r*.3} -4.6`,'none',.8,'',ROT)+PT(X(p),0,1.1);oben=13}
  return svg(-5,-oben,X(b)+12,oben+8,s,1.05)}
/* Thermometer von −m bis m, st = Grad je Strich */
function th(w,m=10,st=1){const n=m/st,e=n>12?2:2.5,Y=v=>(m-v)/st*e,big=5*st;let s='';
  s+=`<rect x="-2.2" y="-2" width="4.4" height="${2*n*e+6}" rx="2.2" fill="#fff" stroke="var(--t)" stroke-width=".55"/>`+`<rect x="-1" y="${Y(w)}" width="2" height="${2*n*e+2-Y(w)}" fill="${ROT}"/>`+C(0,2*n*e+6,3.6,ROT);
  for(let i=-n;i<=n;i++){const v=i*st,gz=v%big===0;s+=L(2.6,Y(v),gz?6:4.6,Y(v),v?(gz?.5:.3):.8)+(gz?T(7,Y(v)+1.2,g(v),'start',3.5,v===0):'')}
  return svg(-5,-4,20,2*n*e+15,s,1)}
/* Dreisatz-Tabelle mit Pfeilen */
const RZ={':':'·','·':':'};
const dt=(kopf,z,um,opsL)=>{const l=opsL||[`: ${z[0][0]}`,`· ${z[2][0]}`],o='style="border:0;background:none;white-space:nowrap;padding:4px"',r=l.map(q=>um?RZ[q[0]]+q.slice(1):q);
  return `<table class="wt"><tr><td ${o}></td><th>${kopf[0]}</th><th>${kopf[1]}</th><td ${o}></td></tr>${z.map((q,i)=>`<tr><td ${o}>${i?l[i-1]+' ↓':''}</td><td>${q[0]}</td><td>${q[1]}</td><td ${o}>${i?'↓ '+r[i-1]:''}</td></tr>`).join('')}</table>`};
/* Bruch als Eingabe: zwei Felder untereinander (BF) oder nur der Zähler, der Nenner steht schon da (ZF) */
const BF=(vor,z,n,o={},nach='')=>[N(vor,z,'',{paar:1,fehler:[[n,'Oben steht der Zähler, unten der Nenner.']].filter(q=>q[0]!==z),...o}),N('',n,nach,{paar:2})],ZF=(vor,z,n,nach='',o={})=>N(vor,z,nach,{un:n,...o});
/* Bilder für Brüche: Kreis, Streifen oder Rechteck, z von n Teilen gefärbt. l = Teile als Farben */
const kreisB=(z,n,r=11,f=MIT)=>{let s='';for(let i=0;i<n;i++)s+=sektor(i/n,(i+1)/n,r,i<z?f:'#fff');return s};
const kreise=(z,n,m=Math.ceil(z/n),r=11)=>{let s='';for(let i=0;i<m;i++)s+=`<g transform="translate(${i*(2*r+4)} 0)">${kreisB(Math.min(n,z-i*n),n,r)}</g>`;return svg(-r-1,-r-1,m*(2*r+4)-2,2*r+2,s,1.1)};
const streifB=(z,n,b=60,h=9,y=0,weg=0)=>{let s='';for(let i=0;i<n;i++){const x=i*b/n;s+=poly([[x,y],[x+b/n,y],[x+b/n,y+h],[x,y+h]],i<z?MIT:'#fff',.45);if(i<z&&i>=z-weg)s+=L(x+.8,y+h-1,x+b/n-.8,y+1,.8,'',ROT)}return s};
const streifen=(l,b=60)=>svg(-1,-1,b+2,l.length*12-1,l.map(([z,n,w],i)=>streifB(z,n,b,9,i*12,w)).join(''),1.05);
const feldB=(z,a,b,e=7)=>{let s='';for(let i=0;i<a*b;i++){const x=i%b*e,y=Math.floor(i/b)*e;s+=poly([[x,y],[x+e,y],[x+e,y+e],[x,y+e]],i<z?MIT:'#fff',.45)}return svg(-1,-1,b*e+2,a*e+2,s,1.05)};
/* ---------- Liste der Aufgaben ---------- */
const liste=()=>{const aufgabe=[],A=(heft,nr,stern,titel,info,gen,o={})=>aufgabe.push({heft,nr,stern,titel,info,gen,...o});return{A,fertig:o=>window.GENERATOR={heftnamen:{A:'wie in deinem Arbeitsheft',S:'kleine Zahlen, Schritt für Schritt',B:'der Weg zum Arbeitsheft'},...o,aufgaben:aufgabe.sort((a,b)=>a.nr.localeCompare(b.nr,'de',{numeric:true}))}}};
return{R,P,MIX,r4,rd,glatt,tsd,g,f2,z,B,RUND,NAME,bru,gross,zl,N,E,W,br,INK,T_,HELL,MIT,ROT,svg,pf,poly,L,T,C,PT,breit,pfeil,karo,ks,plan,saeulen,balken,ORT,sektor,torte,wuerf,strich,tab,zg,th,dt,BF,ZF,kreise,streifen,streifB,feldB,liste,
 EK:{e:true},ZU:{zusatz:true},EZ:{e:true,zusatz:true}};
})();
/* Dezimalzahlen: feste Stellen, Hunderterfeld, Zahlenstrahl, schriftliche Rechnung */
(function(){
const {r4,svg,L,T,pfeil,MIT}=WZ;
const fx=(x,k)=>r4(x).toFixed(k).replace('.',','),st=x=>(String(r4(x)).split('.')[1]||'').length;
/* Hunderterfeld: s ganze Streifen, k Kästchen dazu. o.a × o.b: Rechteck */
function hf(s,k,o={}){const c=2.9;let t='';for(let x=0;x<10;x++)for(let y=0;y<10;y++){const an=o.a?x<o.a&&y<o.b:x<s||x===s&&y<k;t+=`<rect x="${(x*c).toFixed(1)}" y="${(y*c).toFixed(1)}" width="${c}" height="${c}" fill="${an?MIT:'#fff'}" stroke="var(--t)" stroke-width=".25"/>`}
  for(let x=0;x<=10;x++)t+=L(x*c,0,x*c,10*c,.55);return svg(-1,-1,10*c+2,10*c+2,t+L(0,0,10*c,0,.55)+L(0,10*c,10*c,10*c,.55),1.1)}
/* Zahlenstrahl ab a, n Schritte zu je s, Zahl alle m Schritte, k Stellen. p = [[Schritt, Text]] */
function strahl(a,n,s,m,k,p=[]){const E=n>20?80/n:n>12?4.4:7,X=i=>i*E;let t=pfeil(-3,0,X(n)+5,0,.6);for(let i=0;i<=n;i++){const gr=i%m===0;t+=L(X(i),gr?-2.4:-1.5,X(i),gr?2.4:1.5,gr?.7:.35)+(gr?T(X(i),7.2,fx(a+i*s,k),'middle',3.8,1):'')}p.forEach(([i,b])=>t+=pfeil(X(i),-8.5,X(i),-3,.6)+T(X(i),-10,b,'middle',4.4,1));return{t,vb:[-8,-15,X(n)+17,25],E,svg:()=>svg(-8,p.length?-15:-4,X(n)+17,p.length?25:14,t,1.08)}}
/* Schriftliche Rechnung: Zeilen rechtsbündig, letzte Zeile ist das Ergebnis */
function schr(z,op,m=1.05){const br2=s=>[...s].reduce((a,c)=>a+(c===','?2:4),0),w=Math.max(...z.map(br2))+6;let t='';z.forEach((q,i)=>{let x=w;const y=5+i*6+(i===z.length-1?2.4:0);[...q].reverse().forEach(c=>{const b=c===','?2:4;t+=T(x-b/2,y,c,'middle',4.8,i===z.length-1);x-=b});if(i===z.length-2)t+=T(1.6,y,op,'middle',4.8)});const y=2.2+(z.length-1)*6;return svg(-1,-1,w+2,z.length*6+5,t+L(0,y,w,y,.5,'','#1d2430'),m)}
const plm=(a,b,j)=>{const k=Math.max(st(a),st(b));return schr([fx(a,k),fx(b,k),fx(j?a-b:a+b,k)],j?'−':'+')};
WZ.DZ={fx,st,hf,strahl,schr,plm};
})();
