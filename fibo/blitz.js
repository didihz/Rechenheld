/* Fibo – Blitzbahn: Kopfrechnen auf der Bleistift-Rakete. 15 Tore, Kleckse zum Ausweichen, Medaillen,
   am Ende kommen verpasste Aufgaben noch einmal. „Ruhig“ fliegt gleichmäßig und langsam. */
(() => {
  const X = window.FIBO,
    G = FiboGrafik,
    L = FiboLernen,
    Ton = FiboTon,
    $ = i => document.getElementById(i);
  const TORE = 15,
    MEDAILLEN = [
      [14, 'Gold', '#ffcf33'],
      [11, 'Silber', '#ced4da'],
      [8, 'Bronze', '#e39a5a'],
    ];
  X.medaille = n => MEDAILLEN.find(m => n >= m[0]);
  const spurY = s => X.vh * 0.37 + (s * (X.vh * 0.47)) / 2,
    heldX = () => X.vw * 0.25;

  X.blitzStart = w => {
    X.zu();
    X.spielAus();
    X.teilchenLeeren();
    X.modus = 'blitz';
    X.lv = { w, n: 'blitz', o: {}, bezahlt: false };
    X.BL = {
      w,
      sp: 1,
      y: 0,
      x: 0,
      v: X.S.blitzRuhig ? 190 : 250,
      nr: 0,
      ok: 0,
      serie: 0,
      tor: null,
      mz: 0,
      obj: [],
      t: 0,
      falsch: [],
      nochmal: null,
      warte: 0,
      aua: 0,
    };
    $('hud').hidden = false;
    $('herzen').innerHTML = '';
    $('hsterne').hidden = $('hserie').hidden = true;
    $('hmuenzen').textContent = 0;
    X.mass();
    X.BL.y = spurY(1);
    Ton.musik(w, true);
    X.ansage(
      `Blitzbahn!<small>${document.body.classList.contains('finger') ? 'Tippe über oder unter die Rakete' : 'Pfeil hoch und runter'}</small>`,
      '',
      2.4,
    );
    naechstesTor();
  };
  /* Drehen oder Fenstergröße: Tor und Dinge bleiben gleich weit vor der Rakete */
  X.blitzMass = () => {
    const b = X.BL,
      hx = heldX();
    if (b.hx && b.tor) for (const o of [b.tor, ...b.obj]) o.x += hx - b.hx;
    b.hx = hx;
    b.y = spurY(b.sp);
  };
  X.blitzSpur = d => {
    const b = X.BL,
      n = Math.max(0, Math.min(2, b.sp + d));
    if (n != b.sp) {
      b.sp = n;
      Ton.spiel('sprung');
    }
  };
  X.blitzTipp = y => X.blitzSpur(y < X.BL.y ? -1 : 1);

  function naechstesTor() {
    const b = X.BL,
      a = b.nochmal ? b.nochmal.shift() : L.blitz(X.S.L);
    b.nr++;
    const flug = X.S.blitzRuhig ? 5.4 : b.nr == 1 ? 5 : 4.1 - Math.min(1.4, b.serie * 0.15);
    b.tor = { ...a, zu: false, wahl: -1, x: b.x + heldX() + b.v * flug };
    if (b.nochmal) b.tor.o = [...a.o].sort(() => Math.random() - 0.5);
    b.obj = b.obj.filter(o => o.x > b.x - 60);
    /* zwischen den Toren: eine Münzspur und ab dem dritten Tor ein bis zwei Kleckse in anderen Spuren */
    const s = Math.floor(Math.random() * 3),
      ab = b.x + X.vw + 40,
      bis = b.tor.x - b.v * 1.3;
    for (let i = 0; i < 5; i++) if (ab + i * 44 < bis) b.obj.push({ a: 'm', x: ab + i * 44, s });
    if (b.nr > 2 && !b.nochmal && ab + 60 < bis) {
      b.obj.push({ a: 'k', x: ab + 90, s: (s + 1) % 3 });
      if (b.nr > 8 && !X.S.blitzRuhig) b.obj.push({ a: 'k', x: ab + 150, s: (s + 2) % 3 });
    }
    const f = $('frage');
    f.className = 'blitzf';
    f.innerHTML = `<div class="kopf"><span class="wie mitte">${b.nochmal ? 'Noch mal!' : `${b.nr} von ${TORE}`}</span></div><div class="q gross">${a.q}</div>`;
    f.hidden = false;
  }

  function durchsTor(b, t) {
    t.zu = true;
    t.wahl = b.sp;
    const ok = t.o[b.sp].v === t.v;
    L.blitzWerte(X.S.L, t, ok);
    if (ok) {
      b.serie++;
      if (!b.nochmal) {
        b.ok++;
        X.zaehl('blitz');
      }
      b.mz += 2;
      if (!X.S.blitzRuhig) b.v = Math.min(500, b.v + 15);
      Ton.spiel('richtig', b.serie);
      X.sprueh(heldX(), b.y, 26, X.BUNT, { v: 380, a: 'p' });
      X.schrift(heldX() + 60, b.y - 40, b.serie > 2 ? `Serie ${b.serie}!` : 'Ja!', '#ffe14d', 28);
    } else {
      b.serie = 0;
      if (!X.S.blitzRuhig) b.v = Math.max(230, b.v - 50);
      if (!b.nochmal) b.falsch.push(t);
      Ton.spiel('falsch');
      if (!X.ruhig) X.wackel = 0.3;
      $('frage').querySelector('.q').innerHTML = `${t.q} = <b class="gruen">${RHA.f(t.v)}</b>`;
    }
    $('hmuenzen').textContent = b.mz;
    b.warte = ok ? 0.25 : 1.7;
  }

  X.blitzSchritt = d => {
    const b = X.BL,
      t = b.tor;
    b.t += d;
    b.aua -= d;
    b.x += b.v * (b.aua > 0 ? 0.55 : 1) * d;
    b.y += (spurY(b.sp) - b.y) * Math.min(1, d * 13);
    const hx = b.x + heldX();
    X.teilchenSchritt(d);
    if (Math.random() < 0.6) X.sprueh(heldX() - 70, b.y, 1, ['#ffa94d', '#ffe066'], { v: 90, w: 3.14, st: 1, g: 0, d: 0.4 });
    for (const o of b.obj)
      if (!o.weg && Math.abs(o.x - hx) < 40 && Math.abs(spurY(o.s) - b.y) < 44) {
        o.weg = true;
        if (o.a == 'm') {
          b.mz++;
          Ton.spiel('muenze');
        } else {
          b.aua = 0.8;
          b.mz = Math.max(0, b.mz - 3);
          Ton.spiel('autsch');
          X.sprueh(heldX(), b.y, 20, ['#3b5bdb', '#1c338f'], { v: 300 });
          X.schrift(heldX(), b.y - 46, 'Platsch! −3', '#fff');
        }
        $('hmuenzen').textContent = b.mz;
      }
    if (!t.zu && hx > t.x) durchsTor(b, t);
    if (t.zu && (b.warte -= d) <= 0) weiter(b);
  };
  function weiter(b) {
    if (b.nochmal ? b.nochmal.length : b.nr < TORE) return naechstesTor();
    if (!b.nochmal && b.falsch.length) {
      b.nochmal = [...new Map(b.falsch.map(t => [t.q, t])).values()].slice(0, 3);
      X.ansage('Die kriegst du jetzt!', 'hin', 1.4);
      return naechstesTor();
    }
    ende();
  }

  X.blitzMalen = () => {
    const b = X.BL,
      { c, vw, vh } = X,
      t = b.tor,
      f = X.z * X.px,
      w = X.wackel > 0 ? (Math.random() - 0.5) * X.wackel * 30 : 0;
    c.setTransform(f, 0, 0, f, 0, 0);
    c.translate(w, w);
    G.hintergrund(c, b.w, b.x * 1.4, 0, vw, vh, X.zeit, f);
    for (let i = 0; i < 3; i++) {
      c.strokeStyle = '#ffffff66';
      c.lineWidth = 3;
      c.setLineDash([16, 20]);
      c.lineDashOffset = b.x;
      c.beginPath();
      c.moveTo(0, spurY(i));
      c.lineTo(vw, spurY(i));
      c.stroke();
    }
    c.setLineDash([]);
    for (const o of b.obj)
      if (!o.weg)
        o.a == 'm' ? G.muenze(c, o.x - b.x, spurY(o.s), X.zeit) : G.gegner(c, { typ: 'k', vx: -60, t: X.zeit }, o.x - b.x, spurY(o.s) + 20, 0, true);
    const r = Math.min(60, vh * 0.108),
      x = t.x - b.x;
    t.o.forEach((o, i) => {
      const y = spurY(i),
        gut = t.zu && o.v === t.v,
        sch = t.zu && t.wahl == i && !gut;
      c.globalAlpha = t.zu && !gut && !sch ? 0.35 : 1;
      G.el(c, x, y, r * 1.05, r);
      G.fs(c, gut ? '#b2f2bb' : sch ? '#ffc9c9' : '#fffdf7', 9, G.AF[i]);
      G.el(c, x, y, r * 1.05 + 5, r + 5);
      G.fs(c, null, 3);
      c.fillStyle = G.LI;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `800 ${o.h.length > 4 ? 30 : 40}px "Baloo 2",sans-serif`;
      c.fillText(o.h, x, y + 3);
      c.textBaseline = 'alphabetic';
      c.globalAlpha = 1;
    });
    const neig =
      Math.max(-0.4, Math.min(0.4, (spurY(b.sp) - b.y) * 0.006)) + Math.sin(X.zeit * 3) * 0.03 + (b.aua > 0 ? Math.sin(X.zeit * 30) * 0.2 : 0);
    G.rakete(c, heldX(), b.y, neig, X.zeit, { skin: X.S.skin, cape: X.S.cape, hut: X.S.hut });
    X.teilchenMalen(0, 0);
  };

  function ende() {
    const b = X.BL,
      S = X.S,
      alt = S.blitz[b.w] || 0,
      neu = b.ok > alt,
      m = X.medaille(b.ok);
    if (neu) S.blitz[b.w] = b.ok;
    if (m && m[1] == 'Gold') X.zaehl('blitzGold');
    X.einloesen();
    X.modus = 'karte';
    $('frage').hidden = true;
    Ton.spiel('sieg');
    const merk = [...new Set(b.falsch.map(t => t.q + ' = ' + RHA.f(t.v)))].slice(0, 4);
    X.zeig(
      `<div class="karte">${m ? `<div class="medaille" style="background:${m[2]}">${m[1]}</div>` : ''}<h2>${b.ok} von ${TORE} Toren</h2><p>${neu ? '<b>Neuer Rekord!</b>' : 'Dein Rekord: ' + alt}</p><p><span class="pill"><i class="mz"></i>+${b.mz}</span></p>
      ${merk.length ? `<p>Merk dir:</p><p>${merk.map(x => `<span class="chip">${x}</span>`).join(' ')}</p>` : ''}
      <div class="reihe"><button class="kn klein" id="ek">Karte</button><button class="kn los" id="en">Noch mal</button><button class="kn klein" id="er">Tempo: ${S.blitzRuhig ? 'ruhig' : 'flott'}</button></div></div>`,
      'dunkel',
    );
    X.ruhe();
    $('ek').onclick = () => X.karte(b.w);
    $('en').onclick = () => X.blitzStart(b.w);
    $('en').focus({ preventScroll: true });
    $('er').onclick = () => {
      S.blitzRuhig = !S.blitzRuhig;
      $('er').textContent = 'Tempo: ' + (S.blitzRuhig ? 'ruhig' : 'flott');
      X.sichern();
    };
  }
})();
