/* Rechenheld – QR-Codes zum Teilen. Braucht lib/qrcode.js (wird automatisch geladen). */
(function(){
  const BASE='https://didihz.github.io/Rechenheld/';
  let ready=null;
  function load(){if(window.qrcode)return Promise.resolve();if(ready)return ready;
    ready=new Promise((res,rej)=>{const s=document.createElement('script');s.src='lib/qrcode.js';s.onload=res;s.onerror=rej;document.head.append(s)});return ready}
  load().catch(()=>{});
  const abs=p=>/^https?:/.test(p)?p:BASE+String(p).replace(/^\.?\//,'').replace(/\?v=[^#]*/,'');
  function svg(url,cell){const q=qrcode(0,'M');q.addData(url);q.make();return q.createSvgTag({cellSize:cell||6,margin:2,scalable:true})}
  const css=`#rhqr{position:fixed;inset:0;background:#000b;display:none;place-items:center;z-index:99999;padding:16px;font-family:Nunito,system-ui,sans-serif}
#rhqr.on{display:grid}#rhqr .bx{background:#fff;color:#111;border-radius:20px;padding:20px;text-align:center;max-width:440px;width:100%}
#rhqr h2{margin:0 0 6px;font:800 1.45rem/1.15 "Baloo 2",Nunito,system-ui,sans-serif}#rhqr .sub{color:#555;font-weight:700;margin-bottom:6px}
#rhqr .qc svg{width:100%;height:auto;max-width:340px}#rhqr .u{font-size:.78rem;color:#667;word-break:break-all;margin-top:4px}
#rhqr .bt{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}#rhqr button{border:0;border-radius:12px;padding:10px 18px;font-weight:800;font-size:1rem;cursor:pointer;background:#e9ecef;color:#111}
#rhqr button.p{background:#128c7e;color:#fff}
.rhqr-btn{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#ffffffe6;box-shadow:0 1px 3px #0003;font-size:17px;line-height:1;cursor:pointer;border:0;padding:0;flex:none}
@media print{body.rhqr-print>*:not(#rhqr){display:none!important}body.rhqr-print #rhqr{position:static;display:grid!important;background:none;min-height:90vh}body.rhqr-print #rhqr .bt{display:none}body.rhqr-print #rhqr .bx{max-width:none}body.rhqr-print #rhqr h2{font-size:2.2rem}body.rhqr-print #rhqr .qc svg{max-width:13cm}}`;
  let box;
  function ensure(){if(box)return box;const st=document.createElement('style');st.textContent=css;document.head.append(st);
    box=document.createElement('div');box.id='rhqr';box.innerHTML='<div class="bx"><h2></h2><div class="sub"></div><div class="qc"></div><div class="u"></div><div class="bt"><button class="p" data-a="print">🖨️ Drucken</button><button data-a="copy">🔗 Link kopieren</button><button data-a="x">Schließen</button></div></div>';
    document.body.append(box);
    box.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.a;if(e.target===box||a==='x')box.classList.remove('on');
      if(a==='print'){document.body.classList.add('rhqr-print');window.print();setTimeout(()=>document.body.classList.remove('rhqr-print'),500)}
      if(a==='copy'){const u=box.querySelector('.u').textContent;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{e.target.textContent='✅ Kopiert'},()=>{prompt('Link:',u)})}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')box.classList.remove('on')});return box}
  function show(title,url,sub){const b=ensure(),u=abs(url);b.querySelector('h2').textContent=title||'';b.querySelector('.sub').textContent=sub||'Mit der Kamera scannen';
    b.querySelector('.u').textContent=u;b.querySelector('[data-a=copy]').textContent='🔗 Link kopieren';const qc=b.querySelector('.qc');qc.textContent='…';b.classList.add('on');
    load().then(()=>{qc.innerHTML=svg(u,8)},()=>{qc.textContent='QR-Code konnte nicht geladen werden.'})}
  function button(getTitle,getUrl,sub){const b=document.createElement('span');b.className='rhqr-btn';b.textContent='📱';b.title='QR-Code zum Teilen';b.setAttribute('role','button');b.setAttribute('aria-label','QR-Code');
    b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();show(typeof getTitle==='function'?getTitle():getTitle,typeof getUrl==='function'?getUrl():getUrl,sub)});return b}
  window.RHQR={show,button,abs,load,svg:(u,c)=>svg(abs(u),c),BASE};
})();
