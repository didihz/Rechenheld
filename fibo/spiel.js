/* Fibo – Ablauf: Eingabe, Hauptschleife, Kamera, Rechenstationen, Zeichnen.
   Braucht aufgaben, lernen, weg, welt, grafik, ton, stand, texte. Bildschirme stehen in seiten.js, die Blitzbahn in blitz.js. */
(() => {
  const X = window.FIBO,
    F = FiboWelt,
    G = FiboGrafik,
    L = FiboLernen,
    Wg = FiboWeg,
    Ton = FiboTon,
    TX = FiboTexte,
    T = RHA.T;
  const K = F.K,
    BODEN = F.BODEN * K,
    DT = 1 / 60,
    $ = i => document.getElementById(i);
  const cv = $('bild'),
    c = cv.getContext('2d', { alpha: false }),
    ueb = $('ueber');
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* zufällig, aber nie zweimal dasselbe hintereinander */
  const zuletzt = new Map(),
    zufall = a => {
      let i = Math.floor(Math.random() * a.length);
      if (a.length > 1 && i == zuletzt.get(a)) i = (i + 1) % a.length;
      zuletzt.set(a, i);
      return a[i];
    };
  const BUNT = ['#ff6b6b', '#ffd43b', '#51cf66', '#4dabf7', '#cc5de8'];

  /* modus: titel | karte | spiel | tresor | blitz | ergebnis */
  Object.assign(X, {
    modus: 'titel',
    pausiert: false,
    W: null,
    BL: null,
    lv: null,
    aktiv: null,
    serie: 0,
    zeit: 0,
    vw: 800,
    vh: 450,
    z: 1,
    px: 1,
    wackel: 0,
    c,
    ruhig,
    BUNT,
  });
  let halt = 0,
    rest = 0,
    alt = 0,
    unten = 70,
    cam = { x: 0, y: 0 },
    teilchen = [],
    teufel = null,
    tier = { x: 0, y: 0 };
  const finger = () => document.body.classList.contains('finger');
  const hochkant = () => innerHeight > innerWidth;

  /* ---- Bildgröße. unten = sichtbarer Boden unter der Laufhöhe, am Handy mehr, damit die Tasten nichts verdecken ---- */
  /* Ältere Geräte: Ruckelt es länger als zwei Sekunden, wird das Bild stufenweise gröber gerechnet */
  let schaerfe = 2,
    traege = 0,
    takte = 0,
    vorher = null,
    fest = 0;
  const messen = d => {
    if (X.modus != 'spiel' || X.pausiert || document.hidden || d >= 0.5) return;
    d = Math.min(d, 0.1);
    traege += d;
    if (++takte < 90) return;
    const jetzt = traege / takte;
    traege = takte = 0;
    if (fest > 1) return;
    /* Hat die gröbere Stufe nichts gebracht (etwa im Stromsparmodus mit festen 30 Bildern), geht es zurück und bleibt so */
    if (vorher && jetzt > vorher.d * 0.88) {
      schaerfe = vorher.s;
      fest++;
      X.mass();
      return;
    }
    vorher = null;
    /* mit der Schärfe anfangen, die der Bildschirm wirklich hat */
    schaerfe = Math.max(1, Math.min(schaerfe, X.px));
    if (jetzt > 1 / 42 && schaerfe > 1) {
      vorher = { d: jetzt, s: schaerfe };
      schaerfe = schaerfe > 1.5 ? 1.5 : schaerfe > 1.25 ? 1.25 : 1;
      X.mass();
    }
  };
  X.mass = () => {
    const b = $('buehne').getBoundingClientRect(),
      w = Math.max(200, b.width),
      h = Math.max(150, b.height),
      d = Math.min(devicePixelRatio || 1, 2);
    const flach = !hochkant() && h < 520 && finger();
    unten = flach ? 122 : 70;
    if (hochkant()) X.z = Math.min(h / 560, w / (X.W && X.W.boss ? X.bossW || 860 : 600));
    else X.z = h > 620 && w > 900 ? Math.min(h / 620, w / 900) : Math.min(h / (flach ? 605 : 560), w / 610);
    X.px = Math.min(d, 2600 / w, schaerfe);
    cv.width = Math.round(w * X.px);
    cv.height = Math.round(h * X.px);
    X.zb = hochkant() && X.W && X.W.boss ? Math.min(h / 560, w / 860) : X.z;
    X.vw = w / X.z;
    X.vh = h / X.z;
    if (X.BL) X.blitzMass();
    frageMessen();
  };
  /* Unterkante der Aufgabenkarte: Die Kamera schiebt die Antworten darunter */
  let frageU = 0;
  const frageMessen = () => {
    const f = $('frage');
    frageU = f.hidden ? 0 : f.getBoundingClientRect().bottom - $('buehne').getBoundingClientRect().top;
  };
  if (window.ResizeObserver) new ResizeObserver(frageMessen).observe($('frage'));
  let quer = innerWidth > innerHeight;
  addEventListener('resize', () => {
    X.mass();
    const q = innerWidth > innerHeight;
    /* Die Landkarte hat hochkant einen anderen Weg */
    if (q != quer && X.modus == 'karte' && $('kfibo')) X.karte();
    if (q != quer && finger() && (X.modus == 'spiel' || X.modus == 'blitz') && !X.pausiert) X.pause();
    quer = q;
  });
  addEventListener('orientationchange', () => setTimeout(X.mass, 250));

  /* ---- Uhr für verzögerte Ereignisse: steht in der Pause still und wird bei jedem Wechsel geleert ---- */
  let warte = [];
  const spaeter = (X.spaeter = (s, fn) => warte.push({ s, fn }));
  function uhr(d) {
    const faellig = [];
    warte = warte.filter(w => (w.s -= d) > 0 || (faellig.push(w), false));
    for (const w of faellig) w.fn();
  }

  /* ---- Eingabe ---- */
  const ein = (X.ein = { l: 0, r: 0, j: 0, jd: 0, ad: 0, od: 0 });
  const TASTEN = {
    ArrowLeft: 'l',
    KeyA: 'l',
    ArrowRight: 'r',
    KeyD: 'r',
    Space: 'j',
    ArrowUp: 'j',
    KeyW: 'j',
    ShiftLeft: 'a',
    ShiftRight: 'a',
    KeyX: 'a',
    KeyE: 'o',
    Enter: 'o',
    ArrowDown: 'o',
    KeyS: 'o',
  };
  /* gedrückt = Tasten, die gerade wirklich unten sind: Nach Pause, Tresor und Rechner laufen sie weiter */
  const gedrueckt = new Set();
  const loslassen = () => {
    ein.l = ein.r = ein.j = 0;
  };
  X.anknuepfen = () => {
    if (daumen.size) laufen();
    else for (const t of ['l', 'r']) ein[t] = gedrueckt.has(t) ? 1 : 0;
  };
  addEventListener('keydown', e => {
    if (e.target.matches && e.target.matches('input,textarea')) return;
    if ('lr'.includes(TASTEN[e.code] || '-')) gedrueckt.add(TASTEN[e.code]);
    if (X.rechnerTaste && X.rechnerTaste(e)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (X.ueberTaste && X.ueberTaste(e)) return;
    if (X.modus == 'tresor') return tresorTaste(e);
    const laeuft = X.modus == 'spiel' || X.modus == 'blitz';
    if ((e.code == 'Escape' || e.code == 'KeyP') && laeuft) {
      e.preventDefault();
      X.pausiert ? X.weiter() : X.pause();
      return;
    }
    const t = TASTEN[e.code];
    if (!t || !laeuft || X.pausiert) return;
    if (e.code == 'Enter' && e.target.closest && e.target.closest('button')) return;
    e.preventDefault();
    if (e.repeat) return;
    if (finger()) {
      document.body.classList.remove('finger');
      X.mass();
    }
    Ton.start();
    if (X.modus == 'blitz') {
      if (t == 'j') X.blitzSpur(-1);
      if (t == 'o') X.blitzSpur(1);
      return;
    }
    if (t == 'j') ein.j = ein.jd = 1;
    else if (t == 'a') ein.ad = 1;
    else if (t == 'o') oeffnen();
    else ein[t] = 1;
  });
  addEventListener('keyup', e => {
    const t = TASTEN[e.code];
    if (t == 'j') ein.j = 0;
    if (t == 'l' || t == 'r') {
      ein[t] = 0;
      gedrueckt.delete(t);
    }
  });
  addEventListener('blur', () => {
    gedrueckt.clear();
    loslassen();
  });
  addEventListener(
    'pointerdown',
    e => {
      if (e.pointerType != 'mouse' && !finger()) {
        document.body.classList.add('finger');
        X.mass();
      }
      Ton.start();
    },
    true,
  );
  for (const n of ['pointerup', 'click', 'touchend']) addEventListener(n, () => Ton.start(), true);
  if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('finger');
  const oeffnen = () => {
    if (X.aktiv && X.aktiv.klar) verstanden();
    else ein.od = 1;
  };

  /* Laufwippe: linke Hälfte = links, rechte Hälfte = rechts; der Daumen darf rutschen */
  const lauf = $('lauf'),
    daumen = new Map();
  function laufen() {
    let l = 0,
      r = 0;
    for (const x of daumen.values()) x < 0 ? (l = 1) : (r = 1);
    ein.l = l && !r ? 1 : 0;
    ein.r = r;
    lauf.children[0].classList.toggle('an', !!ein.l);
    lauf.children[1].classList.toggle('an', !!ein.r);
  }
  const seite = e => {
    const b = lauf.getBoundingClientRect();
    return e.clientX - (b.left + b.width / 2);
  };
  lauf.addEventListener('pointerdown', e => {
    e.preventDefault();
    lauf.setPointerCapture(e.pointerId);
    daumen.clear();
    daumen.set(e.pointerId, seite(e));
    laufen();
  });
  lauf.addEventListener('pointermove', e => {
    if (daumen.has(e.pointerId)) {
      daumen.set(e.pointerId, seite(e));
      laufen();
    }
  });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'])
    lauf.addEventListener(n, e => {
      daumen.delete(e.pointerId);
      laufen();
    });
  function taste(id, an, aus) {
    const b = $(id);
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      try {
        b.setPointerCapture(e.pointerId);
      } catch (x) {
        /* Maus schon los */
      }
      b.classList.add('an');
      an();
    });
    for (const n of ['pointerup', 'pointercancel'])
      b.addEventListener(n, () => {
        b.classList.remove('an');
        if (aus) aus();
      });
  }
  taste(
    'tSprung',
    () => {
      ein.j = ein.jd = 1;
    },
    () => {
      ein.j = 0;
    },
  );
  taste('tStoss', () => {
    ein.ad = 1;
  });
  taste('tOeffnen', oeffnen);
  $('buehne').addEventListener('pointerdown', e => {
    if (X.modus == 'blitz' && !X.pausiert && !e.target.closest('button')) X.blitzTipp((e.clientY - cv.getBoundingClientRect().top) / X.z);
  });
  for (const n of ['touchmove', 'gesturestart'])
    document.addEventListener(
      n,
      e => {
        if (!e.target.closest('#ueber,#frage,#rechner')) e.preventDefault();
      },
      { passive: false },
    );
  document.addEventListener('contextmenu', e => {
    if (!e.target.closest('input,textarea')) e.preventDefault();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    if ((X.modus == 'spiel' || X.modus == 'blitz') && !X.pausiert) X.pause();
    X.merken();
    X.sichern();
  });
  addEventListener('pagehide', () => {
    X.merken();
    X.sichern();
  });
  $('pause').onclick = () => X.pause();

  /* ---- Teilchen und Schwebeschrift ---- */
  const sprueh = (X.sprueh = (x, y, n, f, o = {}) => {
    if (ruhig) n = Math.min(n, 4);
    for (let i = 0; i < n && teilchen.length < 220; i++) {
      const a = (o.w ?? Math.random() * 6.283) + (o.st ? (Math.random() - 0.5) * o.st : 0),
        v = (o.v || 180) * (0.4 + Math.random() * 0.8);
      teilchen.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        g: o.g ?? 700,
        t: 0,
        d: (o.d || 0.6) * (0.7 + Math.random() * 0.6),
        r: (o.r || 5) * (0.6 + Math.random() * 0.8),
        f: Array.isArray(f) ? f[i % f.length] : f,
        a: o.a || 'k',
      });
    }
  });
  const schrift = (X.schrift = (x, y, s, f = '#fff', g = 22) => teilchen.push({ x, y, vx: 0, vy: -60, g: 0, t: 0, d: 1.1, s, f, r: g, a: 's' }));
  X.teilchenSchritt = d => {
    for (const p of teilchen) {
      p.t += d;
      p.vy += p.g * d;
      p.x += p.vx * d;
      p.y += p.vy * d;
    }
    teilchen = teilchen.filter(p => p.t < p.d);
  };
  X.teilchenLeeren = () => {
    teilchen = [];
  };
  X.teilchenMalen = (x0, y0) => {
    for (const p of teilchen) {
      const a = 1 - p.t / p.d,
        x = p.x - x0,
        y = p.y - y0;
      c.globalAlpha = Math.min(1, a * 1.6);
      c.fillStyle = p.f;
      if (p.a == 's') {
        schreibe(p.s, x, y, p.r, p.f);
      } else if (p.a == 'p') {
        c.save();
        c.translate(x, y);
        c.rotate(p.t * 9 + p.r);
        c.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
        c.restore();
      } else if (p.a == 'h') {
        const r = p.r * (0.5 + a * 0.6);
        c.beginPath();
        c.moveTo(x, y + r);
        c.bezierCurveTo(x - r * 2, y - r * 0.4, x - r * 0.7, y - r * 1.5, x, y - r * 0.4);
        c.bezierCurveTo(x + r * 0.7, y - r * 1.5, x + r * 2, y - r * 0.4, x, y + r);
        c.fill();
      } else if (p.a == 'n') {
        c.font = `800 ${Math.max(12, p.r * 1.3)}px sans-serif`;
        c.textAlign = 'center';
        c.fillText('♪', x, y);
      } else if (p.a == 's2') {
        G.sternPfad(c, x, y, p.r * a + 2, p.t * 5);
        c.fill();
      } else {
        G.el(c, x, y, p.r * (0.4 + a * 0.6));
        c.fill();
      }
    }
    c.globalAlpha = 1;
  };
  function schreibe(s, x, y, gr, f) {
    c.font = `800 ${gr}px "Baloo 2",sans-serif`;
    c.textAlign = 'center';
    c.lineWidth = 6;
    c.lineJoin = 'round';
    c.strokeStyle = G.LI;
    c.fillStyle = f;
    c.strokeText(s, x, y);
    c.fillText(s, x, y);
  }

  /* ---- Ansagen in der Mitte, Nachrichten (Album, Tagesziel) am Rand ---- */
  function einblenden(ziel, h, art, d, hoechst) {
    const e = document.createElement('div');
    e.className = art;
    e.style.setProperty('--d', d + 's');
    e.innerHTML = h;
    while (ziel.children.length >= hoechst) ziel.firstChild.remove();
    ziel.append(e);
    setTimeout(() => e.remove(), d * 1000);
  }
  const ansage = (X.ansage = (h, art = '', d = 2.4) => einblenden($('ansage'), h, art, d, 2));
  const post = [];
  X.nachricht = h => post.push(h);
  function postZurueck() {
    const n = $('nachricht').firstChild;
    if (!n) return;
    post.unshift(n.innerHTML);
    n.remove();
  }
  function postZeigen() {
    if (!post.length || $('nachricht').children.length || X.modus == 'tresor' || !$('frage').hidden) return;
    einblenden($('nachricht'), post.shift(), '', 3, 1);
    Ton.spiel('gabe');
  }

  /* ---- Level starten ---- */
  const ARTEN1 = [
    null,
    ['block', 'block', 'tuer', 'block'],
    ['tuer', 'strahl', 'block', 'strahl'],
    ['kanone', 'strahl', 'tuer', 'kanone'],
    ['jagd', 'block', 'kanone', 'jagd', 'strahl'],
    ['tresor', 'jagd', 'kanone', 'tresor', 'tuer'],
  ];
  const ARTEN2 = ['pumpe', 'strahl', 'tuer', 'pumpe', 'jagd'];
  function bauplan(w, n, o) {
    const t = !!o.tinte,
      hoch = X.hoechste();
    if (o.tag) {
      const d = new Date(),
        s = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(),
        welt = 1 + (s % hoch);
      return {
        welt,
        seed: s * 7919,
        stationen: 4,
        teile: 2,
        schwer: welt * 0.62 + 0.3,
        tag: true,
        thema: ['', 'muenz', 'mond', 'welle'][s % 4],
        kraft: F.kraefte(hoch),
      };
    }
    /* Endloslauf: jeden Tag eine neue Strecke, am selben Tag immer dieselbe. So lohnt sich Üben */
    if (o.endlos) {
      const s = [...X.tagHeute()].reduce((a, x) => (a * 31 + x.charCodeAt(0)) | 0, 11);
      return { welt: 1 + (Math.abs(s) % hoch), seed: s, endlos: true, kraft: F.kraefte(hoch) };
    }
    if (n == 'stern')
      return { welt: w, seed: w * 733 + 9, stationen: 2, teile: 3, schwer: w * 0.62 + 0.9, thema: 'muenz', kraft: F.kraefte(t ? 6 : w) };
    const p = {
      welt: w,
      nr: n,
      seed: F.samen(w, n, t),
      schwer: F.stufe(w, n, t),
      stationen: 4 + (n > 3),
      teile: 2,
      thema: F.THEMA[w][n - 1],
      tinte: t,
      kraft: F.kraefte(t ? 6 : w),
    };
    if (!t && w == 1) p.arten = ARTEN1[n];
    if (!t && w == 2 && n == 1) p.arten = ARTEN2;
    return p;
  }
  X.levelStart = (w, n, o = {}) => {
    if (!X.S.L) return X.titel();
    o = { tinte: X.S.tinte && !o.tag && !o.endlos, tag: false, endlos: false, ...o };
    X.zu();
    warte = [];
    gleich = [];
    teilchen = [];
    halt = rest = 0;
    X.wackel = 0;
    X.BL = null;
    loslassen();
    X.W = n == 'boss' ? F.arena({ welt: w, kraft: F.kraefte(o.tinte ? 6 : w), hp: o.tinte ? 5 : 0 }) : F.level(bauplan(w, n, o));
    X.W.ruhig = X.S.blitzRuhig;
    X.bossW = 0;
    const W = X.W;
    X.lv = { w, n, o, rg: 0, rf: 0, mzr: 0, zeit: 0, geheim: false, kraft0: X.S.L.kraft, meld: [], bezahlt: false };
    begleiten(W);
    const hatte = (X.S.lv[X.lkey(w, n, o.tinte)] || {}).st || [];
    if (!o.tag && !o.endlos) for (const q of W.obj) if (q.a == 'stern') q.hatte = hatte.includes(q.nr);
    X.modus = 'spiel';
    X.pausiert = false;
    X.serie = 0;
    X.aktiv = null;
    teufel = null;
    $('labels').innerHTML = $('ansage').innerHTML = '';
    $('frage').hidden = true;
    $('hud').hidden = $('tasten').hidden = false;
    $('weg').hidden = !W.ziel;
    $('tStoss').hidden = !W.kraft.stoss;
    $('tOeffnen').hidden = true;
    X.mass();
    cam = { x: 0, y: BODEN + unten - X.vh };
    tier = { x: W.h.x - 40, y: W.h.y - 60 };
    hud();
    Ton.musik(W.welt, n == 'boss');
    startAnsagen(w, n, o);
  };
  /* Jeder Begleiter hilft ein bisschen */
  function begleiten(W) {
    const h = W.h,
      t = X.S.tier;
    if (t == 'kleckschen') W.sog = 95;
    if (t == 'flieger') W.sanft = 640;
    if (t == 'birne') W.hell = 1.45;
    if (t == 'pingu') h.schild = 1;
    if (t == 'funke') h.turbo = 6;
    if (t == 'teufelchen') h.herz = ++h.max;
  }
  function startAnsagen(w, n, o) {
    const S = X.S,
      W = X.W;
    if (n == 'boss') {
      ansage(TX.BOSS[w], '', 2.2);
      teufelSagt(TX.AUFTRITT[w], 3.2, 'boss');
      if (!S.gesehen.boss) {
        S.gesehen.boss = 1;
        spaeter(3.2, () => ansage('Weich aus, bis er müde ist!<small>Dann rechne und hüpf ihm auf den Kopf.</small>', 'hin', 3.4));
      }
      return;
    }
    ansage(
      o.tag
        ? 'Level des Tages'
        : o.endlos
          ? 'Endloslauf<small>Heute gibt es diese Strecke. Wie weit kommst du?</small>'
          : n == 'stern'
            ? 'Sternentor!'
            : `${G.WELTEN[w].name}${o.tinte ? ' in Tinte' : ''} · ${n}`,
      '',
      1.8,
    );
    const kraft = TX.KRAFT[w],
      th = TX.THEMA[W.thema];
    let ab = 1.9;
    if (kraft && n == 1 && !o.tinte && !S.gesehen['k' + w]) {
      S.gesehen['k' + w] = 1;
      Ton.spiel('gabe');
      spaeter(ab, () => ansage(`Neue Kraft: ${kraft[0]}<small>${kraft[1]}</small>`, 'auf', 4));
      ab += 4;
    }
    if (th) {
      spaeter(ab, () => ansage(`${th[0]}<small>${th[1]}</small>`, 'hin', 2.8));
      ab += 2.8;
    }
    if (w == 1 && n == 1 && !S.lv['1-1'])
      spaeter(ab, () => ansage(finger() ? 'Lauf mit ◀ ▶ und tippe auf Sprung' : 'Pfeiltasten laufen · Leertaste springt', 'hin', 3.4));
    else if (!th) spaeter(1.9, () => teufelSagt(zufall(TX.START), 3, 'flug'));
  }
  const hud = (X.hud = () => {
    const h = X.W.h;
    $('herzen').innerHTML = Array.from({ length: Math.max(h.max, h.herz) }, (_, i) => `<i class="herz${i < h.herz ? '' : ' leer'}"></i>`).join('');
    $('hmuenzen').textContent = h.muenzen + X.lv.mzr;
    $('hsterne').hidden = !X.W.ziel;
    $('hsterne').innerHTML = [0, 1, 2].map(i => (h.sterne.includes(i) ? '<em>★</em>' : '<s>★</s>')).join('');
    $('hserie').hidden = X.serie < 2;
    $('hserie').textContent = 'Serie ' + X.serie;
  });

  /* ---- Fehlerteufelchen: art 'flug' fliegt voraus, 'wand' sitzt auf der Tintenwand, 'boss' spricht für den Endgegner ---- */
  function teufelSagt(text, d, art, s) {
    /* nicht mitten im Raketenritt oder vor einer Zahlenaufgabe */
    if (art == 'flug' && X.W && (X.W.h.ritt || X.W.obj.some(o => o.frage && !o.zu))) return;
    teufel = { text, t: 0, d, art, s, x: art == 'flug' ? cam.x + X.vw + 60 : 0 };
  }

  /* ---- Rechenfragen ---- */
  const kopf = (X.kopf = a =>
    `<span class="th" style="background:${T[a.id].col}">${T[a.id].name}</span><span class="stufe">${[1, 2, 3].map(i => `<i class="${i <= a.l ? 'an' : ''}"></i>`).join('')}</span>`);
  /* Rechenweg: erst nur der Anfang, nach dem zweiten Fehler ganz */
  const hilfe = (X.hilfe = (a, voll) => {
    const b = a.weg ? '' : Wg.bild(a.id, a.t, voll),
      ganz = a.weg || Wg.schritte(a.id, a.t) || [T[a.id].ex];
    const zeilen = a.weg ? (voll ? [...ganz, a.t.ah] : ganz) : voll ? ganz : Wg.tipp(a.id, a.t) || ganz.slice(0, 1);
    return `<div class="hilfe">${b || ''}<div>${zeilen.map(x => `<p>${x}</p>`).join('')}</div></div>`;
  });
  /* Zeichnung neben den Text setzen */
  const frageText = q => {
    const m = q.match(/<svg class="fig".*?<\/svg>/s);
    return m ? m[0] + `<span>${q.replace(m[0], '')}</span>` : `<span>${q}</span>`;
  };
  const ART = { tresor: 'tippen', strahl: 'strahl', pumpe: 'pumpe', jagd: 'jagd' };

  function fragen(s, vorher) {
    const art = ART[s.a] || '',
      a = vorher ? L.aehnlich(X.S.L, vorher, art) : L.aufgabe(X.S.L, art);
    /* Passt das Thema nicht zur Station (Vorgabe der Lehrkraft), wird sie zum Antwortblock */
    if (a.statt || (s.a == 'strahl' && !a.skala) || (s.a == 'jagd' && !a.karten) || (art && a.o && a.t.chk.t != 'num')) {
      s.a = 'block';
      if (s.boss) s.mx = 11 * K;
    }
    s.hoch = !!s.boss && s.a == 'jagd' && hochkant();
    if (s.hoch) {
      /* wenig Platz: zwei richtige und zwei falsche Karten */
      const z = { true: 0, false: 0 };
      a.karten = a.karten.filter(k => z[!!k.ok]++ < 2);
      while (a.karten.length > 4) a.karten.pop();
      a.t.ah = a.karten
        .filter(k => k.ok)
        .map(k => `<span class="chip">${k.h}</span>`)
        .join(' ');
    }
    $('labels').innerHTML = '';
    X.aktiv = { s, a, t0: X.zeit, tipp: false, fehler: 0, runde: vorher ? 2 : 1, klar: false, fertig: false };
    Object.assign(s, {
      fehlt: [],
      versuche: 0,
      sperre: 0,
      wert: 0,
      karten: a.karten || null,
      skala: a.skala || null,
      bereit: ['tresor', 'strahl', 'jagd'].includes(s.a),
    });
    s.antw = s.a == 'pumpe' ? ['−1', '+1', '+5', '+10'] : s.bereit ? null : a.o;
    X.aktiv.antwN = s.a != 'pumpe' && s.antw ? s.antw.length : 0;
    Ton.spiel('station');
    if (!s.geheim) $('ansage').innerHTML = '';
    if (s.a == 'tresor') {
      $('frage').hidden = true;
      if (vorher) tresorAuf(s);
      else if (!s.geheim) ansage('Ein Tresor!<small>Geh hin und öffne ihn.</small>', 'hin', 2);
    } else zeigFrage();
    if (!vorher && !s.boss && !s.geheim) teufelSagt(zufall(TX.STATION), 3.4, 'wand', s);
  }
  const kurzeFrage = q => !/<svg|<br/.test(q) && q.replace(/<[^>]*>/g, '').length < 27;
  X.zeigFrage = zeigFrage;
  function zeigFrage(unterhalb = '', wie) {
    const { a, s } = X.aktiv,
      f = $('frage'),
      neu = f.hidden;
    f.className = neu ? 'neu' : '';
    const klar = X.aktiv.klar,
      weiter = '<button class="kn klein los2" id="bklar">Verstanden!</button>',
      flach = innerHeight < 520;
    f.innerHTML = `<div class="kopf">${kopf(a)}<span class="wie">${wie ?? TX.WIE[s.a]}</span>${klar ? (flach ? weiter : '') : `${unterhalb ? '' : '<button class="tipp" id="btipp">Tipp</button>'}${a.t.tr ? '<button class="tipp" id="brech">Rechner</button>' : ''}`}</div><div class="innen ${unterhalb ? 'zwei' : ''}"><div class="q ${kurzeFrage(a.t.q) ? 'k' : ''}">${frageText(a.t.q)}</div>${unterhalb && `<div class="unterh">${unterhalb}</div>`}</div>${klar && !flach ? `<div class="fuss">${weiter}</div>` : ''}`;
    /* Vorlesegeräte: Die Antworten stehen sonst nur im Spielfeld */
    if (s.antw && s.a != 'pumpe') f.insertAdjacentHTML('beforeend', `<p class="vor">Antworten: ${s.antw.map(x => x.h || x).join(', ')}</p>`);
    f.hidden = false;
    /* eine Nachricht vom Album wartet, bis die Aufgabe gelöst ist */
    postZurueck();
    const an = (id, fn) => {
      const b = $(id);
      if (b) b.onclick = fn;
    };
    an('btipp', () => {
      X.aktiv.tipp = true;
      Ton.spiel('klick');
      zeigFrage(hilfe(a, false));
    });
    an('brech', () => X.rechner());
    an('bklar', verstanden);
    beschriften();
  }
  /* Beschriftung der Antworten liegt als HTML über dem Bild, damit Brüche schön aussehen */
  function beschriften() {
    const s = X.aktiv && X.aktiv.s,
      b = $('labels');
    b.innerHTML = '';
    if (!s || s.a == 'pumpe') return;
    const l = s.a == 'jagd' ? s.karten.map(k => k.h) : s.antw;
    if (!l) return;
    for (const h of l) {
      const d = document.createElement('div'),
        n = Wg.text(h).length;
      d.innerHTML = h;
      const px = s.a == 'jagd' ? (n > 12 ? 17 : n > 8 ? 20 : 25) : n > 14 ? 16 : n > 10 ? 19 : n > 7 ? 23 : 28;
      /* auf kleinen Bildschirmen nie unter 15 Pixel; lange Antworten brechen um */
      d.style.fontSize = Math.max(px, 15 / X.z) + 'px';
      d.classList.toggle('lang', n > 8);
      b.append(d);
    }
  }
  function labelsLegen() {
    const a = X.aktiv,
      s = a && a.s;
    if (!s || (a.fertig && a.gut == null)) return;
    const y0 = { block: F.BLOCKU - 34, tuer: BODEN - 165, kanone: BODEN - 188 }[s.a];
    /* Steht der Rechenweg da, leuchtet das passende Schild mit: Zahl und Weg gehören zusammen */
    const zeigt = a.klar && s.antw && s.a != 'pumpe';
    $('labels').classList.toggle('gesperrt', s.sperre > 0 && s.a != 'jagd' && !zeigt);
    [...$('labels').children].forEach((d, i) => {
      let x, y;
      if (s.a == 'jagd') {
        [x, y] = F.karteOrt(s, i, X.W.t);
        d.hidden = !!s.karten[i].weg;
      } else {
        x = F.feld(X.W, s, i, a.antwN);
        y = y0 + (s.a == 'block' ? Math.sin(X.zeit * 2.4 + i) * 2.5 - (s.stups == i && s.stupsT > 0 ? 14 : 0) : 0);
      }
      d.style.transform = `translate(${(x - cam.x) * X.z}px,${(y - cam.y) * X.z}px) translate(-50%,-50%) scale(${X.z * (a.gut === i ? 1.2 : 1)})`;
      d.classList.toggle('aus', s.fehlt.includes(i));
      if (zeigt) {
        d.classList.toggle('richtig', a.a.o[i] === a.a.t.ah);
        d.classList.toggle('blass', a.a.o[i] !== a.a.t.ah && !s.fehlt.includes(i));
      }
    });
  }
  /* Abstieg erst melden, wenn das Kind den Rechenweg gelesen hat: nie zwei Texte gleichzeitig */
  let gleich = [];
  function melde(m) {
    for (const x of m) {
      if (x.art == 'ab' || x.art == 'basis') {
        X.lv.meld.push(x);
        gleich.push(x);
        continue;
      }
      if (x.art == 'ohneTipp')
        spaeter(1.6, () => ansage(`Fast geschafft: ${x.name}, Stufe ${x.l}!<small>Schaffst du die nächste ohne Tipp?</small>`, 'auf', 3));
      X.lv.meld.push(x);
      if (x.art == 'auf') {
        ansage(`${x.name}: Stufe ${x.l} geschafft!`, 'auf', 2.8);
        Ton.spiel('aufstieg');
        sprueh(X.W.h.x, X.W.h.y - 40, 40, BUNT, { v: 420, d: 1.1, a: 'p' });
      }
      if (x.art == 'zurueckZu') ansage(`Jetzt wieder: ${x.name}`, 'auf', 2.6);
    }
    if (X.S.L.neueKlasse) {
      ansage(`Neue Themen aus Klasse ${X.S.L.neueKlasse}!`, 'auf', 3);
      delete X.S.L.neueKlasse;
    }
    X.sichern();
  }
  function werten(ok, gab) {
    const v = X.aktiv;
    melde(L.werte(X.S.L, v.a, { ok, tipp: v.tipp, dt: X.zeit - v.t0, gab }));
    if (ok) {
      X.lv.rg++;
      X.zaehl('richtig');
      if (!v.tipp) X.zaehl('ohneTipp');
    } else {
      X.lv.rf++;
      X.serie = 0;
    }
  }

  /* Belohnung. Wer nach einem Fehler weiterprobiert, kommt weiter, bekommt aber nur zwei Münzen: Raten lohnt sich nicht */
  function lohn(x, y) {
    const v = X.aktiv,
      erst = v.fehler == 0;
    X.zaehl(v.s.a);
    if (!erst) {
      /* Dranbleiben zählt auch ein wenig */
      X.lv.mzr += 2;
      schrift(x, y - 46, 'Drangeblieben! +2', '#fff');
      Ton.spiel('richtig', 0);
      return;
    }
    if (v.runde == 2) {
      X.zaehl('gelernt');
      X.lv.mzr += 8;
      schrift(x, y - 46, 'Verstanden! +8', '#8dffb0', 26);
      Ton.spiel('richtig', 2);
      sprueh(x, y, 26, BUNT, { v: 340, d: 1, a: 'p' });
      return;
    }
    X.serie++;
    X.zaehl('serieMax', X.serie);
    const m = 8 + Math.min(X.serie, 6) * 2;
    X.lv.mzr += m;
    schrift(x, y - 46, X.serie > 1 ? `Serie ${X.serie}! +${m}` : `${zufall(TX.LOB)} +${m}`, '#ffe14d', 26);
    sprueh(x, y, 30, BUNT, { v: 340, d: 1, a: 'p' });
    Ton.spiel('richtig', X.serie - 1);
    const h = X.W.h;
    if (X.serie == 3) {
      h.schild = 1;
      X.zaehl('serie3');
      ansage('3er-Serie: Schild für dich!', 'gut', 1.9);
    }
    if (X.serie == 5) {
      h.magnet = 20;
      ansage('5er-Serie: Münzmagnet!', 'gut', 1.9);
    }
    if (X.serie == 7) {
      h.turbo = 8;
      ansage('7er-Serie: Turbo!', 'gut', 1.9);
    }
  }
  function geloest(e, i) {
    const v = X.aktiv,
      { s, a } = v,
      erst = v.fehler == 0;
    if (erst) werten(true);
    lohn(e.x, e.y);
    v.fertig = true;
    F.richtig(X.W, s, i);
    X.merken();
    halt = 0.05;
    /* Das richtige Schild bleibt groß und grün stehen, die anderen verblassen */
    if (v.antwN && s.a != 'jagd') {
      v.gut = i;
      [...$('labels').children].forEach((d, k) => d.classList.add(k == i ? 'richtig' : 'blass'));
      spaeter(1.1, () => {
        if (X.aktiv === v || !X.aktiv) $('labels').innerHTML = '';
      });
    } else $('labels').innerHTML = '';
    if (!s.boss && Math.random() < 0.7) teufelSagt(zufall(X.serie > 3 ? TX.SERIE : TX.RICHTIG), 2.4, 'flug');
    const f = $('frage');
    f.className = 'gut';
    f.innerHTML = `<div class="kopf">${kopf(a)}</div><div class="q">${frageText(a.t.q)}</div><div class="fuss">Richtig: <b>${a.t.ah}</b></div>`;
    spaeter(erst ? 1.5 : 2.6, () => {
      if (X.aktiv === v) {
        f.hidden = true;
        X.aktiv = null;
      }
    });
    hud();
  }
  /* 1. Fehler: kurzer Stopp und Tipp. 2. Fehler: ganzer Rechenweg, danach eine ähnliche Aufgabe */
  function daneben(e, i, gab, hinweis, grund) {
    const v = X.aktiv,
      { s, a } = v;
    v.fehler++;
    if (v.fehler == 1) werten(false, gab);
    if (i != null) F.falsch(X.W, s, i);
    else s.sperre = 2;
    if (s.a == 'strahl' || s.a == 'pumpe') s.sperre = 1.2;
    Ton.spiel('falsch');
    sprueh(e.x, e.y, 22, ['#3b3fb5', '#2f2a8c', '#5c60d6'], { v: 260 });
    if (!ruhig) X.wackel = 0.2;
    const nurNochEine = s.antw && s.a != 'pumpe' && s.fehlt.length >= a.o.length - 1;
    if (v.fehler > 1 || nurNochEine) {
      v.klar = true;
      s.sperre = 1e9;
      zeigFrage(hilfe(a, true), 'So geht’s');
    } else {
      const w = grund || (!hinweis && s.a != 'jagd' && Wg.warum(a.id, a.t, gab));
      zeigFrage((w ? `<p class="warum">${w}</p>` : '') + hilfe(a, false), hinweis || (w ? 'Schau mal:' : 'Schau dir den Tipp an'));
      if (!s.boss) teufelSagt(zufall(TX.FALSCH), 2.4, 'wand', s);
    }
    hud();
  }
  /* Rechenweg gelesen: ähnliche Aufgabe an derselben Station. Nach der zweiten Runde geht die Wand auf jeden Fall auf */
  function verstanden() {
    /* Geht hier etwas schief, öffnet sich die Wand. Kein Kind bleibt stecken */
    try {
      naechste();
    } catch (e) {
      console.error(e);
      retten();
    }
  }
  function naechste() {
    const v = X.aktiv;
    if (!v || !v.klar || v.fertig) return;
    const s = v.s;
    Ton.spiel('klick');
    v.klar = false;
    if (s.boss) {
      s.verloren = true;
      v.fertig = true;
      X.aktiv = null;
      $('frage').hidden = true;
      $('labels').innerHTML = '';
      return;
    }
    if (v.runde == 1) {
      const g = gleich.pop();
      gleich = [];
      fragen(s, v.a);
      ansage(
        !g
          ? 'Jetzt du: eine ähnliche Aufgabe'
          : g.art == 'ab'
            ? `Jetzt du: ${g.name}, Stufe ${g.l}`
            : `Erst kurz: ${g.name}<small>Damit wird ${g.vonName} leichter.</small>`,
        'hin',
        g ? 2.8 : 1.6,
      );
      return;
    }
    v.fertig = true;
    X.aktiv = null;
    $('frage').hidden = true;
    $('labels').innerHTML = '';
    ansage('Weiter geht’s! Das üben wir später noch mal.', 'hin', 2.2);
    X.W.h.flug = null;
    X.W.h.verdeckt = 0;
    const art = s.a;
    s.a = 'frei';
    F.richtig(X.W, s, 0);
    s.a = art;
  }

  function antwort(e) {
    const v = X.aktiv;
    if (!v || v.fertig || v.klar || e.s !== v.s) return;
    const { s, a } = v;
    if (s.a == 'strahl') {
      if (e.i == s.skala.i) return geloest(e, e.i);
      return daneben(
        e,
        e.i,
        RHA.f(RHA.rd(s.skala.lo + e.i * s.skala.s, 5)),
        e.i < s.skala.i ? 'Noch zu klein. Geh nach rechts ▶' : 'Zu groß. Geh nach links ◀',
      );
    }
    if (s.a == 'pumpe') {
      if (s.wert == a.t.chk.v) return geloest(e, 0);
      return daneben(e, null, String(s.wert), s.wert < a.t.chk.v ? 'Noch zu klein. Pump weiter!' : 'Zu groß. Lass Luft ab!');
    }
    if (a.o[e.i] === a.t.ah) geloest(e, e.i);
    else daneben(e, e.i, a.o[e.i]);
  }
  function pumpen(e) {
    const s = e.s,
      plus = [-1, 1, 5, 10][e.i],
      neu = Math.max(0, Math.min(99, s.wert + plus));
    Ton.spiel(neu == s.wert ? 'kopf' : 'pumpe', neu);
    s.wert = neu;
    schrift(e.x, e.y - 40, ['−1', '+1', '+5', '+10'][e.i], '#ffe14d', 24);
  }
  function karteGefangen(e) {
    const v = X.aktiv,
      s = e.s;
    if (!v || v.fertig || v.klar || s !== v.s) return;
    if (!e.ok) return daneben(e, null, s.karten[e.i].h, null, Wg.karte(v.a.t.q, s.karten[e.i].h));
    Ton.spiel('plopp');
    sprueh(e.x, e.y, 14, ['#74c0fc', '#fff'], { v: 200, g: 0 });
    const offen = s.karten.filter(k => k.ok && !k.weg).length;
    if (offen) schrift(e.x, e.y - 30, 'Noch ' + offen, '#fff', 24);
    else geloest(e, 0);
  }

  /* ---- Tresor: Ergebnis selbst eintippen ---- */
  let getippt = '';
  function tresorAuf(s) {
    const v = X.aktiv;
    if (!v || v.s !== s || v.fertig) return;
    const a = v.a;
    X.modus = 'tresor';
    postZurueck();
    loslassen();
    getippt = '';
    v.t0 = X.zeit;
    $('ansage').innerHTML = '';
    const tasten = ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', 'OK', '0', ','];
    X.zeig(
      `<div class="karte tresor"><button class="zu" id="tzu" aria-label="Zurück ins Level">✕</button><div><h2>Knack den Tresor!</h2><div class="kopf mitte">${kopf(a)}</div><div class="grossq">${a.t.q}</div><div id="thilfe">${v.fehler || v.tipp ? hilfe(a, false) : '<button class="tipp" id="ttipp">Tipp</button>'}</div>${a.t.tr ? '<button class="tipp" id="trech">Rechner</button>' : ''}</div>
      <div><div class="anz"><span id="anz">?</span>${a.t.unit ? `<small>${a.t.unit}</small>` : ''}</div><div class="tast">${tasten.map(x => `<button class="kn${x == 'OK' ? ' ok' : ''}${x == '0' ? ' breit' : ''}" data-t="${x}">${x}</button>`).join('')}</div></div></div>`,
      'dunkel',
    );
    $('tzu').onclick = tresorVerlassen;
    if ($('ttipp'))
      $('ttipp').onclick = () => {
        v.tipp = true;
        $('thilfe').innerHTML = hilfe(a, false);
      };
    if ($('trech')) $('trech').onclick = () => X.rechner();
    ueb.querySelectorAll('[data-t]').forEach(b => {
      b.onclick = () => tresorTipp(b.dataset.t);
    });
  }
  const tresorVerlassen = () => {
    if (X.aktiv.klar) return;
    X.zu();
    X.modus = 'spiel';
    X.anknuepfen();
  };
  function tresorTaste(e) {
    if (e.key == 'Escape') {
      e.preventDefault();
      tresorVerlassen();
      return;
    }
    if (e.key == 'Enter' && $('tweiter')) {
      e.preventDefault();
      $('tweiter').click();
      return;
    }
    const t = { Enter: 'OK', Backspace: '⌫', '-': '−', '.': ',', ',': ',' }[e.key] || (/^\d$/.test(e.key) ? e.key : '');
    if (t) {
      e.preventDefault();
      tresorTipp(t);
    }
  }
  function tresorTipp(t) {
    const v = X.aktiv,
      anz = $('anz');
    if (!v || v.klar || v.fertig || !anz) return;
    anz.parentNode.classList.remove('nein');
    Ton.spiel('klick');
    if (t == 'OK') {
      if (getippt && getippt != '−') tresorPruefen(v, anz);
      return;
    }
    if (t == '⌫') getippt = getippt.slice(0, -1);
    else if (t == '−') getippt = getippt[0] == '−' ? getippt.slice(1) : '−' + getippt;
    else if (getippt.length < 9 && !(t == ',' && getippt.includes(','))) getippt += t;
    anz.textContent = getippt || '?';
  }
  function tresorPruefen(v, anz) {
    if (L.pruefe(v.a, getippt)) {
      if (v.fehler == 0) werten(true);
      v.klar = true;
      anz.textContent = getippt + ' ✓';
      return setTimeout(() => tresorZu(true), 450);
    }
    v.fehler++;
    const falsch = getippt;
    if (v.fehler == 1) werten(false, falsch);
    Ton.spiel('falsch');
    void anz.offsetWidth;
    anz.parentNode.classList.add('nein');
    getippt = '';
    const w = v.fehler == 1 && Wg.warum(v.a.id, v.a.t, falsch);
    $('thilfe').innerHTML = (w ? `<p class="warum">${w}</p>` : '') + hilfe(v.a, v.fehler > 1);
    if (v.fehler > 1) {
      v.klar = true;
      $('thilfe').insertAdjacentHTML('beforeend', '<button class="kn klein los2" id="tweiter">Verstanden!</button>');
      $('tweiter').onclick = () => tresorZu(false);
    }
  }
  function tresorZu(ok) {
    const v = X.aktiv,
      s = v.s,
      erst = v.fehler == 0;
    X.zu();
    X.modus = 'spiel';
    X.anknuepfen();
    if (!ok) {
      verstanden();
      return;
    }
    lohn(s.mx + K, BODEN - 90);
    v.fertig = true;
    if (erst) for (let i = 0; i < 14; i++) X.W.obj.push({ a: 'muenze', x: s.mx + K - 100 + (i % 7) * 34, y: BODEN - 170 - Math.floor(i / 7) * 36 });
    F.richtig(X.W, s, 0);
    X.aktiv = null;
    hud();
  }

  /* ---- Ereignisse der Welt ---- */
  /* Zahlenlauf, Floß und Ritt werten: Themenaufgaben zählen für den Lernstand, Kopfrechnen für die Blitzreihen */
  function laufWerten(b, ok, gab) {
    if (!b.a) return L.blitzWerte(X.S.L, b, ok);
    melde(L.werte(X.S.L, b.a, { ok, tipp: false, dt: 6, gab: gab || '' }));
    X[ok ? 'zaehl' : 'sichern'](ok ? 'richtig' : undefined);
  }
  /* Zwei Fehler hintereinander: ab jetzt geht es ruhiger */
  function pech(ok) {
    X.lv.pech = ok ? 0 : (X.lv.pech || 0) + 1;
    if (X.lv.pech > 1) X.W.ruhig = true;
  }
  const EREIGNIS = {
    sprung(e, staub) {
      sprueh(e.x, e.y, 5, staub, { v: 90, d: 0.35, g: 0 });
      spur(e.x, e.y, 6);
      X.W.h.sq = -0.2;
      X.zaehl('sprung');
    },
    doppel(e) {
      sprueh(e.x, e.y, 12, '#fff', { v: 150, d: 0.4, g: 0 });
      spur(e.x, e.y, 10);
      X.W.h.dr = 6.28;
    },
    landung(e, staub) {
      sprueh(e.x, e.y, e.stark ? 9 : 4, staub, { v: 120, d: 0.4, g: 0 });
      X.W.h.sq = e.stark ? 0.3 : 0.18;
    },
    muenze(e) {
      sprueh(e.x, e.y, 5, '#ffe066', { v: 120, d: 0.35, g: 0, r: 3.5 });
      X.zaehl('muenze');
      hud();
    },
    stern(e) {
      sprueh(e.x, e.y, 26, ['#ffe14d', '#fff'], { v: 300, d: 0.9, a: 's2', r: 8 });
      schrift(e.x, e.y - 30, 'Stern!', '#ffe14d', 28);
      halt = 0.07;
      X.zaehl('stern');
      hud();
    },
    besiegt(e) {
      sprueh(
        e.x,
        e.y,
        16,
        { s: '#a5e8ff', g: '#ff8fa3', l: '#ff922b', k: '#3b5bdb', h: '#12b886', f: '#e64980', t: '#495057', r: '#f03e3e' }[e.typ],
        { v: 260, r: 6 },
      );
      const ko = e.kette > 1 && e.wie == 'sprung';
      schrift(
        e.x,
        e.y - 24,
        e.herz ? 'Extra-Herz!' : ko ? `${e.kette}er-Kombo! +${e.mz}` : `${zufall(['Platsch!', 'Flatsch!', 'Quietsch!', 'Pitsch!'])} +1`,
        ko ? '#ffe14d' : '#fff',
        ko ? 26 : 22,
      );
      halt = 0.06;
      Ton.spiel('besiegt', e.kette);
      if (e.kette > 1) X.zaehl('kombo', 1);
      hud();
      X.zaehl('klecks');
      X.zaehl(e.typ);
      return true;
    },
    autsch(e) {
      getroffen(e);
    },
    sturz(e) {
      getroffen(e);
      X.zaehl('sturz');
      Ton.spiel('autsch');
    },
    bruecke(e) {
      sprueh(e.x, e.y - 10, 16, ['#ffd43b', '#fff3bf'], { v: 260 });
      Ton.spiel('gabe');
      ansage('Ein Lineal als Brücke!<small>Jetzt kannst du hinüberlaufen.</small>', 'hin', 2.4);
    },
    tot(e) {
      getroffen(e);
      if (X.lv.o.endlos) spaeter(0.9, X.endlosEnde);
    },
    welle(e) {
      sprueh(e.x - 30, e.y - 40, 30, ['#2f2a8c', '#5b54e6'], { v: 360, r: 8 });
      hud();
    },
    wieder(e) {
      if ($('frage').className == 'blitzf') $('frage').hidden = true;
      hud();
      if (e.blase) ansage('Schutzblase!<small>Sie hilft dir über diese Stelle.</small>', 'hin', 2.2);
    },
    kiste(e) {
      sprueh(e.x, e.y, 12, ['#e29a4b', '#a9611f'], { v: 240 });
      X.zaehl('kiste');
    },
    feder() {
      X.zaehl('feder');
    },
    gabe(e) {
      ansage({ schild: 'Schild', magnet: 'Münzmagnet', turbo: 'Turbo' }[e.g] + '!', 'gut', 1.2);
    },
    stoss(e) {
      sprueh(e.x - X.W.h.blick * 20, e.y - 22, 10, ['#fff', '#ffe066'], { v: 160, d: 0.35, g: 0 });
    },
    broesel(e) {
      sprueh(e.x, e.y, 8, '#ffe98a', { v: 100 });
    },
    puff(e) {
      sprueh(e.x, e.y, 24, ['#fff', '#ced4da'], { v: 240, d: 0.7, g: -60, r: 10 });
    },
    knall(e) {
      EREIGNIS.puff(e);
      sprueh(e.x, e.y, 14, BUNT, { v: 420 });
      beben(0.3);
    },
    plopp(e) {
      sprueh(e.x, e.y, 18, BUNT, { v: 220, g: 0 });
    },
    wandweg(e) {
      for (let y = 60; y < 620; y += 60) sprueh(e.x, y, 5, ['#2f2a8c', '#4e49c9'], { v: 200, r: 8 });
    },
    platsch(e) {
      sprueh(e.x, e.y - 4, 6, '#3b3fb5', { v: 110, d: 0.35 });
    },
    bums(e, staub) {
      beben(0.35);
      sprueh(e.x, e.y, 18, staub, { v: 280, g: 200 });
    },
    bosstreffer(e) {
      halt = 0.12;
      beben(0.4);
      sprueh(e.x, e.y, 50, ['#3b3fb5', '#ff6b6b', '#ffd43b'], { v: 460, r: 8 });
    },
    bossmuede() {
      ansage('Er ist müde! Jetzt!', 'gut', 1.4);
    },
    bossoffen() {
      ansage(X.W.kraft.stoss ? 'Jetzt! Hüpf drauf oder stoß zu!' : 'Jetzt! Hüpf ihm auf den Kopf!', 'gut', 2.2);
      teufelSagt(zufall(TX.BOSSSCHLAG), 2.4, 'boss');
    },
    bosswach() {
      ansage('Er ist wieder wach!<small>Gleich kriegst du ihn.</small>', 'hin', 2);
    },
    ritt(e) {
      teufel = null;
      sprueh(e.x, e.y, 20, ['#fff', '#ffe066'], { v: 260, d: 0.6, g: 0 });
      ansage(`Raketenritt!<small>${finger() ? 'Halte Sprung' : 'Halte die Leertaste'}: hoch. Loslassen: runter.</small>`, 'auf tief', 3);
      Ton.spiel('gabe');
      return true;
    },
    ab(e) {
      sprueh(e.x, e.y, 16, BUNT, { v: 260, d: 0.8, a: 'p' });
      ansage('Super geflogen!', 'gut', 1.4);
      Ton.spiel('doppel');
      return true;
    },
    /* Rechnen im Flug und auf dem Wasser: Kopfrechnen aus der Blitzbahn */
    torfrage({ o, wie: n }) {
      /* Eine verpasste Aufgabe kommt an der nächsten Stelle noch einmal */
      /* Im Lauf ist jede zweite Aufgabe aus dem aktuellen Thema, sonst Kopfrechnen */
      X.lv.laufNr = (X.lv.laufNr || 0) + (n == 4);
      const b = (n != 2 && X.lv.nochmal) || (n == 4 && X.lv.laufNr % 2 && L.lauf(X.S.L)) || L.blitz(X.S.L),
        gut = b.o.find(x => x.v === b.v),
        rest = b.o.filter(x => x.v !== b.v).slice(0, n == 2 ? 1 : 2);
      /* Die Karte gehört ab jetzt dieser Aufgabe, eine gelöste Station räumt sie nicht mehr weg */
      if (X.aktiv && X.aktiv.fertig) X.aktiv = null;
      $('labels').innerHTML = '';
      X.lv.nochmal = null;
      o.b = b;
      o.wahlen = [gut, ...rest].map(x => ({ h: x.h, ok: x.v === b.v })).sort(() => Math.random() - 0.5);
      teufel = null;
      $('ansage').innerHTML = '';
      const f = $('frage');
      f.className = 'blitzf';
      f.innerHTML = `<div class="kopf"><span class="wie mitte">${n == 2 ? (finger() ? 'Oben oder unten? ◀ bremst' : 'Oben oder unten? ← bremst') : n == 4 ? 'Spring an die richtige Zahl!' : 'Fang die richtige Zahl!'}</span></div><div class="q gross">${b.q}</div><p class="vor">Antworten: ${o.wahlen.map(x => x.h).join(', ')}</p>`;
      f.hidden = false;
      Ton.spiel('station');
      return true;
    },
    tor({ o, i, x, y }) {
      const f = $('frage'),
        b = o.b,
        ok = !!b && i >= 0 && o.wahlen[i].ok;
      o.t0 = X.zeit;
      if (!b) return true;
      const erst = !o.fehlt;
      if (i >= 0 && erst) laufWerten(b, ok);
      else if (i < 0) X.lv.nochmal = b;
      /* Zwei Fehler hintereinander: ab jetzt geht es ruhiger */
      pech(ok);
      f.querySelector('.q').innerHTML =
        `${/□/.test(b.q) ? b.q.replace('□', `<b class="gruen">${b.h}</b>`) : `${b.q} = <b class="gruen">${b.h || RHA.f(b.v)}</b>`}`;
      const tp = f.querySelector('.kurz');
      if (tp) tp.remove();
      if (ok) {
        X.lv.tore = (X.lv.tore || 0) + 1;
        X.lv.mzr += erst ? 5 : 2;
        X.zaehl('blitz');
        X.zaehl('tor');
        sprueh(x, y, 30, BUNT, { v: 380, a: 'p' });
        schrift(x, y - 60, erst ? 'Richtig! +5' : 'Drangeblieben! +2', '#ffe14d', 28);
        Ton.spiel('richtig', X.lv.tore);
      } else if (i >= 0) {
        X.W.h.bremse = 1.6;
        sprueh(x, y, 34, ['#3b3fb5', '#2f2a8c', '#5c60d6'], { v: 320, r: 8 });
        schrift(x, y - 60, 'Platsch!', '#fff', 26);
        Ton.spiel('falsch');
      }
      spaeter(ok ? 0.8 : 1.9, () => {
        if (f.className == 'blitzf' && !X.W.obj.some(q => q !== o && q.frage && !q.zu)) f.hidden = true;
      });
      hud();
      return true;
    },
    zahlplatz({ o, i, x, y }) {
      const b = o.b;
      if (!b) return true;
      if (o.fehlt == 1) {
        laufWerten(b, false, o.wahlen[i].h);
        pech(false);
      }
      sprueh(x, y, 34, ['#3b3fb5', '#2f2a8c', '#5c60d6'], { v: 320, r: 8 });
      schrift(x, y - 60, 'Platsch!', '#fff', 26);
      Ton.spiel('falsch');
      /* kleiner Anstoß statt Lösung, dann weiter versuchen */
      const t = b.a ? b.a.t : { q: b.q + ' =', ah: RHA.f(b.v), chk: { t: 'num', v: b.v } },
        z = Wg.tipp(b.a ? b.a.id : 'nat', t),
        f = $('frage');
      if (f.className == 'blitzf' && z && z.length && !f.querySelector('.kurz'))
        f.insertAdjacentHTML('beforeend', `<p class="kurz">${z[z.length - 1]}</p>`);
      return true;
    },
    rutsch(e) {
      sprueh(e.x, e.y - 10, 14, ['#fff', '#a5e8ff'], { v: 260 });
      schrift(e.x, e.y - 40, 'Huiii!', '#fff', 24);
      Ton.spiel('feder');
      return true;
    },
    blubb(e) {
      sprueh(e.x, e.y + 20, 7, ['#ff922b', '#ffd43b'], { v: 200, d: 0.5 });
      return true;
    },
    wellekommt() {
      ansage('Die Tinte kommt!<small>An den Rechenstationen wartet sie auf dich.</small>', 'hin', 2.6);
      Ton.spiel('grollen');
      return true;
    },
    floss() {
      teufel = null;
      ansage('Floßfahrt!<small>Hüpf über alles, was im Weg ist.</small>', 'auf', 2.8);
      Ton.spiel('gabe');
      return true;
    },
    klirr(e) {
      sprueh(e.x, e.y, 14, ['#9ff3ff', '#c77dff', '#fff'], { v: 260 });
    },
    spitz() {
      X.zaehl('spitz');
      return true;
    },
    geheim(e) {
      /* Eine offene Aufgabe bleibt draußen und kommt beim Zurückkommen neu */
      X.aktiv = null;
      $('frage').hidden = true;
      $('labels').innerHTML = '';
      $('ansage').innerHTML = '';
      if (e.rein) {
        if (!X.lv.geheim) {
          X.lv.geheim = true;
          X.zaehl('geheim');
        }
        ansage('Geheimraum!<small>Knack den Tresor. Dahinter liegt der Schatz.</small>', 'auf', 2.8);
        Ton.spiel('gabe');
      }
      teufel = null;
      cam.x = e.x - X.vw * 0.42;
      cam.y = BODEN + unten - X.vh;
    },
    bosslacht() {
      ansage('Er verschnauft. Gleich noch mal!', 'hin', 1.8);
    },
    bosstot(e) {
      Ton.spiel('aufstieg');
      X.zaehl('boss');
      for (let i = 0; i < 5; i++)
        spaeter(i * 0.38, () => sprueh(e.x + (Math.random() - 0.5) * 160, e.y - 40 - Math.random() * 80, 34, BUNT, { v: 420, d: 1.2, a: 'p' }));
    },
    ziel() {
      fertig();
    },
    station(e) {
      fragen(e.s);
      return true;
    },
    antwort(e) {
      antwort(e);
      return true;
    },
    pumpe(e) {
      pumpen(e);
      return true;
    },
    karte(e) {
      karteGefangen(e);
      return true;
    },
    tresor(e) {
      tresorAuf(e.s);
      return true;
    },
  };
  /* gekaufte Sprungspur */
  const SPUR = {
    sterne: [['#ffe14d', '#fff'], 's2', 7],
    herzen: [['#ff6b9d', '#ffc2d6'], 'h', 7],
    noten: [['#4dabf7', '#cc5de8', '#51cf66'], 'n', 18],
    konfetti: [BUNT, 'p', 6],
  };
  const spur = (x, y, n) => {
    const s = SPUR[X.S.spur];
    if (s) sprueh(x, y - 6, n, s[0], { v: 130, d: 0.8, g: 60, a: s[1], r: s[2] });
  };
  const beben = s => {
    if (!ruhig) X.wackel = s;
  };
  const getroffen = e => {
    sprueh(e.x, Math.min(e.y, F.H * K) - 20, 12, '#ff8787', { v: 240 });
    beben(0.25);
    hud();
  };
  /* gibt eine Behandlung true zurück, hat sie ihren Ton schon selbst gespielt */
  function ereignis(e) {
    const f = EREIGNIS[e.n];
    if (!(f && f(e, G.WELTEN[X.W.welt].staub))) Ton.spiel(e.n);
  }

  /* Mitten im Level weg? Fähnchen, Sterne und Münzen sind beim nächsten Mal wieder da */
  X.merken = () => {
    const l = X.lv,
      W = X.W;
    if (!l || !W || l.bezahlt || typeof l.n != 'number' || l.o.tag || l.o.endlos || W.fertig || W.h.cpNr == null || W.h.geheim) return;
    X.S.mitte = {
      w: l.w,
      n: l.n,
      o: { tinte: !!l.o.tinte },
      cp: W.h.cpNr,
      offen: W.stationen.filter(s => s.offen).map(s => s.nr),
      sterne: [...W.h.sterne],
      mz: W.h.muenzen,
      mzr: l.mzr,
      rg: l.rg,
      rf: l.rf,
      zeit: Math.round(l.zeit),
    };
    X.sichern();
  };
  X.fortsetzen = () => {
    const m = X.S.mitte;
    X.levelStart(m.w, m.n, m.o);
    const W = X.W,
      h = W.h,
      s = W.stationen[Math.min(m.cp, W.stationen.length - 1)];
    for (const q of W.stationen)
      if (m.offen.includes(q.nr)) {
        F.richtig(W, Object.assign(q, { a: 'frei' }), 0);
        q.t = 9;
      }
    W.ev = [];
    h.x = s.offen ? s.wx + 80 : s.links - 40;
    h.sicher = { x: h.x, y: h.y };
    h.cp = { ...h.sicher };
    h.cpNr = s.nr;
    h.muenzen = m.mz;
    h.sterne = m.sterne;
    for (const o of W.obj) if ((o.a == 'stern' && m.sterne.includes(o.nr)) || (o.a == 'muenze' && o.x < h.x)) o.weg = true;
    if (W.welle) W.welle = { x: h.x - 700, t: -4 };
    Object.assign(X.lv, { mzr: m.mzr, rg: m.rg, rf: m.rf, zeit: m.zeit });
    tier = { x: h.x - 40, y: h.y - 60 };
    cam.x = h.x - X.vw * 0.4;
    warte = [];
    teufel = null;
    $('ansage').innerHTML = '';
    ansage(`Weiter geht’s!<small>${G.WELTEN[m.w].name} · ${m.n}</small>`, '', 2);
    hud();
  };

  /* ---- Level geschafft ---- */
  X.einloesen = () => {
    const l = X.lv;
    if (!l || l.bezahlt) return 0;
    const m = X.modus == 'blitz' || l.n == 'blitz' ? X.BL.mz : X.W.h.muenzen + l.mzr;
    l.bezahlt = true;
    X.S.mitte = null;
    X.S.mz += m;
    X.sichern();
    return m;
  };
  function fertig() {
    const W = X.W,
      i = X.lv,
      S = X.S,
      h = W.h;
    let bonus = 0,
      neueWelt = 0;
    X.zaehl('level');
    X.behalten();
    if (W.thema == 'welle') X.zaehl('welle');
    if (W.thema == 'dunkel') X.zaehl('dunkel');
    if (i.o.tag) {
      if (S.tag != X.tagHeute()) {
        S.tag = X.tagHeute();
        bonus = 60;
      }
    } else {
      const k = X.lkey(i.w, i.n, i.o.tinte),
        erstes = !S.lv[k],
        l = S.lv[k] || { st: [] };
      if (erstes && i.n == 'boss') bonus = 150;
      if (erstes && i.n == 'boss' && i.w < X.WELTEN) {
        neueWelt = i.w + 1;
        S.wo = neueWelt;
      }
      if (erstes && i.n == 'stern') bonus = 100;
      if (i.n != 'stern') l.st = [...new Set([...l.st, ...h.sterne])];
      if (i.geheim) l.g = 1;
      /* Bestzeit ohne die Zeit an den Rechenstationen: Schnell rechnen bringt nichts, schnell laufen schon */
      const z = Math.round(i.zeit * 10) / 10;
      i.altZeit = S.zeiten[k] || 0;
      if (!i.altZeit || z < i.altZeit) S.zeiten[k] = z;
      S.lv[k] = l;
    }
    i.mzr += bonus;
    const muenzen = X.einloesen();
    Ton.spiel('sieg');
    teufel = null;
    for (let q = 0; q < 4; q++)
      spaeter(q * 0.26, () => sprueh(h.x + (Math.random() - 0.5) * 300, h.y - 150 - Math.random() * 120, 26, BUNT, { v: 300, d: 1.4, a: 'p' }));
    spaeter(1.3, () => {
      X.modus = 'ergebnis';
      X.ergebnis({ muenzen, sterne: h.sterne, neueWelt });
    });
  }

  /* ---- Kamera ---- */
  const OBEN = { block: 222, pumpe: 222, tuer: 208, kanone: 220, jagd: 242, strahl: 118, tresor: 190 };
  const imSchritt = o => {
    const p = Math.min(1, rest / DT);
    return o.vorX == null || Math.abs(o.x - o.vorX) > 90 || Math.abs(o.y - o.vorY) > 90
      ? [o.x, o.y]
      : [o.vorX + (o.x - o.vorX) * p, o.vorY + (o.y - o.vorY) * p];
  };
  function kamera(d) {
    const W = X.W,
      h = W.h,
      [hx, hy] = imSchritt(h),
      a = W.stationen.find(s => s.aktiv && !s.offen);
    let { vw, vh } = X;
    let x = hx - vw * 0.42 + h.blick * vw * 0.07 + h.vx * 0.18,
      y = BODEN + unten - vh;
    if (a && !a.boss) {
      const m = a.a == 'tresor' ? a.mx + K : a.mx;
      x = vw > 900 ? Math.min(hx - vw * 0.4, m - vw / 2 + 60) : m - vw / 2 - (a.a == 'strahl' && finger() && !hochkant() ? 30 : 0);
      if (Math.abs(hx - (x + vw / 2)) > vw / 2 - 50) x = hx - vw / 2 + Math.sign(x + vw / 2 - hx) * (vw / 2 - 60);
    }
    if (W.boss) {
      const mitte = 11 * K,
        b = W.boss,
        nahe = ['frage', 'benommen', 'muede'].includes(b.phase);
      /* Hochkant zoomt das Bild weich mit: Beide bleiben ganz zu sehen */
      if (hochkant()) {
        const soll = nahe ? 760 : Math.max(760, Math.min(960, Math.abs(b.x - hx) + 270)),
          bw = X.bossW || 960;
        X.bossW = bw + (soll - bw) * Math.min(1, d * 2.5);
        const r = $('buehne').clientWidth,
          rh = $('buehne').clientHeight;
        X.z = Math.min(rh / 560, r / X.bossW);
        vw = X.vw = r / X.z;
        vh = X.vh = rh / X.z;
        y = BODEN + unten - vh;
      }
      const eng = vw <= 22 * K;
      x = !eng ? mitte - vw / 2 : nahe ? Math.max(hx - vw + 50, Math.min(hx - 50, 566 - vw / 2)) : (hx + b.x) / 2 - vw / 2;
    }
    if (h.floss && !h.ritt && W.zonen.some(q => q.a == 'floss' && hx > q.x0 && hx < q.x1))
      x = hx - vw * (vw < 700 && W.obj.some(o => o.a == 'zahlen' && o.frage && !o.zu) ? 0.14 : 0.3);
    /* Rechnen im Lauf: alle drei Zahlen sollen zu sehen sein */
    const zl = !a && !h.geheim && W.obj.find(o => o.a == 'zahlen' && o.land && o.frage && !o.zu);
    if (zl) x = Math.min(hx - 60, zl.x + 4.4 * K - vw / 2);
    if (h.ritt) {
      x = hx - vw * 0.27;
      y = Math.min(BODEN + unten - vh, Math.max(-20, hy - vh * 0.5));
      if (frageU) y = Math.min(y, F.TOR[0][0] - 10 - frageU / X.z);
    } else if (hy - y < vh * 0.38 && !a) y = hy - vh * 0.38;
    /* Antworten nie unter der Aufgabenkarte: Welt so weit nach unten schieben, wie der Boden noch zu sehen bleibt */
    if (a && frageU) y = Math.max(BODEN + 34 - vh, Math.min(y, BODEN - (OBEN[a.a] || 200) - frageU / X.z - 8));
    /* dasselbe beim Rechnen im Lauf: hohe Zahlen nie hinter der Karte */
    if (zl && frageU)
      y = Math.max(BODEN + 34 - vh, Math.min(y, Math.min(...W.obj.filter(o => o.a == 'zahl' && o.g === zl).map(o => o.y0)) - 62 - frageU / X.z));
    const [lo, hi] = F.grenzen(W),
      l = (hi - lo) * 1 - vw;
    x = l < 0 ? lo + l / 2 : Math.max(lo, Math.min(lo + l, x));
    cam.x += (x - cam.x) * Math.min(1, d * 6);
    cam.y += (y - cam.y) * Math.min(1, d * (h.boden ? 6 : 3.2));
  }
  X.kamera = kamera;

  /* ---- Zeichnen ---- */
  const held = h => ({
    vx: h.vx,
    vy: h.vy,
    boden: h.boden,
    t: X.zeit,
    blick: h.blick,
    skin: X.S.skin,
    cape: X.S.cape,
    hut: X.S.hut,
    stoss: h.stoss,
    gleitet: h.gleitet,
    jubel: X.W.fertig,
    sq: h.sq || 0,
    dreh: h.flug ? h.flug.t * 6.283 : h.dr || 0,
    aua: h.stumm > 0 || h.tot > 0,
    leer: h.boden && Math.abs(h.vx) < 5,
  });
  function stationenMalen(W, x0, y0, sicht) {
    const t = X.zeit;
    for (const s of W.stationen) {
      if ((s.boss && !s.aktiv) || !sicht(s.mx, 700)) continue;
      if (s.a == 'tresor') G.tresor(c, s.mx + K - x0, BODEN - y0, t, s.offen, s.nah == 0);
      else if (s.a == 'jagd') {
        if (s.karten && !s.offen) G.karten(c, W, s, x0, y0, t);
      } else if (s.a == 'pumpe') {
        if (!s.offen) G.pumpe(c, W, s, x0, y0, t);
      } else if (s.a != 'strahl') {
        const n = s.antw ? s.antw.length : 3;
        if (s.antw ? !s.offen || s.t < 1 || s.a != 'block' : s.a != 'block') for (let i = 0; i < n; i++) G.antwort(c, W, s, i, n, x0, y0, t);
      }
    }
  }
  function kugel(o, i, x, y, platz) {
    const w = o.wahlen;
    if (platz && !o.zu) return G.zahlkugel(c, x, y, w ? w[i].h : '?', G.AF[i], 2);
    G.zahlkugel(c, x, y, w ? w[i].h : '?', G.AF[i], !o.zu ? 0 : w && w[i].ok ? 1 : o.wahl == i ? 3 : 2);
  }
  function objekt(o, x0, y0) {
    const t = X.zeit,
      h = X.W.h,
      dunkel = [2, 5, 6].includes(X.W.welt),
      [ox, oy] = imSchritt(o),
      x = ox - x0,
      y = oy - y0;
    switch (o.a) {
      case 'muenze':
        return G.muenze(c, x, y, t);
      case 'tor':
        for (const i of [0, 1]) kugel(o, i, x, (F.TOR[i][0] + F.TOR[i][1]) / 2 - y0 + Math.sin(t * 3 + i) * 3);
        return;
      case 'zahl':
        if (!o.g.zu || t - o.g.t0 < 1.3) kugel(o.g, o.k, x, y + Math.sin(t * 2.4 + o.k) * 6, o.platz);
        return;
      case 'stern':
        return G.stern(c, x, y, t, o.hatte ? 14 : 21);
      case 'gegner':
        return G.gegner(c, o, x, y, h.x, dunkel);
      case 'feder':
        return G.feder(c, x, y, o.t);
      case 'falle':
        return G.falle(c, o, x, y, t, y0, BODEN - y0);
      case 'faehre':
        if (o.floss) return G.floss(c, o, x, y + Math.sin(t * 2.4) * 1.5, X.W.welt, t);
        return G.faehre(c, o, x, y, t);
      case 'gabe':
        return o.g == 'muenze' ? G.muenze(c, x, y, t) : G.gabe(c, o.g, x, y, t);
      case 'loch':
        return G.loch(c, x, y, t, X.W.amLoch === o, !o.rein);
      case 'fahne':
        return G.fahne(c, x, y, o.s.aktiv || o.s.offen, t);
    }
  }
  function heldMalen(h, x, y) {
    const t = X.zeit;
    if (h.verdeckt > 0 || (h.tot > 0 && h.tot < 0.7) || (h.unv > 0 && h.stumm <= 0 && Math.floor(t * 14) % 2)) return;
    const z = held(h);
    if (h.stoss > 0 || h.turbo > 0)
      for (let i = 1; i < 4; i++) {
        c.globalAlpha = 0.24 - i * 0.05;
        G.fibo(c, x - h.vx * 0.022 * i, y - h.vy * 0.022 * i, z);
        c.globalAlpha = 1;
      }
    if (h.ritt) G.rakete(c, x + 4, y + 10, Math.max(-0.4, Math.min(0.4, h.vy / 800)), t, z);
    else G.fibo(c, x, y, z);
    if (h.schild || h.blase > 0) {
      const b = h.blase > 0;
      G.el(c, x, y - 26, b ? 46 : 39);
      c.fillStyle = b ? '#ffe06633' : '#4dabf733';
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = b ? '#ffe066' : '#a5d8ff';
      c.stroke();
    }
    if (h.magnet > 0) {
      c.globalAlpha = 0.35;
      G.el(c, x, y - 24, 56 + Math.sin(t * 8) * 5);
      c.lineWidth = 2;
      c.strokeStyle = '#ff8787';
      c.stroke();
      c.globalAlpha = 1;
    }
  }
  function sprechblase(text, x, y) {
    const g = Math.max(17, 13 / X.z),
      zh = g * 1.18;
    c.font = `800 ${g}px "Baloo 2",sans-serif`;
    c.textAlign = 'center';
    const zeilen = [];
    let z = '';
    for (const w of text.split(' ')) {
      if (z && c.measureText(z + ' ' + w).width > g * 11) {
        zeilen.push(z);
        z = w;
      } else z += (z ? ' ' : '') + w;
    }
    zeilen.push(z);
    const b = Math.max(...zeilen.map(q => c.measureText(q).width)) + 26,
      h = zeilen.length * zh + 16;
    x = Math.max(b / 2 + 8, Math.min(X.vw - b / 2 - 8, x));
    y = Math.max(h + 6, y);
    G.rr(c, x - b / 2, y - h, b, h, 13);
    G.fs(c, '#fff', 3.4);
    c.beginPath();
    c.moveTo(x - 9, y - 2);
    c.lineTo(x + 2, y + 13);
    c.lineTo(x + 11, y - 2);
    c.fillStyle = '#fff';
    c.fill();
    c.stroke();
    c.fillRect(x - 8, y - 5, 18, 5);
    c.fillStyle = G.LI;
    zeilen.forEach((q, i) => c.fillText(q, x, y - h + 7 + g + i * zh));
  }
  /* Tastenhinweis über dem Kopf, solange es hier etwas zu tun gibt */
  function tastenHinweis(t, wort, x, y) {
    c.font = '800 19px "Baloo 2",sans-serif';
    c.textAlign = 'left';
    const b = c.measureText(wort).width + 48;
    G.rr(c, x - b / 2, y - 17, b, 34, 12);
    G.fs(c, '#fffdf7', 3);
    G.rr(c, x - b / 2 + 6, y - 11, 24, 22, 6);
    G.fs(c, '#ffe14d', 2.4);
    c.fillStyle = G.LI;
    c.fillText(wort, x - b / 2 + 38, y + 7);
    c.textAlign = 'center';
    c.fillText(t, x - b / 2 + 18, y + 7);
  }
  let wellenTakt = 0;
  function teufelMalen(d, x0, y0) {
    const e = teufel;
    if (!e) return;
    e.t += d;
    const weg = Math.max(0, e.t - e.d);
    if (weg > 0.9) {
      teufel = null;
      return;
    }
    let x, y;
    if (e.art == 'boss') {
      x = X.W.boss.x - x0;
      y = X.W.boss.y - 150 - y0;
    } else {
      if (e.art == 'wand') {
        x = e.s.wx + 110 - x0;
        y = BODEN - 215 - y0;
        if (x > X.vw - 34) {
          teufel = null;
          return;
        }
      } else {
        const zx = X.W.h.x + Math.min(260, X.vw * 0.36);
        e.x += (zx - e.x) * Math.min(1, d * 3);
        x = Math.min(X.vw - 62, e.x - x0);
        y = X.vh * 0.42;
      }
      const auf = Math.max(0, 0.3 - e.t) / 0.3;
      y -= weg * weg * 700 - auf * 60;
      x += weg * 260;
      G.teufel(c, x, y, X.zeit, 1.35, true);
      y -= 78;
    }
    /* nie über die Aufgabenkarte reden */
    if (!weg && !(frageU && (y - 62) * X.z < frageU)) sprechblase(e.text, x, y);
  }
  function tierMalen(d, x, y, blick) {
    if (!X.S.tier) return;
    tier.x += (x - blick * 42 - tier.x) * Math.min(1, d * 7);
    tier.y += (y - 58 - tier.y) * Math.min(1, d * 7);
    if (Math.abs(tier.x - x) > 500) tier = { x, y: y - 58 };
  }
  function malen(d) {
    const { W, vw, vh, z, px } = X,
      h = W.h,
      t = X.zeit,
      f = z * px,
      /* feste Schärfe für Zwischengespeichertes, auch wenn der Bosskampf zoomt */
      fz = X.zb * px,
      hoch = hochkant();
    c.setTransform(f, 0, 0, f, 0, 0);
    const wack = X.wackel > 0 ? () => (Math.random() - 0.5) * X.wackel * 34 : () => 0;
    const x0 = Math.round((cam.x + wack()) * f) / f,
      y0 = Math.round((cam.y + wack()) * f) / f;
    const sicht = (x, r = 80) => x > x0 - r && x < x0 + vw + r;
    G.hintergrund(c, h.geheim ? [2, 6, 5][(W.welt + (W.nr || 0)) % 3] : W.welt, x0, cam.y - (BODEN + unten - vh), vw, vh, t, fz);
    if (W.tinte) {
      /* Tintenwelt: alles wie durch blaue Tinte gesehen */
      c.fillStyle = '#2a1f8a5c';
      c.fillRect(0, 0, vw, vh);
    }
    /* Jedes Level einer Welt hat sein eigenes Licht: Morgen, Dunst, Abendrot, Nacht */
    const licht = !W.tinte && !h.geheim && [0, 0, '#fff3bf3d', '#4dabf736', '#ff8a5c40', '#2b176b66'][W.nr];
    if (licht) {
      c.fillStyle = licht;
      c.fillRect(0, 0, vw, vh);
    }
    stationenMalen(W, x0, y0, sicht);
    if (W.ziel) G.ziel(c, W.ziel + 30 - x0, BODEN - y0, t);
    for (const o of W.obj) if (!o.weg && o.a == 'wind' && sicht(o.x)) G.wind(c, o, o.x - x0, o.y - y0, t);
    for (const q of W.zonen)
      if (q.a == 'floss' && q.x1 > x0 && q.x0 < x0 + vw)
        G.see(c, Math.max(-30, q.x0 - x0), Math.min(vw + 30, q.x1 - x0), BODEN + 26 - y0, vh, W.welt, t);
    for (const o of W.obj) {
      if (o.a == 'pfeiler' && sicht(o.x)) G.pfeiler(c, o, o.x - x0, y0, t);
      if (o.a == 'tor' && sicht(o.x)) G.tor(c, o, o.x - x0, y0, t, F.TOR);
    }
    G.boden(c, W, x0, y0, vw, fz);
    for (const s of W.stationen)
      if (sicht(s.mx, 400)) {
        if (s.boss && !s.aktiv) continue;
        if (s.a == 'strahl' && !(s.offen && s.t > 2)) G.strahl(c, W, s, x0, y0, t, RHA.f);
        if (s.a == 'pumpe' && s.antw && !s.offen) G.anzeige(c, s, x0, y0);
      }
    for (const o of W.obj) if (!o.weg && sicht(o.x, 200)) objekt(o, x0, y0);
    const dunkel = [2, 5, 6].includes(W.welt);
    for (const s of W.stationen)
      if (!s.boss && sicht(s.wx, 200) && (!s.offen || s.t < 0.7))
        G.tintenwand(c, s.wx - x0, BODEN - y0, t, s.offen ? Math.min(1, s.t / 0.7) : 0, dunkel);
    if (W.boss) bossMalen(W.boss, x0, y0, hoch);
    for (const g of W.geysire || []) G.geysir(c, g, g.x - x0, BODEN - y0);
    for (const q of W.drops) {
      const [x, y] = imSchritt(q);
      G.tropfen(c, q, x - x0, y - y0);
    }
    if (W.wind) {
      c.strokeStyle = '#ffffffb0';
      c.lineWidth = 3;
      for (let i = 0; i < 9; i++) {
        const x = (((t * 620 * W.wind + i * 173) % vw) + vw) % vw,
          y = vh * 0.3 + ((i * 31) % (vh * 0.5));
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - W.wind * 70, y);
        c.stroke();
      }
    }
    const [hx, hy] = imSchritt(h);
    tierMalen(d, hx, hy, h.blick);
    if (X.S.tier) G.begleiter(c, X.S.tier, tier.x - x0, tier.y - y0, t);
    heldMalen(h, hx - x0, hy - y0);
    X.teilchenMalen(x0, y0);
    if (!ruhig) G.vorne(c, W.welt, vw, vh, x0, t);
    if (W.welle && !h.geheim) {
      const w = W.welle,
        n = w.t >= 0 && !W.fertig ? w.nah || 0 : 0;
      if (w.x > x0 - 60) G.welle(c, w.x - x0, vh, t);
      else if (n > 0) {
        /* Sie ist noch nicht im Bild, aber der Rand wird dunkel */
        const g = c.createLinearGradient(0, 0, 150, 0);
        g.addColorStop(0, `rgba(47,42,140,${0.35 + 0.5 * n})`);
        g.addColorStop(1, 'rgba(47,42,140,0)');
        c.fillStyle = g;
        c.fillRect(0, 0, 150, vh);
      }
      if (n > 0.25 && !X.pausiert && (wellenTakt -= d) < 0) {
        wellenTakt = 1.1 - n * 0.4;
        Ton.spiel('grollen');
      }
    }
    if (W.thema == 'dunkel' && !W.fertig && !h.geheim) {
      const s = W.stationen.find(q => q.aktiv && !q.offen);
      /* Beim Rechnen im Lauf geht das Licht an, sonst sieht man die Zahlen nicht */
      if (!s && !W.obj.some(o => o.a == 'zahlen' && o.frage && !o.zu)) G.dunkelheit(c, hx - x0, hy - 30 - y0, vw, vh, t, W.hell);
    }
    teufelMalen(d, x0, y0);
    const wort = $('tOeffnen').dataset.wort;
    if (wort && !finger()) tastenHinweis('E', wort, hx - x0, hy - y0 - 92);
    if (X.lv.o.endlos && $('frage').hidden) schreibe(Math.max(0, Math.floor(h.x / K)) + ' m', vw / 2, hoch ? 96 : 34, 24, '#fff');
    labelsLegen();
  }
  function bossMalen(b, x0, y0, hoch) {
    if (b.phase != 'tot' || b.t < 2.4) {
      const [x, y] = imSchritt(b);
      G.boss(c, b, x - x0, y - y0, X.zeit);
    }
    if (b.phase == 'tot' || !$('frage').hidden) return;
    const B = Math.min(320, X.vw * 0.5),
      n = B / b.max;
    for (let i = 0; i < b.max; i++) {
      G.rr(c, X.vw / 2 - B / 2 + i * n + 3, hoch ? 96 : 44, n - 6, 14, 7);
      G.fs(c, i < b.hp ? '#ff4d5e' : '#ffffff99', 3);
    }
  }

  /* ---- Hauptschleife: feste Schritte von 1/60 s, gezeichnet wird dazwischen (120-Hz-Bildschirme) ---- */
  const merke = o => {
    o.vorX = o.x;
    o.vorY = o.y;
  };
  function schritt() {
    const W = X.W,
      h = W.h;
    merke(h);
    for (const o of W.obj) if (o.a == 'gegner' || o.a == 'faehre' || o.a == 'gabe') merke(o);
    for (const o of W.drops) merke(o);
    if (W.boss) merke(W.boss);
    F.schritt(W, ein, DT);
    ein.jd = ein.ad = ein.od = 0;
    if (h.sq) h.sq *= 0.82;
    if (h.dr > 0) h.dr = Math.max(0, h.dr - 0.34);
    if (h.turbo > 0 && Math.random() < 0.5) sprueh(h.x, h.y - 20, 1, '#ffe066', { v: 60, d: 0.4, g: 0, a: 's2' });
    const ev = W.ev;
    W.ev = [];
    for (const e of ev) {
      if (X.modus != 'spiel') break;
      ereignis(e);
    }
    X.teilchenSchritt(DT);
    tasteZeigen(W);
    if (W.ziel) {
      $('weg').firstElementChild.style.width = Math.min(100, (h.x / W.ziel) * 100) + '%';
      $('weg').style.visibility = $('frage').hidden ? '' : 'hidden';
    }
  }
  /* Öffnen-Taste nur zeigen, wenn es hier etwas zu öffnen oder zu bestätigen gibt */
  function tasteZeigen(W) {
    const s = W.stationen.find(q => q.aktiv && !q.offen),
      v = X.aktiv;
    const wort =
      v && v.klar
        ? 'Weiter'
        : W.amLoch
          ? W.amLoch.rein
            ? 'Rein'
            : 'Raus'
          : s && s.nah >= 0 && !(s.sperre > 0)
            ? { tuer: 'Öffnen', tresor: 'Öffnen', strahl: 'Hier!', pumpe: 'Fertig' }[s.a]
            : '';
    const b = $('tOeffnen');
    if (b.dataset.wort == (wort || '')) return;
    b.dataset.wort = wort || '';
    /* Steht „Verstanden!“ schon auf der Karte, braucht es unten keine zweite Taste */
    b.hidden = !wort || wort == 'Weiter';
    b.textContent = wort || '';
    if (wort == 'Rein' && !X.S.gesehen.loch) {
      X.S.gesehen.loch = 1;
      teufelSagt(TX.GEHEIM[0], 3, 'flug');
    }
  }
  X.bild = d => {
    if (X.rechnerOffen) d = 0;
    postZeigen();
    if (!X.pausiert) {
      X.zeit += d;
      uhr(d);
    }
    if (X.modus == 'spiel' && !X.pausiert) {
      X.S.zeit += d;
      if (!X.aktiv && !X.W.fertig && !X.W.h.geheim) X.lv.zeit += d;
      if (X.wackel > 0) X.wackel -= d;
      if (halt > 0) halt -= d;
      else for (rest += d; rest >= DT && X.modus == 'spiel'; rest -= DT) schritt();
      if (X.W) {
        kamera(d);
        malen(d);
      }
    } else if (X.modus == 'ergebnis' && X.W) {
      X.teilchenSchritt(d);
      malen(d);
    } else if ((X.modus == 'spiel' || X.modus == 'tresor') && X.W) {
      if (X.modus == 'tresor' && !X.pausiert) X.S.zeit += d;
      malen(0);
    } else if (X.modus == 'blitz' && X.BL) {
      if (!X.pausiert) {
        X.S.zeit += d;
        if (X.wackel > 0) X.wackel -= d;
        X.blitzSchritt(d);
      }
      if (X.BL) X.blitzMalen();
    } else X.kulisse(d);
  };
  X.spielAus = () => {
    for (const i of ['hud', 'weg', 'tasten', 'frage']) $(i).hidden = true;
    $('labels').innerHTML = $('ansage').innerHTML = '';
    X.aktiv = X.W = X.BL = X.lv = null;
    X.pausiert = false;
    warte = [];
    teufel = null;
    X.mass();
  };
  let pannen = 0,
    ruhig10 = 0,
    gespart = 0;
  function retten() {
    const W = X.W;
    if (X.modus == 'tresor') X.zu();
    if (!W || !['spiel', 'tresor'].includes(X.modus)) return;
    X.modus = 'spiel';
    X.aktiv = null;
    $('frage').hidden = true;
    $('labels').innerHTML = '';
    warte = [];
    W.ev = [];
    const s = W.stationen.find(s => s.aktiv && !s.offen);
    if (s && s.boss) s.verloren = true;
    else if (s) {
      const a = s.a;
      s.a = 'frei';
      F.richtig(W, s, 0);
      s.a = a;
    }
    Object.assign(W.h, { flug: null, verdeckt: 0, nachher: null, ritt: null, x: W.h.cp.x, y: W.h.cp.y, vx: 0, vy: 0 });
  }
  X.schritt = schritt;
  X.los = () => {
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', 'Spielfeld: Fibo läuft durch die Heftwelt');
    Ton.ton(X.S.ton);
    Ton.musikAn(X.S.musik);
    X.mass();
    X.titel();
    const takt = n => {
      requestAnimationFrame(takt);
      const echt = (n - alt) / 1000 || 0;
      let d = Math.min(0.1, echt);
      alt = n;
      if (X.halten) return;
      messen(echt);
      /* hinter Pause und Tresor reicht ein Standbild, das ab und zu erneuert wird */
      if (X.pausiert || X.modus == 'tresor') {
        gespart += d;
        if (++ruhig10 % 12) return;
        /* Die Uhr im Tresor läuft trotzdem richtig weiter */
        d = gespart;
      }
      gespart = 0;
      /* Ein Fehler darf das Spiel nie einfrieren: Nach mehreren hintereinander geht es am letzten Fähnchen weiter */
      try {
        X.bild(d);
        pannen = 0;
      } catch (e) {
        console.error(e);
        if (++pannen == 8) retten();
        if (pannen > 60) {
          pannen = 0;
          X.karte();
        }
      }
    };
    requestAnimationFrame(takt);
  };
})();
