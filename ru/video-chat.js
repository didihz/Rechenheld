/* Chat zum Erklärvideo: stellt Verständnisfragen, gibt Tipps und springt zur passenden Stelle im Video.
   Alle Fragen und Antworten sind vorbereitet (keine KI). Eingaben bleiben im Browser und werden nicht gespeichert.

   Inhalt je Video in einer eigenen Datei:  window.VIDEO_CHATS['dateiname-des-videos'] = {hallo, teile, lexikon}
     teile:   [{t:'Titel', video:[von,bis], weiter:[link,text], fragen:[() => Frage]}]
     lexikon: [[/muster/, 'Antwort', [von,bis]]]   (Muster gegen klein geschriebenen Text mit ae/oe/ue/ss)
   Frage: {art, q, bild, lob, tipps:[..], loesung, video:[von,bis], zeige(blase)}
     art 'zahl':   pruefe(n)   -> true | Rückmeldung | nichts   (Kommazahlen gehen auch)
     art 'zeit':   pruefe(minuten); versteht '25 min', '1 h 25 min', '1:25'
     art 'bruch':  pruefe({g,z,n}); versteht '5/6', '1 2/3', '2'
     art 'ziffer': zahl:'6742', pruefe(stelle) -> true | Rückmeldung   (ein Komma zählt als Stelle mit)
     art 'tipp':   im Bild antippen: <g data-w="wert" data-name="Name">, r = richtiger Wert, pruefe(wert)
     art 'faerben': Felder im Bild färben: <path data-f>, pruefe(anzahl)
     art 'saeule': name, pruefe(hoehe) -> true | Rückmeldung
     art 'wahl':   opts:[[text, richtig, rückmeldung]], fest:true = Reihenfolge behalten
     art 'text':   pruefe(text) -> true | false | nichts (nicht erkannt: Kind vergleicht selbst) */
