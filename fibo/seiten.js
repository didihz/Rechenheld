/* Fibo – Bildschirme: Titel, Karte, Ergebnis, Pause, Garderobe, Album, Lernstand, Einstellungen, Rechner. */
(() => {
  const X = window.FIBO,
    F = FiboWelt,
    G = FiboGrafik,
    L = FiboLernen,
    Ton = FiboTon,
    TX = FiboTexte,
    T = RHA.T;
  const $ = i => document.getElementById(i),
    ueb = $('ueber'),
    alle = (q, fn) => ueb.querySelectorAll(q).forEach(fn);
  const hinweis = s => X.ansage(s, 'hin', 1.8),
    muenzen = n => `<span class="pill"><i class="mz"></i>${n}</span>`;
  const SCHLOSS =
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 10V7a6 6 0 0 1 12 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1zm3 0h6V7a3 3 0 0 0-6 0z"/></svg>';
  const BLITZ =
    '<svg viewBox="0 0 24 24" fill="#fff" stroke="#2a1d3f" stroke-width="1.8" stroke-linejoin="round"><path d="M14 1 4 14h7l-2 9 11-14h-8z"/></svg>';
  const TOR =
    '<svg viewBox="0 0 24 24" fill="#ffe14d" stroke="#2a1d3f" stroke-width="1.6" stroke-linejoin="round"><path d="m12 1.5 3.2 6.7 7.3 1-5.3 5.1 1.3 7.3-6.5-3.5-6.5 3.5 1.3-7.3L1.5 9.2l7.3-1z"/></svg>';

  X.zeig = (h, k = '') => {
    ueb.innerHTML = h;
    ueb.className = 'an ' + k;
    ueb.scrollTop = 0;
    /* Für Tastatur und Vorlesegerät: Fenster vorn, Spiel dahinter still */
    ueb.setAttribute('role', 'dialog');
    const u = ueb.querySelector('h1,h2');
    ueb.setAttribute('aria-label', u ? u.textContent.trim() : 'Fenster');
    for (const i of ['buehne', 'tasten']) $(i).inert = true;
    const erst = ueb.querySelector('.kn.los') || $('gz') || ueb.querySelector('button:not([disabled])');
    if (erst && !ueb.querySelector('.tresor')) erst.focus({ preventScroll: true });
  };
  /* Wer beim Zielsprung noch drückt, überspringt das Ergebnis nicht: kurz nimmt das Fenster nichts an */
  let ruheBis = 0;
  X.ruhe = () => {
    ruheBis = performance.now() + 650;
  };
  const halt = e => {
    e.preventDefault();
    e.stopPropagation();
  };
  ueb.addEventListener('click', e => performance.now() < ruheBis && halt(e), true);
  ueb.addEventListener('keydown', e => (e.repeat || performance.now() < ruheBis) && (e.key == 'Enter' || e.key == ' ') && halt(e), true);
  /* Escape führt immer einen Schritt zurück */
  X.ueberTaste = e => {
    if (e.key != 'Escape' || !ueb.classList.contains('an') || X.modus == 'tresor' || !$('gz')) return false;
    e.preventDefault();
    $('gz').click();
    return true;
  };
  X.zu = () => {
    for (const i of ['buehne', 'tasten']) $(i).inert = false;
    ueb.className = '';
    ueb.innerHTML = '';
  };
  const ich = o => ({ vx: 0, vy: 0, boden: true, t: 1, blick: 1, skin: X.S.skin, cape: X.S.cape, hut: X.S.hut, ...o });
  function leinwand(el, fn) {
    const x = el.getContext('2d');
    x.setTransform(2, 0, 0, 2, 0, 0);
    x.clearRect(0, 0, el.width, el.height);
    fn(x);
  }

  /* ---- Bewegte Kulisse hinter Titel und Karte ---- */
  let kx = 0,
    kw = 1,
    schau = null;
  X.kulisse = d => {
    const { c, vw, vh, zeit } = X,
      f = X.z * X.px,
      titel = X.modus == 'titel',
      hoch = innerHeight > innerWidth;
    kx += d * (titel ? 90 : 14);
    c.setTransform(f, 0, 0, f, 0, 0);
    G.hintergrund(c, kw, kx, 0, vw, vh, zeit, f);
    if (!schau || schau.w != kw || schau.s != X.z) {
      schau = { w: kw, s: X.z, W: F.neueWelt({ welt: kw }) };
      F.flach(schau.W, 64);
    }
    const tief = titel ? 90 : 70;
    G.boden(c, schau.W, (kx % (8 * F.K)) + F.K * 8, F.BODEN * F.K - (vh - tief), vw, f);
    if (titel) {
      const y = vh - 90,
        x = vw * (hoch ? 0.27 : 0.34);
      G.fibo(c, x, y, { ...ich(), vx: 260, t: zeit }, 2.1);
      for (let i = 0; i < 3; i++) G.muenze(c, x + 110 + i * 48, y - 46 - Math.sin(i + 1) * 12, zeit + i * 0.3);
      G.teufel(c, vw * (hoch ? 0.74 : 0.76), y - 66 + Math.sin(zeit * 1.7) * 14, zeit, hoch ? 2.4 : 2.9, true);
    } else if (!X.ruhig) G.vorne(c, kw, vw, vh, kx, zeit);
    X.teilchenSchritt(d);
    X.teilchenMalen(0, 0);
  };
  X.kulisseNeu = () => {
    schau = null;
  };

  /* ---- Titel und Klassenwahl ---- */
  X.titel = () => {
    X.modus = 'titel';
    X.spielAus();
    Ton.musik(1);
    kw = 1;
    X.zeig(
      `<div class="titel"><h1>Fibo <span>und der Fehlerteufel</span></h1><button class="kn los" id="los">${X.S.L ? 'Weiterspielen' : 'Spielen'}</button><div class="reihe"><button class="kn klein" id="wer">Wer spielt?</button><a class="kn klein" href="index.html">Rechenheld</a></div></div>`,
      'titelan',
    );
    $('los').onclick = () => {
      Ton.start();
      Ton.spiel('gabe');
      X.S.mitte ? X.fortsetzen() : X.S.L ? X.karte() : klasse();
    };
    $('wer').onclick = plaetze;
  };
  /* Vier Spielplätze auf einem Gerät. Tier statt Name: Es wird nichts Persönliches gespeichert */
  function plaetze() {
    X.zeig(
      `<div class="karte"><h2>Wer spielt?</h2><div class="plaetze">${X.PLAETZE.map(([n], p) => {
        const i = X.platzInfo(p);
        return `<button class="kn ${p == X.platz ? 'an' : ''}" data-p="${p}"><canvas width="180" height="150"></canvas><b>${n}</b><small>${i ? `Klasse ${i.k} · ★ ${i.sterne}` : 'frei'}</small></button>`;
      }).join('')}</div><div class="unten"><button class="kn" id="gz">Zurück</button></div></div>`,
      'dunkel',
    );
    alle('[data-p]', b => {
      const p = +b.dataset.p;
      leinwand(b.firstChild, x => G.fibo(x, 44, 70, { ...ich(), skin: X.PLAETZE[p][1], cape: 'rot', hut: '' }, 0.95));
      b.onclick = () => {
        X.platzWahl(p);
        X.S.L ? X.titel() : klasse();
      };
    });
    $('gz').onclick = X.titel;
  }
  function klasse() {
    const v = X.vorgabe;
    X.zeig(
      `<div class="karte"><h2>In welcher Klasse bist du?</h2><div class="klassen">${[5, 6, 7, 8, 9].map(k => `<button class="kn ${v && v.k == k ? 'los' : ''}" data-k="${k}">${k}</button>`).join('')}</div><p>Der Fehlerteufel hat Tinte über das Rechenheft gekippt.<br>Fibo braucht dich!</p></div>`,
      'dunkel',
    );
    alle('[data-k]', b => {
      b.onclick = () => {
        X.S.L = L.neu(+b.dataset.k);
        if (v) {
          X.S.L.nur = v.nur;
          X.S.vorgabe = location.hash;
        }
        X.sichern();
        X.levelStart(1, 1);
      };
    });
  }

  /* ---- Weltkarte: gewundener Pfad, Fibo steht am nächsten Level ---- */
  const PUNKTE = [1, 2, 3, 'blitz', 4, 5, 'stern', 'boss'];
  const ORTE = {
    quer: [
      [7, 62],
      [20, 30],
      [33, 66],
      [45, 28],
      [57, 64],
      [69, 30],
      [80, 70],
      [92, 38],
    ],
    hoch: [
      [18, 87],
      [50, 80],
      [82, 71],
      [57, 54],
      [20, 47],
      [31, 24],
      [62, 32],
      [76, 11],
    ],
  };
  const pfad = o =>
    o
      .map(([x, y], i) => {
        if (!i) return `M${x} ${y}`;
        const [a, b] = o[i - 1],
          m = (a + x) / 2;
        return `C${m} ${b} ${m} ${y} ${x} ${y}`;
      })
      .join('');
  function punkt(w, n, i, naechstes, ort) {
    const f = X.frei(w, n),
      l = X.S.lv[X.lkey(w, n)],
      zahl = typeof n == 'number',
      m = n == 'blitz' && X.medaille(X.S.blitz[w] || 0);
    const bild = !f ? SCHLOSS : n == 'blitz' ? BLITZ : n == 'stern' ? TOR : n == 'boss' ? '<canvas width="150" height="150" id="kboss"></canvas>' : n;
    const unter = zahl
      ? f
        ? `${l && l.g ? '<b class="loch" title="Geheimraum gefunden"></b>' : ''}<small>${[0, 1, 2].map(k => (l && l.st.includes(k) ? '<em>★</em>' : '★')).join('')}</small>`
        : ''
      : `<u>${{ blitz: 'Blitz', stern: f ? 'Bonus' : `${X.sterneWelt(w)}/12 ★`, boss: 'Boss' }[n]}</u>`;
    const name = zahl ? 'Level ' + n : { blitz: 'Blitzbahn', stern: 'Sternentor', boss: TX.BOSS[w] }[n];
    return `<button class="punkt ${zahl ? '' : n} ${f ? '' : 'zu'} ${n === naechstes ? 'neu' : ''} ${l && !zahl ? 'fertig' : ''}" style="left:${ort[i][0]}%;top:${ort[i][1]}%${m ? `;--med:${m[2]}` : ''}" data-n="${n}" ${f ? '' : 'aria-disabled="true"'} aria-label="${name}${f ? '' : ', noch zu'}">${bild}${unter}${m ? '<b class="med"></b>' : ''}</button>`;
  }
  X.karte = w => {
    const S = X.S;
    X.modus = 'karte';
    X.spielAus();
    S.wo = kw = w = w || S.wo || 1;
    Ton.musik(w);
    X.sichern();
    const naechstes = [1, 2, 3, 4, 5, 'boss'].find(n => X.frei(w, n) && !S.lv[X.lkey(w, n)]),
      hoch = innerHeight > innerWidth,
      ort = hoch ? ORTE.hoch : ORTE.quer;
    const ziele = X.tagesziele(),
      offen = ziele.filter(z => !z.ok).length,
      da = PUNKTE.indexOf(naechstes ?? 5),
      tag = !!S.lv['1-3'],
      tinte = !!S.lv['6-boss'];
    X.zeig(
      `<div class="kopfz"><div>${muenzen(S.mz)}<span class="pill"><em>★</em>${X.sterneAlle()}</span></div><div><button class="kn klein" id="kstand">Lernstand</button><button class="kn klein" id="kalb">Album</button><button class="kn klein" id="kgard">Garderobe</button><button class="kn klein" id="keinst" aria-label="Einstellungen">⚙</button></div></div>
      <div class="weltz"><button class="pf" id="kzur" aria-label="Welt zurück" ${w > 1 ? '' : 'disabled'}>◀</button><h2 class="weltn">${G.WELTEN[w].name}</h2><button class="pf" id="kvor" aria-label="Welt weiter" ${w < X.WELTEN ? '' : 'disabled'}>▶</button></div>
      <div class="landkarte"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="p1" d="${pfad(ort)}"/><path class="p2" d="${pfad(ort)}"/></svg>${PUNKTE.map((n, i) => punkt(w, n, i, naechstes, ort)).join('')}<canvas id="kfibo" width="180" height="170" style="left:${ort[da][0]}%;top:${ort[da][1]}%"></canvas></div>
      <div class="extras"><button class="kn klein" id="kziel">Tagesziele ${offen ? `<b class="zahl">${3 - offen}/3</b>` : '✓'}</button><button class="kn klein ${tag ? '' : 'aus'}" id="ktag">Level des Tages${S.tag == X.tagHeute() ? ' ✓' : ''}</button><button class="kn klein ${tag ? '' : 'aus'}" id="kend">Endloslauf${S.endlos ? ` · ${S.endlos} m` : ''}</button>${tinte ? `<button class="kn klein ${S.tinte ? 'an' : ''}" id="ktin">Tintenwelt</button>` : ''}</div>`,
      'karteoffen',
    );
    leinwand($('kfibo'), x => G.fibo(x, 54, 82, ich(), 1.05));
    if ($('kboss'))
      leinwand($('kboss'), x => {
        x.translate(38, 62);
        x.scale(0.42, 0.42);
        G.boss(x, { typ: w, x: 0, y: 0, phase: 'ruhe', t: 1, hp: 3, max: 3, blick: -1 }, 0, 0, 1);
      });
    alle('[data-n]', b => {
      b.onclick = () => {
        const n = b.dataset.n;
        if (b.classList.contains('zu')) {
          Ton.spiel('kopf');
          hinweis(
            n == 'stern'
              ? 'Finde 12 Sterne in dieser Welt.'
              : n == '1'
                ? 'Besiege zuerst den Boss der Welt davor.'
                : 'Schaffe zuerst die Level davor.',
          );
          return;
        }
        Ton.spiel('klick');
        n == 'blitz' ? X.blitzStart(w) : X.levelStart(w, +n || n);
      };
    });
    const auf = (id, fn) => {
      if ($(id))
        $(id).onclick = () => {
          Ton.spiel('klick');
          fn();
        };
    };
    auf('kzur', () => X.karte(w - 1));
    auf('kvor', () => X.karte(w + 1));
    auf('kstand', X.lernstand);
    auf('kalb', album);
    auf('kgard', () => garderobe('hut'));
    auf('keinst', einstellungen);
    auf('kziel', ziel);
    const erst = fn => () => (tag ? fn() : hinweis('Schaffe zuerst Level 3.'));
    auf(
      'ktag',
      erst(() => X.levelStart(1, 'tag', { tag: true })),
    );
    auf(
      'kend',
      erst(() => X.levelStart(1, 'endlos', { endlos: true })),
    );
    auf('ktin', () => {
      S.tinte = !S.tinte;
      X.karte(1);
      if (S.tinte) hinweis('Schwerere Level, neue Sterne!');
    });
  };
  function ziel() {
    X.zeig(
      `<div class="karte"><h2>Heute</h2>${X.tagesziele()
        .map(
          z =>
            `<div class="zielz ${z.ok ? 'ok' : ''}"><span>${z.text}</span><div class="balk"><i style="width:${(z.ist / z.soll) * 100}%"></i></div><b>${z.ok ? '✓' : `${z.ist}/${z.soll}`}</b></div>`,
        )
        .join('')}<p>Jedes Ziel: ${muenzen('+40')}</p><button class="kn" id="gz">Zurück</button></div>`,
      'dunkel',
    );
    $('gz').onclick = () => X.karte();
  }

  /* ---- Pause ---- */
  X.pause = () => {
    if (X.pausiert) return;
    X.pausiert = true;
    X.ein.l = X.ein.r = X.ein.j = 0;
    X.zeig(
      `<div class="karte"><h2>Pause</h2><div class="reihe"><button class="kn los" id="pw">Weiter</button></div><div class="reihe"><button class="kn klein" id="pn">Neu starten</button><button class="kn klein" id="pt">Ton: ${X.S.ton ? 'an' : 'aus'}</button><button class="kn klein" id="pm">Musik: ${X.S.musik ? 'an' : 'aus'}</button><button class="kn klein" id="pk">Zur Karte</button></div></div>`,
      'dunkel',
    );
    $('pw').onclick = X.weiter;
    $('pw').focus({ preventScroll: true });
    $('pk').onclick = () => {
      rekord();
      X.einloesen();
      X.karte(X.lv.o.tag || X.lv.o.endlos ? 0 : X.lv.w);
    };
    $('pt').onclick = () => {
      ton();
      $('pt').textContent = 'Ton: ' + (X.S.ton ? 'an' : 'aus');
    };
    $('pm').onclick = () => {
      musik();
      $('pm').textContent = 'Musik: ' + (X.S.musik ? 'an' : 'aus');
    };
    $('pn').onclick = nochmal;
  };
  X.weiter = () => {
    X.zu();
    X.pausiert = false;
    X.anknuepfen();
  };
  /* Endloslauf: Auch wer mittendrin aufhört, behält seinen Rekord */
  const rekord = () => {
    if (!X.lv || !X.lv.o.endlos || !X.W) return;
    const m = Math.floor(X.W.h.x / F.K);
    if (m > X.S.endlos) X.S.endlos = m;
  };
  const nochmal = () => {
    const l = X.lv;
    rekord();
    X.einloesen();
    l.n == 'blitz' ? X.blitzStart(l.w) : X.levelStart(l.w, l.n, l.o);
  };
  const ton = () => {
      X.S.ton = !X.S.ton;
      Ton.ton(X.S.ton);
      X.sichern();
    },
    musik = () => {
      X.S.musik = !X.S.musik;
      Ton.musikAn(X.S.musik);
      X.sichern();
    };

  /* ---- Ergebnis ---- */
  function hochzaehlen(el, bis) {
    const t0 = performance.now(),
      f = n => {
        if (!el.isConnected) return;
        const p = Math.min(1, (n - t0) / 800);
        el.textContent = '+' + Math.round(bis * p);
        if (p < 1) requestAnimationFrame(f);
      };
    requestAnimationFrame(f);
  }
  function jubel() {
    const el = $('ejubel'),
      t0 = performance.now(),
      f = n => {
        if (!el.isConnected) return;
        const t = (n - t0) / 1000;
        leinwand(el, x => G.fibo(x, 86, 123 - Math.abs(Math.sin(t * 5)) * 11, ich({ t, jubel: true }), 1.42));
        requestAnimationFrame(f);
      };
    requestAnimationFrame(f);
  }
  const zeit = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  X.ergebnis = ({ muenzen: m, sterne, neueWelt }) => {
    $('ansage').innerHTML = '';
    const i = X.lv,
      S = X.S,
      n = i.rg + i.rf,
      boss = i.n == 'boss',
      ende = boss && i.w == X.WELTEN,
      reihe = typeof i.n == 'number';
    const auf = [...new Map(i.meld.filter(a => a.art == 'auf').map(a => [a.id, a])).values()];
    const tiere = !i.o.tinte && i.n == 'stern' && (X.LADEN.tier.find(a => a[2] == i.w) || [])[1],
      beute = boss && X.LADEN.cape.find(a => a[2] == -i.w);
    X.zeig(
      `<div class="karte ergebnis"><canvas id="ejubel" width="300" height="260"></canvas><div><h2>${ende ? 'Du hast den Fehlerteufel besiegt!' : boss ? TX.BOSS[i.w] + ' ist besiegt!' : 'Geschafft!'}</h2>
      ${boss || i.n == 'stern' ? '' : `<div class="erg">${[0, 1, 2].map(x => (sterne.includes(x) ? `<em style="--i:${x}">★</em>` : '<span>★</span>')).join('')}</div>`}
      <p><span class="pill"><i class="mz"></i><b id="emz">+0</b></span> <span class="pill">Rechenkraft +${S.L.kraft - i.kraft0}</span></p>
      ${i.altZeit != null && reihe ? `<p>Laufzeit <b>${zeit(i.zeit)}</b>${i.altZeit && i.zeit < i.altZeit ? ' <b class="gruen">Bestzeit!</b>' : i.altZeit ? ` · Bestzeit ${zeit(i.altZeit)}` : ''}${i.geheim ? ' · <b>Geheimraum ✓</b>' : ' · Geheimraum: ?'}</p>` : ''}
      ${n ? `<p>${i.rg} von ${n} auf Anhieb richtig</p><div class="balk"><i style="width:0"></i></div>` : ''}
      ${i.tore ? `<p>${i.tore} ${i.tore == 1 ? 'Zahl' : 'Zahlen'} im Lauf richtig</p>` : ''}
      ${auf.length ? `<p class="dick gruen">Aufgestiegen: ${auf.map(a => `${a.name} <span class="goldst">${'★'.repeat(a.l)}</span>`).join(', ')}</p>` : ''}${neueWelt ? `<p class="dick">Neue Welt: ${G.WELTEN[neueWelt].name}</p>` : ''}${ende && !i.o.tinte ? '<p class="dick">Auf der Karte wartet die Tintenwelt!</p>' : ''}${tiere ? `<p class="dick">${tiere} begleitet dich! Schau in die Garderobe.</p>` : ''}${beute ? `<p class="dick">Deine Beute: der Umhang „${beute[1]}“!</p>` : ''}</div>
      <div class="reihe drei"><button class="kn klein" id="ek">Karte</button><button class="kn los" id="en">${reihe ? 'Nächstes Level' : 'Weiter'}</button><button class="kn klein" id="ew">Noch mal</button></div></div>`,
      'dunkel',
    );
    X.ruhe();
    hochzaehlen($('emz'), m);
    jubel();
    setTimeout(
      () =>
        alle('.balk i', b => {
          b.style.width = (i.rg / n) * 100 + '%';
        }),
      300,
    );
    $('ek').onclick = () => X.karte();
    $('ew').onclick = nochmal;
    $('en').onclick = () => (reihe ? X.levelStart(i.w, i.n == X.LEVEL ? 'boss' : i.n + 1, i.o) : X.karte());
    $('en').focus({ preventScroll: true });
  };
  X.endlosEnde = () => {
    if (!X.W || !X.lv.o.endlos) return;
    const S = X.S,
      m = Math.floor(X.W.h.x / F.K),
      alt = S.endlos,
      neu = m > alt;
    if (neu) S.endlos = m;
    const mz = X.einloesen();
    X.modus = 'ergebnis';
    X.zeig(
      `<div class="karte"><h2>${m} Meter!</h2><p class="dick ${neu ? 'gruen' : ''}">${neu ? 'Neuer Rekord!' : `Dein Rekord: ${alt} m`}</p><p>${muenzen('+' + mz)} ${X.lv.rg} richtige Antworten</p><div class="reihe drei"><button class="kn klein" id="ek">Karte</button><button class="kn los" id="en">Noch ein Lauf</button></div></div>`,
      'dunkel',
    );
    $('ek').onclick = () => X.karte();
    X.ruhe();
    $('en').onclick = nochmal;
    $('en').focus({ preventScroll: true });
  };

  /* ---- Garderobe ---- */
  function garderobe(t) {
    const S = X.S,
      hat = (k, p) => !p || (t == 'tier' ? !!S.lv[p + '-stern'] : p < 0 ? !!S.lv[-p + '-boss'] : S.hat.includes(k));
    X.zeig(
      `<div class="karte breit"><h2>Garderobe ${muenzen(S.mz)}</h2><div class="reihe eng">${[
        ['hut', 'Hüte'],
        ['skin', 'Fell'],
        ['cape', 'Umhang'],
        ['spur', 'Sprungspur'],
        ['tier', 'Begleiter'],
      ]
        .map(([k, n]) => `<button class="kn klein ${k == t ? 'an' : ''}" data-r="${k}">${n}</button>`)
        .join('')}</div>
      <div class="gitter">${X.LADEN[t].map(([k, n, p, was]) => `<button class="ding ${S[t] == k ? 'an' : ''} ${hat(k, p) ? '' : 'fehlt'}" data-d="${k}" data-p="${p}"><canvas width="168" height="176"></canvas>${hat(k, p) ? n : t == 'tier' ? `Sternentor ${p}` : p < 0 ? `Boss ${-p}` : muenzen(p)}${was ? `<small>${was}</small>` : ''}</button>`).join('')}</div><div class="unten"><button class="kn" id="gz">Zurück</button></div></div>`,
      'dunkel',
    );
    alle('.ding', b => {
      const k = b.dataset.d,
        p = +b.dataset.p;
      leinwand(b.querySelector('canvas'), x => {
        G.fibo(x, t == 'tier' && k ? 54 : 44, 84, ich(t == 'tier' ? {} : { [t]: k }), 0.95);
        if (t == 'tier' && k) G.begleiter(x, k, 20, 30, 1);
        if (t == 'spur' && k) {
          const [z, f] = { konfetti: ['▰', X.BUNT], sterne: ['★', ['#ffb703']], herzen: ['♥', ['#ff4d85']], noten: ['♪', ['#4dabf7', '#cc5de8']] }[k];
          x.font = '800 15px sans-serif';
          for (let i = 0; i < 5; i++) {
            x.fillStyle = f[i % f.length];
            x.fillText(z, 6 + i * 16, 80 - ((i * 37) % 22));
          }
        }
      });
      b.onclick = () => {
        if (!hat(k, p)) {
          if (t == 'tier') {
            Ton.spiel('kopf');
            hinweis(`Schaffe das Sternentor in Welt ${p}.`);
            return;
          }
          if (p < 0) {
            Ton.spiel('kopf');
            hinweis(`Besiege den Endgegner von Welt ${-p}.`);
            return;
          }
          if (S.mz < p) {
            Ton.spiel('kopf');
            hinweis(`Dir fehlen noch ${p - S.mz} Münzen.`);
            return;
          }
          S.mz -= p;
          S.hat.push(k);
          Ton.spiel('gabe');
        } else Ton.spiel('klick');
        S[t] = k;
        X.sichern();
        garderobe(t);
      };
    });
    alle('[data-r]', b => {
      b.onclick = () => garderobe(b.dataset.r);
    });
    $('gz').onclick = () => X.karte();
  }

  /* ---- Klecksalbum ---- */
  function bildchen(x, art) {
    if ('khftrslg'.includes(art) && art.length == 1) {
      x.scale(0.8, 0.8);
      return G.gegner(x, { typ: art, vx: 0, t: 1, ruhe: 1 }, 38, 60, 0);
    }
    if (art == 'fibo') return G.fibo(x, 32, 54, ich(), 0.8);
    if (art == 'teufel') return G.teufel(x, 28, 50, 0.3, 0.85, true);
    if (art == 'muenze') {
      x.scale(1.7, 1.7);
      return G.muenze(x, 18, 18, 0);
    }
    if (art == 'stern') return G.stern(x, 30, 32, 0, 20);
    if (art == 'feder') return G.feder(x, 30, 52, 0);
    x.scale(1.5, 1.5);
    G.begleiter(x, art, 20, 24, 0);
  }
  function album() {
    const S = X.S,
      n = X.ALBUM.filter(a => S.album[a[0]]).length;
    X.zeig(
      `<div class="karte breit"><h2>Album <span class="pill">${n} von ${X.ALBUM.length}</span></h2><div class="alb">${X.ALBUM.map(
        ([id, , name, text, zw, soll]) => {
          const h = S.album[id];
          return `<div class="ab ${h ? 'hat' : ''}"><canvas width="120" height="120" data-b="${id}"></canvas><b>${h ? name : '???'}</b><span>${text}</span>${h ? '' : `<div class="balk"><i style="width:${Math.min(100, ((S.st[zw] || 0) / soll) * 100)}%"></i></div>`}</div>`;
        },
      ).join('')}</div><div class="unten"><button class="kn" id="gz">Zurück</button></div></div>`,
      'dunkel',
    );
    alle('[data-b]', el => leinwand(el, x => bildchen(x, X.ALBUM.find(a => a[0] == el.dataset.b)[1])));
    $('gz').onclick = () => X.karte();
  }

  /* ---- Lernstand: oben für das Kind, darunter für Lehrkräfte ---- */
  const quote = t => (t.n ? Math.round((t.g / t.n) * 100) + ' %' : '–');
  const schwacheBlitze = l =>
    Object.entries(l.bl || {})
      .filter(e => e[1] < 0)
      .map(e => e[0].replace('x', ' · '));
  const komma = x => x.toFixed(1).replace('.', ','),
    tag = d => d.slice(8) + '.' + d.slice(5, 7) + '.',
    verlauf = l =>
      Object.entries(l.stand || {})
        .sort((a, b) => (a[0] < b[0] ? -1 : 1))
        .slice(-14),
    naechste = l => (l.einst < L.EINSTUFUNG ? '' : l.fokus.map(i => `${T[i].name} (Stufe ${l.tp[i].l})`).join(', '));
  /* Verlauf des geschätzten Lernstands, ein Punkt je Übungstag */
  function verlaufBild(l) {
    const v = verlauf(l);
    if (v.length < 2) return '';
    const lo = Math.floor(Math.min(...v.map(x => x[1])) * 2) / 2 - 0.25,
      hi = Math.max(lo + 1, Math.max(...v.map(x => x[1])) + 0.25),
      x = i => 34 + (i / (v.length - 1)) * 330,
      y = k => 84 - ((k - lo) / (hi - lo)) * 58;
    return `<p class="dick">Verlauf</p><svg class="verlauf" viewBox="0 0 400 112" role="img" aria-label="Lernstand nach Übungstagen"><path d="M20 90H386" stroke="#cdc3e6" stroke-width="2"/><path d="${v.map((p, i) => `${i ? 'L' : 'M'}${x(i)} ${y(p[1])}`).join('')}" fill="none" stroke="#1c7ed6" stroke-width="3.5" stroke-linejoin="round"/>${v
      .map(
        ([d, k], i) =>
          `<circle cx="${x(i)}" cy="${y(k)}" r="5" fill="#1c7ed6"/>${i == 0 || i == v.length - 1 ? `<text x="${x(i)}" y="${y(k) - 10}" text-anchor="middle" font-size="14" font-weight="800">${komma(k)}</text><text x="${x(i)}" y="106" text-anchor="middle" font-size="12">${tag(d)}</text>` : ''}`,
      )
      .join('')}</svg>`;
  }
  function bericht() {
    const l = X.S.L,
      da = L.IDS.filter(i => l.tp[i].n),
      txt = FiboWeg.text;
    return [
      `Fibo-Lernstand, Klasse ${l.k}, ${new Date().toLocaleDateString('de-DE')}`,
      `Rechnet etwa auf dem Stand von Klasse ${L.klasseVon(l).toFixed(1).replace('.', ',')}`,
      `${l.gesamt} Aufgaben, ${l.gesamt ? Math.round((l.richtig / l.gesamt) * 100) : 0} % auf Anhieb richtig, ${Math.round(X.S.zeit / 60)} Minuten`,
      ...(verlauf(l).length > 1
        ? [
            `Verlauf (Klasse): ${verlauf(l)
              .map(([d, k]) => `${tag(d)} ${komma(k)}`)
              .join(', ')}`,
          ]
        : []),
      ...(naechste(l) ? [`Als Nächstes üben: ${naechste(l)}`] : []),
      '',
      ...da.map(
        i =>
          `${T[i].name}: ${l.tp[i].ok}/3 Stufen${l.tp[i].v ? ' (noch zu prüfen)' : ''}, ${l.tp[i].n} Aufgaben, ${quote(l.tp[i])}${l.tp[i].tipp ? `, ${l.tp[i].tipp} mit Tipp` : ''}`,
      ),
      ...(schwacheBlitze(l).length ? ['', 'Einmaleins üben: ' + schwacheBlitze(l).join(', ')] : []),
      ...(l.fehler.length
        ? [
            '',
            'Letzte Fehler:',
            ...l.fehler.slice(-5).map(f => `${T[f.id].name}: ${txt(f.q)} | richtig: ${txt(f.r)}${f.a ? ` | Antwort: ${txt(f.a)}` : ''}`),
          ]
        : []),
    ].join('\n');
  }
  X.lernstand = () => {
    const l = X.S.L,
      fertig = l.einst >= L.EINSTUFUNG,
      ids = L.IDS.filter(i => L.INFO[i].k <= Math.max(l.k, 5) || l.tp[i].ok),
      wackel = ids.some(i => l.tp[i].v),
      schwach = schwacheBlitze(l);
    const stern = (t, s) => (s <= (t.v || 0) ? '<i>☆</i>' : s <= t.ok ? '<em>★</em>' : '★');
    X.zeig(
      `<div class="karte breit"><h2>Dein Lernstand</h2><p>${fertig ? `<em class="goldst">★</em> sicher${wackel ? ' &nbsp; <span class="goldst">☆</span> bestimmt schon drauf, zeig es noch' : ''}` : `Fibo lernt dich noch kennen: ${l.einst} von ${L.EINSTUFUNG} Aufgaben.`}</p>
      <div class="themen">${ids.map(i => `<div class="tz ${fertig && l.fokus.includes(i) ? 'jetzt' : ''}"><span class="sy" style="background:${T[i].col}">${T[i].sym}</span>${T[i].name}<span class="st">${[1, 2, 3].map(s => stern(l.tp[i], s)).join('')}</span></div>`).join('')}</div>
      <details><summary>Für Lehrkräfte</summary><p>Klasse ${l.k} · rechnet etwa auf dem Stand von Klasse ${fertig ? L.klasseVon(l).toFixed(1).replace('.', ',') : '?'} · ${l.gesamt} Aufgaben, ${l.gesamt ? Math.round((l.richtig / l.gesamt) * 100) : 0} % auf Anhieb richtig · ${Math.round(X.S.zeit / 60)} Minuten</p>
      ${naechste(l) ? `<p>Als Nächstes üben: <b>${naechste(l)}</b></p>` : ''}${verlaufBild(l)}
      <table class="lt"><tr><th>Thema</th><th>Stufe</th><th>Aufgaben</th><th>auf Anhieb</th><th>mit Tipp</th></tr>${L.IDS.filter(i => l.tp[i].n)
        .map(
          i =>
            `<tr><td>${T[i].name}</td><td>${l.tp[i].ok}/3${l.tp[i].v ? ' ?' : ''}</td><td>${l.tp[i].n}</td><td>${quote(l.tp[i])}</td><td>${l.tp[i].tipp || '–'}</td></tr>`,
        )
        .join('')}</table>${wackel ? '<p>? = aus der Einstufung geschätzt, noch nicht gezeigt</p>' : ''}
      ${
        l.fehler.length
          ? `<p class="dick">Letzte Fehler</p>${l.fehler
              .slice(-5)
              .reverse()
              .map(
                f =>
                  `<div class="fz"><b>${T[f.id].name}</b> ${f.q}<br>richtig: <b class="gruen">${f.r}</b>${f.a ? ` · Antwort: <b class="rot">${f.a}</b>` : ''}</div>`,
              )
              .join('')}`
          : ''
      }
      ${schwach.length ? `<p>Einmaleins üben: ${schwach.map(x => `<span class="chip">${x}</span>`).join('')}</p>` : ''}
      <div class="reihe"><button class="kn klein" id="lbe">Bericht kopieren</button></div>
      <p class="dick">Themen vorgeben (leer = automatisch)</p><div class="reihe eng">${L.IDS.filter(i => i != 'bas')
        .map(i => `<button class="kn klein ${l.nur.includes(i) ? 'an' : ''}" data-i="${i}">${T[i].name}</button>`)
        .join('')}</div>
      <p>Link für die Klasse: <b id="llink" class="waehlbar"></b> <button class="kn klein" id="lqr">QR-Code</button></p></details><div class="unten"><button class="kn" id="gz">Zurück</button></div></div>`,
      'dunkel',
    );
    const link = () => `mathe-fibo.html#k${l.k}${l.nur.map(x => '-' + x).join('')}`,
      zeigLink = () => {
        $('llink').textContent = 'https://didihz.github.io/Rechenheld/' + link();
      };
    zeigLink();
    alle('[data-i]', b => {
      b.onclick = () => {
        const i = b.dataset.i;
        l.nur = l.nur.includes(i) ? l.nur.filter(x => x != i) : [...l.nur, i];
        l.fokus = [];
        l.schlange = [];
        b.classList.toggle('an');
        zeigLink();
        X.sichern();
      };
    });
    $('lbe').onclick = () => kopieren(bericht());
    $('lqr').onclick = () => window.RHQR && RHQR.show('Fibo und der Fehlerteufel', link());
    $('gz').onclick = () => X.karte();
  };
  function kopieren(t) {
    const hand = () => {
      const a = document.createElement('textarea');
      a.value = t;
      ueb.append(a);
      a.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (e) {
        /* gesperrt */
      }
      a.remove();
      hinweis(ok ? 'Kopiert' : 'Kopieren geht hier nicht');
    };
    navigator.clipboard ? navigator.clipboard.writeText(t).then(() => hinweis('Kopiert'), hand) : hand();
  }

  /* ---- Einstellungen ---- */
  function einstellungen() {
    const S = X.S;
    X.zeig(
      `<div class="karte"><h2>Einstellungen</h2><div class="reihe"><button class="kn klein" id="et">Ton: ${S.ton ? 'an' : 'aus'}</button><button class="kn klein" id="em">Musik: ${S.musik ? 'an' : 'aus'}</button><button class="kn klein" id="eb">Blitzbahn: ${S.blitzRuhig ? 'ruhig' : 'flott'}</button></div>
      <p>Meine Klasse</p><div class="klassen">${[5, 6, 7, 8, 9].map(k => `<button class="kn ${S.L.k == k ? 'an' : ''}" data-k="${k}">${k}</button>`).join('')}</div><div id="ekl"></div>
      <details><summary>Auf ein anderes Gerät umziehen</summary><p>Kopiere diesen Code und füge ihn dort hier ein.</p><textarea id="ecode" rows="3" aria-label="Spielstand-Code"></textarea><div class="reihe"><button class="kn klein" id="ekop">Kopieren</button><button class="kn klein" id="elad">Code laden</button></div></details>
      <details><summary>Von vorn anfangen</summary><p>Löscht den ganzen Spielstand auf diesem Gerät.</p><button class="kn klein" id="eweg">Alles löschen</button></details><div class="unten"><button class="kn" id="gz">Zurück</button></div></div>`,
      'dunkel',
    );
    $('ecode').value = X.alsCode();
    $('et').onclick = () => {
      ton();
      einstellungen();
    };
    $('em').onclick = () => {
      musik();
      einstellungen();
    };
    $('eb').onclick = () => {
      S.blitzRuhig = !S.blitzRuhig;
      X.sichern();
      einstellungen();
    };
    $('gz').onclick = () => X.karte();
    alle('[data-k]', b => {
      b.onclick = () => {
        const k = +b.dataset.k;
        if (k == S.L.k) return;
        $('ekl').innerHTML =
          `<p>In Klasse ${k} schätzt Fibo deinen Lernstand neu ein. Münzen und Level bleiben.</p><button class="kn klein" id="ekja">Ja, Klasse ${k}</button>`;
        $('ekja').onclick = () => {
          const a = S.L;
          S.L = L.neu(k);
          S.L.kraft = a.kraft;
          /* Verlauf und Themen der Lehrkraft bleiben */
          for (const f of ['bl', 'nur', 'tage', 'stand', 'gesamt', 'richtig']) S.L[f] = a[f];
          S.mitte = null;
          X.sichern();
          einstellungen();
        };
      };
    });
    $('ekop').onclick = () => kopieren($('ecode').value);
    $('elad').onclick = () => {
      try {
        X.ausCode($('ecode').value);
        X.karte();
        hinweis('Spielstand geladen');
      } catch (e) {
        hinweis('Der Code passt nicht. Hast du alles kopiert?');
      }
    };
    let sicher = false;
    $('eweg').onclick = () => {
      if (!sicher) {
        sicher = true;
        $('eweg').textContent = 'Wirklich löschen?';
        return;
      }
      X.loeschen();
      X.titel();
    };
  }

  /* ---- Taschenrechner: Punkt vor Strich, Klammern, Quadrat, Wurzel ---- */
  function rechne(s) {
    const z =
      s
        .replace(/·/g, '*')
        .replace(/:/g, '/')
        .replace(/−/g, '-')
        .replace(/,/g, '.')
        .match(/\d+\.?\d*|\.\d+|[-+*/()²√]/g) || [];
    let i = 0;
    const faktor = () => {
      let v;
      const q = z[i++];
      if (q == '-') return -faktor();
      if (q == '√') return Math.sqrt(faktor());
      if (q == '(') {
        v = summe();
        if (z[i++] != ')') throw 0;
      } else {
        v = +q;
        if (q == null || isNaN(v)) throw 0;
      }
      while (z[i] == '²') {
        v *= v;
        i++;
      }
      return v;
    };
    const produkt = () => {
      let v = faktor();
      while (z[i] == '*' || z[i] == '/') v = z[i++] == '*' ? v * faktor() : v / faktor();
      return v;
    };
    const summe = () => {
      let v = produkt();
      while (z[i] == '+' || z[i] == '-') v = z[i++] == '+' ? v + produkt() : v - produkt();
      return v;
    };
    const v = summe();
    if (i < z.length || !isFinite(v)) throw 0;
    return RHA.f(RHA.rd(v, 6), 6);
  }
  X.rechne = rechne;
  let ausdruck = '';
  let vorFokus = null;
  X.rechner = () => {
    const el = $('rechner');
    vorFokus = document.activeElement;
    X.rechnerOffen = true;
    ausdruck = '';
    X.ein.l = X.ein.r = X.ein.j = 0;
    el.hidden = false;
    el.innerHTML = `<div class="karte" role="dialog" aria-modal="true" aria-label="Taschenrechner"><div class="anz" aria-live="polite"><span id="ran">0</span></div><div class="tast fuenf">${['7', '8', '9', ':', '⌫', '4', '5', '6', '·', 'C', '1', '2', '3', '−', '√', '0', ',', '²', '+', '=', '(', ')'].map(x => `<button class="kn${x == '=' ? ' ok1' : ''}" data-x="${x}">${x}</button>`).join('')}<button class="kn klein zur" id="rzu">Zurück zur Aufgabe</button></div></div>`;
    el.querySelectorAll('[data-x]').forEach(b => {
      b.onclick = () => tipp(b.dataset.x);
    });
    $('rzu').onclick = rechnerZu;
    el.querySelector('[data-x]').focus({ preventScroll: true });
  };
  const rechnerZu = () => {
    X.rechnerOffen = false;
    X.anknuepfen();
    /* im Lauf gehört Enter wieder dem Spiel, nicht dem Rechner-Knopf */
    if (X.modus == 'spiel') document.activeElement.blur();
    else if (vorFokus && vorFokus.isConnected) vorFokus.focus({ preventScroll: true });
    $('rechner').hidden = true;
    $('rechner').innerHTML = '';
  };
  function tipp(x) {
    if (x == 'C') ausdruck = '';
    else if (x == '⌫') ausdruck = ausdruck.slice(0, -1);
    else if (x == '=') {
      try {
        ausdruck = rechne(ausdruck);
      } catch (e) {
        $('ran').textContent = 'Prüf die Eingabe';
        return;
      }
    } else if (ausdruck.length < 24) ausdruck += x;
    $('ran').textContent = ausdruck || '0';
  }
  X.rechnerTaste = e => {
    if (!X.rechnerOffen) return false;
    if (e.ctrlKey || e.metaKey || e.altKey) return true;
    if (e.key == 'Tab') {
      /* Fokus bleibt im Rechner */
      const b = [...$('rechner').querySelectorAll('button')],
        i = b.indexOf(document.activeElement);
      e.preventDefault();
      b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus();
      return true;
    }
    if (e.key == ' ' && document.activeElement.closest('#rechner')) return true;
    e.preventDefault();
    if (e.key == 'Escape') rechnerZu();
    const x = { Enter: '=', Backspace: '⌫', '*': '·', '/': ':', '-': '−', '.': ',', Delete: 'C' }[e.key] || e.key;
    if (/^[\d+:·−,()=⌫C]$/.test(x)) tipp(x);
    return true;
  };
})();
