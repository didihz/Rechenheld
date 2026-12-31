/* Fibo – Lernmotor: wählt Aufgaben aus lib/aufgaben.js, erkennt den Stand, stuft hoch und zurück.
   Alles bleibt auf dem Gerät. Kein Zugriff auf die Seite, damit man es einzeln testen kann. */
window.FiboLernen = (() => {
  const { T, R, P, sh, rd, f, fm, FH, gcd } = RHA;
  /* Grundstufe unter den Themen aus dem Fundus: Kopfrechnen mit kleinen Zahlen */
  const Q = (q, v, d) => ({ q, chk: { t: 'num', v }, unit: '', distV: d, ah: f(v) });
  T.bas = {
    name: 'Kopfrechnen',
    sym: '1·1',
    col: '#e03131',
    grp: '57',
    ex: '<b>Einmaleins:</b> 6 · 7 → 6 · 6 = 36, dann noch 6 dazu → <b>42</b>',
    gen(l) {
      if (l == 1) {
        if (Math.random() < 0.5) {
          const a = R(3, 12),
            b = R(2, 8);
          return Q(`${a} + ${b} =`, a + b, [a + b + 1, a + b - 1]);
        }
        const b = R(2, 8),
          a = b + R(2, 11);
        return Q(`${a} − ${b} =`, a - b, [a - b + 1, a - b - 1]);
      }
      if (l == 2) {
        const a = P([2, 3, 4, 5, 10]),
          b = R(2, 9);
        return Q(`${b} · ${a} =`, a * b, [a * b + a, a * b - a, a + b]);
      }
      const a = R(3, 9),
        b = R(3, 9);
      return Math.random() < 0.6 ? Q(`${a} · ${b} =`, a * b, [a * b + a, a * b - b, a * b + 1]) : Q(`${a * b} : ${a} =`, b, [b + 1, b - 1]);
    },
  };
  /* Brücke zwischen Zahlen bis 20 und den großen Zahlen aus dem Fundus */
  T.plu = {
    name: 'Plus und Minus bis 100',
    sym: '±',
    col: '#c2255c',
    grp: '57',
    ex: '<b>Zehner zuerst:</b> 34 + 28 → 34 + 20 = 54, dann + 8 → <b>62</b>',
    gen(l) {
      const plus = Math.random() < 0.55,
        fertig = (a, b, d) => Q(`${a} ${plus ? '+' : '−'} ${b} =`, plus ? a + b : a - b, d);
      let z = R(2, 8),
        e = R(1, 8);
      if (l == 1) {
        /* 34 + 5, 34 + 20: nur eine Stelle ändert sich */
        const a = 10 * z + e;
        if (Math.random() < 0.5) {
          const b = plus ? R(1, 9 - e) : R(1, e);
          return fertig(a, b, plus ? [a + b + 10, a + b - 1, a + 10 * b].filter(x => x < 100) : [a - b - 10, a - b + 1]);
        }
        const b = 10 * (plus ? R(1, Math.max(1, 9 - z)) : R(1, z - 1));
        return fertig(a, b, plus ? [a + b / 10, a + b + 10, a + b - 10] : [a - b / 10, a - b + 10, a - b - 10]);
      }
      if (l == 2) {
        /* 34 + 8, 52 − 7: über den Zehner */
        e = plus ? R(3, 9) : R(1, 7);
        const a = 10 * z + e,
          b = plus ? R(11 - e, 9) : R(e + 1, 9);
        return fertig(a, b, plus ? [a + b - 10, a + b + 1, a + b - 1] : [a - b + 10, a - b - 1, a - b + 1]);
      }
      const y = plus ? R(1, Math.max(1, 8 - z)) : R(1, z - 1);
      e = R(1, 9);
      const b = 10 * y + R(1, 9),
        a = 10 * z + e;
      if (!plus && a - b < 2) return this.gen(3);
      return fertig(a, b, plus ? [a + b - 10, a + b + 10, a + b - 1] : [a - b + 10, a - b - 10, 10 * (z - y) + Math.abs((b % 10) - e)]);
    },
  };
  /* Drei leichte Themen mit eigenem Gesicht, damit der Anfang nicht nur aus Plusaufgaben besteht */
  T.hal = {
    name: 'Doppelt und halb',
    sym: '×2',
    col: '#0b7285',
    grp: '57',
    ex: '<b>Hälfte von 36:</b> 30 → 15, 6 → 3, zusammen <b>18</b>',
    gen(l) {
      if (Math.random() < 0.5) {
        const a =
          l == 1
            ? R(3, 10)
            : l == 2
              ? P([12, 13, 14, 15, 20, 21, 23, 24, 30, 32, 34, 40, 41, 42, 43, 44])
              : P([16, 17, 18, 19, 25, 26, 27, 28, 29, 35, 36, 37, 38, 45, 46, 47, 48]);
        return Q(
          `Das Doppelte von ${a} =`,
          2 * a,
          [a + 2, 2 * a + 10, 2 * a - 10, 2 * a + 2, 2 * a - 1].filter(x => x > 0),
        );
      }
      const h =
        l == 1
          ? R(2, 10)
          : l == 2
            ? P([11, 12, 13, 14, 20, 21, 22, 23, 24, 30, 31, 32, 40, 41])
            : P([15, 16, 17, 18, 19, 25, 26, 27, 28, 29, 35, 36, 37, 38, 45, 46]);
      return Q(
        `Die Hälfte von ${2 * h} =`,
        h,
        [2 * h - 2, h + 5, h - 5, h + 1, h - 1, 4 * h].filter(x => x > 0),
      );
    },
  };
  T.mus = {
    name: 'Zahlenfolgen',
    sym: '…',
    col: '#5f3dc4',
    grp: '57',
    ex: '<b>4, 7, 10, ?</b> Es geht immer + 3 → <b>13</b>',
    gen(l) {
      const s = l == 1 ? P([2, 5, 10]) : l == 2 ? P([3, 4, 6, 20]) : P([7, 8, 9, 11, 15, 25]),
        ab = l > 1 && Math.random() < 0.4;
      if (l == 3 && Math.random() < 0.35) {
        const a = R(1, 6);
        return Q(`${a}, ${2 * a}, ${4 * a}, ${8 * a}, □`, 16 * a, [12 * a, 10 * a, 8 * a + 4, 14 * a, 20 * a]);
      }
      const a = ab ? 5 * s + R(0, 9) : R(1, l == 1 ? 9 : 20),
        d = ab ? -s : s,
        v = a + 4 * d;
      return Q(
        `${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, □`,
        v,
        [v + d, v - 1, v + 1, v - 2, v + 2].filter(x => x >= 0),
      );
    },
  };
  T.gel = {
    name: 'Geld',
    sym: '€',
    col: '#a1500a',
    grp: '57',
    ex: '<b>Rückgeld:</b> von 13 € bis 20 € sind es <b>7 €</b>',
    gen(l) {
      if (l == 1 || (l == 2 && Math.random() < 0.5)) {
        const m = [];
        for (const [w, n] of l == 1
          ? [
              [10, R(0, 1)],
              [5, R(0, 1)],
              [2, R(1, 3)],
              [1, R(1, 2)],
            ]
          : [
              [50, R(0, 1)],
              [20, R(1, 2)],
              [10, R(0, 1)],
              [5, 1],
              [2, R(1, 2)],
            ])
          for (let i = 0; i < n; i++) m.push(w);
        const v = m.reduce((a, b) => a + b, 0);
        return Q(
          `${geldbild(m)}Wie viel Euro sind das?`,
          v,
          [m.length, v + 5, v - 5, v + 1, v - 2, v + 10].filter(x => x > 0),
        );
      }
      const g = l == 2 ? P([10, 20]) : P([50, 100]),
        p = l == 2 ? R(2, g - 1) : R(11, g - 2),
        r = g - p;
      return Q(
        `Es kostet ${p} €. Du zahlst mit ${g} €. Rückgeld in Euro =`,
        r,
        [r + 10, r - 10, r + 1, r - 1, p, g + p].filter(x => x > 0),
      );
    },
  };
  function geldbild(m) {
    let x = 4,
      s = '';
    for (const w of m) {
      const b = w > 4 ? 44 : 32;
      s +=
        w > 4
          ? `<rect x="${x}" y="6" width="${b}" height="28" rx="3" fill="${{ 5: '#ced4da', 10: '#ffb3a7', 20: '#a5d8ff', 50: '#ffd8a8' }[w]}" stroke="#2a1d3f" stroke-width="2"/>`
          : `<circle cx="${x + 16}" cy="20" r="15" fill="${w == 2 ? '#dee2e6' : '#ffd43b'}" stroke="#2a1d3f" stroke-width="2"/><circle cx="${x + 16}" cy="20" r="10" fill="${w == 2 ? '#ffd43b' : '#dee2e6'}"/>`;
      s += `<text x="${x + b / 2}" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#2a1d3f">${w}</text>`;
      x += b + 5;
    }
    return `<svg class="fig" viewBox="0 0 ${x} 40" width="${x * 1.1}" style="max-width:100%" role="img" aria-label="${m.map(w => w + ' Euro').join(', ')}">${s}</svg>`;
  }
  /* Klasse, Schwierigkeit (0 = Anfang Klasse 5) und Grundlagen je Thema */
  const INFO = {
    bas: { k: 5, d: -1.3, v: [] },
    hal: { k: 5, d: -1.25, v: [] },
    mus: { k: 5, d: -1.2, v: [] },
    gel: { k: 5, d: -1.1, v: [] },
    plu: { k: 5, d: -1, v: ['bas'] },
    nat: { k: 5, d: 0, v: ['plu', 'bas'] },
    gro: { k: 5, d: 0.4, v: ['nat'] },
    fla: { k: 5, d: 0.6, v: ['nat'] },
    tei: { k: 6, d: 1, v: ['nat'] },
    bru: { k: 6, d: 1.1, v: ['tei', 'nat'] },
    dez: { k: 6, d: 1, v: ['nat'] },
    dat: { k: 6, d: 1.3, v: ['nat'] },
    rat: { k: 7, d: 1.9, v: ['nat'] },
    zuo: { k: 7, d: 2, v: ['nat'] },
    dre: { k: 7, d: 2.1, v: ['zuo', 'nat'] },
    pro: { k: 7, d: 2.2, v: ['bru', 'dez'] },
    dri: { k: 7, d: 2.1, v: ['nat', 'fla'] },
    ter: { k: 8, d: 2.9, v: ['rat', 'nat'] },
    gle: { k: 8, d: 3, v: ['ter', 'rat'] },
    zin: { k: 8, d: 3.2, v: ['pro'] },
    pri: { k: 8, d: 3, v: ['fla'] },
    lin: { k: 8, d: 3.3, v: ['ter', 'zuo'] },
    pyt: { k: 9, d: 3.9, v: ['fla', 'dri'] },
    kre: { k: 9, d: 3.9, v: ['fla', 'dez'] },
  };
  const IDS = Object.keys(INFO),
    MAX = 3;
  const D = (id, l) => INFO[id].d + (l - 1) * 0.7;
  const neu = k => ({
    v: 1,
    k,
    th: k - 5.5,
    einst: 0,
    tp: Object.fromEntries(IDS.map(i => [i, { th: k - 5.5, ok: 0, l: 1, r: 0, w: 0, n: 0, g: 0, z: 0, sperre: 0 }])),
    fokus: [],
    schlange: [],
    zeit: 0,
    letzte: [],
    fragen: [],
    kraft: 0,
    richtig: 0,
    gesamt: 0,
    tage: {},
    stand: {},
    nur: [],
    fehler: [],
  });
  /* alte oder fremde Spielstände: fehlende Themen und Felder ergänzen */
  /* Aus fremden Codes nur schlichte Auszeichnung ohne Attribute außer class zulassen */
  const harmlos = y => typeof y == 'string' && !/</.test(y.replace(/<\/?(span|b|small|br|sup|sub|u)( class="[\w -]*")?>/g, ''));
  function pflege(S) {
    const zahl = (x, a, b, sonst) => (typeof x == 'number' && isFinite(x) ? Math.max(a, Math.min(b, x)) : sonst),
      liste = x => (Array.isArray(x) ? x : []),
      ding = x => (x && typeof x == 'object' && !Array.isArray(x) ? x : {});
    const k = Math.round(zahl(S.k, 5, 9, 5)),
      n = neu(k),
      alt = ding(S.tp);
    S.v = 1;
    S.k = k;
    S.th = zahl(S.th, -3, 7, n.th);
    for (const f of ['einst', 'zeit', 'kraft', 'richtig', 'gesamt']) S[f] = zahl(S[f], 0, 1e9, 0);
    S.tp = {};
    for (const i of IDS) {
      const q = ding(alt[i]),
        t = (S.tp[i] = n.tp[i]);
      t.th = zahl(q.th, -3, 7, S.th);
      t.ok = Math.round(zahl(q.ok, 0, MAX, 0));
      t.l = Math.round(zahl(q.l, 1, MAX, 1));
      for (const f of ['r', 'w', 'n', 'g', 'z', 'v', 'pause', 'tipp']) t[f] = zahl(q[f], 0, 1e9, 0);
      if (q.hilfe) t.hilfe = 1;
      if (INFO[q.sperre]) t.sperre = q.sperre;
    }
    S.fokus = liste(S.fokus).filter(i => INFO[i]);
    S.nur = liste(S.nur).filter(i => INFO[i]);
    S.letzte = liste(S.letzte).filter(i => INFO[i]);
    S.fragen = liste(S.fragen).filter(x => typeof x == 'string');
    S.lauf = liste(S.lauf).filter(x => x === 0 || x === 1);
    S.schlange = liste(S.schlange).filter(x => x && INFO[x.id] && x.l >= 1 && x.l <= MAX && isFinite(x.ab));
    S.fehler = liste(S.fehler).filter(x => x && INFO[x.id] && [x.q, x.r, x.a].every(harmlos));
    for (const f of ['tage', 'stand', 'bl'])
      S[f] = Object.fromEntries(Object.entries(ding(S[f])).filter(([a, b]) => /^[\dx-]+$/.test(a) && typeof b == 'number'));
    return S;
  }
  const sig = x => 1 / (1 + Math.exp(-x));
  const pRichtig = (th, d, g) => g + (1 - g) * sig(1.6 * (th - d));
  const EINSTUFUNG = 10,
    SCHRITT = [0.9, 0.75, 0.6, 0.5, 0.4, 0.35, 0.3, 0.28, 0.25, 0.22];

  /* Die richtige Zahl soll mal die kleinste, mal die mittlere, mal die größte sein. Sonst verrät die Lage die Lösung.
     Zuerst wird die Zahl der kleineren Antworten ausgelost, dann kommen typische Fehler, erst danach Nachbarzahlen */
  function streuen(v, typisch, schritte, gut, n) {
    const einmal = l => l.filter((x, i) => Math.abs(x - v) > 1e-9 && l.findIndex(y => Math.abs(y - x) < 1e-9) == i),
      kl = einmal([...typisch.filter(x => x < v), ...sh(schritte.map(s => v - s)).filter(gut)]),
      gr = einmal([...typisch.filter(x => x > v), ...sh(schritte.map(s => v + s)).filter(gut)]);
    let k = Math.min(R(0, n), kl.length);
    if (gr.length < n - k) k = Math.min(kl.length, n - gr.length);
    return [...kl.slice(0, k), ...gr.slice(0, n - k)];
  }
  /* ---- Antwortmöglichkeiten: typische Fehler als falsche Antworten ---- */
  function auswahl(t, n = 3) {
    const o = [t.ah];
    if (t.chk.t == 'num') {
      const v = t.chk.v,
        st = Number.isInteger(v) ? (Math.abs(v) >= 100 ? 10 : 1) : Math.abs(rd(v * 10) - v * 10) > 1e-9 ? 0.01 : 0.1;
      const gut = x => isFinite(x) && !(t.unit == 'Tage' && !Number.isInteger(x)) && !(v >= 0 && rd(x, 5) < 0 && !/−/.test(t.q)) && (x != 0 || v < 3);
      for (const x of streuen(
        v,
        sh((t.distV || []).slice(0, 4)).filter(gut),
        [1, 2, 3, 5].map(k => k * st),
        gut,
        n - 1,
      )) {
        const xr = rd(x, 5),
          h = t.money ? fm(xr) + ' €' : f(xr, 5) + (t.unit ? ' ' + t.unit : '');
        if (!o.includes(h)) o.push(h);
      }
    } else {
      const gl = h => {
        const m = t.frac && !t.chk.red && h.match(/>(-?\d+)<\/span><span>(-?\d+)</);
        return m ? m[1] * t.chk.d == t.chk.n * m[2] : false;
      };
      for (const h of sh(t.distH || [])) {
        if (o.length >= n) break;
        if (!o.includes(h) && !gl(h)) o.push(h);
      }
      if (t.frac) {
        let k = 1;
        while (o.length < n && k < 8) {
          const h = FH(t.chk.n + k, t.chk.d + (k % 2));
          if (!o.includes(h) && !gl(h)) o.push(h);
          k++;
        }
      }
    }
    return sh(o);
  }

  /* ---- welche Themen sind gerade erlaubt ---- */
  function erlaubt(S, id) {
    return S.nur.length ? S.nur.includes(id) : INFO[id].k <= S.k;
  }
  function sicher(S, id, l) {
    return S.tp[id].ok >= l;
  }
  function reif(S, id) {
    return S.nur.length || INFO[id].v.every(v => S.tp[v].ok >= 1);
  }
  function fokusFuellen(S) {
    S.fokus = S.fokus.filter(id => S.tp[id].ok < MAX && !S.tp[id].sperre && (erlaubt(S, id) || S.tp[id].hilfe));
    let kand = IDS.filter(id => erlaubt(S, id) && !S.fokus.includes(id) && S.tp[id].ok < MAX && !S.tp[id].sperre && reif(S, id));
    if (!kand.length && !S.fokus.length) kand = IDS.filter(id => erlaubt(S, id) && S.tp[id].ok < MAX);
    if (!kand.length && !S.fokus.length && !S.nur.length && S.k < 9) {
      S.k++;
      S.neueKlasse = S.k;
      return fokusFuellen(S);
    }
    kand.sort((a, b) => wert(S, a) - wert(S, b));
    while (S.fokus.length < 3 && kand.length) S.fokus.push(kand.shift());
  }
  function wert(S, id) {
    const t = S.tp[id];
    return (
      Math.abs(t.th - D(id, t.l) - 0.7) +
      (t.pause > S.zeit ? 3 : 0) +
      (S.k - INFO[id].k) * 0.12 +
      (S.k > 5 && /hal|mus|gel/.test(id) ? 0.6 : 0) +
      Math.random() * 0.25
    );
  }

  /* Nichts Aussichtsloses stellen: erst die Stufe senken, dann über die Grundlagen nach unten gehen, bis es passt */
  function machbar(S, w) {
    for (let i = 0; i < 6 && S.tp[w.id].th - D(w.id, w.l) < 0; i++) {
      if (w.l > 1) w = { ...w, l: w.l - 1 };
      else {
        const v = INFO[w.id].v;
        if (!v.length || S.nur.length) break;
        const id = [...v].sort((a, b) => S.tp[b].th - D(b, 1) - S.tp[a].th + D(a, 1))[i % 2 && v.length > 1 ? 1 : 0];
        w = { ...w, id, l: Math.min(MAX, Math.max(S.tp[id].l, 1)), art: 'grundlage' };
      }
    }
    return w;
  }
  /* ---- nächste Fertigkeit wählen ---- */
  function waehle(S) {
    if (S.einst < EINSTUFUNG) {
      const kand = IDS.filter(id => erlaubt(S, id) && !S.letzte.slice(S.nur.length ? -1 : -6).includes(id)),
        al = [];
      for (const id of kand.length ? kand : S.nur.length ? S.nur : IDS)
        for (let l = 1; l <= MAX; l++) al.push([id, l, Math.abs(D(id, l) - S.th) + Math.random() * 0.2]);
      al.sort((a, b) => a[2] - b[2]);
      return { id: al[0][0], l: al[0][1], art: 'einstufung' };
    }
    if (S.schlange.length) {
      const i = S.schlange.findIndex(x => x.ab <= S.zeit);
      if (i >= 0) {
        const x = S.schlange.splice(i, 1)[0];
        return { id: x.id, l: Math.min(x.l, S.tp[x.id].l), art: x.art };
      }
    }
    fokusFuellen(S);
    const letzt = S.letzte.slice(-2),
      z = Math.random();
    /* wiederholt wird, was noch etwas bringt, nicht was längst viel zu leicht ist */
    const lohnt = id => S.nur.length || S.tp[id].th - D(id, S.tp[id].ok) < 2.8;
    const alt = IDS.filter(id => S.tp[id].ok > 0 && lohnt(id) && !letzt.includes(id) && (!S.nur.length || S.nur.includes(id))).sort(
      (a, b) => S.tp[a].z - S.tp[b].z,
    );
    /* Erfolgsregler: nach mehreren Fehlern kommen bewusst machbare Aufgaben */
    const la = S.lauf || [],
      quote = la.length > 3 ? la.reduce((a, x) => a + x, 0) / la.length : 1;
    if (quote < 0.8 && z < 0.85) {
      const s = [];
      for (const id of IDS)
        if (erlaubt(S, id) || S.tp[id].hilfe || S.tp[id].ok)
          for (let l = 1; l <= Math.min(MAX, S.tp[id].l); l++) {
            const x = S.tp[id].th - D(id, l);
            if (x > 0.9 && !letzt.includes(id) && !S.tp[id].sperre) s.push([id, l, Math.abs(x - 1.3)]);
          }
      s.sort((a, b) => a[2] - b[2]);
      if (s.length) {
        const x = s[R(0, Math.min(3, s.length - 1))];
        return { id: x[0], l: x[1], art: 'sicherheit' };
      }
    }
    if (z < 0.25 && alt.length) {
      const id = alt[R(0, Math.min(3, alt.length - 1))];
      return { id, l: S.tp[id].ok, art: 'wiederholung' };
    }
    let fo = S.fokus.filter(id => !(letzt.length == 2 && letzt[0] == id && letzt[1] == id));
    if (!fo.length) fo = S.fokus;
    if (!fo.length) {
      const id = P(S.nur.length ? S.nur : IDS.filter(i => erlaubt(S, i)));
      return { id, l: MAX, art: 'wiederholung' };
    }
    const id = P(fo),
      t = S.tp[id];
    /* Ist schon die erste Stufe viel zu schwer, kommt öfter die Grundlage davor */
    if (t.l == 1 && INFO[id].v.length && !S.nur.length && t.th - D(id, 1) < -0.7 && Math.random() < 0.7) {
      const v = [...INFO[id].v].sort((a, b) => S.tp[a].th - D(a, S.tp[a].l) - (S.tp[b].th - D(b, S.tp[b].l)))[0];
      return { id: v, l: S.tp[v].l, art: 'grundlage' };
    }
    /* Noch deutlich über dem Können: jede zweite Aufgabe eine Stufe leichter, damit die Hälfte sicher gelingt */
    if (t.l > 1 && t.th - D(id, t.l) < -0.3 && Math.random() < 0.5) return { id, l: t.l - 1, art: 'sicherheit' };
    return { id, l: t.l, art: 'fokus' };
  }

  /* Eine Aufgabe holen. art: '' = auswählen, 'tippen' = Zahl eintippen, 'strahl' = Stelle am Zahlenstrahl,
   'pumpe' = Zahl aus Zehnern und Einern bauen, 'jagd' = alle passenden Karten finden */
  function aufgabe(S, art) {
    for (let v = 0; v < 14; v++) {
      let w = waehle(S);
      if (S.einst >= EINSTUFUNG) w = machbar(S, w);
      /* höchstens zweimal hintereinander dasselbe Thema. Hilft nichts, kommt ein anderes, das gerade passt */
      if (S.letzte.length > 1 && !S.nur.length && S.letzte.slice(-2).every(i => i == w.id)) {
        if (v < 5) continue;
        const an = IDS.filter(i => i != w.id && erlaubt(S, i) && !S.tp[i].sperre && S.tp[i].th - D(i, 1) > -0.2).sort(
          (x, y) => S.tp[x].z - S.tp[y].z,
        );
        if (an.length) {
          const id = an[R(0, Math.min(2, an.length - 1))];
          w = machbar(S, { id, l: S.tp[id].l, art: 'fokus' });
        }
      }
      if (art == 'jagd') {
        if (S.einst < EINSTUFUNG && !JAGD[w.id]) continue;
        if (!JAGD[w.id]) {
          const f = S.fokus.filter(i => JAGD[i]),
            k = f.length ? f : IDS.filter(i => JAGD[i] && erlaubt(S, i) && S.tp[i].ok > 0);
          if (!k.length) continue;
          const id = P(k);
          w = { id, l: S.tp[id].l, art: 'fokus' };
        }
        return jagd(S, w);
      }
      const a = baue(S, w, art);
      if (a) return a;
    }
    /* Hat die Lehrkraft Themen vorgegeben, die nicht zur Station passen: normale Auswahlaufgabe (statt: Station wird zum Antwortblock) */
    if (art && S.nur.length) return { ...aufgabe(S, ''), statt: true };
    const w = { id: 'bas', l: S.tp.bas.l, art: 'fokus' };
    return art == 'jagd' ? jagd(S, w) : baue(S, w, art);
  }
  /* Rechnung passt zur Station? */
  const PASST = {
    tippen: t => t.chk.t == 'num' && String(t.chk.v).length <= 7,
    strahl: t => t.chk.t == 'num' && !!skala(t.chk.v),
    pumpe: t => {
      const v = t.chk.v;
      return t.chk.t == 'num' && Number.isInteger(v) && v > 1 && v < 90 && Math.floor(v / 10) + Math.min(v % 10, 10 - (v % 10) + 1) <= 8;
    },
  };
  /* Ausschnitt des Zahlenstrahls: 11 Striche, Beschriftung an jedem fünften */
  function skala(v) {
    let s = Number.isInteger(v)
      ? v && v % 100 == 0 && Math.abs(v) >= 500
        ? 100
        : v && v % 10 == 0 && Math.abs(v) >= 60
          ? 10
          : 1
      : Math.abs(v * 10 - Math.round(v * 10)) < 1e-9
        ? 0.1
        : 0;
    if (!s) return null;
    const n = Math.round(v / s),
      lo = (Math.floor(n / 5) - (R(0, 1) && n % 5 != 0 ? 1 : n % 5 == 0 ? R(0, 2) : 0)) * 5;
    return { lo: rd(lo * s, 5), s, i: n - lo };
  }
  /* Boden unter der leichtesten Stufe: Plus und Minus bis 10 */
  function ganzLeicht() {
    const a = R(1, 6),
      b = R(1, 10 - a);
    return Math.random() < 0.6
      ? Q(`${a} + ${b} =`, a + b, [a + b + 1, a + b - 1, a + b + 2])
      : Q(
          `${a + b} − ${b} =`,
          a,
          [a + 1, a - 1, a + 2].filter(x => x >= 0),
        );
  }
  function baue(S, w, eingabe) {
    for (let i = 0; i < 60; i++) {
      const leicht = w.id == 'bas' && w.l == 1 && S.tp.bas.th < -0.9,
        t = leicht ? ganzLeicht() : T[w.id].gen(w.l, w.l > 1 && Math.random() < 0.2);
      t.q = t.q.replace(/= -(\d)/g, '= −$1').replace(/(^|[^\d,])1 Tage\b/g, (_, a) => a + '1 Tag');
      /* Große Malaufgaben ohne Rechner prüfen das Merken, nicht das Verstehen */
      if (i < 50 && !t.tr && /^\d*[1-9]\d · \d?[1-9][1-9] =|^\d?[1-9][1-9] · \d{2,}[1-9] =/.test(t.q) && w.id == 'nat') {
        const [a, b] = t.q.match(/\d+/g).map(Number);
        if (a > 9 && b > 9 && a % 10 && b % 10 && a * b > 600) continue;
      }
      /* Auch rückwärts: kein Teilen durch zweistellige Zahlen im Kopf */
      const ruck =
          i < 50 && !t.tr && w.id == 'nat' && /□|<span/.test(t.q) && t.q.replace(/<[^>]*>/g, '□').match(/^(?:□+ · (\d+)|(\d+) · □+) = (\d+)/),
        fk = ruck && +(ruck[1] || ruck[2]);
      if (fk > 12 && fk % 10 && ruck[3] > 200) continue;
      const schl = t.q.replace(/<svg.*?<\/svg>/g, '') + t.ah;
      if (i < 40 && S.fragen.includes(schl)) continue;
      if (i < 30 && t.tr) continue;
      if (eingabe && ((t.tr && eingabe != 'tippen') || !PASST[eingabe](t))) continue;
      const o = auswahl(t);
      if (o.length < 2) continue;
      S.fragen.push(schl);
      if (S.fragen.length > 40) S.fragen.shift();
      return {
        ...w,
        ...(leicht ? { leicht, d: D('bas', 1) - 0.9 } : {}),
        t,
        o,
        eingabe: eingabe == 'tippen',
        frei: !!eingabe,
        g: eingabe == 'strahl' ? 0.12 : eingabe ? 0.03 : o.length == 2 ? 0.5 : 0.33,
        skala: eingabe == 'strahl' ? skala(t.chk.v) : null,
        name: T[w.id].name,
      };
    }
    return null;
  }
  /* Eine ähnliche Aufgabe zum selben Thema, gleiche Stufe */
  function aehnlich(S, a, art) {
    S.schlange = S.schlange.filter(x => x.id != a.id);
    let w = { id: a.id, l: Math.min(a.l, S.tp[a.id].l), art: 'nochmal' };
    /* Wird erst eine Grundlage geholt, kommt sie sofort dran, nicht noch einmal das zu schwere Thema */
    const v = S.tp[a.id].sperre;
    if (v) {
      S.schlange = S.schlange.filter(x => x.id != v);
      w = { id: v, l: S.tp[v].l, art: 'grundlage' };
    }
    if (S.einst >= EINSTUFUNG) w = machbar(S, w);
    /* Nicht jede Grundlage hat eine Seifenblasen-Jagd: dann wird die Station zum Antwortblock */
    if (art == 'jagd') return JAGD[w.id] ? jagd(S, w) : { ...(baue(S, w, '') || aufgabe(S, '')), statt: true };
    return baue(S, w, art) || aufgabe(S, art);
  }

  /* ---- Jagd: Welche Karten passen? Mehrere richtige Darstellungen erkennen ---- */
  const mische = (gut, schlecht, n = 3, m = 3) => {
    const g = sh([...new Set(gut)]).slice(0, n),
      s = sh([...new Set(schlecht)].filter(x => !gut.includes(x))).slice(0, m);
    return sh([...g.map(h => ({ h, ok: true })), ...s.map(h => ({ h, ok: false }))]);
  };
  const reihe = (n, f0) => Array.from({ length: n }, (_, i) => f0(i));
  const JAGD = {
    bas(l) {
      const v = l == 1 ? R(8, 18) : P([12, 16, 18, 20, 24, 30, 36]);
      if (l == 1)
        return {
          q: `Fang alles, was <b>${v}</b> ergibt!`,
          k: mische(
            reihe(6, i => `${v - i - 2} + ${i + 2}`),
            reihe(6, i => `${v - i - 1} + ${i + 3}`),
          ),
          w: [`Prüfe jede Karte: Ergibt sie ${v}?`],
        };
      const g = [],
        s = [];
      for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) (a * b == v ? g : Math.abs(a * b - v) <= 4 ? s : []).push(`${a} · ${b}`);
      return { q: `Fang alles, was <b>${v}</b> ergibt!`, k: mische(g, s), w: [`Rechne jede Karte aus: Kommt ${v} heraus?`] };
    },
    tei(l) {
      if (l < 3) {
        const z = l == 1 ? P([3, 4, 5, 6]) : P([6, 7, 8, 9, 12]);
        return {
          q: `Fang die Vielfachen von <b>${z}</b>!`,
          k: mische(
            reihe(9, i => String(z * (i + 2))),
            reihe(9, i => String(z * (i + 2) + R(1, z - 1))),
          ),
          w: [`Zähl in der ${z}er-Reihe: ${z}, ${2 * z}, ${3 * z} …`],
        };
      }
      const v = P([24, 30, 36, 48, 60]),
        g = [],
        s = [];
      for (let i = 2; i < v; i++) (v % i ? s : g).push(String(i));
      return {
        q: `Fang die Teiler von <b>${v}</b>!`,
        k: mische(
          g,
          s.filter(x => +x <= v / 2),
        ),
        w: [`${v} geteilt durch die Karte: Geht es ohne Rest auf?`],
      };
    },
    bru(l) {
      const [n, d] =
        l == 1
          ? P([
              [1, 2],
              [1, 3],
              [1, 4],
            ])
          : P([
              [2, 3],
              [3, 4],
              [2, 5],
              [3, 5],
              [5, 6],
            ]);
      if (l < 3)
        return {
          q: `Fang alles, was gleich ${FH(n, d)} ist!`,
          k: mische(
            reihe(6, i => FH(n * (i + 2), d * (i + 2))),
            reihe(6, i => FH(n * (i + 2) + (i % 2 ? 1 : 0), d * (i + 2) + (i % 2 ? 0 : 1))),
          ),
          w: ['Oben und unten mal dieselbe Zahl: Dann bleibt der Bruch gleich.'],
        };
      const al = [];
      for (let b = 3; b <= 12; b++) for (let a = 1; a < b; a++) if (gcd(a, b) == 1 && 2 * a != b) al.push([a, b]);
      return {
        q: `Fang alles, was größer als ${FH(1, 2)} ist!`,
        k: mische(
          al.filter(([a, b]) => 2 * a > b).map(x => FH(...x)),
          al.filter(([a, b]) => 2 * a < b).map(x => FH(...x)),
        ),
        w: ['Nimm die Hälfte vom Nenner. Ist der Zähler größer?'],
      };
    },
    dez(l) {
      const v = P([0.5, 0.25, 0.75, 0.2]),
        [n, d] = { 0.5: [1, 2], 0.25: [1, 4], 0.75: [3, 4], 0.2: [1, 5] }[v];
      if (l == 1) {
        const x = R(2, 8) / 10;
        return {
          q: `Fang alles, was größer als <b>${f(x)}</b> ist!`,
          k: mische(
            [f(rd(x + 0.1)), f(rd(x + 0.05)), f(rd(x + 0.01)), f(rd(x + 1))],
            [f(rd(x - 0.01)), f(rd(x - 0.05)), f(rd(x - 0.1)), f(rd(x / 10))],
          ),
          w: [`Schreib gleich viele Stellen: ${f(x)} = ${x.toFixed(2).replace('.', ',')}`],
        };
      }
      return {
        q: `Fang alles, was gleich <b>${f(v)}</b> ist!`,
        k: mische(
          [FH(n, d), FH(n * 2, d * 2), FH(n * 3, d * 3), v.toFixed(2).replace('.', ',') + (v == 0.25 || v == 0.75 ? '0' : ''), FH(v * 100, 100)],
          [FH(d, n == 1 ? 10 : n), FH(n, d + 1), f(v / 10), f(rd(v * 100) / 1000 + 0.5), FH(v * 100, 10)],
        ),
        w: [`${f(v)} = ${FH(v * 100, 100)}. Kürze das.`],
      };
    },
    rat(l) {
      if (l == 1) {
        const x = -R(2, 6);
        return {
          q: `Fang alles, was kleiner als <b>${f(x)}</b> ist!`,
          k: mische(
            reihe(5, i => f(x - 1 - i)),
            [f(x + 1), f(x + 2), f(-x), '0', f(-x + 1)],
          ),
          w: ['Am Zahlenstrahl steht das Kleinere weiter links.'],
        };
      }
      const v = -P([4, 6, 8, 12]),
        g = [],
        s = [];
      for (let a = 1; a <= 12; a++) {
        if (l == 2) {
          g.push(`${a} − ${a - v}`);
          s.push(`${a - v} − ${a}`, `−${a} − ${Math.abs(v)}`);
        } else if (-v % a == 0) {
          g.push(`(−${a}) · ${-v / a}`, `${a} · (−${-v / a})`);
          s.push(`(−${a}) · (−${-v / a})`, `(−${a}) · ${-v / a + 1}`);
        }
      }
      return {
        q: `Fang alles, was <b>${f(v)}</b> ergibt!`,
        k: mische(g, s),
        w: [l == 2 ? 'Bei 3 − 7 gehst du unter die Null.' : 'Nur Minus mal Plus wird negativ.'],
      };
    },
    pro() {
      const [p, n, d] = P([
        [50, 1, 2],
        [25, 1, 4],
        [75, 3, 4],
        [20, 1, 5],
        [10, 1, 10],
      ]);
      return {
        q: `Fang alles, was gleich <b>${p} %</b> ist!`,
        k: mische([FH(n, d), f(p / 100), FH(p, 100), FH(2 * n, 2 * d)], [FH(1, p), f(p / 1000), f(p / 10), FH(n, d + 1), FH(p, 10)]),
        w: [`${p} % heißt ${p} von 100: ${FH(p, 100)}`],
      };
    },
    gro(l) {
      const [a, b, k] = P([
          ['m', 'cm', 100],
          ['km', 'm', 1000],
          ['kg', 'g', 1000],
        ]),
        x = l == 1 ? R(2, 6) : R(3, 9) / 2,
        h = x - 1;
      return {
        q: `Fang alles, was gleich <b>${f(x)} ${a}</b> ist!`,
        k: mische(
          [`${f(x * k)} ${b}`, `${f(h)} ${a} + ${f(k)} ${b}`, `${f((x * k) / 2)} ${b} + ${f((x * k) / 2)} ${b}`],
          [`${f(x * 10)} ${b}`, `${f(x * k * 10)} ${b}`, `${f(h)} ${a} + 10 ${b}`, `${f((x * k) / 10)} ${b}`],
        ),
        w: [`1 ${a} = ${k} ${b}`],
      };
    },
    ter(l) {
      const a = R(2, 5),
        b = R(1, 5),
        v = 'x';
      if (l < 3)
        return {
          q: `Fang alles, was gleich <b>${a + b}x</b> ist!`,
          k: mische(
            [`${a}x + ${b}x`, `${b}x + ${a}x`, `${a + b + 2}x − 2x`, `x · ${a + b}`, `${a + b - 1}x + x`],
            [`${a}x + ${b}`, `${a + b} + x`, `${a}x · ${b}x`, `${a + b + 1}x − 1`],
          ),
          w: ['Nur Teile mit x zusammenzählen: 2x + 3x = 5x'],
        };
      return {
        q: `Fang alles, was gleich <b>${a}(x + ${b})</b> ist!`,
        k: mische(
          [`${a}x + ${a * b}`, `${a * b} + ${a}x`, `${a - 1}x + x + ${a * b}`, `(x + ${b}) · ${a}`],
          [`${a}x + ${b}`, `x + ${a * b}`, `${a + b}x`, `${a}x + ${a + b + 1 == a * b ? a + b + 2 : a + b + 1}`],
        ),
        w: [`${a} trifft x und ${b}.`],
      };
    },
    gle() {
      const x = R(2, 7),
        g = [],
        s = [];
      for (let i = 2; i < 7; i++) {
        g.push(`${i}x = ${i * x}`, `x + ${i} = ${x + i}`, `${i}x − 1 = ${i * x - 1}`);
        s.push(`${i}x = ${i * x + i}`, `x + ${i} = ${x + i + 1}`, `x − 1 = ${x + i - 2 == x - 1 ? x + 5 : x + i - 2}`);
      }
      return { q: `Bei welchen passt <b>x = ${x}</b>? Fang sie!`, k: mische(g, s), w: [`Setz ${x} für x ein. Stimmt die Rechnung?`] };
    },
  };
  function jagd(S, w) {
    const j = JAGD[w.id](w.l),
      r = j.k.filter(x => x.ok).map(x => x.h);
    return {
      ...w,
      t: { q: j.q, ah: r.map(x => `<span class="chip">${x}</span>`).join(' ') },
      karten: j.k,
      weg: j.w,
      o: null,
      frei: true,
      g: 0.1,
      name: T[w.id].name,
    };
  }

  /* ---- Antwort auswerten. erg: {ok: beim ersten Versuch richtig, tipp, dt in s} → Meldungen ---- */
  const heute = () => {
    const d = new Date(),
      z = x => String(x).padStart(2, '0');
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  };
  /* Kurz nach der Einstufung folgen ungeübte Themen noch der Gesamtschätzung */
  function nachziehen(S, ausser) {
    for (const id of IDS) {
      const x = S.tp[id];
      if (id == ausser || x.r || x.w || x.ok != (x.v || 0) || x.hilfe || x.sperre || S.fokus.includes(id)) continue;
      x.th = S.th;
      x.ok = annahme(id, S.th);
      x.v = x.ok;
      x.l = Math.min(MAX, x.ok + 1);
    }
  }
  function annahme(id, th) {
    let ok = 0;
    for (let l = 1; l <= MAX; l++) if (D(id, l) <= th - 0.6) ok = l;
    return ok;
  }
  function werte(S, a, erg) {
    const t = S.tp[a.id],
      m = [],
      g = a.g ?? (a.eingabe ? 0.03 : 0.33),
      d = a.d ?? D(a.id, a.l),
      /* Richtig mit Tipp ist ein halber Schritt. Der letzte Schritt zum Aufstieg gelingt ohne Tipp */
      q = erg.ok ? (erg.tipp ? 0.6 : 1) : 0;
    const geraten = !erg.ok && erg.dt < 2;
    S.zeit++;
    S.gesamt++;
    t.n++;
    if (erg.tipp) t.tipp = (t.tipp || 0) + 1;
    t.z = S.zeit;
    if (erg.ok) {
      S.richtig++;
      t.g++;
    }
    S.letzte.push(a.id);
    if (S.letzte.length > 12) S.letzte.shift();
    const tag = heute();
    /* Neuer Tag: zwei Themen von früher kommen zuerst wieder dran */
    if (!S.tage[tag] && S.einst >= EINSTUFUNG)
      for (const i of IDS.filter(i => S.tp[i].ok > (S.tp[i].v || 0) && i != a.id && (!S.nur.length || S.nur.includes(i)))
        .sort((x, y) => S.tp[x].z - S.tp[y].z)
        .slice(0, 2))
        S.schlange.push({ id: i, l: S.tp[i].ok, ab: S.zeit, art: 'wiederholung' });
    S.tage[tag] = (S.tage[tag] || 0) + 1;
    if (S.einst >= EINSTUFUNG) S.stand[tag] = rd(klasseVon(S), 1);
    S.kraft += erg.ok ? (a.eingabe ? 15 : 10) + a.l * 2 : 4;
    if (a.art == 'einstufung') {
      const zweimal = !erg.ok && S.einst > 0 && (S.lauf || []).slice(-1)[0] === 0;
      S.th += erg.ok ? SCHRITT[S.einst] * (erg.tipp ? 0.2 : a.frei ? 1.1 : 0.6) : -SCHRITT[S.einst] * (zweimal ? 1.4 : 1.25);
      S.th = Math.max(-1.6, Math.min(S.k - 5 + 1.6, S.th));
      S.einst++;
      S.lauf = [...(S.lauf || []).slice(-7), erg.ok ? 1 : 0];
      /* Nach 7 Aufgaben reicht es, wenn sich Richtig und Falsch die Waage halten. Sonst bis zu 3 mehr */
      if (S.einst >= 7 && S.lauf.slice(-4).reduce((x, y) => x + y, 0) == 2) S.einst = EINSTUFUNG;
      for (const id of IDS) S.tp[id].th = S.th;
      if (S.einst == EINSTUFUNG) {
        for (const id of IDS) {
          const x = S.tp[id];
          x.ok = annahme(id, S.th);
          x.v = x.ok;
          x.l = Math.min(MAX, x.ok + 1);
        }
        fokusFuellen(S);
        m.push({ art: 'eingestuft' });
      }
      return m;
    }
    const K = (t.n < 6 ? 0.55 : 0.35) * (geraten ? 0.4 : 1),
      /* Ein Tipp darf die Einschätzung nie senken */
      hoechstens = (p, x) => (erg.ok && erg.tipp ? Math.max(0, x - p) : x - p),
      dif = hoechstens(pRichtig(t.th, d, g), q);
    t.th += K * dif;
    const jung = S.zeit < EINSTUFUNG + 15;
    S.th += K * (jung ? 0.55 : 0.25) * hoechstens(pRichtig(S.th, d, g), q);
    S.lauf = [...(S.lauf || []).slice(-7), erg.ok ? 1 : 0];
    /* Überholspur: Wer nach der Einstufung vier am Stück ohne Tipp schafft, stand zu tief */
    const passend = d >= S.th - 0.5;
    S.glatt = q < 1 ? 0 : (S.glatt || 0) + (passend ? 1 : 0);
    const vor = passend && S.glatt > 3 && S.zeit < 70 && a.art != 'sicherheit' && a.art != 'wiederholung' && S.th < S.k - 5 + 1.6;
    if (vor) S.th += 0.35;
    if (jung || vor) nachziehen(S, a.id);
    if (a.leicht) t.w = erg.ok ? 0 : t.w;
    else if (a.l >= t.l || a.art == 'wiederholung') {
      if (q == 1) {
        t.r++;
        t.w = 0;
      } else if (q > 0) {
        t.r = Math.min(t.r + 0.5, 2);
        t.w = 0;
        /* Mit Tipp geht es nicht weiter hoch. Das sagt das Spiel auch */
        if (t.r == 2 && t.ok < a.l && t.tipp % 2 == 0) m.push({ art: 'ohneTipp', id: a.id, l: a.l, name: T[a.id].name });
      } else {
        t.r = 0;
        t.w += geraten ? 0.5 : 1;
      }
    } else if (!erg.ok) t.w += 0.5;
    if (!erg.ok) {
      S.fehler.push({ id: a.id, l: a.l, q: a.t.q.replace(/<svg.*?<\/svg>/gs, '[Bild] '), r: a.t.ah, a: erg.gab || '' });
      if (S.fehler.length > 12) S.fehler.shift();
    }
    if (!erg.ok && !S.schlange.some(x => x.id == a.id)) S.schlange.push({ id: a.id, l: a.l, ab: S.zeit + 1, art: 'nochmal' });
    /* Nach geschaffter ähnlicher Aufgabe: Wiedersehen nach 5 und noch einmal nach 12 Aufgaben */
    if (erg.ok && !S.schlange.some(x => x.id == a.id)) {
      if (a.art == 'nochmal') S.schlange.push({ id: a.id, l: a.l, ab: S.zeit + 5, art: 'wiedersehen' });
      if (a.art == 'wiedersehen') S.schlange.push({ id: a.id, l: a.l, ab: S.zeit + 12, art: 'wiederholung' });
    }
    /* Eine schon geschaffte Stufe wird nach zwei Richtigen still übersprungen, ohne noch einmal zu feiern */
    if (q == 1 && a.l >= t.l && t.ok >= a.l && t.r >= 2 && t.l < MAX) {
      t.l = Math.min(MAX, a.l + 1);
      t.r = 0;
    }
    /* hoch */
    if (
      q == 1 &&
      a.l >= t.l &&
      t.ok < a.l &&
      ((t.r >= (a.o && a.o.length == 2 ? 4 : 3) && t.th - d > 0.5) || (a.frei && t.r >= 2 && t.th - d > 0.8))
    ) {
      t.ok = a.l;
      t.v = Math.min(t.v || 0, a.l - 1);
      t.l = Math.min(MAX, a.l + 1);
      t.r = 0;
      t.th = Math.max(t.th, d + 0.5);
      m.push({ art: 'auf', id: a.id, l: a.l, name: T[a.id].name });
      if (t.hilfe) {
        delete t.hilfe;
        for (const i of IDS)
          if (S.tp[i].sperre == a.id) {
            S.tp[i].sperre = 0;
            S.tp[i].w = 0;
            S.fokus.unshift(i);
            m.push({ art: 'zurueckZu', id: i, name: T[i].name });
          }
      }
      fokusFuellen(S);
    }
    /* Die Grundlage sitzt doch: ohne Umweg zurück zum eigentlichen Thema */
    if (t.hilfe && q == 1 && t.r >= 2) {
      delete t.hilfe;
      t.l = Math.min(MAX, t.ok + 1);
      t.r = 0;
      for (const i of IDS)
        if (S.tp[i].sperre == a.id) {
          S.tp[i].sperre = 0;
          S.tp[i].w = 0;
          S.fokus.unshift(i);
          m.push({ art: 'zurueckZu', id: i, name: T[i].name });
        }
      fokusFuellen(S);
    }
    /* zurück */
    if (t.w >= 2) {
      t.w = 0;
      t.r = 0;
      S.schlange = S.schlange.filter(x => x.id != a.id);
      if (a.l > 1) {
        t.l = a.l - 1;
        t.ok = Math.min(t.ok, t.l);
        t.v = Math.min(t.v || 0, t.ok);
        S.schlange.push({ id: a.id, l: t.l, ab: S.zeit, art: 'grundlage' });
        t.pause = S.zeit + 14;
        S.fokus = S.fokus.filter(i => i != a.id);
        m.push({ art: 'ab', id: a.id, l: t.l, name: T[a.id].name });
      } else {
        /* Nur eine Grundlage holen, die wirklich wackelt. Sonst bleibt das Kind im Thema, mit Bild und Rechenweg */
        const v = [...INFO[a.id].v]
          .filter(i => !S.tp[i].sperre && S.tp[i].th - D(i, 1) < 0.7)
          .sort((x, y) => S.tp[x].th - D(x, 1) - (S.tp[y].th - D(y, 1)))[0];
        if (v && !t.hilfe) {
          const x = S.tp[v];
          x.l = Math.max(1, Math.min(x.ok, 2));
          x.r = 0;
          x.w = 0;
          x.hilfe = 1;
          t.sperre = v;
          S.fokus = S.fokus.filter(i => i != a.id && i != v);
          S.fokus.unshift(v);
          S.fokus.length = Math.min(3, S.fokus.length);
          S.schlange.push({ id: v, l: x.l, ab: S.zeit, art: 'grundlage' });
          m.push({ art: 'basis', id: v, von: a.id, name: T[v].name, vonName: T[a.id].name });
        } else if (t.hilfe) {
          delete t.hilfe;
          for (const i of IDS) if (S.tp[i].sperre == a.id) S.tp[i].sperre = 0;
        } else {
          S.fokus = S.fokus.filter(i => i != a.id);
          t.pause = S.zeit + 8;
          S.schlange.push({ id: a.id, l: 1, ab: S.zeit + 3, art: 'grundlage' });
        }
      }
    }
    return m;
  }

  /* ---- freie Eingabe prüfen ---- */
  function pruefe(a, s) {
    s = String(s).replace(/[−–]/g, '-').replace(',', '.');
    return /^-?\d*\.?\d+$/.test(s) && Math.abs(+s - a.t.chk.v) < 1e-7 * Math.max(1, Math.abs(a.t.chk.v));
  }

  /* ---- Blitz-Aufgaben: Kopfrechnen, das automatisch werden soll ---- */
  function blitzArten(S) {
    const a = ['mal', 'mal', 'plus'];
    if (S.th > 0.4) a.push('durch', 'mal');
    if (S.th > 1.6) a.push('minus', 'prozent');
    if (S.th > 2.6) a.push('quadrat', 'negativ');
    return a;
  }
  function blitz(S) {
    S.bl = S.bl || {};
    const schwach = Object.entries(S.bl).filter(e => e[1] < 0);
    if (schwach.length && Math.random() < 0.4) {
      const [k] = P(schwach);
      const [x, y] = k.split('x').map(Number);
      return bl(`${x} · ${y}`, x * y, [x * y + x, x * y - y, x * y + y], k);
    }
    /* Wer noch unten anfängt, bekommt unter Zeitdruck nur, was schon sitzt */
    const klein = Math.min(S.th, S.tp.bas.th) < 0,
      eng = S.tp.plu.th < 0;
    const t = P(blitzArten(S)),
      a = R(2, 9),
      b = R(2, 9);
    if (t == 'mal') {
      const x = klein ? P([2, 5, 10]) : R(S.th < 0.3 ? 2 : 3, S.th > 2 ? 12 : 9),
        k = Math.min(x, b) + 'x' + Math.max(x, b);
      return bl(`${x} · ${b}`, x * b, [x * b + x, x * b - b, x * b + b, x * b + 1], k);
    }
    if (t == 'plus') {
      const x = eng ? R(3, 11) : R(13, S.th < 1 ? 49 : 79),
        y = eng ? R(2, 8) : R(6, S.th < 1 ? 19 : 29);
      return bl(`${x} + ${y}`, x + y, eng ? [x + y + 1, x + y - 1, x + y + 2] : [x + y + 10, x + y - 10, x + y + 1]);
    }
    if (t == 'durch') return bl(`${a * b} : ${a}`, b, [b + 1, b - 1, b + 2]);
    if (t == 'minus') {
      const x = R(2, 9),
        y = x + R(1, 9);
      return bl(`${x} − ${y}`, x - y, [y - x, x - y - 1, x - y + 1]);
    }
    if (t == 'negativ') return bl(`−${a} · ${b}`, -a * b, [a * b, -a * b - a, -a - b]);
    if (t == 'quadrat') {
      const x = R(4, 15);
      return bl(`${x}²`, x * x, [2 * x, x * x + x, x * x - 1]);
    }
    const p = P([10, 20, 25, 50]),
      G = p == 25 ? R(2, 20) * 4 : R(2, 30) * 10;
    return bl(`${p} % von ${G}`, (G * p) / 100, [(G * p) / 10, G - p, (G * p) / 100 + 2]);
  }
  function bl(q, v, d, k) {
    const gz = Number.isInteger(v) ? 1 : 0.5,
      o = [v, ...streuen(v, sh(d), Math.abs(v) > 20 ? [1, 2, 10] : [gz, 2 * gz, 3 * gz], x => x > 0 || v < 0 || /−/.test(q), 2)];
    return { q, v, k, o: sh(o).map(x => ({ v: x, h: f(x) })) };
  }
  /* Für den Zahlenlauf: eine Aufgabe aus dem aktuellen Thema, wenn Frage und Antworten kurz sind */
  function lauf(S) {
    if (S.einst < EINSTUFUNG) return null;
    const da = [...S.fokus, ...IDS.filter(i => S.tp[i].ok > 0 && erlaubt(S, i) && S.tp[i].th - D(i, S.tp[i].ok) < 2.2)];
    for (let i = 0; i < 25 && da.length; i++) {
      const id = P(da),
        w = machbar(S, { id, l: Math.random() < 0.6 && S.tp[id].ok ? S.tp[id].ok : S.tp[id].l, art: 'fokus' });
      if (['bas', 'plu'].includes(w.id)) continue;
      const a = baue(S, w, '');
      if (
        !a ||
        a.t.tr ||
        a.o.length != 3 ||
        /<svg/.test(a.t.q) ||
        a.t.q.replace(/<[^>]*>/g, '').length > 24 ||
        a.o.some(x => /</.test(x) || x.length > 7)
      )
        continue;
      return { q: a.t.q.replace(/ =$/, ''), a, o: a.o.map(h => ({ h, v: h === a.t.ah ? 1 : 0 })), v: 1, h: a.t.ah };
    }
    return null;
  }
  function blitzWerte(S, b, ok) {
    S.bl = S.bl || {};
    if (b.k) S.bl[b.k] = ok ? Math.min(3, (S.bl[b.k] || 0) + 1) : -1;
    if (ok) S.kraft += 2;
  }

  /* verfehlte Blitzaufgaben am Ende noch einmal */
  const klasseVon = S => Math.max(5, Math.min(10, 5 + Math.max(0, S.th)));
  return {
    INFO,
    IDS,
    MAX,
    D,
    neu,
    pflege,
    aehnlich,
    lauf,
    JAGD,
    skala,
    waehle,
    aufgabe,
    baue,
    auswahl,
    werte,
    pruefe,
    blitz,
    blitzWerte,
    erlaubt,
    sicher,
    klasseVon,
    EINSTUFUNG,
    pRichtig,
  };
})();