(() => {
const RUHIG = matchMedia('(prefers-reduced-motion:reduce)').matches;
const MAUS = matchMedia('(pointer:fine)').matches;
const pause = ms => new Promise(r => setTimeout(r, RUHIG ? 0 : ms));
const einer = a => a[Math.floor(Math.random() * a.length)];
const mische = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const norm = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
// Für Antworten zum Anklicken: 'y=2x+4' und 'y = 2x + 4' sind gleich, '5^2' und '5²' auch
const eng = s => norm(s).replace(/\s/g, '').replace(/[−–]/g, '-').replace(/\*/g, '·').replace(/\^2/g, '²').replace(/\^3/g, '³');
const WORTE = ['null', 'eins', 'zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'];

const ohneQuadrat = t => t.replace(/\b(mm|cm|dm|km|m)\s?[23²³]/g, '$1');
// '−3', 'minus 3' -> negative Zahl
// '3 000', '3.000 Leute', '5+3=8', '2,40 €', 'acht' -> Zahl. Nichts oder nicht eindeutig -> null
function leseZahl(s) {
  const t = ohneQuadrat(norm(s)).split('=').pop(), minus = /(^|\s)([-−–]|minus)\s?\d/.test(t) ? -1 : 1;
  const z = t.match(/[1-9]\d{0,2}(?:[ .]\d{3})+(?!\d)(?:,\d+)?|\d+(?:[.,]\d+)?/g);
  if (z) {
    if (z.length > 1) return null;
    return minus * (/^[1-9]\d{0,2}([ .]\d{3})+(,|$)/.test(z[0]) ? +z[0].replace(/[ .]/g, '').replace(',', '.') : +z[0].replace(',', '.'));
  }
  const w = t.split(/[^a-z]+/).map(x => WORTE.indexOf(x)).filter(i => i >= 0);
  return w.length === 1 ? /minus/.test(t) ? -w[0] : w[0] : null;
}
// Dauer in Minuten
function leseZeit(s) {
  const t = norm(s);
  let m = t.match(/^(\d+)\s*(?:h|std\.?|stunden?|:)\s*(?:und\s*)?(\d+)?\s*(?:m|min\.?|minuten?|h)?$/);
  if (m) return +m[1] * 60 + +(m[2] || 0);
  m = t.match(/^(\d+)\s*(?:m|min\.?|minuten?)?$/);
  return m ? +m[1] : null;
}
function leseBruch(s) {
  const t = norm(s).split('=').pop().trim();
  let m = t.match(/^(?:(\d+)\s*(?:und\s*)?\s)?(\d+)\s*[\/:]\s*(\d+)$/);
  if (m) return +m[3] ? { g: +(m[1] || 0), z: +m[2], n: +m[3] } : null;
  m = t.match(/^(\d+)$/);
  return m ? { g: +m[1], z: 0, n: 1 } : null;
}
const LESE = { zahl: leseZahl, zeit: leseZeit, bruch: leseBruch };
const SCHREIB = { zahl: 'Schreib mir bitte <b>eine Zahl</b>. 🙂', zeit: 'Schreib die Zeit zum Beispiel so: <b>25 min</b> oder <b>1 h 25 min</b>.', bruch: 'Schreib den Bruch mit Schrägstrich, zum Beispiel <b>2/3</b> oder <b>1 2/3</b>.' };

window.VideoChat = function (el, video) {
  let lauf = 0, warte = null, daten = null, clip = null, vorlesen = false;
  el.innerHTML = `<div class="vc-kopf"><span class="held" aria-hidden="true">🦸</span><div class="mitte"><h2>Chat zum Video</h2><div class="vc-balken"><i></i></div></div>
<button type="button" class="vc-ton" aria-pressed="false">🔊 Vorlesen</button></div>
<div class="vc-log" role="log" tabindex="0" aria-label="Chatverlauf"></div>
<div class="vc-unten"><div class="vc-wahl"></div>
<div class="vc-hilfe" hidden><button type="button" data-was="tipp">💡 Tipp</button><button type="button" data-was="video">▶ Im Video zeigen</button></div>
<form class="vc-form"><input type="text" autocomplete="off" maxlength="200" enterkeyhint="send" aria-label="Antwort oder Frage" placeholder="Antwort oder Frage …"><button type="submit" aria-label="Senden">➤</button></form></div>`;
  const $ = s => el.querySelector(s), log = $('.vc-log'), wahl = $('.vc-wahl'), hilfe = $('.vc-hilfe'), feld = $('input'), ton = $('.vc-ton');

  /* ---------- Sprechen und Schreiben ---------- */
  const stimme = window.speechSynthesis;
  if (!stimme) ton.hidden = true;
  function sprich(blase) {
    if (!vorlesen || !stimme) return;
    const k = blase.cloneNode(true);
    k.querySelectorAll('svg').forEach(s => s.remove());
    k.querySelectorAll('[data-s]').forEach(s => { s.textContent = ' ' + s.dataset.s + ' '; });
    k.querySelectorAll('br').forEach(s => s.replaceWith(' '));
    const text = k.textContent.replace(/(\d)\s(?=\d{3})/g, '$1').replace(/≈/g, 'ungefähr').replace(/−/g, ' minus ').replace(/\p{Extended_Pictographic}|\uFE0F/gu, '');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE'; u.rate = .92;
    const de = stimme.getVoices().filter(v => v.lang.startsWith('de'));
    u.voice = de.find(v => v.localService) || de[0] || null;
    stimme.speak(u);
  }
  ton.onclick = () => {
    vorlesen = !vorlesen; ton.setAttribute('aria-pressed', vorlesen); stimme.cancel();
    if (vorlesen) { const b = [...log.querySelectorAll('.bot')].pop(); if (b) sprich(b); }
  };
  const nachUnten = () => { log.scrollTop = log.scrollHeight; };
  if (window.ResizeObserver) new ResizeObserver(nachUnten).observe(log);   // Knöpfe oder Tastatur machen den Verlauf kleiner
  function blase(art, inhalt, alsText) {
    const d = document.createElement('div'); d.className = 'm ' + art;
    if (alsText) d.textContent = inhalt; else d.innerHTML = inhalt;
    log.append(d); nachUnten(); return d;
  }
  const ich = t => { if (stimme) stimme.cancel(); blase('ich', t, true); };
  class Stopp extends Error {}
  const pruefeLauf = n => { if (n !== lauf) throw new Stopp(); };
  async function bot(html) {
    const n = lauf, t = blase('bot tippt', '•••'); t.setAttribute('aria-hidden', 'true');
    await pause(450); t.remove(); pruefeLauf(n);
    const b = blase('bot', html); sprich(b); return b;
  }

  /* ---------- Eingaben ---------- */
  function sende(e) { if (warte) { const w = warte; warte = null; w(e); } }
  async function eingabe() { const n = lauf, e = await new Promise(r => { warte = r; }); pruefeLauf(n); return e; }
  $('form').onsubmit = e => { e.preventDefault(); const t = feld.value.trim(); if (!t || !warte) return; feld.value = ''; sende({ typ: 'text', text: t }); };
  hilfe.onclick = e => { const b = e.target.closest('button'); if (b) sende({ typ: b.dataset.was }); };
  function knopf(text, wert, klasse) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = text; if (klasse) b.className = klasse;
    b.onclick = () => sende({ typ: 'antwort', wert, text, b }); return b;
  }
  function knoepfe(liste) {
    wahl.replaceChildren(...liste); nachUnten();
    if (MAUS && el.contains(document.activeElement)) feld.focus({ preventScroll: true });
  }
  function leeren() { const drin = el.contains(document.activeElement); wahl.replaceChildren(); if (MAUS && drin) feld.focus({ preventScroll: true }); }

  // Auswahl außerhalb der Fragen: nur Knöpfe, Tippen geht auch
  async function waehle(liste) {
    hilfe.hidden = true;
    knoepfe(liste.map(([t, w], i) => knopf(t, w, i ? '' : 'voll')));
    for (;;) {
      const e = await eingabe();
      if (e.typ === 'antwort') { ich(e.text); leeren(); return e.wert; }
      ich(e.text);
      const t = norm(e.text), f = liste.find(([x]) => norm(x).includes(t) && t.length > 2);
      if (f) { leeren(); return f[1]; }
      if (!await lexikon(t)) await bot('Tippe unten auf einen Knopf. 👇');
    }
  }

  async function lexikon(t) {
    const l = daten.lexikon.find(([m]) => m.test(t));
    if (!l) return false;
    await bot(l[1]); return true;
  }

  /* ---------- Zur Stelle im Video und zurück ---------- */
  function zeigeVideo([von, bis]) {
    const los = () => { video.currentTime = von; clip = [von, bis]; const p = video.play(); if (p) p.catch(() => {}); };
    if (stimme) stimme.cancel();
    if (video.readyState) los(); else { video.addEventListener('loadedmetadata', los, { once: true }); video.load(); }
    video.scrollIntoView({ behavior: RUHIG ? 'auto' : 'smooth', block: 'start' });
  }
  const zumChat = () => { if (!document.fullscreenElement && !video.webkitDisplayingFullscreen) el.scrollIntoView({ behavior: RUHIG ? 'auto' : 'smooth', block: 'start' }); };
  video.addEventListener('timeupdate', () => {
    if (!clip || video.seeking) return;
    const [von, bis] = clip, t = video.currentTime;
    if (t < von - 1 || t > bis + 2) clip = null;             // selbst weitergesprungen
    else if (t >= bis) { clip = null; video.pause(); zumChat(); }
  });
  // Bei einem Teil (video-teil.js) kommt ein Schlussbild, dann nicht von selbst wegspringen
  video.addEventListener('ended', () => { if (!el.hidden) { const gezeigt = clip; clip = null; if (gezeigt || !video.dataset.teil) zumChat(); } });

  /* ---------- Eine Frage: 2 = allein geschafft, 1 = mit Hilfe, 0 = noch offen ---------- */
  function werkzeug(f) {
    if (f.art === 'wahl') return (f.fest ? f.opts : mische(f.opts)).map(o => knopf(o[0], o));
    if (f.art === 'ziffer') return [...f.zahl].map((z, i) => {
      if (z !== ',') return knopf(z, i, 'ziffer');
      const k = document.createElement('span'); k.className = 'komma'; k.textContent = ','; return k;
    });
    if (f.art === 'saeule') {
      let h = 0; const box = document.createElement('div'); box.className = 'bau';
      const male = () => {
        const linien = [...Array(11)].map((_, i) => `<path d="M26 ${148 - i * 14}H100" stroke="#c3cad4"/>` + (i % 2 ? '' : `<text x="20" y="${152 - i * 14}" text-anchor="end" font-size="12" font-weight="700" fill="#1d2430">${i}</text>`)).join('');
        box.firstElementChild.outerHTML = `<svg viewBox="0 0 110 156" role="img" aria-label="Säule ${f.name}: ${h} hoch">${linien}<rect x="44" y="${148 - h * 14}" width="38" height="${h * 14}" style="fill:var(--g,#1f7a4d)"/><path d="M26 4V148H104" fill="none" stroke="#1d2430" stroke-width="2"/></svg>`;
      };
      box.innerHTML = '<svg></svg><div></div>';
      const plus = knopf('▲ höher'), minus = knopf('▼ niedriger'), fertig = knopf('Fertig', 0, 'voll');
      plus.onclick = () => { h = Math.min(10, h + 1); male(); };
      minus.onclick = () => { h = Math.max(0, h - 1); male(); };
      fertig.onclick = () => sende({ typ: 'antwort', wert: h, text: 'Meine Säule: ' + h + ' hoch' });
      box.lastElementChild.append(plus, minus, fertig); male(); return [box];
    }
    return [];
  }
  // Bilder zum Antippen und Färben
  function belebe(f, b) {
    const teile = [...b.querySelectorAll('[data-w],[data-f]')];
    teile.forEach((t, i) => {
      t.setAttribute('role', 'button'); t.setAttribute('tabindex', 0);
      t.setAttribute('aria-label', t.dataset.name || 'Feld ' + (i + 1));
      const los = () => {
        if (b.classList.contains('zu') || t.classList.contains('falsch')) return;
        if ('f' in t.dataset) t.setAttribute('aria-pressed', t.classList.toggle('voll'));
        else sende({ typ: 'antwort', wert: t.dataset.w, text: t.dataset.name, b: t });
      };
      t.addEventListener('click', los);
      t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); los(); } });
    });
    if (f.art !== 'faerben') return [];
    const k = knopf('Fertig', 0, 'voll');
    k.onclick = () => { const n = b.querySelectorAll('.voll').length; sende({ typ: 'antwort', wert: n, text: n === 1 ? '1 Feld gefärbt' : n + ' Felder gefärbt' }); };
    return [k];
  }
  function schliesse(f, b) {
    b.classList.add('zu');
    b.querySelectorAll('[data-w],[data-f]').forEach(t => {
      t.removeAttribute('tabindex'); t.setAttribute('aria-disabled', 'true');
      if (f.art === 'tipp' && t.dataset.w === String(f.r)) t.classList.add('richtig');
    });
  }
  async function frage(f) {
    const blaseQ = await bot(f.q + (f.bild || ''));
    let fehler = 0, tipp = 0, hilfeGenutzt = false;
    const max = f.art === 'wahl' ? f.opts.length - 1 : f.art === 'ziffer' ? Math.min(3, f.zahl.replace(',', '').length - 1) : f.art === 'tipp' ? Math.min(3, blaseQ.querySelectorAll('[data-w]').length - 1) : 3;
    knoepfe(f.art === 'tipp' || f.art === 'faerben' ? belebe(f, blaseQ) : werkzeug(f)); hilfe.hidden = false;
    const gibTipp = async () => { hilfeGenutzt = true; await bot('💡 ' + f.tipps[Math.min(tipp++, f.tipps.length - 1)]); };
    const fertig = async (punkte, text) => { leeren(); hilfe.hidden = true; schliesse(f, blaseQ); if (f.zeige) f.zeige(blaseQ); await bot(text); return punkte; };
    for (;;) {
      const e = await eingabe();
      if (e.typ === 'tipp') { ich('💡 Tipp, bitte!'); await gibTipp(); continue; }
      if (e.typ === 'video') { hilfeGenutzt = true; zeigeVideo(f.video); continue; }
      ich(e.text);
      let r, wert = e.wert, b = e.b;
      if (e.typ === 'text') {
        const t = norm(e.text), n = (LESE[f.art] || leseZahl)(e.text), istFrage = t.includes('?') || /^(was|wie|warum|wieso|wann|wo|welche)\b/.test(t);
        if (/\b(hilfe|hilf|tipp|tip)\b|weiss (es |ich )?(das )?nicht|keine ahnung|versteh/.test(t)) { await gibTipp(); continue; }
        if (istFrage && !(LESE[f.art] && n !== null)) {
          if (!await lexikon(t)) await bot('Das weiß ich leider nicht. Frag deine Lehrkraft oder hol dir einen <b>💡 Tipp</b>.');
          await bot('Und jetzt wieder zu meiner Frage. 👆'); continue;
        }
        if (LESE[f.art]) {
          if (n === null) { if (await lexikon(t)) await bot('Und jetzt wieder zu meiner Frage. 👆'); else await bot(SCHREIB[f.art]); continue; }
          wert = n;
        } else if (f.art === 'text') wert = t;
        else if (f.art === 'saeule' && n !== null) wert = n;
        else if (f.art === 'ziffer' && /^\d$/.test(t) && f.zahl.includes(t)) wert = f.zahl.indexOf(t);
        else if (f.art === 'tipp') {
          b = [...blaseQ.querySelectorAll('[data-w]')].find(x => norm(x.dataset.name) === t || norm(x.dataset.w) === t);
          if (!b) { if (!await lexikon(t)) await bot('Tippe die Antwort im Bild an. 👆'); continue; }
          wert = b.dataset.w;
        } else {
          const o = f.art === 'wahl' && f.opts.find(o => eng(o[0]) === eng(e.text) || n !== null && leseZahl(o[0]) === n);
          if (!o) { if (!await lexikon(t)) await bot('Tippe unten auf deine Antwort. 👇'); continue; }
          wert = o; b = [...wahl.children].find(x => x.textContent === o[0]);
          if (b && b.disabled) { await bot('Das hatten wir schon. Probier eine andere Antwort.'); continue; }
        }
      }
      r = f.art === 'wahl' ? wert[1] || wert[2] : f.pruefe(wert);
      if (r === true) return fertig(fehler || hilfeGenutzt ? 1 : 2, (fehler ? einer(['Jetzt passt es! 👍 ', 'Dranbleiben hat sich gelohnt! 👍 ']) : einer(['Genau! ✅ ', 'Stimmt! ✅ ', 'Richtig! ✅ '])) + f.lob);
      if (f.art === 'text' && r !== false) {            // Text nicht erkannt: nicht als falsch werten
        leeren();
        await bot('Ich kann nicht jeden Satz verstehen. Vergleiche selbst. Meine Antwort: <b>' + f.loesung + '</b>');
        const p = await waehle([['Passt zu meiner', 2], ['Meine war anders', 0]]);
        return p && hilfeGenutzt ? 1 : p;
      }
      fehler++;
      if (b) { b.disabled = true; b.classList.add('falsch'); }
      if (fehler >= max) return fertig(0, (typeof r === 'string' ? r + ' ' : 'Noch nicht ganz. ') + f.loesung);
      if (typeof r === 'string') await bot('Noch nicht ganz. ' + r); else { await bot('Noch nicht ganz.'); await gibTipp(); }
    }
  }

  /* ---------- Ablauf ---------- */
  async function chat() {
    const D = daten, erg = D.teile.map(() => null);
    const fuelle = p => { $('.vc-balken i').style.width = p * 100 + '%'; };
    fuelle(0);
    await bot(D.hallo);
    let i = await waehle(D.teile.length < 2 ? [['Los geht’s!', -1]] : [['Alles der Reihe nach', -1], ...D.teile.map((t, k) => [t.t, k])]);
    let plan = i < 0 ? D.teile.map((_, k) => k) : [i];
    for (;;) {
      const gesamt = plan.reduce((s, k) => s + D.teile[k].fragen.length, 0); let da = 0;
      fuelle(0);
      for (const k of plan) {
        const T = D.teile[k], punkte = [], nochmal = [];
        blase('teil', T.t, true);
        for (const [j, mache] of T.fragen.entries()) { punkte[j] = await frage(mache()); if (!punkte[j]) nochmal.push(j); fuelle(++da / gesamt); }
        if (nochmal.length) {
          await bot(nochmal.length > 1 ? 'Ein paar Aufgaben waren knifflig. Hier kommen sie noch einmal, etwas anders. 💪' : 'Eine Aufgabe war knifflig. Hier kommt sie noch einmal, etwas anders. 💪');
          for (const j of nochmal) if (await frage(T.fragen[j]())) punkte[j] = 1;
        }
        erg[k] = punkte;
      }
      const offen = D.teile.map((_, k) => k).filter(k => !erg[k]);
      const schwach = erg.findIndex(p => p && p.includes(0)), hilf = erg.findIndex(p => p && p.includes(1));
      await bot('<b>Das hast du geschafft:</b><div class="erg">' + erg.map((p, k) => p ? `<div><b>${D.teile[k].t}</b><span role="img" aria-label="${p.filter(x => x === 2).length} allein, ${p.filter(x => x === 1).length} mit Hilfe, ${p.filter(x => !x).length} noch offen">${p.map(x => ['⚪', '🟡', '🟢'][x]).join('')}</span></div>` : '').join('') + '<small>🟢 allein · 🟡 mit Hilfe · ⚪ übe ich noch</small></div>');
      const z = schwach >= 0 ? schwach : hilf;
      if (z >= 0) {
        const T = D.teile[z];
        await bot(`Mein Tipp: Übe noch <b>${T.t}</b>.<br><a href="${T.weiter[0]}">➜ ${T.weiter[1]}</a>`);
      } else await bot('Alles allein geschafft. Stark! 🦸');
      const w = await waehle([...offen.map(k => ['Weiter: ' + D.teile[k].t, k]), ...(z >= 0 ? [['▶ ' + D.teile[z].t + ' im Video', 'v']] : []), ['🔁 Neue Zahlen', 'n']]);
      if (w === 'v') { zeigeVideo(D.teile[z].video); plan = [z]; await bot('Schau dir den Teil noch einmal an. Danach gibt es neue Zahlen.'); await waehle([['Fertig geschaut', 1]]); }
      else plan = w === 'n' ? D.teile.map((_, k) => k).filter(k => erg[k]) : [w];
    }
  }

  // Beim Wechsel des Videos aufrufen. Ohne Chat zu diesem Video bleibt der Kasten verborgen.
  // nur = [von, bis] in Sekunden: nur die Fragen zu diesem Stück
  this.zeige = (datei, nur) => {
    lauf++; warte = null; clip = null; if (stimme) stimme.cancel();
    daten = (window.VIDEO_CHATS || {})[datei];
    if (daten && nur) { const teile = daten.teile.filter(t => Math.min(t.video[1], nur[1]) - Math.max(t.video[0], nur[0]) > 5); daten = teile.length ? { ...daten, teile, hallo: 'Hey! 👋 Schau dir erst das Video an. Dann zeig mir, was du verstanden hast.' } : null; }
    el.hidden = !daten;
    log.replaceChildren(); wahl.replaceChildren(); hilfe.hidden = true; feld.value = '';
    if (daten) chat().catch(e => { if (!(e instanceof Stopp)) throw e; });
  };
};
})();
