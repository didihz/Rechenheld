/* Rechenheld – Aufgaben-Generatoren nach Themen.
   Gemeinsam genutzt von trainings-werkstatt.html und mathe-fehler.html. */
window.RHA=(()=>{
/* ---------- Hilfen ---------- */
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const P=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const rd=(x,d=3)=>Math.round(x*10**d)/10**d;
const f=(x,d=3)=>{x=rd(x,d);return (x<0?'−':'')+String(Math.abs(x)).replace('.',',')};
const fm=x=>(x<0?'−':'')+Math.abs(x).toFixed(2).replace('.',',');
const neg=x=>x<0?'('+f(x)+')':f(x);
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const F=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const FH=(n,d)=>d==1?String(n):F(n,d);
const B='<span class="box"></span>';
const chips=l=>l.map(x=>`<span class="chip">${f(x)}</span>`).join(' ');
const TR=' <span class="tr">TR</span>';

function N(q,v,unit='',dist=[],o={}){const t={q,chk:{t:'num',v},unit,distV:dist,...o};t.ah=t.money?fm(v)+' €':f(v,o.d??3)+(unit?' '+unit:'');return t}
function Fr(q,n,d,red=false,dist=[]){const g=gcd(n,d);n/=g;d/=g;return {q,chk:{t:'frac',n,d,red},ah:FH(n,d),unit:'',distH:dist.map(([a,b])=>FH(a,b)),frac:true}}
function Tx(q,vals,ah,distH=[]){return {q,chk:{t:'text',v:vals},ah,unit:'',distH}}

/* ---------- Bilder ---------- */
function rectSVG(a,b,u,la,lb){const s=130/Math.max(a,b),W=Math.max(40,a*s),H=Math.max(28,b*s);
 return `<svg class="fig" viewBox="0 0 ${W+70} ${H+36}" width="${Math.min(220,W+70)}"><rect x="58" y="6" width="${W}" height="${H}" fill="#fff4d6" stroke="#b5651d" stroke-width="2.5"/><text x="${58+W/2}" y="${H+26}" text-anchor="middle">${la??f(a)+' '+u}</text><text x="52" y="${10+H/2}" text-anchor="end">${lb??f(b)+' '+u}</text></svg>`}
function LSVG(W,H,w,h){const s=140/Math.max(W,H),X=58,Y=22,p=[[0,0],[W-w,0],[W-w,h],[W,h],[W,H],[0,H]].map(([x,y])=>`${X+x*s},${Y+y*s}`).join(' ');
 return `<svg class="fig" viewBox="0 0 ${W*s+120} ${H*s+50}" width="240"><polygon points="${p}" fill="#e6f7ec" stroke="#2e7d4f" stroke-width="2.5"/><text x="${X+W*s/2}" y="${Y+H*s+20}" text-anchor="middle">${W} cm</text><text x="${X-6}" y="${Y+H*s/2}" text-anchor="end">${H} cm</text><text x="${X+(W-w)*s/2}" y="${Y-6}" text-anchor="middle">${W-w} cm</text><text x="${X+W*s+6}" y="${Y+h*s+(H-h)*s/2}">${H-h} cm</text></svg>`}
const boxSVG=`<svg class="fig" viewBox="0 0 160 122" width="150"><polygon points="20,40 110,40 110,105 20,105" fill="#fde2e4" stroke="#a23b52" stroke-width="2"/><polygon points="20,40 50,15 140,15 110,40" fill="#fbcbd2" stroke="#a23b52" stroke-width="2"/><polygon points="110,40 140,15 140,80 110,105" fill="#f7b3be" stroke="#a23b52" stroke-width="2"/><text x="65" y="119" text-anchor="middle">a</text><text x="130" y="102">b</text><text x="6" y="76">c</text></svg>`;
function triSVG(la,lb,lc,iso){const cx=iso?110:80;return `<svg class="fig" viewBox="0 0 220 132" width="200"><polygon points="20,112 200,112 ${cx},16" fill="#e8f3ff" stroke="#1d4e89" stroke-width="2.5"/><text x="34" y="106">${la}</text><text x="${iso?150:156}" y="106">${lb}</text><text x="${cx}" y="50" text-anchor="middle">${lc}</text><text x="6" y="128">A</text><text x="204" y="128">B</text><text x="${cx+8}" y="14">C</text></svg>`}
function triHSVG(g,h){return `<svg class="fig" viewBox="0 0 220 132" width="200"><polygon points="20,108 200,108 80,16" fill="#e8f3ff" stroke="#1d4e89" stroke-width="2.5"/><line x1="80" y1="16" x2="80" y2="108" stroke="#d64545" stroke-width="2" stroke-dasharray="5 4"/><text x="110" y="126" text-anchor="middle">g = ${g} cm</text><text x="86" y="70" fill="#d64545">h = ${h} cm</text></svg>`}
const dots=(c,n)=>`<span class="dot" style="background:${c}"></span>`.repeat(n);

/* ---------- Themen ---------- */
const T={
nat:{name:'Natürliche Zahlen',sym:'123',col:'#3b6fd8',heft:'01',
 ex:`<b>Punkt vor Strich:</b> 4 + 3 · 5 &nbsp;→&nbsp; zuerst 3 · 5 = 15 &nbsp;→&nbsp; dann 4 + 15 = <b>19</b>`,
 gen(l,bk){const t=P(l==1?['add','sub','mul']:l==2?['mul','div','round']:['pvs','klam','smul']);
  if(t=='add'){const a=R(120,680),b=R(45,290),s=a+b;return bk?N(`${B} + ${b} = ${s}`,a,'',[a+10,a-10]):N(`${a} + ${b} =`,s,'',[s+10,s-10,s+100])}
  if(t=='sub'){const b=R(45,290),a=b+R(60,500);return bk?N(`${a} − ${B} = ${a-b}`,b,'',[2*a-b]):N(`${a} − ${b} =`,a-b,'',[a-b+10,a-b-10,a+b])}
  if(t=='mul'){if(l==1){const a=R(3,9),b=R(4,12);return bk?N(`${a} · ${B} = ${a*b}`,b):N(`${a} · ${b} =`,a*b,'',[a*b+a,a*b-a,a+b])}
   const a=R(12,49),b=R(3,9);return bk?N(`${B} · ${b} = ${a*b}`,a):N(`${a} · ${b} =`,a*b,'',[a*b+10,a*b-b,a*b+b])}
  if(t=='div'){const b=R(3,9),a=R(12,60);return bk?N(`${a*b} : ${B} = ${a}`,b):N(`${a*b} : ${b} =`,a,'',[a+1,a-1,a+10])}
  if(t=='round'){const z=P([10,100,1000]),n=R(1234,9876),r=Math.round(n/z)*z;return N(`Runde ${n} auf ${{10:'Zehner',100:'Hunderter',1000:'Tausender'}[z]}.`,r,'',[Math.floor(n/z)*z,Math.ceil(n/z)*z,r+z].filter(x=>x!==r))}
  if(t=='pvs'){const a=R(3,20),b=R(2,9),c=R(2,9);return bk?N(`${a} + ${B} · ${c} = ${a+b*c}`,b):N(`${a} + ${b} · ${c} =`,a+b*c,'',[(a+b)*c,a*b+c])}
  if(t=='klam'){const c=R(2,9),b=R(2,9),a=b+R(2,12);return N(`(${a} − ${b}) · ${c} =`,(a-b)*c,'',[a-b*c,(a-b)*c+c])}
  const a=R(112,489),b=R(12,38);return bk?N(`${B} · ${b} = ${a*b}`,a):N(`${a} · ${b} = <small>(schriftlich)</small>`,a*b,'',[a*b+a,a*b-b*10,a*(b%10)+a*10])}},
gro:{name:'Größen umrechnen',sym:'m',col:'#0f8b8d',heft:'04',
 ex:`1 m = 100 cm. &nbsp; <b>große → kleine Einheit: mal</b> &nbsp; 2,5 m = 2,5 · 100 = 250 cm<br><b>kleine → große Einheit: geteilt</b> &nbsp; 350 cm = 350 : 100 = 3,5 m`,
 gen(l,bk){const U=[['m','cm',100],['kg','g',1000],['h','min',60],['€','ct',100],['km','m',1000],['cm','mm',10],['t','kg',1000]],U2=U.filter(u=>u[2]!=60);
  if(l==1){const [a,b,k]=P(U),x=R(2,9);return bk?N(`${B} ${a} = ${x*k} ${b}`,x,a,[x*10,x*k]):N(`${x} ${a} = ${B} ${b}`,x*k,b,[x*10,x*k*10,x*k/10])}
  if(l==2){const t=P(['dec','back','time']);
   if(t=='dec'){const [a,b,k]=P(U2),x=R(11,99)/10;return N(`${f(x)} ${a} = ${B} ${b}`,rd(x*k),b,[rd(x*k/10),rd(x*k*10)])}
   if(t=='back'){const [a,b,k]=P(U2),x=R(11,99)*k/10;return N(`${f(x)} ${b} = ${B} ${a}`,rd(x/k),a,[rd(x/k*10),rd(x/k/10)])}
   const h=R(1,4),m=P([10,15,20,30,40,45,50]);return bk?N(`${B} h ${m} min = ${h*60+m} min`,h,'h'):N(`${h} h ${m} min = ${B} min`,h*60+m,'min',[h*100+m,h*60+m+60,h+m])}
  const t=P(['km','pak','film']);
  if(t=='km'){const [a,b,k]=P([['km','m',1000],['kg','g',1000],['t','kg',1000]]),x=R(105,995)/100;return N(`${f(x)} ${a} = ${B} ${b}`,rd(x*k),b,[rd(x*100),rd(x*10000)])}
  if(t=='pak'){const w=R(11,29)/10,n=R(3,8);return N(`Ein Paket wiegt ${f(w)} kg. Wie viel <b>Gramm</b> wiegen ${n} Pakete zusammen?`,rd(w*n*1000),'g',[rd(w*n),rd(w*n*100)])}
  const H=R(14,19),M=P([0,15,30,45]),D=P([85,95,105,110,125,135]),e=H*60+M+D,eh=Math.floor(e/60),em=e%60,z=n=>String(n).padStart(2,'0');
  const wrong=H*60+M+Math.floor(D/100)*60+D%100;
  return Tx(`🎬 Ein Film beginnt um ${H}:${z(M)} Uhr und dauert ${D} min. Wann ist er zu Ende? <small>(z. B. 20:15)</small>`,[`${eh}:${z(em)}`],`${eh}:${z(em)} Uhr`,[`${Math.floor(wrong/60)}:${z(wrong%60)} Uhr`,`${eh}:${z((em+10)%60)} Uhr`,`${eh+1}:${z(em)} Uhr`,`${eh}:${z((em+50)%60)} Uhr`].filter(x=>x!==`${eh}:${z(em)} Uhr`))}},
bru:{name:'Brüche',sym:'½',col:'#d9480f',heft:'05 / 07',
 ex:`<b>Kürzen:</b> Zähler und Nenner durch dieselbe Zahl: ${F(12,18)} = ${F(2,3)} (durch 6)<br><b>Addieren:</b> erst gleicher Nenner: ${F(1,2)} + ${F(1,3)} = ${F(3,6)} + ${F(2,6)} = ${F(5,6)}`,
 gen(l,bk){
  if(l==1){if(Math.random()<.5){const d=P([2,3,4,5,10]),x=d*R(2,10);return N(`${F(1,d)} von ${x} =`,x/d,'',[x*d,x-d,x/d+1])}
   const d=R(3,6),n=R(1,d-1),k=R(2,5);return bk?N(`${F(n,d)} = ${F(n*k,B)}`,d*k,'',[d+k,d*k+1]):N(`${F(n,d)} = ${F(B,d*k)}`,n*k,'',[n+k,n*k+1,d*k])}
  if(l==2){const t=P(['kurz','add','von']);
   if(t=='kurz'){let n,d;do{d=R(3,9);n=R(1,d-1)}while(gcd(n,d)>1);const k=R(2,6);return Fr(`Kürze vollständig: ${F(n*k,d*k)} =`,n,d,true,[[n+1,d],[n,d+1],[n*k,d]])}
   if(t=='add'){const d=R(5,12),a=R(1,d-2),b=R(1,d-1-a);return Fr(`${F(a,d)} + ${F(b,d)} =`,a+b,d,false,[[a+b,2*d],[a*b,d],[a+b+1,d]])}
   const d=P([3,4,5,8,10]),n=R(2,d-1),x=d*R(2,12);return N(`${F(n,d)} von ${x} =`,x/d*n,'',[x/d,x*n,x/d+n])}
  const t=P(['addu','subu','mal']),D=[2,3,4,5,6,8,10];
  if(t=='mal'){const d=P(D),n=R(1,d-1),k=R(2,9);return Fr(`${F(n,d)} · ${k} =`,n*k,d,false,[[n*k,d*k],[n,d*k],[n+k,d]])}
  let d1,d2;do{d1=P(D);d2=P(D)}while(d1==d2);let n1=R(1,d1-1),n2=R(1,d2-1);
  if(n1*d2==n2*d1)return this.gen(l,bk);
  if(t=='subu'&&n1*d2<n2*d1){[n1,n2]=[n2,n1];[d1,d2]=[d2,d1]}
  const s=t=='addu'?1:-1,op=s>0?'+':'−';
  return Fr(`${F(n1,d1)} ${op} ${F(n2,d2)} =`,n1*d2+s*n2*d1,d1*d2,false,[[s>0?n1+n2:Math.abs(n1-n2),s>0?d1+d2:Math.abs(d1-d2)||1],[n1*d2+s*n2*d1+1,d1*d2],[s>0?n1+n2:n1,d1*d2]])}},
dez:{name:'Dezimalzahlen',sym:'0,5',col:'#7048e8',heft:'08',
 ex:`<b>Komma unter Komma!</b> 3,45 + 2,8 → 3,45 + 2,80 = 6,25<br><b>Mal:</b> ohne Komma rechnen, Kommastellen zählen: 0,4 · 6 → 4 · 6 = 24 → <b>2,4</b>`,
 gen(l,bk){
  if(l==1){let a=R(11,89)/10,b=R(11,89)/10;if(Math.random()<.5)return bk?N(`${B} + ${f(b)} = ${f(rd(a+b))}`,a):N(`${f(a)} + ${f(b)} =`,rd(a+b),'',[rd(a+b+1),rd(a+b-0.1)]);
   if(a<b)[a,b]=[b,a];if(a==b)a=rd(a+1);return bk?N(`${f(a)} − ${B} = ${f(rd(a-b))}`,b):N(`${f(a)} − ${f(b)} =`,rd(a-b),'',[rd(a+b),rd(a-b+1)])}
  if(l==2){const t=P(['add','mul','div','bz','zehn']);
   if(t=='add'){const a=R(101,899)/100,b=R(11,89)/10;return N(`${f(a)} + ${f(b)} =`,rd(a+b),'',[rd(a+b/10),rd(a+b+0.1)])}
   if(t=='mul'){const a=R(11,49)/10,k=R(2,9);return bk?N(`${f(a)} · ${B} = ${f(rd(a*k))}`,k):N(`${f(a)} · ${k} =`,rd(a*k),'',[rd(a*k/10),rd(a*k*10)])}
   if(t=='div'){const k=R(2,9),q=R(11,99)/10,a=rd(q*k);return N(`${f(a)} : ${k} =`,q,'',[rd(q*10),rd(q/10)])}
   if(t=='bz'){const [n,d]=P([[1,2],[1,4],[3,4],[1,5],[2,5],[1,10],[3,10],[7,10]]);return N(`${F(n,d)} als Dezimalzahl =`,n/d,'',[Number(n+'.'+d),d/10])}
   const x=R(101,999)/100,k=P([10,100,1000]),m=Math.random()<.65||k==1000;return N(`${f(x)} ${m?'·':':'} ${k} =`,m?rd(x*k):rd(x/k,5),'',m?[rd(x*k/10),rd(x*k*10)]:[rd(x/k*10,5),rd(x*k)],{d:5})}
  const t=P(['mul2','rund','db','sub']);
  if(t=='mul2'){const a=R(11,49)/10,b=R(11,29)/10;return N(`${f(a)} · ${f(b)} =`,rd(a*b,2),'',[rd(a*b*10,2),rd(a*b/10,3)])}
  if(t=='rund'){const m=R(1001,9999);return N(`Runde ${f(m/1000)} auf Zehntel.`,Math.round(m/100)/10,'',[Math.floor(m/100)/10,Math.ceil(m/100)/10,Math.round(m/10)/100])}
  if(t=='db'){const [x,n,d]=P([[0.25,1,4],[0.75,3,4],[0.2,1,5],[0.4,2,5],[0.6,3,5],[0.8,4,5],[0.5,1,2],[0.125,1,8],[0.05,1,20]]);return Fr(`${f(x)} als Bruch (vollständig gekürzt) =`,n,d,true,[[Math.round(x*100),100],[1,Math.round(x*100)],[d,n]])}
  const a=R(500,999)/100,b=R(11,49)/10;return N(`${f(a)} − ${f(b)} =`,rd(a-b),'',[rd(a-b/10),rd(a+b)])}},
tei:{name:'Teiler & Vielfache',sym:'ggT',col:'#2b8a3e',heft:'06',
 ex:`<b>ggT(12; 18):</b> Teiler von 12: 1, 2, 3, 4, <u>6</u>, 12 · Teiler von 18: 1, 2, 3, <u>6</u>, 9, 18 → <b>6</b><br><b>kgV(4; 6):</b> 4, 8, <u>12</u> … · 6, <u>12</u> … → <b>12</b>`,
 gen(l,bk){const cp=(lo,hi)=>{let a,b;do{a=R(lo,hi);b=R(lo,hi)}while(a==b||gcd(a,b)>1);return [a,b]};
  if(l==1){if(Math.random()<.6){const dv=P([2,3,5,10]),yes=Math.random()<.5;let n=R(100,999);if(yes)n-=n%dv;else while(n%dv==0)n++;if(n<100)n+=dv;const a=yes?'ja':'nein';return Tx(`Ist ${n} durch ${dv} teilbar? <small>(ja / nein)</small>`,[a],a,[yes?'nein':'ja'])}
   const k=R(3,9),z=R(3,12);return N(`Das ${k}. Vielfache von ${z} ist`,k*z,'',[k*z+z,k*z-z,k+z])}
  if(l==2){if(Math.random()<.5){const g=R(2,9),[a,b]=cp(2,7);return N(`ggT(${g*a}; ${g*b}) =`,g,'',[g*a*b,1,g*a])}
   let a,b;do{a=R(2,12);b=R(2,12)}while(a==b||lcm(a,b)>72);return N(`kgV(${a}; ${b}) =`,lcm(a,b),'',[a*b,gcd(a,b),lcm(a,b)*2])}
  const t=P(['ggt','prim','bus']);
  if(t=='ggt'){const g=R(4,15),[a,b]=cp(2,9);return N(`ggT(${g*a}; ${g*b}) =`,g,'',[g*a*b,g*2,Math.min(a,b)])}
  if(t=='prim'){const n=R(20,99);let p=n>1;for(let i=2;i*i<=n;i++)if(n%i==0)p=false;const a=p?'ja':'nein';return Tx(`Ist ${n} eine Primzahl? <small>(ja / nein)</small>`,[a],a,[p?'nein':'ja'])}
  let a,b;do{a=P([6,8,10,12,15,20]);b=P([6,8,10,12,15,20])}while(a==b);return N(`🚌 Bus A fährt alle ${a} min, Bus B alle ${b} min. Um 8:00 Uhr fahren beide gleichzeitig ab. Nach wie vielen Minuten wieder?`,lcm(a,b),'min',[a*b,gcd(a,b),a+b])}},
fla:{name:'Flächen & Körper',sym:'▭',col:'#b5651d',heft:'02 / 09',
 ex:`<b>Rechteck:</b> A = a · b &nbsp;·&nbsp; u = 2 · a + 2 · b<br>a = 5 cm, b = 3 cm → A = 15 cm², u = 16 cm &nbsp;·&nbsp; <b>Quader:</b> V = a · b · c`,
 gen(l,bk){
  if(l==1){let a=R(3,12),b=R(2,10);if(a==b)a++;
   if(bk)return N(`${rectSVG(a,b,'cm',null,'b = ?')}A = ${a*b} cm². Wie lang ist b?`,b,'cm',[a*b-a,a*b/2]);
   return Math.random()<.5?N(`${rectSVG(a,b,'cm')}Berechne den Flächeninhalt A.`,a*b,'cm²',[2*(a+b),a+b]):N(`${rectSVG(a,b,'cm')}Berechne den Umfang u.`,2*(a+b),'cm',[a*b,a+b])}
  if(l==2){const t=bk?'ub':P(['quad','quader','ub']);
   if(t=='quad'){const s=R(3,15);return N(`${rectSVG(s,s,'cm')}Quadrat. Berechne A.`,s*s,'cm²',[4*s,2*s])}
   if(t=='quader'){const a=R(2,10),b=R(2,8),c=R(2,8);return N(`${boxSVG}a = ${a} cm, b = ${b} cm, c = ${c} cm. Berechne V.`,a*b*c,'cm³',[a+b+c,2*(a*b+b*c+a*c)])}
   let a=R(3,12),b=R(2,10);if(a==b)a++;const u=2*(a+b);return N(`Rechteck: u = ${u} cm, a = ${a} cm. Wie lang ist b?`,b,'cm',[u-a,u/2,u-2*a])}
  const t=P(['L','liter','dec']);
  if(t=='L'){const W=R(8,14),H=R(6,12),w=R(2,W-4),h=R(2,H-3);return N(`${LSVG(W,H,w,h)}Berechne den Flächeninhalt der Figur.`,W*H-w*h,'cm²',[W*H,W*H+w*h,2*(W+H)])}
  if(t=='liter'){const a=P([40,50,60,80]),b=P([25,30,40]),c=P([30,40,50]);return N(`🐟 Ein Aquarium ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viel Liter passen hinein?${TR}`,a*b*c/1000,'l',[a*b*c/100,a*b*c],{tr:1})}
  const a=R(21,89)/10,b=R(2,9);return N(`Ein Zimmer ist ${f(a)} m lang und ${b} m breit. Wie groß ist die Bodenfläche?`,rd(a*b),'m²',[rd(2*(a+b)),rd(a+b)])}},
rat:{name:'Negative Zahlen',sym:'±',col:'#1971c2',heft:'11',
 ex:`<b>Zahlenstrahl:</b> −3 + 5 → von −3 fünf Schritte nach rechts → <b>2</b><br><b>Minus · Minus = Plus:</b> (−4) · (−3) = 12 &nbsp;·&nbsp; (−4) · 3 = −12`,
 gen(l,bk){
  if(l==1){if(Math.random()<.5){const a=R(-9,-1),b=R(2,12);return bk?N(`${B} + ${b} = ${f(a+b)}`,a,'',[-a,a+2*b]):N(`${f(a)} + ${b} =`,a+b,'',[-(a+b),a-b,b-a+1])}
   const t0=R(-8,-1),d=R(3,12);return N(`🌡️ Morgens: ${f(t0)} °C. Bis mittags wird es ${d} Grad wärmer. Wie warm ist es mittags?`,t0+d,'°C',[t0-d,-(t0+d),d-t0])}
  if(l==2){const t=P(['sub','negsub','mul','addneg']),a=R(1,9),b=R(1,9);
   if(t=='sub'){const c=a+b;return bk?N(`${a} − ${B} = ${f(a-c)}`,c,'',[c-2*a]):N(`${a} − ${c} =`,a-c,'',[c-a,a+c])}
   if(t=='negsub')return N(`${f(-a)} − ${b} =`,-a-b,'',[b-a,a+b,-a+b+1]);
   if(t=='mul')return N(`(${f(-a-1)}) · ${b+1} =`,-(a+1)*(b+1),'',[(a+1)*(b+1),-(a+b+2)]);
   return N(`${f(-a)} + (${f(-b)}) =`,-a-b,'',[a+b,b-a+1])}
  const t=P(['mm','div','dec','konto']),a=R(2,9),b=R(2,9);
  if(t=='mm')return N(`(${f(-a)}) · (${f(-b)}) =`,a*b,'',[-a*b,a+b]);
  if(t=='div')return bk?N(`(${f(-a*b)}) : ${B} = ${f(-a)}`,b,'',[-b]):N(`(${f(-a*b)}) : ${b} =`,-a,'',[a,-a*b+b]);
  if(t=='dec'){const x=R(11,49)/10,y=R(11,79)/10;return N(`${f(-x)} + ${f(y)} =`,rd(y-x),'',[rd(x+y),rd(x-y),-rd(x+y)])}
  const k=-R(2,15)*10,e=R(3,20)*10;return N(`💳 Kontostand: ${f(k)} €. Es werden ${e} € eingezahlt. Neuer Kontostand?`,k+e,'€',[k-e,-(k+e),e])}},
dre:{name:'Dreisatz',sym:'⇄',col:'#c2255c',heft:'12',
 ex:`3 Hefte → 6 € &nbsp; <b>| : 3</b> &nbsp;→&nbsp; 1 Heft → 2 € &nbsp; <b>| · 5</b> &nbsp;→&nbsp; 5 Hefte → <b>10 €</b><br><b>Antiproportional</b> (mehr Arbeiter → weniger Tage): erst <b>mal</b>, dann <b>geteilt</b>`,
 gen(l,bk){
  if(l==1){const it=P(['Hefte','Brötchen','Stifte','Kugeln Eis']),p=R(1,5),n1=R(2,5),n2=R(6,10);
   return bk?N(`Für ${n1*p} € bekommt man ${n1} ${it}. Wie viele ${it} bekommt man für ${n2*p} €?`,n2,'',[n2*p,n1+n2]):N(`${n1} ${it} kosten ${n1*p} €. Wie viel kosten ${n2} ${it}?`,n2*p,'€',[n1*p+n2,n2*p+p,n2*n1])}
  if(l==2){if(Math.random()<.5){const p=P([0.5,1.5,2.5,0.8,1.2,3.5]);let n1=R(2,6),n2=R(3,12);if(n1==n2)n2++;return N(`🍎 ${n1} kg Äpfel kosten ${fm(n1*p)} €. Wie viel kosten ${n2} kg?`,rd(n2*p,2),'€',[rd(n1*p+n2-n1,2),rd(n2*p+p,2),rd(n2/p,2)],{money:1})}
   const c=P([5,6,7,8]),d1=P([200,300,400]),d2=P([150,250,350,500,600]);return N(`🚗 Ein Auto verbraucht auf ${d1} km ${c*d1/100} l Benzin. Wie viel auf ${d2} km?`,c*d2/100,'l',[c*d2/10,c*d1/100+d2/100])}
  let w1,w2,d1,d2;do{w1=R(2,6);w2=R(2,9);d2=R(2,12)}while(w1==w2||(w2*d2)%w1);d1=w2*d2/w1;
  const [q,u]=P([[`👷 ${w1} Arbeiter brauchen ${d1} Tage für eine Baustelle. Wie viele Tage brauchen ${w2} Arbeiter?`,'Tage'],[`Mit ${w1} Pumpen ist ein Becken in ${d1} Stunden leer. Wie lange dauert es mit ${w2} Pumpen?`,'h'],[`🐴 Das Futter reicht für ${w1} Pferde ${d1} Tage. Wie lange reicht es für ${w2} Pferde?`,'Tage']]);
  return N(q,d2,u,[rd(d1/w1*w2,1),d1+w1-w2])}},
pro:{name:'Prozentrechnung',sym:'%',col:'#e8590c',heft:'13',
 ex:`<b>Prozentwert:</b> W = G · p : 100 &nbsp;·&nbsp; 20 % von 80 € = 80 · 20 : 100 = <b>16 €</b><br><b>Tipp:</b> 10 % = durch 10 &nbsp;·&nbsp; 50 % = die Hälfte &nbsp;·&nbsp; 25 % = ein Viertel`,
 gen(l,bk){
  if(l==1){if(Math.random()<.6){const p=P([10,50,25,100,20]),G={10:R(2,30)*10,50:R(2,40)*2,25:R(2,25)*4,100:R(10,200),20:R(2,20)*5}[p];return bk?N(`${p} % von ${B} € = ${G*p/100} €`,G,'€',[G*p/100*p]):N(`${p} % von ${G} € =`,G*p/100,'€',[rd(G/p,2),G*p/10,G-p])}
   const [n,d,p]=P([[1,2,50],[1,4,25],[3,4,75],[1,10,10],[1,5,20],[2,5,40]]);return N(`${F(n,d)} = ${B} %`,p,'%',[d*10,n*10+d,100-p])}
  if(l==2){const t=bk?'gw':P(['pw','ps','gw']);
   if(t=='pw'){const p=R(1,19)*5,G=R(2,20)*20;return N(`${p} % von ${G} € =`,G*p/100,'€',[rd(G/p,2),G*p/10,G-p])}
   if(t=='ps'){const G=P([20,25,40,50,80,200]);let p;do{p=R(1,19)*5}while((G*p)%100);const W=G*p/100;return N(`${W} € von ${G} € sind ${B} %`,p,'%',[rd(W/G,2),W,100-p])}
   const p=P([10,20,25,50]),G=R(2,20)*20,W=G*p/100;return N(`${p} % sind ${W} €. 100 % sind ${B} €`,G,'€',[W*p,W+p,rd(W*p/100,2)])}
  const t=P(['gw','rab','mwst','zins']);
  if(t=='gw'){const p=P([15,30,40,60,75]),G=R(2,20)*20,W=G*p/100;return N(`🚲 ${p} % einer Radtour sind ${W} km geschafft. Wie lang ist die ganze Tour?`,G,'km',[rd(W*p/100,2),W+100-p,W*2])}
  if(t=='rab'){const pr=R(4,30)*10,p=P([10,15,20,25,30]);return N(`🏷️ Eine Jacke kostet ${pr} €. Im Sale gibt es ${p} % Rabatt. Wie viel kostet sie jetzt?`,rd(pr*(1-p/100),2),'€',[rd(pr*p/100,2),pr-p,rd(pr*(1+p/100),2)],{money:1})}
  if(t=='mwst'){const n=R(10,90)*10;return N(`Ein Fahrrad kostet ohne MwSt. ${n} €. Dazu kommen 19 % MwSt. Preis mit MwSt.?${TR}`,rd(n*1.19,2),'€',[rd(n*0.19,2),n+19,rd(n*1.9,2)],{money:1,tr:1})}
  const K=R(2,20)*100,p=P([1,2,3,4,5]);return N(`💰 Du legst ${K} € ein Jahr lang an. Zinssatz: ${p} %. Wie viel Zinsen bekommst du?`,K*p/100,'€',[K+K*p/100,K*p/10,K/p])}},
dat:{name:'Daten & Zufall',sym:'⚄',col:'#5c940d',heft:'10 / 15',
 ex:`<b>Mittelwert:</b> alle addieren, durch Anzahl teilen: (4 + 6 + 8) : 3 = 6<br><b>Median:</b> sortieren, mittlerer Wert &nbsp;·&nbsp; <b>Spannweite:</b> größter − kleinster Wert &nbsp;·&nbsp; <b>Wahrscheinlichkeit:</b> ${F('günstige','alle')}`,
 gen(l,bk){const sum=a=>a.reduce((s,x)=>s+x,0);
  if(l==1){if(Math.random()<.5){const L=Array.from({length:5},()=>R(2,30)),mx=Math.max(...L),mn=Math.min(...L);return N(`${chips(L)}<br>Spannweite =`,mx-mn,'',[mx,mn,mx+mn])}
   const m=R(10,15),o=[R(-3,3),R(-3,3),R(-3,3)];o.push(-sum(o));const L=o.map(x=>m+x);return bk?N(`Mittelwert von 4 Zahlen ist ${m}. Drei Zahlen sind ${L[0]}, ${L[1]}, ${L[2]}. Die vierte ist`,L[3],'',[m,4*m]):N(`${chips(L)}<br>Mittelwert =`,m,'',[sum(L),m+1,m-1])}
  if(l==2){const t=P(['mw5','med','wurf']);
   if(t=='mw5'){const L=Array.from({length:5},()=>R(1,20));return N(`🎯 Punkte: ${chips(L)}<br>Mittelwert =`,sum(L)/5,'',[sum(L),Math.round(sum(L)/5)+1])}
   if(t=='med'){const n=P([5,7]),L=Array.from({length:n},()=>R(1,30)),s=[...L].sort((a,b)=>a-b);return N(`${chips(L)}<br>Median =`,s[(n-1)/2],'',[L[(n-1)/2],Math.round(sum(L)/n)])}
   const [tx,n]=P([['eine 6',1],['eine gerade Zahl',3],['eine Zahl größer als 4',2],['eine 1 oder 2',2],['eine ungerade Zahl',3]]);return Fr(`🎲 Du würfelst einmal. Wahrscheinlichkeit für ${tx}?`,n,6,false,[[1,n+1],[6,n],[n,12]])}
  const t=P(['med6','urne','mw']);
  if(t=='med6'){const L=Array.from({length:6},()=>R(1,40)),s=[...L].sort((a,b)=>a-b);return N(`${chips(L)}<br>Median =`,(s[2]+s[3])/2,'',[s[2],s[3],L[2]])}
  if(t=='urne'){const r=R(1,8),b=R(1,8),g=R(0,5),n=r+b+g;return Fr(`${dots('#e03131',r)}${dots('#1c7ed6',b)}${dots('#2f9e44',g)}<br>Im Beutel: ${r} rote, ${b} blaue, ${g} grüne Kugeln. Du ziehst eine. P(rot) =`,r,n,false,[[r,b+g||1],[1,n],[r,n+1]])}
  const m=R(8,20);let L;do{L=[R(m-6,m+6),R(m-6,m+6),R(m-6,m+6)]}while(4*m-sum(L)<0);return N(`Der Mittelwert von 4 Zahlen ist ${m}. Drei davon sind ${L.join(', ')}. Wie heißt die vierte?`,4*m-sum(L),'',[m,4*m,sum(L)-3*m])}},
dri:{name:'Dreiecke',sym:'△',col:'#1d4e89',heft:'14',
 ex:`<b>Winkelsumme:</b> α + β + γ = 180° &nbsp;·&nbsp; α = 50°, β = 70° → γ = 180° − 50° − 70° = <b>60°</b><br><b>Fläche:</b> A = g · h : 2`,
 gen(l,bk){
  if(l==1){const a=R(30,80),b=R(30,150-a),g=180-a-b;return bk?N(`${triSVG('α = ?',b+'°',g+'°')}Berechne α.`,a,'°',[180-b,360-b-g]):N(`${triSVG(a+'°',b+'°','γ = ?')}Berechne γ.`,g,'°',[180-a,360-a-b,a+b])}
  if(l==2){if(Math.random()<.5){const w=R(30,80);return N(`${triSVG(w+'°',w+'°','?',1)}Gleichschenklig: Basiswinkel je ${w}°. Spitzenwinkel?`,180-2*w,'°',[180-w,90-w])}
   let g,h;do{g=R(3,14);h=R(2,12)}while((g*h)%2);return N(`${triHSVG(g,h)}Berechne den Flächeninhalt A.`,g*h/2,'cm²',[g*h,g+h])}
  const t=P(['sp','hb','rw']);
  if(t=='sp'){const s=R(10,70)*2;return N(`${triSVG('?','?',s+'°',1)}Gleichschenklig: Spitzenwinkel ${s}°. Wie groß ist ein Basiswinkel?`,(180-s)/2,'°',[180-s,s/2])}
  if(t=='hb'){let g,h;do{g=R(4,12);h=R(3,10)}while((g*h)%2);const A=g*h/2;return N(`Ein Dreieck hat A = ${A} cm² und g = ${g} cm. Wie lang ist die Höhe h?`,h,'cm',[rd(A/g,2),2*A])}
  const b=R(20,70);return N(`${triSVG('90°',b+'°','γ = ?')}Rechtwinkliges Dreieck. Berechne γ.`,90-b,'°',[180-b,90+b])}}
};
/* ---------- Neue Themen Kl. 8–9 ---------- */
const sg=n=>n<0?` − ${f(-n)}`:n>0?` + ${f(n)}`:'';
function tStr(a,b,v){let s='';if(a)s=(a==-1?'−':a==1?'':f(a))+v;if(b)s+=s?(b<0?' − ':' + ')+f(Math.abs(b)):f(b);return s||'0'}
function Tm(q,a,b,v,d){const ah=tStr(a,b,v);return {q,chk:{t:'term',a,b,v},ah,unit:'',distH:[...new Set(d.map(([x,y])=>tStr(x,y,v)))].filter(h=>h!==ah)}}
function parseTerm(s,v){s=String(s).toLowerCase().replace(/[−–]/g,'-').replace(/[\s·*]/g,'').replace(/,/g,'.');if(!s)return null;
 const re=/([+-]?)(\d*\.?\d*)([a-z]?)/y;let pos=0,a=0,b=0,nx=0,nc=0;
 while(pos<s.length){re.lastIndex=pos;const m=re.exec(s);if(!m||!m[0])return null;const sgn=m[1]=='-'?-1:1;
  if(!m[2]&&!m[3])return null;if(m[3]){if(m[3]!==v)return null;a+=sgn*(m[2]===''?1:parseFloat(m[2]));nx++}else{b+=sgn*parseFloat(m[2]);nc++}pos=re.lastIndex}
 return {a,b,nx,nc}}
function checkTerm(c,inp){const p=parseTerm(inp,c.v);if(!p)return 'form';const eq=Math.abs(p.a-c.a)<1e-9&&Math.abs(p.b-c.b)<1e-9;if(!eq)return 'no';return (p.nx>1||p.nc>1)?'unred':'ok'}
const fn=(m,n)=>'y = '+tStr(m,n,'x');
function rtSVG(la,lb,lc){return `<svg class="fig" viewBox="-28 0 248 140" width="210"><polygon points="30,120 190,120 30,20" fill="#e6fcf5" stroke="#087f5b" stroke-width="2.5"/><rect x="30" y="106" width="14" height="14" fill="none" stroke="#087f5b" stroke-width="2"/><text x="110" y="136" text-anchor="middle">${la}</text><text x="24" y="74" text-anchor="end">${lb}</text><text x="118" y="62">${lc}</text></svg>`}
Object.assign(T,{
ter:{name:'Terme',sym:'3x',col:'#0c8599',heft:'Modul 8.2',grp:'89',
 ex:`<b>Termwert:</b> 2x + 5 für x = 3 → 2 · 3 + 5 = <b>11</b><br><b>Zusammenfassen:</b> nur Gleichartiges: 3x + 5x − 2x = <b>6x</b> · 4a + 3 + 2a = <b>6a + 3</b><br><b>Klammer auflösen:</b> 3(x + 4) = 3 · x + 3 · 4 = <b>3x + 12</b>`,
 gen(l,bk){const v=P(['x','x','a','y']);
  if(l==1){if(Math.random()<.5){const a=R(2,9),b=R(1,15),x=R(2,6);return bk?N(`Für welches x gilt ${a}x + ${b} = ${a*x+b}?`,x,'',[x+1,a*x,x+b]):N(`Berechne ${a}x + ${b} für x = ${x}.`,a*x+b,'',[a+x+b,a*(x+b),a*x])}
   const a=R(2,7),c=R(2,7);return Tm(`Fasse zusammen: ${a}${v} + ${c}${v} =`,a+c,0,v,[[a*c,0],[a+c+1,0],[a+c-1,0],[a+c+2,0]])}
  if(l==2){const t=P(['zus','zus2','wert']);
   if(t=='wert'){const a=R(2,6),b=R(1,9),x=-R(1,5);return N(`Berechne ${a}x − ${b} für x = ${f(x)}.`,a*x-b,'',[-a*x-b,a*x+b,a+x-b])}
   if(t=='zus'){const a=R(4,9),c=R(1,a-1),d=R(2,6);return Tm(`Fasse zusammen: ${a}${v} − ${c}${v} + ${d}${v} =`,a-c+d,0,v,[[a+c+d,0],[a-c-d,0],[a-c+d+1,0]])}
   const a=R(2,8),b=R(3,9),c=R(2,7),d=R(1,b-1);return Tm(`Fasse zusammen: ${a}${v} + ${b} + ${c}${v} − ${d} =`,a+c,b-d,v,[[a+c+b-d,0],[a+c,b+d],[a+b,c-d],[a+c,d-b]])}
  const t=P(['kl1','kl2','kl3']);
  if(t=='kl1'){const k=R(2,9),b=R(1,9);return Tm(`Löse die Klammer auf: ${k}(${v} + ${b}) =`,k,k*b,v,[[k,b],[1,k*b],[k+1,k*b]])}
  if(t=='kl2'){const k=R(2,6),b=R(1,9);return Tm(`Löse die Klammer auf: −${k}(${v} − ${b}) =`,-k,k*b,v,[[-k,-k*b],[-k,-b],[k,k*b]])}
  const k=R(2,5),b=R(1,6),c=R(2,6);return Tm(`Vereinfache: ${k}(${v} + ${b}) + ${c}${v} =`,k+c,k*b,v,[[k+c,b],[1+c,k*b],[k*c,k*b],[k+c+1,k*b],[k+c,k*b+c]])}},
gle:{name:'Gleichungen',sym:'x=',col:'#5f3dc4',heft:'Modul 8.2',grp:'89',
 ex:`<b>Ziel:</b> x steht allein.<br>2x + 5 = 17 &nbsp;<b>| − 5</b> → 2x = 12 &nbsp;<b>| : 2</b> → <b>x = 6</b><br><b>Probe:</b> 2 · 6 + 5 = 17 ✓`,
 gen(l,bk){const s=l==3?R(-6,12):R(1,12);
  if(l==1){const t=P(['add','sub','mul']),a=R(2,20);
   if(t=='add')return N(`x + ${a} = ${s+a} &nbsp;→ x =`,s,'',[s+2*a,s+a+1]);
   if(t=='sub')return N(`x − ${a} = ${s} &nbsp;→ x =`,s+a,'',[Math.abs(s-a),s]);
   const k=R(2,9);return N(`${k}x = ${k*s} &nbsp;→ x =`,s,'',[k*s-k,k*s*k,s+k])}
  if(l==2){const k=R(2,9),b=R(1,20);return Math.random()<.5?N(`${k}x + ${b} = ${k*s+b} &nbsp;→ x =`,s,'',[s+1,k*s,rd((k*s+2*b)/k,2)]):N(`${k}x − ${b} = ${k*s-b} &nbsp;→ x =`,s,'',[s-1,k*s,rd((k*s-2*b)/k,2)])}
  if(Math.random()<.5){const a=R(3,9),c=R(1,a-1),b=R(-10,10),d=(a-c)*s+b;return N(`${a}x${sg(b)} = ${c}x${sg(d)} &nbsp;→ x =`,s,'',[-s,s+1,rd((d-b)/(a+c),2)])}
  const k=R(2,6),b=R(1,8);return N(`${k}(x + ${b}) = ${f(k*(s+b))} &nbsp;→ x =`,s,'',[s+b,rd(k*(s+b)/k,2)+b,s-1])}},
zin:{name:'Zinsrechnung',sym:'Z',col:'#e67700',heft:'Modul 8.3',grp:'89',
 ex:`<b>Zinsen für 1 Jahr:</b> Z = K · p : 100 &nbsp;· 800 € zu 3 % → 800 · 3 : 100 = <b>24 €</b><br><b>Für Monate:</b> Z = K · p : 100 · m : 12 &nbsp;· K = Kapital, p = Zinssatz`,
 gen(l,bk){
  if(l==1){const K=R(2,20)*100,p=P([1,2,3,4,5]);return bk?N(`💰 ${K} € liegen 1 Jahr lang zu ${p} % auf dem Konto. Wie viel Geld ist es am Ende?`,K+K*p/100,'€',[K*p/100,K+p,K+K*p/10],{money:1}):N(`💰 ${K} € werden 1 Jahr lang zu ${p} % angelegt. Wie viel Zinsen gibt es?`,K*p/100,'€',[K*p/10,K+K*p/100,K/p],{money:1})}
  if(l==2){const K=R(2,20)*100,p=R(1,6),Z=K*p/100;return Math.random()<.5?N(`Für ${K} € gibt es nach 1 Jahr ${Z} € Zinsen. Wie hoch ist der Zinssatz?`,p,'%',[Z/10,rd(K/Z,2),p*10]):N(`Bei ${p} % Zinsen gibt es nach 1 Jahr ${Z} € Zinsen. Wie groß ist das Kapital?`,K,'€',[Z*p,rd(Z*p/100,2),K/10])}
  const K=R(6,48)*100,p=P([1.5,2,2.5,3,4,6]),m=P([3,4,6,8,9]),Z=rd(K*p/100*m/12,2);
  return N(`${P(['🏦 Sparbuch','💳 Kredit'])}: ${K} € zu ${f(p)} % für ${m} Monate. Wie viel Zinsen?${TR}`,Z,'€',[rd(K*p/100,2),rd(K*p/100*m,2),rd(K*p/100/m,2)],{money:1,tr:1})}},
lin:{name:'Lineare Funktionen',sym:'y=',col:'#1864ab',heft:'Modul 8.4',grp:'89',
 ex:`<b>y = m · x + n</b> &nbsp;(m = Steigung, n = y-Achsenabschnitt)<br>y = 2x − 3 für x = 4 → y = 2 · 4 − 3 = <b>5</b><br><b>Steigung</b> aus P(1|2) und Q(3|8): m = (8 − 2) : (3 − 1) = <b>3</b>`,
 gen(l,bk){
  if(l==1){const m=R(1,5),n=R(-6,8),x=R(0,6);if(Math.random()<.3)return N(`Wie groß ist n bei ${fn(m,n)}?`,n,'',[-n,m,n+m]);return bk?N(`${fn(m,n)}. Für welches x ist y = ${f(m*x+n)}?`,x,'',[m*x+n,x+1,m*x]):N(`${fn(m,n)}. Berechne y für x = ${x}.`,m*x+n,'',[m*x-n,m+x+n,m*(x+n)])}
  if(l==2){if(Math.random()<.3){const m=P([-3,-2,-1,2,3,4,5]),n=R(-6,8);return N(`Wie groß ist die Steigung m bei ${fn(m,n)}?`,m,'',[-m,n,m+n])}
   let m;do{m=R(-4,5)}while(!m);const x1=R(-2,3),dx=R(1,4),y1=R(-5,5);return N(`Steigung m der Geraden durch P(${f(x1)}|${f(y1)}) und Q(${f(x1+dx)}|${f(y1+m*dx)})?`,m,'',[dx,m*dx,-m])}
  const t=P(['probe','null','xaus']),m=P([-3,-2,2,3,4]),n=R(-8,8);
  if(t=='probe'){const x=R(-3,5),yes=Math.random()<.5,y=m*x+n+(yes?0:P([-2,-1,1,2])),a=yes?'ja':'nein';return Tx(`Liegt der Punkt P(${f(x)}|${f(y)}) auf der Geraden ${fn(m,n)}? <small>(ja / nein)</small>`,[a],a,[yes?'nein':'ja'])}
  if(t=='null'){const x0=R(-4,6),mm=P([1,2,3,4]);return N(`Wo schneidet ${fn(mm,-mm*x0)} die x-Achse? &nbsp;x =`,x0,'',[-x0,-mm*x0,mm*x0])}
  const x=R(-4,6);return N(`${fn(m,n)}. Für welches x ist y = ${f(m*x+n)}?`,x,'',[-x,m*x+n,x+1])}},
pri:{name:'Flächen & Prismen',sym:'▱',col:'#a61e4d',heft:'Modul 8.1 / 8.5',grp:'89',
 ex:`<b>Parallelogramm:</b> A = g · h &nbsp;· <b>Trapez:</b> A = (a + c) : 2 · h<br><b>Prisma:</b> V = G · h (Grundfläche mal Körperhöhe)<br><b>Quader-Oberfläche:</b> O = 2 · (a·b + a·c + b·c)`,
 gen(l,bk){
  if(l==1){if(Math.random()<.5){const g=R(3,14),h=R(2,10);return bk?N(`Parallelogramm: A = ${g*h} cm², g = ${g} cm. Wie groß ist h?`,h,'cm',[g*h-g,rd(g*h/2,1)]):N(`Parallelogramm: g = ${g} cm, h = ${h} cm. A = ?`,g*h,'cm²',[2*(g+h),g*h/2])}
   let a,c;do{a=R(4,14);c=R(2,a-1)}while((a+c)%2);const h=R(2,9);return N(`Trapez: a = ${a} cm, c = ${c} cm, h = ${h} cm. A = ?`,(a+c)/2*h,'cm²',[(a+c)*h,a*c,(a+c+h)])}
  if(l==2){if(Math.random()<.5){let g,hd;do{g=R(3,10);hd=R(2,8)}while((g*hd)%2);const k=R(3,12);return N(`Dreiecksprisma: Grunddreieck g = ${g} cm, h = ${hd} cm; Körperhöhe ${k} cm. V = ?`,g*hd/2*k,'cm³',[g*hd*k,g+hd+k,g*hd/2+k])}
   const a=R(2,9),b=R(2,8),c=R(2,7);return N(`${boxSVG}Quader: a = ${a} cm, b = ${b} cm, c = ${c} cm. Oberfläche O = ?`,2*(a*b+a*c+b*c),'cm²',[a*b*c,a*b+a*c+b*c,4*(a+b+c)])}
  if(Math.random()<.5){const L=P([8,10,12,15,20]),B=P([4,5,6,8]),T0=P([1.5,2,2.5]);return N(`🏊 Ein Becken ist ${L} m lang, ${B} m breit und ${f(T0)} m tief. Wie viel m³ Wasser passen hinein?`,rd(L*B*T0),'m³',[rd(L*B*T0*1000),L+B+T0,rd(2*(L*B+L*T0+B*T0))])}
  let a,c;do{a=R(4,10);c=R(2,a-1)}while((a+c)%2);const h=R(2,5),k=R(5,20);return N(`Ein Graben hat einen Trapez-Querschnitt: a = ${a} dm, c = ${c} dm, h = ${h} dm; Länge ${k} dm. V = ? (in dm³ = Liter)`,(a+c)/2*h*k,'l',[(a+c)*h*k,a*c*h*k/2,(a+c)/2*h])}},
zuo:{name:'Zuordnungen',sym:'↗',col:'#2b8a3e',heft:'Modul 7.2',grp:'89',
 ex:`<b>Proportional:</b> doppelt so viel → doppelt so viel (Äpfel und Preis)<br><b>Antiproportional:</b> doppelt so viel → halb so viel (Arbeiter und Dauer)<br><b>Tabelle:</b> erst auf 1 rechnen, dann malnehmen bzw. teilen.`,
 gen(l,bk){
  if(l==1){if(Math.random()<.5){const pr=['Anzahl Brötchen → Preis','Liter Benzin → Kosten','Arbeitsstunden → Lohn','Gewicht Äpfel → Preis','Fahrzeit bei gleichem Tempo → Strecke'],an=['Anzahl Arbeiter → Dauer der Arbeit','Geschwindigkeit → Fahrzeit','Anzahl Personen → Stück Pizza pro Person','Anzahl Pumpen → Zeit zum Leeren','Anzahl Kinder → Gewinn pro Kind'];
    const p=Math.random()<.5,a=p?'proportional':'antiproportional';return Tx(`Ist die Zuordnung „${P(p?pr:an)}“ proportional oder antiproportional?`,[a],a,[p?'antiproportional':'proportional'])}
   const k=R(2,9),x1=R(2,5),x2=R(6,10);return N(`Proportional: ${x1} → ${k*x1} &nbsp;·&nbsp; ${x2} → ${B}`,k*x2,'',[k*x1+x2,x2*x1,k*x2+k])}
  if(l==2){let x1,x2,y2;do{x1=R(2,6);x2=R(2,12);y2=R(2,20)}while(x1==x2||(x2*y2)%x1);const y1=x2*y2/x1;return N(`Antiproportional: ${x1} → ${y1} &nbsp;·&nbsp; ${x2} → ${B}`,y2,'',[rd(y1/x1*x2,2),y1+x1-x2,y1*x2])}
  const anti=Math.random()<.5;let x=[R(2,4)];x.push(x[0]*2,x[0]*4);const k=anti?x[0]*4*R(2,4):R(2,9);const y=x.map(v=>anti?k/v:k*v);
  return N(`Erkenne den Typ und ergänze: ${x.map((v,i)=>i<2?`${v} → ${f(y[i])}`:`${v} → ${B}`).join(' &nbsp;·&nbsp; ')}`,y[2],'',[anti?y[1]*2:y[1]/2,y[1]+(y[1]-y[0]),y[0]])}},
pyt:{name:'Satz des Pythagoras',sym:'a²',col:'#087f5b',heft:'Modul 9.1',grp:'89',
 ex:`<b>a² + b² = c²</b> &nbsp;(c ist die längste Seite, gegenüber dem rechten Winkel)<br>a = 3, b = 4 → c² = 9 + 16 = 25 → <b>c = 5</b><br><b>Kathete:</b> a² = c² − b²`,
 gen(l,bk){const TT=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20]];
  if(l==1){const k=P([1,1,2,3]),[a,b,c]=P(TT.slice(0,2)).map(x=>x*k);return N(`${rtSVG(a+' cm',b+' cm','c = ?')}Wie lang ist die Hypotenuse c?`,c,'cm',[a+b,a*a+b*b,c+1])}
  if(l==2){const [a,b,c]=P(TT);return Math.random()<.5?N(`${rtSVG('a = ?',b+' cm',c+' cm')}Wie lang ist die Kathete a?`,a,'cm',[c-b,c*c+b*b,a+1]):N(`${rtSVG(a+' cm',b+' cm','c = ?')}Wie lang ist die Hypotenuse c?`,c,'cm',[a+b,a*a+b*b,c-1])}
  if(Math.random()<.5){const a=R(2,9),b=R(2,9),c=rd(Math.sqrt(a*a+b*b),1);if(Number.isInteger(Math.sqrt(a*a+b*b)))return this.gen(l,bk);return N(`${rtSVG(a+' cm',b+' cm','c = ?')}Berechne c auf eine Nachkommastelle gerundet.${TR}`,c,'cm',[a+b,a*a+b*b,rd(c+0.1,1)],{tr:1})}
  const [L,w,h]=P([[5,1.4,4.8],[2.5,0.7,2.4],[13,5,12],[10,6,8],[5,3,4]]);return N(`🪜 Eine ${f(L)} m lange Leiter steht ${f(w)} m von der Wand entfernt. Wie hoch reicht sie an der Wand?${TR}`,h,'m',[rd(L-w,2),rd(L+w,2),rd(Math.sqrt(L*L+w*w),1)],{tr:1})}},
kre:{name:'Kreis, Zylinder & Maßstab',sym:'π',col:'#862e9c',heft:'Modul 9.2 / 9.4',grp:'89',
 ex:`<b>Kreis:</b> u = 2 · π · r &nbsp;· A = π · r² &nbsp;(π ≈ 3,14)<br><b>Zylinder:</b> V = π · r² · h<br><b>Maßstab 1 : 100:</b> 1 cm auf dem Plan = 100 cm = 1 m in echt`,
 gen(l,bk){
  if(l==1){const t=P(['ms','ms2','dr']);
   if(t=='dr'){const r=R(2,15);return bk?N(`Ein Kreis hat den Radius r = ${r} cm. Wie groß ist der Durchmesser d?`,2*r,'cm',[r/2,r*r]):N(`Ein Kreis hat den Durchmesser d = ${2*r} cm. Wie groß ist der Radius r?`,r,'cm',[4*r,2*r])}
   if(t=='ms'){const c=R(2,15);return N(`🗺️ Plan im Maßstab 1 : 100. Eine Wand ist auf dem Plan ${c} cm lang. Wie lang ist sie in echt?`,c,'m',[c*100,c/10,c*10])}
   const c=R(2,9);return N(`Modellauto im Maßstab 1 : 10 ist ${c*2} cm lang. Wie lang ist das echte Teil?`,c*20,'cm',[c*2,c*200,c*2+10])}
  if(l==2){const r=R(2,10);if(Math.random()<.3){const c=R(2,12);return N(`🗺️ Karte im Maßstab 1 : 25 000. Auf der Karte sind es ${c} cm. Wie viele km sind es in echt?`,rd(c*0.25,2),'km',[c*25,rd(c*2.5,2),rd(c*0.025,3)])}
   return Math.random()<.5?N(`Kreis mit r = ${r} cm. Berechne den Umfang u (π ≈ 3,14).${TR}`,rd(2*3.14*r,2),'cm',[rd(3.14*r*r,2),rd(3.14*r,2),rd(2*r*3,2)],{tr:1}):N(`Kreis mit r = ${r} cm. Berechne den Flächeninhalt A (π ≈ 3,14).${TR}`,rd(3.14*r*r,2),'cm²',[rd(2*3.14*r,2),rd(3.14*2*r,2),rd(r*r,2)],{tr:1})}
  const r=R(2,8),h=R(5,20);if(Math.random()<.5)return N(`🥫 Zylinder: r = ${r} cm, h = ${h} cm. Berechne das Volumen V (π ≈ 3,14).${TR}`,rd(3.14*r*r*h,2),'cm³',[rd(2*3.14*r*h,2),rd(3.14*r*h,2),rd(3.14*r*r,2)],{tr:1});
  const d=R(4,20);return N(`Kreis mit Durchmesser d = ${d} cm. Berechne A (π ≈ 3,14).${TR}`,rd(3.14*(d/2)**2,2),'cm²',[rd(3.14*d*d,2),rd(3.14*d,2),rd(2*3.14*d,2)],{tr:1})}}
});
return {R,P,gcd,lcm,rd,f,fm,sh,F,FH,B,TR,T,checkTerm};
})();
