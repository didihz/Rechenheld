/* Gemeinsame Bausteine für die Themen des Aufgabengenerators: Zufall, Zahlen, Felder, Zeichnungen */
window.WZ=(function(){
/* ---------- Zufall und Zahlen ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)],MIX=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const r4=x=>Math.round(x*1e6)/1e6,rd=x=>Math.round((x+1e-9)*100)/100,glatt=x=>Math.abs(x-rd(x))<1e-7;
/* Klasse 8 schreibt 1.500 wie in den Heften, die anderen 1500 */
const PUNKT=/\bk8\b/.test(document.documentElement.className);
const tsd=s=>PUNKT?s.replace(/^(−?)(\d{4,})/,(m,v,d)=>v+d.replace(/\B(?=(\d{3})+$)/g,'.')):s.replace(/^(−?)(\d{5,})/,(m,v,d)=>v+d.replace(/\B(?=(\d{3})+$)/g,'\u202f'));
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
/* Antippfeld auf einem Koordinatensystem: art 'punkt' (s=[x,y]), 'gerade' (s=[m,n]) oder 'saeulen' (s=[Höhen]) */
const plan=(art,s,k,o={})=>({plan:art,s,grund:k.innen,vb:k.vb,e:k.e,eh:k.eh,xs:k.xs,ys:k.ys,g:k.g,...o});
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
/* Tabelle mit Kopfzeile */
const tab=(kopf,z)=>`<table class="wt"><tr>${kopf.map(k=>`<th>${k}</th>`).join('')}</tr>${z.map(q=>`<tr>${q.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
/* ---------- Liste der Aufgaben ---------- */
const liste=()=>{const aufgabe=[],A=(heft,nr,stern,titel,info,gen,o={})=>aufgabe.push({heft,nr,stern,titel,info,gen,...o});return{A,fertig:o=>window.GENERATOR={heftnamen:{A:'wie in deinem Arbeitsheft',S:'kleine Zahlen, Schritt für Schritt',B:'der Weg zum Arbeitsheft'},...o,aufgaben:aufgabe.sort((a,b)=>a.nr.localeCompare(b.nr,'de',{numeric:true}))}}};
return{R,P,MIX,r4,rd,glatt,tsd,g,f2,z,B,RUND,NAME,bru,gross,zl,N,E,W,br,INK,T_,HELL,MIT,ROT,svg,pf,poly,L,T,C,PT,breit,pfeil,karo,ks,plan,saeulen,balken,ORT,sektor,torte,wuerf,tab,liste,
 EK:{e:true},ZU:{zusatz:true},EZ:{e:true,zusatz:true}};
})();
