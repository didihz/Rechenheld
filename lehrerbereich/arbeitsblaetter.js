/* Arbeitsblatt-Generator: 19 Aufgabenarten, drei Stufen, Lösungsblatt.
   Jede Seite ist ein SVG in Millimetern (210 × 297), daraus entstehen Vorschau, Druck, PDF und Bild.
   Neue Aufgabenart: Eintrag in ARTEN. neu(r,s) liefert eine Aufgabe, r = Zufall, s = Stufe 0/1/2.
   Aufgabe: z = Zeilen aus Bausteinen (Text, {b:[Zähler,Nenner]}, {g:Lösung} = Lücke) oder bild(x,y,w,h,loesung).
   f und l (Frage, Lösung als Text) dienen zum Nachrechnen und gegen Doppelte. */
(function(){
'use strict';
const FARBEN={blau:['Blau','#1a5fa8','#15803d','#fff'],elfenbein:['Elfenbein','#92600a','#0f766e','#fffaf0'],salbei:['Salbei','#3f6b4f','#7a5c1e','#f5f9f3'],rose:['Rosé','#a83a5b','#5b4a9c','#fff6f8'],sw:['Schwarz-weiß','#222','#777','#fff']};
const STUFEN=['leicht','mittel','schwer'];
const TINTE='#1e293b',SCHRIFT='Arial, Helvetica, sans-serif';
let C=FARBEN.blau;

/* ---------- Zufall: gleiche Blattnummer ergibt dasselbe Blatt ---------- */
function zufall(text){let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);
 const n=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const r=(a,b)=>a+Math.floor(n()*(b-a+1));r.aus=a=>a[r(0,a.length-1)];return r}

/* ---------- Zahlen ---------- */
const ggt=(a,b)=>b?ggt(b,a%b):a;
const komma=(ganz,stellen)=>{let s=String(ganz).padStart(stellen+1,'0');return stellen?s.slice(0,-stellen)+','+s.slice(-stellen):s};
const kurz=x=>String(Math.round(x*1e4)/1e4).replace('.',',');
const tsd=n=>n>9999?String(n).replace(/(\d)(?=(\d{3})+$)/g,'$1\u00a0'):String(n);
const euro=c=>c%100?komma(c,2)+' €':c/100+' €';
const uhr=m=>Math.floor(m/60)%24+':'+String(m%60).padStart(2,'0');
const roem=n=>{let s='';for(const[w,z]of[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=w){s+=z;n-=w}return s};

/* ---------- Zeichnen ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ctx=document.createElement('canvas').getContext('2d');
const breite=(t,g,fett)=>{ctx.font=(fett?'bold ':'')+'100px '+SCHRIFT;return ctx.measureText(t).width*g/100};
const text=(t,x,y,g,o={})=>`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-size="${g}" fill="${o.f||TINTE}" text-anchor="${o.a||'start'}"${o.b?' font-weight="bold"':''}>${esc(t).replace(/ /g,'\u00a0')}</text>`;
const linie=(x1,y1,x2,y2,d=.35,f=TINTE)=>`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${f}" stroke-width="${d}" stroke-linecap="round"/>`;
const rechteck=(x,y,w,h,fuell='none',rand=TINTE,d=.35)=>`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="${fuell}" stroke="${rand}" stroke-width="${d}"/>`;
const pfad=(p,zu,f=TINTE,d=.7,fuell='none')=>`<path d="M${p.map(q=>q.map(v=>v.toFixed(2)).join(' ')).join('L')}${zu?'Z':''}" fill="${fuell}" stroke="${f}" stroke-width="${d}" stroke-linejoin="round" stroke-linecap="round"/>`;
function karo(x,y,sp,ze,k=5,f='#c3cedb'){let s='';for(let i=0;i<=sp;i++)s+=linie(x+i*k,y,x+i*k,y+ze*k,.18,f);for(let i=0;i<=ze;i++)s+=linie(x,y+i*k,x+sp*k,y+i*k,.18,f);return s}

/* Bausteine einer Zeile: messen, dann mittig setzen */
function mass(t,g,loes){
 if(typeof t==='string')return breite(t,g);
 if(t.b)return Math.max(...t.b.map(q=>mass(typeof q==='number'?String(q):q,g*.9,loes)))+g*.3;
 if(t.g!==undefined)return Math.max((t.w||2.2)*g,(Array.isArray(t.g)?t.g.reduce((s,q)=>s+mass(q,g,loes),0):breite(t.g,g,1))+g*.3);
 return 0}
function setze(t,x,y,g,loes,farbe){
 const w=mass(t,g,loes);
 if(typeof t==='string')return text(t,x,y,g,{f:farbe});
 if(t.b){const m=y-g*.36,teil=(q,yy)=>{q=typeof q==='number'?String(q):q;if(q.g!==undefined&&!loes)return rechteck(x+w/2-g*.65,yy-g*.84,g*1.3,g,'#fff','#64748b',.3);return setze(q,x+(w-mass(q,g*.9,loes))/2,yy,g*.9,loes,farbe)};
  return linie(x,m,x+w,m,.35,farbe||TINTE)+teil(t.b[0],m-g*.28)+teil(t.b[1],m+g*.92)}
 if(loes){if(Array.isArray(t.g)){let ww=t.g.reduce((s,q)=>s+mass(q,g,1),0),xx=x+(w-ww)/2,s='';for(const q of t.g){s+=setze(q,xx,y,g,1,C[1]);xx+=mass(q,g,1)}return s}
  return text(t.g,x+w/2,y,g,{a:'middle',b:1,f:C[1]})}
 return Array.isArray(t.g)?linie(x,y-g*.36,x+w,y-g*.36,.35):linie(x,y+g*.16,x+w,y+g*.16,.3,'#64748b')}
function zeile(tok,cx,y,g,loes,maxB){
 let w=tok.reduce((s,t)=>s+mass(t,g,loes),0);if(maxB&&w>maxB){g*=maxB/w;w=maxB}
 let x=cx-w/2,s='';for(const t of tok){s+=setze(t,x,y,g,loes);x+=mass(t,g,loes)}return s}

/* ---------- Bilder ---------- */
const AUF={'+':(a,b)=>a+b,'−':(a,b)=>a-b};
const unter=(a,op,b)=>({f:`${a} ${op} ${b}`,l:String(AUF[op](a,b)),bild(x,y,w,h,loes){
 const k=5.5,n=4,x0=x+(w-n*k)/2,y0=y+(h-4*k)/2+1;let s=karo(x0,y0,n,4,k);
 const reihe=(z,yy,o)=>[...z].reverse().map((c,i)=>text(c,x0+(n-i-.5)*k,yy,4.6,{a:'middle',...o})).join('');
 s+=reihe(String(a),y0+k*.8)+reihe(String(b),y0+k*1.8)+text(op,x0-k*.55,y0+k*1.8,4.6,{a:'middle'})+linie(x0-k*.9,y0+k*3,x0+n*k,y0+k*3,.5);
 return s+(loes?reihe(this.l,y0+k*3.8,{f:C[1],b:1}):'')}});
const neben=(f,l,tok)=>({f,l,z:[tok||[f+' = ',{g:l}]]});
/* Rechnung mit Karofeld für den schriftlichen Rechenweg */
const mitKaro=(f,l)=>({f,l,bild(x,y,w,h,loes){const sp=10,ze=Math.floor((h-15)/5);
 return zeile([f+' = ',{g:l,w:2.4}],x+w/2,y+8,4.6,loes,w-10)+karo(x+(w-sp*5)/2,y+11.5,sp,ze)}});
function bruchbild(z,n,kreis){return{f:`${z}/${n} ${kreis?'Kreis':'Streifen'}`,l:`${z}/${n}`,bild(x,y,w,h,loes){
 const cx=x+w/2,cy=y+h/2-7;let s='';
 if(kreis){const R=14,p=i=>{const a=i/n*2*Math.PI-Math.PI/2;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]};
  for(let i=0;i<n;i++){const[a,b]=[p(i),p(i+1)];s+=`<path d="M${cx} ${cy}L${a[0].toFixed(2)} ${a[1].toFixed(2)}A${R} ${R} 0 ${n<2?1:0} 1 ${b[0].toFixed(2)} ${b[1].toFixed(2)}Z" fill="${i<z?C[1]:'#fff'}" stroke="${i<z?'#fff':TINTE}" stroke-width=".35"/>`}
  s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${TINTE}" stroke-width=".5"/>`}
 else{const B=44,k=B/n;for(let i=0;i<n;i++)s+=rechteck(cx-B/2+i*k,cy-8,k,16,i<z?C[2]:'#fff')}
 return s+zeile([{g:[{b:[z,n]}],w:1.6}],cx,y+h-7,5,loes)}}}
function uhrbild(m){return{f:'Uhr '+uhr(m),l:uhr(m)+' Uhr',bild(x,y,w,h,loes){
 const cx=x+w/2,cy=y+h/2-5,R=18,p=(a,r)=>[cx+r*Math.sin(a),cy-r*Math.cos(a)];
 let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${TINTE}" stroke-width=".7"/>`;
 for(let i=0;i<60;i++){const a=i*Math.PI/30;s+=linie(...p(a,R-.6),...p(a,R-(i%5?1.6:2.6)),i%5?.2:.5)}
 for(let i=1;i<=12;i++){const[a,b]=p(i*Math.PI/6,R-5);s+=text(String(i),a,b+1.3,3.6,{a:'middle'})}
 s+=linie(cx,cy,...p(m/720*2*Math.PI,8.2),1.5)+linie(cx,cy,...p(m%60/30*Math.PI,13.6),.8,C[1])+`<circle cx="${cx}" cy="${cy}" r="1" fill="${TINTE}"/>`;
 return s+zeile([{g:uhr(m),w:3.4},' Uhr'],cx,y+h-4,4.6,loes)}}}
function flaeche(a,b,c,d){/* Rechteck a × b, oben rechts fehlt c × d */
 const u=2*(a+b),A=a*b-c*d;return{f:`${a}x${b}-${c}x${d}`,l:`u=${u} A=${A}`,bild(x,y,w,h,loes){
 const k=Math.min(6,72/a,(h-20)/b),x0=x+(w-a*k)/2,y0=y+3+(h-20-b*k)/2;
 const e=[[0,0],[a-c,0],...(c?[[a-c,d],[a,d]]:[]),[a,b],[0,b]].map(q=>[x0+q[0]*k,y0+q[1]*k]);let s=pfad(e,1,'none',0,'#fff');
 for(let i=1;i<a;i++)s+=linie(x0+i*k,y0+(i>a-c?d:i===a-c?d:0)*k,x0+i*k,y0+b*k,.18,'#94a3b8');
 for(let i=1;i<b;i++)s+=linie(x0,y0+i*k,x0+(i<=d?a-c:a)*k,y0+i*k,.18,'#94a3b8');
 return s+pfad(e,1)+zeile(['u = ',{g:String(u)},' cm    A = ',{g:String(A)},' cm²'],x+w/2,y+h-6,4.6,loes)}}}
function zehner(n,felder,rest){const l=rest?felder*10-n:n;return{f:`${n} in ${felder} Feldern${rest?' Rest':''}`,l:String(l),bild(x,y,w,h,loes){
 const k=felder>1?8:10,x0=x+10,H=felder*2*k+(felder-1)*2;let yy=y+(h-H)/2,s='';
 for(let f=0;f<felder;f++,yy+=2*k+2)for(let i=0;i<10;i++){const X=x0+i%5*k,Y=yy+(i>4?k:0),voll=f*10+i<n;
  s+=rechteck(X,Y,k,k,'#fff')+(voll?`<circle cx="${X+k/2}" cy="${Y+k/2}" r="${k*.34}" fill="${f?C[2]:C[1]}"/>`:'')}
 const X=x0+5*k+6;s+=rechteck(X,y+h/2-6,15,12,'#fff','#64748b');
 return s+(loes?text(this.l,X+7.5,y+h/2+2.3,6.5,{a:'middle',b:1,f:C[1]}):'')}}}
function spiegel(r,s){const n=[3,5,8][s],H=20,ys=new Set([1,H-1]);while(ys.size<n+2)ys.add(r(2,H-2));
 let letzt=0;const p=[...ys].sort((a,b)=>a-b).map((y,i)=>{let d=0;if(i&&i<n+1)do d=r(1,7);while(d===letzt);letzt=d;return[d,y]});
 return{f:JSON.stringify(p),l:'gespiegelt',bild(x,y,w,h,loes){const k=10,x0=x+(w-16*k)/2,y0=y+6,m=x0+8*k;
 return karo(x0,y0,16,H,k)+linie(m,y0-3,m,y0+H*k+3,.9,C[1])+pfad(p.map(q=>[m-q[0]*k,y0+q[1]*k]),0,TINTE,.9)+(loes?pfad(p.map(q=>[m+q[0]*k,y0+q[1]*k]),0,C[1],.9):'')}}}
const BILDER=[{Haus:'1,5 5,9 6,8 6,9 7,9 7,7 9,5 8,5 8,1 2,1 2,5',Pfeil:'1,4 1,6 6,6 6,8 9,5 6,2 6,4',Krone:'1,2 1,8 3,5 5,9 7,5 9,8 9,2',Segelboot:'1,3 4,3 4,9 8,4 5,4 5,3 9,3 7,1 3,1'},
 {Tanne:'4,0 4,2 1,2 4,5 2,5 4,7 3,7 5,10 7,7 6,7 8,5 6,5 9,2 6,2 6,0',Fisch:'1,5 3,7 5,8 7,6 9,8 9,2 7,4 5,2 3,3',Stern:'5,10 6,7 9,7 7,5 8,1 5,3 2,1 3,5 1,7 4,7',Rakete:'5,10 7,7 7,4 9,1 6,2 5,0 4,2 1,1 3,4 3,7'},
 {Katzenkopf:'-4,5 -2,3 2,3 4,5 4,-1 2,-4 -2,-4 -4,-1',Herz:'0,3 2,5 4,5 5,3 4,0 0,-5 -4,0 -5,3 -4,5 -2,5',Schmetterling:'0,2 3,5 5,4 4,1 2,0 4,-2 3,-5 0,-2 -3,-5 -4,-2 -2,0 -4,1 -5,4 -3,5',Blitz:'1,5 -3,-1 0,-1 -2,-5 4,1 1,1 3,5'}];
function koordinaten(r,s,nr){const namen=Object.keys(BILDER[s]),name=namen[(nr-1)%namen.length];
 const p=BILDER[s][name].split(' ').map(q=>q.split(',').map(Number)),v=s===2?-5:0,mi=q=>String(q).replace('-','−');
 return{f:name,l:name,p,bild(x,y,w,h,loes){const k=15,x0=x+(w-150)/2,y0=y+4,X=a=>x0+(a-v)*k,Y=a=>y0+(10+v-a)*k;let g=karo(x0,y0,10,10,k);
 g+=linie(X(v)-2,Y(0),X(v+10)+4,Y(0),.6)+linie(X(0),Y(v)+2,X(0),Y(v+10)-4,.6)+text('x',X(v+10)+5,Y(0)+1,4)+text('y',X(0)+2,Y(v+10)-2.5,4);
 for(let i=v;i<=v+10;i++){if(i||!v){g+=text(mi(i),X(i)+(i||v?0:-3),Y(0)+5,3.8,{a:'middle'});if(i)g+=text(mi(i),X(0)-2,Y(i)+1.4,3.8,{a:'end'})}}
 if(loes)g+=pfad(p.map(q=>[X(q[0]),Y(q[1])]),1,C[1],1)+p.map(q=>`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="1.1" fill="${C[1]}"/>`).join('');
 const je=5;p.forEach((q,i)=>{g+=text(`${String.fromCharCode(65+i)} (${mi(q[0])} | ${mi(q[1])})`,x+6+i%je*(w-6)/je,y0+168+Math.floor(i/je)*9,4.6)});
 return g+zeile(['Das Bild zeigt: ',{g:name,w:9}],x+w/2,y0+168+Math.ceil(p.length/je)*9+4,4.6,loes)}}}

/* ---------- Aufgabenarten ---------- */
const STELLEN=['Einer','Zehner','Hunderter','Tausender','Zehntausender'];
const PROZ=[[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[9,10]],
 [[3,20],[7,20],[9,20],[11,20],[17,20],[4,25],[6,25],[11,25],[21,25],[1,50],[7,50],[19,50],[33,50],[1,20],[3,4],[2,5]],
 [[1,8],[3,8],[5,8],[7,8],[3,40],[7,40],[11,40],[27,40],[33,40],[5,4],[7,5],[9,8],[13,10],[31,20],[7,4]]];
const ARTEN=[
{id:'addition',gr:'Rechnen',name:'Plus',titel:'Addieren',r:[[3,10],[4,6],[4,6]],neu:(r,s)=>{const a=s?r(11,s>1?999:99):r(1,10),b=s?r(s>1?100:11,s>1?999:99):r(1,10);return s?unter(a,'+',b):neben(`${a} + ${b}`,String(a+b))}},
{id:'subtraktion',gr:'Rechnen',name:'Minus',titel:'Subtrahieren',r:[[3,10],[4,6],[4,6]],neu:(r,s)=>{const a=s?r(s>1?150:30,s>1?999:99):r(3,20),b=s?r(11,a-1):r(1,a-1);return s?unter(a,'−',b):neben(`${a} − ${b}`,String(a-b))}},
{id:'multiplikation',gr:'Rechnen',name:'Mal (1×1)',titel:'Multiplizieren',r:[[3,10],[3,6],[3,5]],neu:(r,s)=>{const a=s?r(12,99):r(2,10),b=s>1?r(11,99):r(2,s?9:10),f=`${a} · ${b}`;return s?mitKaro(f,String(a*b)):neben(f,String(a*b))}},
{id:'division',gr:'Rechnen',name:'Geteilt',titel:'Dividieren',r:[[3,10],[3,4],[3,4]],neu:(r,s)=>{const t=r(2,s?9:10),q=s?r(s>1?112:21,s>1?999:199):r(2,10),rest=s>1?r(0,t-1):0,f=`${t*q+rest} : ${t}`,l=q+(rest?' R '+rest:'');return s?mitKaro(f,l):neben(f,l)}},
{id:'vorrang',gr:'Rechnen',name:'Punkt vor Strich',titel:'Punkt vor Strich',hinweis:['Erst mal und geteilt, dann plus und minus','Klammer zuerst, dann Punkt vor Strich','Klammer, Potenz, Punkt, Strich'],r:[[2,8],[2,8],[2,8]],neu:(r,s)=>{
 const a=r(2,9),b=r(2,9),c=r(2,9),d=r(2,9),k=r(2,5);
 const[f,l]=r.aus([[[`${a} + ${b} · ${c}`,a+b*c],[`${a} · ${b} + ${c}`,a*b+c],[`${a*b} : ${b} + ${c}`,a+c],[`${b*c+a} − ${b} · ${c}`,a]],
  [[`(${a} + ${b}) · ${c}`,(a+b)*c],[`(${a+b} − ${b}) · ${c} + ${d}`,a*c+d],[`${a} · (${b} + ${c}) − ${a}`,a*(b+c)-a],[`${a*c+d} − ${a} · ${c}`,d],[`${a} · ${b} + ${c} · ${d}`,a*b+c*d]],
  [[`${k}² + ${a} · ${b}`,k*k+a*b],[`(${a} + ${k})² − ${b}`,(a+k)*(a+k)-b],[`${a}² + (${b*c} : ${c}) · ${d}`,a*a+b*d],[`${a} · (${b+c} − ${c})² + ${d}`,a*b*b+d],[`(${k}² − ${1}) · ${c} + ${d}`,(k*k-1)*c+d]]][s]);return neben(f,String(l))}},
{id:'luecke',gr:'Rechnen',name:'Fehlende Zahl',titel:'Welche Zahl fehlt?',r:[[3,9],[3,9],[3,9]],neu:(r,s)=>{
 const op=r.aus([['+','−'],['+','−','·',':'],['+','−','·',':']][s]),g=[10,50,500][s];let a,b,c;
 if(op==='+'||op==='−'){a=r(s>1?50:1,g);b=r(s>1?50:1,g);if(op==='−')a+=b;c=op==='+'?a+b:a-b}else{a=r(2,s>1?20:10);b=r(2,s>1?12:10);if(op===':')a*=b;c=op==='·'?a*b:a/b}
 const vorn=r(0,1),v=String(vorn?a:b);return{f:`${vorn?'x':a} ${op} ${vorn?b:'x'} = ${c}`,l:v,z:[vorn?[{g:v,w:1.9},` ${op} ${b} = ${c}`]:[`${a} ${op} `,{g:v,w:1.9},` = ${c}`]]}}},
{id:'bruchbild',gr:'Brüche',name:'Bruch ablesen',titel:'Welcher Bruch ist gefärbt?',r:[[3,4],[3,4],[3,4]],neu:(r,s)=>{const n=r(s?3:2,[4,8,12][s]);return bruchbild(r(1,n-1),n,r(0,1))}},
{id:'erweitern',gr:'Brüche',name:'Gleiche Brüche',titel:'Gleichwertige Brüche',hinweis:['Ergänze die fehlende Zahl'],r:[[3,6],[3,6],[3,6]],neu:(r,s)=>{
 let n=r(2,[6,10,12][s]),z=r(1,n-1);const g=ggt(z,n);z/=g;n/=g;const k=r(2,[4,8,12][s]);let A=[z,n],B=[z*k,n*k];if(s&&r(0,1))[A,B]=[B,A];
 const i=r(0,1),l=String(B[i]),q=B.slice();q[i]={g:l,w:1.7};const ff=B.slice();ff[i]='x';return{f:`${A.join('/')} = ${ff.join('/')}`,l,g:6,z:[[{b:A},' = ',{b:q}]]}}},
{id:'prozent',gr:'Brüche',name:'Bruch, Komma, Prozent',titel:'Bruch, Dezimalzahl, Prozent',hinweis:['Wandle um'],r:[[3,7],[3,7],[3,7]],neu:(r,s)=>{
 const[z,n]=r.aus(PROZ[s]),d=kurz(z/n),p=kurz(z/n*100),t=r(0,3);
 return[{f:`${d} = x %`,l:p,z:[[d+' = ',{g:p,w:2},' %']]},{f:`${z}/${n} = x`,l:d,z:[[{b:[z,n]},' = ',{g:d}]]},{f:`${p} % = x/x`,l:`${z}/${n}`,z:[[p+' % = ',{g:[{b:[z,n]}],w:1.5}]]},{f:`${p} % = x`,l:d,z:[[p+' % = ',{g:d}]]}][t]}},
{id:'stellenwert',gr:'Zahlen',name:'Stellenwert',titel:'Stellenwerte',hinweis:['Welche Ziffer steht an dieser Stelle?'],r:[[3,7],[3,7],[3,7]],neu:(r,s)=>{const n=r([100,1000,10000][s],[999,9999,99999][s]),i=r(0,2+s),l=String(Math.floor(n/10**i)%10);return{f:`${n} ${STELLEN[i]}`,l,z:[[tsd(n)],[STELLEN[i]+': ',{g:l,w:1.6}]],g:5.6,g2:4.4}}},
{id:'runden',gr:'Zahlen',name:'Runden',titel:'Runden',r:[[3,7],[3,7],[3,7]],neu:(r,s)=>{
 if(s>1&&r(0,1)){const i=r(1,2),n=r(101,99999),t=10**(3-i),l=komma(Math.floor((n+t/2)/t),i);return{f:`${komma(n,3)} ${i>1?'Hundertstel':'Zehntel'}`,l,z:[['auf '+(i>1?'Hundertstel':'Zehntel')],[komma(n,3)+' ≈ ',{g:l,w:3}]],g:3.8,g2:5.2}}
 const i=s?r(1+(s>1),2+(s>1)):1,n=s?r(s>1?1001:101,s>1?99999:9999):r(11,999),t=10**i,l=tsd(Math.floor((n+t/2)/t)*t);
 return{f:`${n} ${STELLEN[i]}`,l,z:[['auf '+STELLEN[i]],[tsd(n)+' ≈ ',{g:l,w:3}]],g:3.8,g2:5.2}}},
{id:'roemisch',gr:'Zahlen',name:'Römische Zahlen',titel:'Römische Zahlen',hinweis:['I = 1    V = 5    X = 10','I = 1   V = 5   X = 10   L = 50   C = 100   D = 500','I = 1   V = 5   X = 10   L = 50   C = 100   D = 500   M = 1000'],r:[[2,9],[2,9],[2,9]],neu:(r,s)=>{const n=r([1,40,400][s],[39,499,3999][s]),R=roem(n),h=r(0,1);return neben(h?String(n):R,h?R:String(n),[(h?n:R)+' = ',{g:h?R:String(n),w:5}])}},
{id:'zehnerfeld',gr:'Zahlen',name:'Zehnerfeld',titel:'Zehnerfelder',hinweis:['Wie viele Punkte siehst du?','Wie viele Punkte siehst du?','Wie viele Punkte fehlen bis 20?'],r:[[2,5],[2,5],[2,5]],neu:(r,s)=>s?zehner(r(s>1?1:11,s>1?19:20),2,s>1):zehner(r(1,10),1)},
{id:'uhrzeit',gr:'Größen',name:'Uhrzeit',titel:'Wie spät ist es?',r:[[3,4],[3,4],[3,4]],neu:(r,s)=>uhrbild(r(1,12)*60+(s>1?r(0,59):s?r(0,11)*5:r(0,1)*30))},
{id:'zeitspanne',gr:'Größen',name:'Zeitspanne',titel:'Wie viel Zeit vergeht?',hinweis:['','','Manchmal geht es über Mitternacht'],r:[[2,7],[2,7],[2,7]],neu:(r,s)=>{
 const a=s>1?r(0,1439):s?r(84,240)*5:r(14,40)*30,d=s>1?r(61,599):s?r(7,50)*5:r(1,8)*30,h=Math.floor(d/60),m=d%60;
 return{f:`${uhr(a)} bis ${uhr(a+d)}`,l:`${h} h ${m} min`,z:[[`${uhr(a)} Uhr  →  ${uhr(a+d)} Uhr`],[{g:String(h),w:1.8},' h  ',{g:String(m),w:1.8},' min']],g:5}}},
{id:'geld',gr:'Größen',name:'Geld',titel:'Rückgeld',hinweis:['Wie viel Geld bekommst du zurück?'],r:[[2,7],[2,7],[2,7]],neu:(r,s)=>{const g=r.aus([[200,500,1000],[1000,2000,5000],[5000,10000,20000]][s]),p=s>1?r(g/2,g-1):s?r(20,g/5-1)*5:r(1,g/50-1)*50,l=euro(g-p);
 return{f:`Preis ${euro(p)} gegeben ${euro(g)}`,l,z:[[`Preis: ${euro(p)}     gegeben: ${euro(g)}`],['zurück: ',{g:l,w:4}]],g:4.6}}},
{id:'umfang',gr:'Geometrie',name:'Umfang und Fläche',titel:'Umfang und Flächeninhalt',hinweis:['Ein Kästchen ist 1 cm lang und 1 cm breit'],r:[[2,4],[2,4],[2,4]],neu:(r,s)=>{const a=r(s?4:2,[6,10,10][s]),b=r(s>1?4:2,[5,6,7][s]);return s>1?flaeche(a,b,r(1,a-2),r(1,b-2)):flaeche(a,b,0,0)}},
{id:'spiegeln',gr:'Geometrie',name:'Spiegeln',titel:'Spiegeln',hinweis:['Zeichne die zweite Hälfte auf der anderen Seite der Linie'],ganz:1,neu:spiegel},
{id:'koordinaten',gr:'Geometrie',name:'Punktebild',titel:'Welches Bild entsteht?',hinweis:['Trage die Punkte ein. Verbinde sie der Reihe nach und am Ende wieder mit A.'],ganz:1,neu:koordinaten}];

/* ---------- Blatt bauen ---------- */
function aufgaben(o){const A=ARTEN.find(a=>a.id===o.art),s=o.stufe,r=zufall([o.art,s,o.nr].join('|'));
 if(A.ganz)return[A.neu(r,s,o.nr)];
 const[sp,ze]=A.r[s],da=new Set(),L=[];let v=0;while(L.length<sp*ze){const a=A.neu(r,s);if(da.has(a.f)&&v++<400)continue;da.add(a.f);L.push(a)}return L}
function seite(o,L,loes){const A=ARTEN.find(a=>a.id===o.art),s=o.stufe;C=FARBEN[o.farbe]||FARBEN.blau;
 const x0=12,B=186,titel=(o.titel||A.titel)+(loes?' – Lösung':''),hin=A.hinweis?(A.hinweis[s]??A.hinweis[0]).trim():'';
 let g=rechteck(0,0,210,297,C[3],'none',0)+`<rect x="${x0}" y="9" width="${B}" height="1.8" rx=".9" fill="${C[1]}"/>`;
 g+=text(titel,105,20,Math.min(7.5,7.5*B/breite(titel,7.5,1)),{a:'middle',b:1});
 if(hin)g+=text(hin,105,27,Math.min(4,4*B/breite(hin,4)),{a:'middle',f:C[1]});
 g+=loes?text(`Blatt ${o.nr} · ${STUFEN[s]}`,x0+1,35,3.8,{f:'#64748b'}):text('Name:',x0+1,35,3.8)+linie(25,35.5,95,35.5,.25)+text('Datum:',150,35,3.8)+linie(163,35.5,197,35.5,.25);
 const y0=40,H=245;
 if(A.ganz)g+=L[0].bild(x0,y0,B,H,loes);
 else{const[sp,ze]=A.r[s],w=B/sp,h=H/ze;L.forEach((a,i)=>{const x=x0+i%sp*w,y=y0+Math.floor(i/sp)*h;g+=text(i+1+'.',x+1,y+6,3.2,{f:C[1],b:1});
  if(a.bild)g+=a.bild(x,y,w,h,loes);
  else{const n=a.z.length,G=[a.g||5.4,a.g2||a.g||5.4];a.z.forEach((t,j)=>{g+=zeile(t,x+w/2+1,y+h/2+1.8+(n>1?(j?5:-5):0),G[j],loes,w-13)})}})}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" font-family="${SCHRIFT}" role="img" aria-label="${esc(titel)}">${g}</svg>`}
const seiten=o=>{const L=aufgaben(o);return[seite(o,L,0),...(o.loes?[seite(o,L,1)]:[])]};

/* ---------- Bild und PDF ---------- */
async function leinwand(svg,b=1654){const u=URL.createObjectURL(new Blob([svg.replace('<svg ',`<svg width="${b}" height="${Math.round(b*297/210)}" `)],{type:'image/svg+xml'}));
 try{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=b;c.height=Math.round(b*297/210);const k=c.getContext('2d');k.fillStyle='#fff';k.fillRect(0,0,c.width,c.height);k.drawImage(i,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}}
const alsBlob=(c,t,q)=>new Promise((ok,nein)=>c.toBlob(b=>b?ok(b):nein(new Error('Bild leer')),t,q));
async function pdf(svgs){const teile=[],stellen=[];let pos=0;const e=new TextEncoder(),dazu=d=>{d=typeof d==='string'?e.encode(d):d;teile.push(d);pos+=d.length},obj=(n,...d)=>{stellen[n]=pos;dazu(n+' 0 obj\n');d.forEach(dazu);dazu('\nendobj\n')};
 dazu('%PDF-1.4\n');const n=svgs.length;
 obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Count ${n}/Kids[${svgs.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
 for(let i=0;i<n;i++){const c=await leinwand(svgs[i],1860),j=new Uint8Array(await(await alsBlob(c,'image/jpeg',.93)).arrayBuffer()),k=3+i*3,b='q 595.28 0 0 841.89 0 0 cm /B Do Q';
  obj(k,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</B ${k+1} 0 R>>>>/Contents ${k+2} 0 R>>`);
  obj(k+1,`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`,j,'\nendstream');
  obj(k+2,`<</Length ${b.length}>>\nstream\n${b}\nendstream`)}
 const x=pos,N=3+n*3;dazu(`xref\n0 ${N}\n0000000000 65535 f \n`+stellen.slice(1).map(s=>String(s).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
 return new Blob(teile,{type:'application/pdf'})}

window.Arbeitsblatt={ARTEN,STUFEN,FARBEN,BILDER,aufgaben,seiten,pdf,png:async s=>alsBlob(await leinwand(s),'image/png')};
})();
