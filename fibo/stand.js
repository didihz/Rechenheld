/* Fibo – Spielstand auf diesem Gerät, Sammelziele, Tagesaufgaben und Garderobe.
   FIBO ist das gemeinsame Objekt aller Spielteile (stand, spiel, blitz, seiten). */
window.FIBO = window.FIBO || {};
(() => {
  const X = window.FIBO,
    L = window.FiboLernen,
    T = RHA.T;
  /* Bis zu vier Kinder teilen sich ein Gerät: jeder Platz hat ein Tier und einen eigenen Spielstand */
  const PLATZ = 'rhFibo.platz';
  X.PLAETZE = [
    ['Fuchs', 'fibo'],
    ['Eisfuchs', 'polar'],
    ['Minzfuchs', 'mint'],
    ['Nachtfuchs', 'nacht'],
  ];
  const lies = k => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  };
  X.platz = Math.max(0, Math.min(3, +lies(PLATZ) || 0));
  const key = (p = X.platz) => 'rhFibo' + (p ? '.' + (p + 1) : '');
  X.LEVEL = 5;
  X.WELTEN = 6;

  const leer = () => ({
    v: 1,
    L: null,
    mz: 0,
    lv: {},
    hat: ['fibo', 'rot'],
    skin: 'fibo',
    cape: 'rot',
    spur: '',
    hut: '',
    tier: '',
    endlos: 0,
    zeiten: {},
    blitz: {},
    blitzRuhig: false,
    tag: '',
    ton: true,
    musik: true,
    wo: 1,
    tinte: false,
    gesehen: {},
    zeit: 0,
    st: {},
    album: {},
    heute: null,
    mitte: null,
    vorgabe: '',
  });

  /* Einen (alten, fremden oder kaputten) Stand auf die heutige Form bringen */
  function pruefe(a) {
    if (!a || a.v != 1) throw new Error('kein Fibo-Spielstand');
    const s = Object.assign(leer(), a),
      ding = x => (x && typeof x == 'object' && !Array.isArray(x) ? x : {}),
      zahl = (x, sonst = 0) => (typeof x == 'number' && isFinite(x) && x >= 0 ? x : sonst),
      zahlen = x => Object.fromEntries(Object.entries(ding(x)).filter(([, v]) => typeof v == 'number' && isFinite(v) && v >= 0));
    for (const k of ['mz', 'endlos', 'zeit']) s[k] = zahl(s[k]);
    s.wo = Math.max(1, Math.min(X.WELTEN, Math.round(zahl(s.wo, 1))));
    s.blitz = zahlen(s.blitz);
    s.st = zahlen(s.st);
    s.album = zahlen(s.album);
    s.zeiten = zahlen(s.zeiten);
    s.gesehen = ding(s.gesehen);
    s.lv = Object.fromEntries(
      Object.entries(ding(s.lv))
        .filter(([k]) => /^t?[1-6]-([1-5]|boss|stern)$/.test(k))
        .map(([k, v]) => [
          k,
          { ...ding(v), st: Array.isArray(ding(v).st) ? [...new Set(v.st.filter(n => [0, 1, 2, 3].includes(n)))].slice(0, 3) : [] },
        ]),
    );
    s.hat = Array.isArray(s.hat) ? s.hat.filter(x => typeof x == 'string') : [];
    for (const k of ['fibo', 'rot']) if (!s.hat.includes(k)) s.hat.push(k);
    for (const k of ['skin', 'cape', 'hut', 'tier', 'spur']) if (!X.LADEN[k].some(x => x[0] == s[k])) s[k] = leer()[k];
    for (const k of ['ton', 'musik', 'tinte', 'blitzRuhig']) s[k] = !!s[k];
    const h = ding(s.heute);
    s.heute =
      typeof h.d == 'string' && Array.isArray(h.ziele) && h.ziele.length == 3 && h.ziele.every(z => TAGES.some(a => a[0] == z))
        ? { d: h.d, ziele: h.ziele, n: zahlen(h.n), ok: ding(h.ok) }
        : null;
    s.vorgabe = typeof s.vorgabe == 'string' ? s.vorgabe : '';
    const q = ding(s.mitte);
    s.mitte =
      [1, 2, 3, 4, 5].includes(q.n) && [1, 2, 3, 4, 5, 6].includes(q.w) && Array.isArray(q.offen) && Array.isArray(q.sterne)
        ? {
            ...q,
            o: { tinte: !!ding(q.o).tinte },
            offen: q.offen.filter(x => x >= 0 && x < 9),
            sterne: q.sterne.filter(x => [0, 1, 2].includes(x)),
            ...Object.fromEntries(['cp', 'mz', 'mzr', 'rg', 'rf', 'zeit'].map(k => [k, Math.min(zahl(q[k]), 9999)])),
          }
        : null;
    if (s.L) {
      if (!ding(s.L).tp) throw new Error('Lernstand fehlt');
      L.pflege(s.L);
    }
    return s;
  }
  X.laden = () => {
    const roh = lies(key());
    try {
      X.S = roh ? pruefe(JSON.parse(roh)) : leer();
    } catch (e) {
      X.S = leer();
      /* Unlesbarer Stand wird beiseitegelegt, nicht einfach überschrieben */
      try {
        localStorage.setItem(key() + '.alt', roh);
      } catch (z) {
        /* kein Platz */
      }
    }
  };
  X.sichern = () => {
    try {
      localStorage.setItem(key(), JSON.stringify(X.S));
    } catch (e) {
      /* privater Modus: Spiel läuft ohne Speichern weiter */
    }
  };
  X.alsCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(X.S))));
  X.ausCode = code => {
    /* erst prüfen, dann übernehmen: Ein falscher Code lässt den Stand unberührt */
    const neu = pruefe(JSON.parse(decodeURIComponent(escape(atob(code.replace(/\s/g, ''))))));
    try {
      localStorage.setItem(key() + '.alt', JSON.stringify(X.S));
    } catch (e) {
      /* kein Platz */
    }
    X.S = neu;
    X.sichern();
  };
  X.loeschen = () => {
    X.S = leer();
    try {
      localStorage.removeItem(key());
      localStorage.removeItem(key() + '.alt');
    } catch (e) {
      /* privater Modus */
    }
  };
  X.platzInfo = p => {
    try {
      const s = p == X.platz ? X.S : JSON.parse(lies(key(p)));
      return s && s.L
        ? {
            k: s.L.k,
            skin: X.LADEN.skin.some(x => x[0] == s.skin) ? s.skin : 'fibo',
            sterne: Object.values(s.lv || {}).reduce((a, x) => a + ((x && x.st) || []).length, 0),
          }
        : null;
    } catch (e) {
      return null;
    }
  };
  X.platzWahl = p => {
    X.sichern();
    X.platz = p;
    try {
      localStorage.setItem(PLATZ, p);
    } catch (e) {
      /* privater Modus */
    }
    X.laden();
    if (!X.S.L) X.S.skin = X.PLAETZE[p][1];
    if (!X.S.hat.includes(X.S.skin)) X.S.hat.push(X.S.skin);
    vorgeben();
  };
  /* ---- Fortschritt ---- */
  X.lkey = (w, n, t = X.S.tinte) => (t ? 't' : '') + w + '-' + n;
  X.frei = (w, n) => {
    const da = (a, b) => !!X.S.lv[X.lkey(a, b)];
    if (n == 'stern') return X.sterneWelt(w) >= 12;
    if (n == 'blitz') return X.frei(w, 3);
    if (n == 1) return w == 1 || da(w - 1, 'boss');
    return da(w, n == 'boss' ? X.LEVEL : n - 1);
  };
  X.hoechste = () => {
    if (X.S.lv['6-boss']) return 6;
    for (let w = X.WELTEN; w > 1; w--) if (X.S.lv[w - 1 + '-boss']) return w;
    return 1;
  };
  X.sterneWelt = w => [1, 2, 3, 4, 5].reduce((a, n) => a + ((X.S.lv[X.lkey(w, n)] || {}).st || []).length, 0);
  X.sterneAlle = () => Object.values(X.S.lv).reduce((a, x) => a + (x.st ? x.st.length : 0), 0);
  X.tagHeute = () => {
    const d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  };

  /* ---- Tagesaufgaben: drei kleine Ziele, jeden Tag andere ---- */
  const TAGES = [
    ['richtig', 12, 'Löse 12 Aufgaben'],
    ['klecks', 15, 'Hüpf auf 15 Kleckse'],
    ['muenze', 80, 'Sammle 80 Münzen'],
    ['stern', 3, 'Finde 3 Sterne'],
    ['level', 2, 'Schaffe 2 Level'],
    ['blitz', 10, 'Flieg durch 10 richtige Tore'],
    ['serie3', 2, 'Schaffe 2‑mal eine 3er‑Serie'],
    ['ohneTipp', 8, 'Löse 8 Aufgaben ohne Tipp'],
    ['feder', 6, 'Hüpf auf 6 Federn'],
    ['gelernt', 2, 'Knack 2 Aufgaben im zweiten Anlauf'],
    ['kiste', 10, 'Zerschlag 10 Kisten'],
  ];
  X.tagesziele = () => {
    const S = X.S,
      h = X.tagHeute();
    if (!S.heute || S.heute.d != h) {
      const z = FiboWelt.wuerfel([...h].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7));
      const wahl = TAGES.filter(a => (a[0] != 'blitz' && a[0] != 'feder') || S.lv['1-2']);
      S.heute = { d: h, ziele: ['a', 'b', 'c'].map(() => wahl.splice(Math.floor(z() * wahl.length), 1)[0][0]), n: {}, ok: {} };
    }
    return S.heute.ziele.map(id => {
      const [, soll, text] = TAGES.find(a => a[0] == id);
      return { id, soll, text, ist: Math.min(soll, S.heute.n[id] || 0), ok: !!S.heute.ok[id] };
    });
  };

  /* ---- Klecksalbum: [Kennung, Bild, Name, Beschreibung, Zählwert, Ziel] ---- */
  X.ALBUM = [
    ['platsch', 'k', 'Platsch!', '1 Klecks platt gehüpft', 'klecks', 1],
    ['putz', 'k', 'Putzkolonne', '50 Kleckse weg', 'klecks', 50],
    ['wisch', 'h', 'Wischmopp-Legende', '250 Kleckse weg', 'klecks', 250],
    ['flieg', 'f', 'Fliegenklatsche', '20 fliegende Kleckse erwischt', 'f', 20],
    ['aua', 'r', 'Autsch, spitz!', 'Auf einen Stachelklecks gehüpft', 'spitz', 1],
    ['taucher', 'fibo', 'Tieftaucher', '10-mal ins Loch geplumpst', 'sturz', 10],
    ['hase', 'fibo', 'Halb Fuchs, halb Hase', '500 Sprünge', 'sprung', 500],
    ['sprung', 'feder', 'Boing!', '40 Federn gehüpft', 'feder', 40],
    ['reich', 'muenze', 'Klimper, klimper', '500 Münzen gesammelt', 'muenze', 500],
    ['mega', 'muenze', 'Münzbad gefällig?', '3000 Münzen gesammelt', 'muenze', 3000],
    ['stern', 'stern', 'Sterngucker', '15 Sterne', 'stern', 15],
    ['galaxie', 'stern', 'Milchstraße', '60 Sterne', 'stern', 60],
    ['kopf', 'birne', 'Heller Kopf', '25 Aufgaben gelöst', 'richtig', 25],
    ['kopf2', 'birne', 'Rauchender Kopf', '200 Aufgaben gelöst', 'richtig', 200],
    ['kopf3', 'birne', 'Kopf wie ein Kürbis', '750 Aufgaben gelöst', 'richtig', 750],
    ['serie', 'birne', 'Lauf bei mir!', '7 richtige am Stück', 'serieMax', 7],
    ['serie2', 'birne', 'Nicht zu stoppen', '15 richtige am Stück', 'serieMax', 15],
    ['auf', 'teufel', 'Plan kaputt!', '20 Aufgaben im zweiten Anlauf geknackt', 'gelernt', 20],
    ['kanone', 'fibo', 'Fuchs im Weltall', '20-mal Kanone geflogen', 'kanone', 20],
    ['tresor', 'muenze', 'Panzerknacker', '15 Tresore geknackt', 'tresor', 15],
    ['strahl', 'fibo', 'Auf den Punkt', '15-mal den Zahlenstrahl getroffen', 'strahl', 15],
    ['jagd', 'flieger', 'Seifenblasen-Jäger', '15 Kartenjagden', 'jagd', 15],
    ['boss', 'teufel', 'Teufel noch mal!', 'Einen Endgegner besiegt', 'boss', 1],
    ['boss6', 'teufel', 'Tintenfrei', '6 Endgegner besiegt', 'boss', 6],
    ['gold', 'flieger', 'Goldrakete', 'Goldmedaille auf der Blitzbahn', 'blitzGold', 1],
    ['welle', 'k', 'Trockene Socken', 'Einer Tintenwelle davongelaufen', 'welle', 1],
    ['dunkel', 'birne', 'Nachtfuchs', 'Ein dunkles Level geschafft', 'dunkel', 1],
    ['geheim', 'muenze', 'Spürnase', '3 Geheimräume gefunden', 'geheim', 3],
    ['kombo', 'k', 'Kleckshüpfer', '15-mal mehrere Kleckse in einem Sprung', 'kombo', 15],
    ['tor', 'flieger', 'Volltreffer', '20 richtige Zahlen im Lauf oder Flug', 'tor', 20],
    ['tor2', 'flieger', 'Zahlenmagnet', '100 richtige Zahlen im Lauf oder Flug', 'tor', 100],
    ['rutscher', 's', 'Eisbahn frei!', '10 Rutscher erwischt', 's', 10],
    ['lava', 'l', 'Zu heiß gebadet', '5 Lavaspringer erwischt', 'l', 5],
    ['radierer', 'g', 'Ausradiert!', '10 Radierer erwischt', 'g', 10],
    ['level', 'fibo', 'Dauerläufer', '60 Level geschafft', 'level', 60],
    ['geheim2', 'muenze', 'Schatzkarte im Kopf', '15 Geheimräume gefunden', 'geheim', 15],
    ['gelernt2', 'birne', 'Jetzt erst recht!', '75 Aufgaben im zweiten Anlauf geknackt', 'gelernt', 75],
    ['tage', 'fibo', 'Stammgast', 'An 7 Tagen gerechnet', 'tage', 7],
    ['tage2', 'fibo', 'Fuchs des Monats', 'An 25 Tagen gerechnet', 'tage', 25],
  ];
  /* etwas zählen; meldet fertige Tagesaufgaben und neue Albumbilder */
  X.zaehl = (was, n = 1) => {
    const S = X.S;
    S.st[was] = was == 'serieMax' ? Math.max(S.st[was] || 0, n) : (S.st[was] || 0) + n;
    const tage = S.L ? Object.keys(S.L.tage).length : 0;
    if (tage > (S.st.tage || 0)) S.st.tage = tage;
    for (const z of X.tagesziele())
      if (z.id == was && !z.ok) {
        S.heute.n[was] = (S.heute.n[was] || 0) + n;
        if (S.heute.n[was] >= z.soll) {
          S.heute.ok[was] = 1;
          S.mz += 40;
          X.nachricht(`Tagesziel geschafft!<small>${z.text} · +40 Münzen</small>`);
        }
      }
    for (const [id, , name, text, zw, ziel] of X.ALBUM)
      if ((zw == was || zw == 'tage') && !S.album[id] && (S.st[zw] || 0) >= ziel) {
        S.album[id] = 1;
        S.mz += 20;
        X.nachricht(`Album: ${name}<small>${text} · +20 Münzen</small>`);
      }
  };

  /* ---- Garderobe: [Kennung, Name, Preis]; tier = Preis aus dem Sternentor dieser Welt ---- */
  X.LADEN = {
    hut: [
      ['', 'Ohne', 0],
      ['kappe', 'Pi-Kappe', 50],
      ['blume', 'Blume', 50],
      ['brille', 'Brille', 90],
      ['kopfhoerer', 'Kopfhörer', 140],
      ['irokese', 'Irokese', 200],
      ['zauber', 'Zauberhut', 260],
      ['helm', 'Raumhelm', 320],
      ['doktor', 'Doktorhut', 420],
      ['krone', 'Krone', 600],
    ],
    skin: [
      ['fibo', 'Fibo', 0],
      ['polar', 'Polar', 120],
      ['mint', 'Minze', 180],
      ['nacht', 'Nacht', 240],
      ['pink', 'Pink', 240],
      ['galaxie', 'Galaxie', 450],
      ['gold', 'Gold', 900],
    ],
    cape: [
      ['rot', 'Rot', 0],
      ['blau', 'Blau', 60],
      ['gruen', 'Grün', 60],
      ['schwarz', 'Schwarz', 120],
      ['regenbogen', 'Regenbogen', 400],
      /* Beute: minus Welt = nur wer den Endgegner dieser Welt besiegt hat */
      ['klecks', 'Klecks', -1],
      ['kristall', 'Kristall', -2],
      ['sturm', 'Sturm', -3],
      ['frost', 'Frost', -4],
      ['glut', 'Glut', -5],
      ['teufel', 'Teufel', -6],
    ],
    spur: [
      ['', 'Ohne', 0],
      ['konfetti', 'Konfetti', 100],
      ['sterne', 'Sterne', 160],
      ['herzen', 'Herzen', 160],
      ['noten', 'Musik', 220],
    ],
    tier: [
      ['', 'Ohne', 0],
      ['kleckschen', 'Kleckschen', 1, 'zieht Münzen an'],
      ['flieger', 'Flieger', 2, 'bremst den Fall'],
      ['birne', 'Glühbirne', 3, 'leuchtet weiter'],
      ['pingu', 'Pingu', 4, 'Schild am Start'],
      ['funke', 'Funke', 5, 'Turbo am Start'],
      ['teufelchen', 'Teufelchen', 6, 'ein Herz mehr'],
    ],
  };

  X.laden();

  /* Klassen-Link: #k7 oder #k7-pro-bru (Klasse, dann Themen) */
  const m = location.hash.match(/^#k([5-9])((?:-[a-z]{3})*)$/);
  X.vorgabe = m ? { k: +m[1], nur: m[2].split('-').filter(x => T[x]) } : null;
  /* Nur ein neuer Link ändert etwas. Wer immer über denselben QR-Code kommt, behält seine vorgemerkten Aufgaben */
  function vorgeben() {
    const v = X.vorgabe,
      l = X.S.L;
    if (!v || !l || X.S.vorgabe == location.hash) return;
    X.S.vorgabe = location.hash;
    l.nur = v.nur;
    l.k = v.k;
    l.fokus = l.fokus.filter(i => !v.nur.length || v.nur.includes(i));
    l.schlange = l.schlange.filter(x => !v.nur.length || v.nur.includes(x.id));
  }
  vorgeben();
  /* Der Browser soll den Spielstand nicht von selbst wegräumen */
  /* erst wenn es etwas zu behalten gibt */
  X.behalten = () => navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => 0);
  window.addEventListener('hashchange', () => /^#k[5-9]/.test(location.hash) && location.reload());
})();
