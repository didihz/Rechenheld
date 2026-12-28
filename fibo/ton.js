/* Fibo – Klänge und Musik, live erzeugt (keine Tondateien, eigene Melodien). */
window.FiboTon = (() => {
  let ac = null,
    m = null,
    mu = null,
    an = true,
    musikAn = true,
    lauf = null,
    schritt = 0,
    naechst = 0,
    stueck = 1,
    boss = false,
    filt;
  function start() {
    if (ac) {
      if (ac.state != 'running' && ac.state != 'closed') ac.resume().catch(() => {});
      return;
    }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    try {
      ac = new A();
      m = ac.createGain();
      m.gain.value = an ? 0.5 : 0;
      m.connect(ac.destination);
      mu = ac.createGain();
      mu.gain.value = musikAn ? 0.3 : 0;
      mu.connect(m);
      lauf = setInterval(takt, 60);
    } catch (e) {
      ac = null;
    }
  }
  function ton(f, d, o = {}) {
    if (!ac || !an) return;
    const t = ac.currentTime + (o.ab || 0),
      s = ac.createOscillator(),
      g = ac.createGain();
    s.type = o.art || 'square';
    s.frequency.setValueAtTime(f, t);
    if (o.bis) s.frequency.exponentialRampToValueAtTime(o.bis, t + d);
    const l = o.l ?? 0.12;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(l, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    s.connect(g);
    g.connect(o.ziel || m);
    s.start(t);
    s.stop(t + d + 0.03);
  }
  let rb;
  function rausch(d, l = 0.15, fr = 1800, o = {}) {
    if (!ac || !an) return;
    if (!rb) {
      rb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const a = rb.getChannelData(0);
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    }
    const t = ac.currentTime + (o.ab || 0),
      s = ac.createBufferSource(),
      g = ac.createGain(),
      f = ac.createBiquadFilter();
    s.buffer = rb;
    f.type = o.art || 'lowpass';
    f.frequency.setValueAtTime(fr, t);
    if (o.bis) f.frequency.exponentialRampToValueAtTime(o.bis, t + d);
    g.gain.setValueAtTime(l, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    s.connect(f);
    f.connect(g);
    g.connect(o.ziel || m);
    s.start(t);
    s.stop(t + d);
  }
  let mz = 0,
    mt = 0;
  const S = {
    sprung: () => ton(300, 0.16, { bis: 620, art: 'triangle', l: 0.2 }),
    doppel: () => ton(460, 0.18, { bis: 940, art: 'triangle', l: 0.2 }),
    landung: () => rausch(0.07, 0.08, 500),
    muenze: () => {
      const n = performance.now();
      mz = n - mt < 700 ? Math.min(mz + 1, 12) : 0;
      mt = n;
      const b = 880 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21][mz] / 12);
      ton(b, 0.07, { l: 0.07 });
      ton(b * 1.5, 0.16, { ab: 0.05, l: 0.07 });
    },
    stern: () => [0, 4, 7, 12, 16].forEach((x, i) => ton(660 * 2 ** (x / 12), 0.22, { ab: i * 0.07, art: 'triangle', l: 0.2 })),
    besiegt: n => {
      ton(420 * 2 ** ((Math.min(n || 1, 8) - 1) / 6), 0.14, { bis: 120, l: 0.13 });
      if (n > 1) ton(520 * 2 ** (n / 6), 0.16, { ab: 0.06, art: 'triangle', l: 0.16 });
      rausch(0.1, 0.14, 1400);
    },
    stoss: () => rausch(0.22, 0.2, 3200, { bis: 500 }),
    autsch: () => {
      ton(320, 0.28, { bis: 90, art: 'sawtooth', l: 0.14 });
    },
    tot: () => [0, -3, -7, -12].forEach((x, i) => ton(440 * 2 ** (x / 12), 0.2, { ab: i * 0.12, art: 'triangle', l: 0.18 })),
    feder: () => ton(180, 0.32, { bis: 1100, art: 'sine', l: 0.28 }),
    kiste: () => {
      rausch(0.12, 0.22, 1600);
      ton(200, 0.09, { l: 0.1 });
    },
    kopf: () => ton(140, 0.07, { l: 0.1 }),
    gabe: () => [0, 5, 9, 14].forEach((x, i) => ton(520 * 2 ** (x / 12), 0.13, { ab: i * 0.06, l: 0.09 })),
    richtig: n =>
      [0, 4, 7, 12].forEach((x, i) => ton(523 * 2 ** ((x + Math.min(n || 0, 8)) / 12), 0.24, { ab: i * 0.075, art: 'triangle', l: 0.24 })),
    falsch: () => {
      ton(240, 0.2, { bis: 180, art: 'triangle', l: 0.2 });
      ton(190, 0.28, { ab: 0.16, bis: 140, art: 'triangle', l: 0.2 });
    },
    station: () => {
      ton(587, 0.12, { art: 'triangle', l: 0.16 });
      ton(784, 0.2, { ab: 0.1, art: 'triangle', l: 0.16 });
    },
    knall: () => {
      rausch(0.4, 0.5, 900, { bis: 90 });
      ton(120, 0.3, { bis: 40, art: 'sine', l: 0.4 });
    },
    puff: () => rausch(0.25, 0.25, 700),
    bums: () => {
      rausch(0.28, 0.4, 400, { bis: 60 });
      ton(90, 0.25, { bis: 36, art: 'sine', l: 0.45 });
    },
    knirsch: () => rausch(0.12, 0.08, 2600, { art: 'highpass' }),
    broesel: () => rausch(0.2, 0.15, 1200),
    schuss: () => ton(200, 0.14, { bis: 520, art: 'sine', l: 0.12 }),
    aufstieg: () => [0, 4, 7, 12, 7, 12, 16, 19].forEach((x, i) => ton(523 * 2 ** (x / 12), 0.3, { ab: i * 0.09, art: 'triangle', l: 0.2 })),
    sieg: () =>
      [
        [0, 0],
        [0.13, 0],
        [0.26, 0],
        [0.39, 4],
        [0.62, 2],
        [0.75, 4],
        [0.88, 7],
        [0.88, 12],
      ].forEach(([a, x]) => ton(523 * 2 ** (x / 12), 0.34, { ab: a, l: 0.12 })),
    klick: () => ton(660, 0.05, { art: 'triangle', l: 0.1 }),
    schildweg: () => rausch(0.3, 0.2, 5000, { art: 'highpass' }),
    blase: () => ton(300, 0.2, { bis: 900, art: 'sine', l: 0.2 }),
    bosswarn: () => ton(110, 0.3, { bis: 150, art: 'sawtooth', l: 0.1 }),
    bosstreffer: () => {
      rausch(0.3, 0.4, 2000);
      ton(300, 0.4, { bis: 60, art: 'sawtooth', l: 0.2 });
    },
    platsch: () => rausch(0.1, 0.06, 900),
    plopp: () => ton(400, 0.12, { bis: 900, art: 'sine', l: 0.2 }),
    wandweg: () => {
      rausch(0.5, 0.2, 1600, { bis: 200 });
    },
    boing: () => ton(200, 0.2, { bis: 600, art: 'sine', l: 0.2 }),
  };
  S.klirr = () => {
    rausch(0.18, 0.16, 5200, { art: 'highpass' });
    ton(1500, 0.16, { bis: 900, art: 'triangle', l: 0.1 });
  };
  S.grollen = () => rausch(0.9, 0.3, 160, { bis: 70 });
  S.ziel = S.sieg;
  S.pumpe = n => ton(260 * 2 ** ((n || 0) / 24), 0.13, { bis: 330 * 2 ** ((n || 0) / 24), art: 'triangle', l: 0.2 });
  S.welle = () => {
    rausch(0.4, 0.35, 900, { bis: 200 });
    ton(260, 0.3, { bis: 110, l: 0.12 });
  };
  S.karte = () => {};
  /* Musik: Akkordfolge + Bass + Melodie aus kurzen Mustern, je Welt anders */
  const MU = [
    null,
    {
      b: 132,
      a: [
        [0, 4, 7],
        [9, 12, 16],
        [5, 9, 12],
        [7, 11, 14],
      ],
      m: [0, , 4, 7, , 4, 9, , 7, , 4, , 2, 4, , ,],
      g: 262,
    },
    {
      b: 104,
      a: [
        [0, 3, 7],
        [8, 12, 15],
        [3, 7, 10],
        [10, 14, 17],
      ],
      m: [0, , , 7, , 3, , , 10, , 7, , 3, , 2, ,],
      g: 220,
    },
    {
      b: 124,
      a: [
        [0, 4, 7],
        [7, 11, 14],
        [9, 12, 16],
        [5, 9, 12],
      ],
      m: [7, , 9, , 12, , , 9, 7, , 4, , , 2, 4, ,],
      g: 294,
    },
    {
      b: 112,
      a: [
        [0, 4, 7],
        [5, 9, 12],
        [9, 12, 16],
        [7, 11, 14],
      ],
      m: [12, , 11, , 7, , , 4, 5, , 7, , , , 2, ,],
      g: 330,
    },
    {
      b: 148,
      a: [
        [0, 3, 7],
        [0, 3, 7],
        [8, 12, 15],
        [7, 11, 14],
      ],
      m: [0, 0, , 3, , 0, 7, , 6, , 3, , 0, , 3, ,],
      g: 196,
    },
    {
      b: 140,
      a: [
        [0, 3, 7],
        [1, 5, 8],
        [0, 3, 7],
        [10, 14, 17],
      ],
      m: [0, , 3, , 7, , 8, 7, , 3, , 1, , 0, , ,],
      g: 175,
    },
  ];
  function takt() {
    if (!ac || !an || !musikAn || !stueck || document.hidden) {
      naechst = 0;
      return;
    }
    if (naechst < ac.currentTime) naechst = ac.currentTime + 0.05;
    const M = MU[stueck],
      d = 60 / (M.b * (boss ? 1.12 : 1)) / 4;
    while (naechst < ac.currentTime + 0.18) {
      const s = schritt % 64,
        t = s >> 4,
        i = s % 16,
        A = M.a[t],
        ab = naechst - ac.currentTime,
        g = M.g,
        o = { ab, ziel: mu };
      if (i % 4 == 0) ton((g / 2) * 2 ** (A[i % 8 ? 2 : 0] / 12 - (i % 8 ? 1 : 0)), d * 3, { ...o, art: 'triangle', l: 0.42 });
      if (i % 2 == 1 || boss) ton(g * 2 ** (A[(i >> 1) % 3] / 12), d * 1.4, { ...o, l: 0.05 });
      const n = M.m[(i + ((schritt >> 6) % 2) * 0) % 16];
      if (n !== undefined && ((schritt >> 6) % 3 != 2 || t % 2 == 0))
        ton(g * 2 * 2 ** ((n + (t == 1 ? (A[0] > 6 ? A[0] - 12 : A[0]) * 0.0 : 0)) / 12), d * 2.2, {
          ...o,
          art: boss ? 'sawtooth' : 'square',
          l: 0.075,
        });
      if (i % 8 == 0) ton(120, 0.12, { ...o, bis: 44, art: 'sine', l: 0.5 });
      if (i % 8 == 4) rausch(0.09, 0.16, 2400, { ...o, art: 'highpass' });
      if (i % 2 == 0) rausch(0.03, 0.05, 7000, { ...o, art: 'highpass' });
      schritt++;
      naechst += d;
    }
  }
  return {
    start,
    spiel: (n, x) => {
      if (S[n]) S[n](x);
    },
    musik: (w, b) => {
      if (stueck != w || boss != !!b) schritt = 0;
      stueck = w;
      boss = !!b;
    },
    ton: v => {
      an = v;
      if (m) m.gain.value = v ? 0.5 : 0;
    },
    musikAn: v => {
      musikAn = v;
      if (mu) mu.gain.value = v ? 0.3 : 0;
    },
    ist: () => an,
    istM: () => musikAn,
  };
})();
