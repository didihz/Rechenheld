/* Fibo – Zeichnungen. Alles entsteht im Code (keine Bilddateien): Heftwelt aus Papier, Stiften und Tinte. */
window.FiboGrafik = (() => {
  const F = FiboWelt,
    K = F.K,
    LI = '#2a1d3f',
    TAU = Math.PI * 2;
  const WELTEN = [
    null,
    {
      name: 'Karowiese',
      himmel: ['#4fb6f2', '#bdeaff', '#fff6d8'],
      fern: '#8fd0b5',
      mitte: '#63bd84',
      nah: '#3f9d63',
      papier: '#fffaf0',
      karo: '#bfdcf5',
      top: '#5ccf5a',
      top2: '#2f9a3f',
      deko: 'baum',
      staub: '#d9c7a0',
    },
    {
      name: 'Kristallhöhle',
      himmel: ['#1d1445', '#3b2a7c', '#6a49b8'],
      fern: '#33246e',
      mitte: '#291b5c',
      nah: '#1e1348',
      papier: '#e9e2ff',
      karo: '#c3b4f2',
      top: '#8f6bff',
      top2: '#5a39c4',
      deko: 'kristall',
      staub: '#b9a7f5',
    },
    {
      name: 'Wolkenwerft',
      himmel: ['#ff8f6b', '#ffc58a', '#fff0c9'],
      fern: '#ffb199',
      mitte: '#f58d86',
      nah: '#d9657a',
      papier: '#fff6ee',
      karo: '#ffd1b8',
      top: '#9b5de5',
      top2: '#5f2eaa',
      deko: 'wolke',
      staub: '#fff',
    },
    {
      name: 'Radiergummi-Eis',
      himmel: ['#2c7fd6', '#8fd6ff', '#eafaff'],
      fern: '#b9e4fb',
      mitte: '#8bcdf2',
      nah: '#5aaee0',
      papier: '#f4fcff',
      karo: '#b9e3f7',
      top: '#ffffff',
      top2: '#7cc9ee',
      deko: 'tanne',
      staub: '#fff',
    },
    {
      name: 'Rotstift-Vulkan',
      himmel: ['#3a0d1c', '#a3212c', '#ff8a3c'],
      fern: '#6d1a28',
      mitte: '#4f1222',
      nah: '#360a19',
      papier: '#ffe9dc',
      karo: '#f5b79c',
      top: '#ff6b35',
      top2: '#b52a1c',
      deko: 'vulkan',
      staub: '#ffb35c',
    },
    {
      name: 'Tintenburg',
      himmel: ['#070b24', '#1b2360', '#4c3f9e'],
      fern: '#1a2054',
      mitte: '#121742',
      nah: '#0a0d2c',
      papier: '#dfe4ff',
      karo: '#aab4ea',
      top: '#3d4fd6',
      top2: '#1f2a86',
      deko: 'turm',
      staub: '#8b9bff',
    },
  ];

  function lein(b, h, s = 1) {
    const c = document.createElement('canvas');
    c.width = Math.ceil(b * s);
    c.height = Math.ceil(h * s);
    const x = c.getContext('2d');
    x.scale(s, s);
    return [c, x];
  }
  function rr(c, x, y, b, h, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, b, h, r);
    else c.rect(x, y, b, h);
  }
  function el(c, x, y, a, b = a, w = 0) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(a), Math.abs(b), w, 0, TAU);
  }
  function fs(c, f, l = 3, s = LI) {
    if (f) {
      c.fillStyle = f;
      c.fill();
    }
    if (l) {
      c.lineWidth = l;
      c.strokeStyle = s;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.stroke();
    }
  }
  const rnd = n => {
    const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
    return x - Math.floor(x);
  };

  /* ---- Hintergrund: Himmel + drei Schichten ---- */
  let hg = {};
  function schicht(w, i, s) {
    const p = WELTEN[w],
      B = 1600,
      Ho = 620,
      [c, x] = lein(B, Ho, s);
    const farbe = [p.fern, p.mitte, p.nah][i],
      basis = [210, 300, 400][i];
    const huegel = (amp, freq, off) => {
      x.beginPath();
      x.moveTo(0, Ho);
      for (let a = 0; a <= B; a += 8) {
        const t = (a / B) * TAU;
        x.lineTo(a, basis - Math.sin(t * freq + off) * amp - Math.sin(t * (freq * 2 + 1) + off * 2) * amp * 0.4);
      }
      x.lineTo(B, Ho);
      x.closePath();
    };
    const g = x.createLinearGradient(0, basis - 120, 0, Ho);
    g.addColorStop(0, farbe);
    g.addColorStop(1, p.himmel[2]);
    if (w == 1 || w == 4) {
      huegel(i == 0 ? 70 : 44, 2 + i, i * 2);
      x.fillStyle = farbe;
      x.fill();
      if (i == 0) {
        /* Geodreieck-Berge */ for (const [a, h] of [
          [180, 230],
          [620, 268],
          [1130, 245],
          [1420, 180],
        ]) {
          x.beginPath();
          x.moveTo(a - h * 0.9, basis + 70);
          x.lineTo(a, basis + 70 - h);
          x.lineTo(a + h * 0.9, basis + 70);
          x.closePath();
          x.fillStyle = w == 4 ? '#d8f1fd' : '#a6dcc6';
          x.fill();
          x.strokeStyle = '#ffffff99';
          x.lineWidth = 3;
          x.stroke();
          x.beginPath();
          x.arc(a, basis + 70, h * 0.42, Math.PI, 0);
          x.stroke();
          for (let k = -8; k <= 8; k++) {
            x.beginPath();
            x.moveTo(a + k * h * 0.09, basis + 66);
            x.lineTo(a + k * h * 0.09, basis + 66 - (k % 4 ? 8 : 16));
            x.stroke();
          }
          if (w == 4) {
            x.beginPath();
            x.moveTo(a - h * 0.27, basis + 70 - h * 0.7);
            x.lineTo(a, basis + 70 - h);
            x.lineTo(a + h * 0.27, basis + 70 - h * 0.7);
            x.lineTo(a + h * 0.1, basis + 70 - h * 0.62);
            x.lineTo(a, basis + 70 - h * 0.72);
            x.lineTo(a - h * 0.12, basis + 70 - h * 0.6);
            x.closePath();
            x.fillStyle = '#fff';
            x.fill();
          }
        }
        huegel(40, 3, 1);
        x.fillStyle = farbe;
        x.fill();
      }
      if (i > 0)
        for (let k = 0; k < (i == 1 ? 9 : 7); k++) {
          const a = (k * B) / (i == 1 ? 9 : 7) + 60 + rnd(k + i * 9) * 70,
            y = basis + 10 + rnd(k + 4) * 20,
            q = (i == 1 ? 0.8 : 1.15) * (0.8 + rnd(k * 3 + i) * 0.5);
          w == 1 ? stiftbaum(x, a, y, q, k) : tanne(x, a, y, q);
        }
    } else if (w == 2) {
      const deck = 70;
      x.fillStyle = farbe;
      if (!i) {
        x.beginPath();
        x.moveTo(0, -5);
        for (let a = 0; a <= B; a += 40) x.lineTo(a, deck + Math.sin((a / B) * TAU * 3 + i) * 16 + rnd((a % B) / 40 + i * 77) * 22);
        x.lineTo(B, -5);
        x.closePath();
        x.fill();
      }
      const F2 = [
        ['#4a3a94', '#56358c', '#3f4a9c'],
        ['#5a45ae', '#6d3f9e', '#4558b4'],
        ['#4c3a9c', '#5c3489', '#3b4da2'],
      ][i];
      for (let k = 0; k < 9; k++) {
        const a = k * 178 + rnd(k + i * 5) * 80 + 40,
          q = 0.5 + rnd(k + i) * 0.45 + i * 0.12;
        if (k % 2 == i % 2) kristall(x, a, basis + 44, q, F2[k % 3]);
        else if (!i) {
          x.save();
          x.translate(a, deck - 6);
          x.scale(1, -1);
          kristall(x, 0, 0, q * 0.7, F2[k % 3]);
          x.restore();
        }
      }
      x.fillStyle = farbe;
      huegel(34, 2 + i, i);
      x.fill();
    } else if (w == 3) {
      for (let k = 0; k < 7; k++) {
        const a = k * 230 + rnd(k + i * 3) * 120,
          y = basis - 60 + rnd(k * 7 + i) * 140;
        for (const d of [-B, 0, B]) wolke(x, a + d, y, (1 + i * 0.25) * (0.8 + rnd(k + i * 2) * 0.7), ['#fff3e8bb', '#ffe0d2cc', '#ffd0cb'][i]);
      }
      if (i < 2)
        for (const a of [300, 980]) {
          /* Papierflieger-Schiff */ x.save();
          x.translate(a + i * 330, basis - 130 + i * 60);
          x.scale(1 - i * 0.2, 1 - i * 0.2);
          x.beginPath();
          x.moveTo(-90, 0);
          x.lineTo(100, -40);
          x.lineTo(-20, 30);
          x.closePath();
          fs(x, '#fff', 3, '#c4617a');
          x.beginPath();
          x.moveTo(-20, 30);
          x.lineTo(100, -40);
          x.lineTo(-4, 56);
          x.closePath();
          fs(x, '#ffd9cf', 3, '#c4617a');
          x.restore();
        }
    } else if (w == 5) {
      for (const [a, h] of i == 0
        ? [
            [260, 240],
            [840, 280],
            [1360, 220],
          ]
        : i == 1
          ? [
              [520, 230],
              [1180, 260],
            ]
          : []) {
        x.beginPath();
        x.moveTo(a - h * 0.8, basis + 90);
        x.lineTo(a - 34, basis + 90 - h);
        x.lineTo(a + 34, basis + 90 - h);
        x.lineTo(a + h * 0.8, basis + 90);
        x.closePath();
        x.fillStyle = farbe;
        x.fill();
        x.beginPath();
        x.moveTo(a - 34, basis + 90 - h);
        x.quadraticCurveTo(a - 18, basis + 130 - h, a - 22, basis + 190 - h);
        x.quadraticCurveTo(a - 4, basis + 140 - h, a + 4, basis + 230 - h);
        x.quadraticCurveTo(a + 12, basis + 130 - h, a + 34, basis + 90 - h);
        x.closePath();
        x.fillStyle = '#ff9b3d';
        x.fill();
      }
      huegel(34, 3 + i, i * 2);
      x.fillStyle = farbe;
      x.fill();
      if (i == 2)
        for (let k = 0; k < 8; k++) {
          const a = k * 200 + 60;
          x.save();
          x.translate(a, basis + 16);
          x.rotate((rnd(k) - 0.5) * 0.5);
          x.beginPath();
          x.moveTo(-13, 40);
          x.lineTo(-13, -70);
          x.lineTo(0, -100);
          x.lineTo(13, -70);
          x.lineTo(13, 40);
          x.closePath();
          x.fillStyle = '#8a2f35';
          x.fill();
          x.fillStyle = '#ffffff1c';
          x.fillRect(-13, -70, 8, 110);
          x.beginPath();
          x.moveTo(-13, -70);
          x.lineTo(0, -100);
          x.lineTo(13, -70);
          x.closePath();
          x.fillStyle = '#c98f6a';
          x.fill();
          x.beginPath();
          x.moveTo(-5, -88);
          x.lineTo(0, -100);
          x.lineTo(5, -88);
          x.closePath();
          x.fillStyle = '#5d1526';
          x.fill();
          x.restore();
        }
    } else {
      x.fillStyle = farbe;
      for (let k = 0; k < (i == 0 ? 9 : 7); k++) {
        const n = i == 0 ? 9 : 7,
          a = (k * B) / n,
          b = (B / n) * 0.72,
          h = 130 + rnd(k + i * 8) * 170;
        x.fillStyle = farbe;
        x.fillRect(a, basis - h + 80, b, Ho);
        for (let z = 0; z < 4; z++) x.fillRect(a + (z * b) / 3.5, basis - h + 62, b / 6, 20);
        if (k % 2 == i % 2) {
          x.beginPath();
          x.moveTo(a - 8, basis - h + 64);
          x.lineTo(a + b / 2, basis - h - 50);
          x.lineTo(a + b + 8, basis - h + 64);
          x.fill();
        }
        for (let q = 0; q < 4; q++) {
          x.fillStyle = rnd(k * 9 + q + i) > 0.45 ? '#ffd76699' : '#ffffff10';
          rr(x, a + b * 0.2 + (q % 2) * b * 0.38, basis - h + 110 + (q >> 1) * 60, b * 0.18, 26, 8);
          x.fill();
        }
      }
      x.fillStyle = farbe;
      x.fillRect(0, basis + 60, B, Ho);
    }
    if (i == 1) blickfang(x, w, basis);
    if (i < 2) {
      const n = x.createLinearGradient(0, basis, 0, Ho);
      n.addColorStop(0, p.himmel[2] + '00');
      n.addColorStop(1, p.himmel[2] + (w == 2 || w == 6 || w == 5 ? '33' : 'aa'));
      x.globalCompositeOperation = 'source-atop';
      x.fillStyle = n;
      x.fillRect(0, 0, B, Ho);
      x.globalCompositeOperation = 'source-over';
    }
    return c;
  }
  /* Je Welt zwei große Dinge aus dem Schulranzen im Hintergrund, daran erkennt man sie sofort */
  function blickfang(x, w, basis) {
    const teil = (f, l) => {
        x.fillStyle = f;
        x.beginPath();
        l.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
        x.closePath();
        x.fill();
      },
      an = (a, q, g, d = 0) => {
        x.save();
        x.translate(a, basis + 70);
        x.scale(q, q);
        x.rotate(d);
        g();
        x.restore();
      },
      zirkel = (f, h) => {
        teil(f, [
          [-8, -250],
          [8, -250],
          [-58, 0],
          [-70, 10],
          [-70, -4],
        ]);
        teil(h, [
          [-6, -250],
          [10, -250],
          [70, -30],
          [58, -26],
        ]);
        teil('#e9b35f', [
          [56, -44],
          [74, -50],
          [84, -8],
          [80, 8],
          [68, -4],
        ]);
        teil('#4a3b63', [
          [74, -8],
          [84, -10],
          [81, 10],
        ]);
        x.fillStyle = h;
        rr(x, -7, -296, 14, 40, 6);
        x.fill();
        x.fillStyle = f;
        el(x, 0, -252, 19, 19);
        x.fill();
        x.fillStyle = h;
        el(x, 0, -252, 8, 8);
        x.fill();
        x.strokeStyle = h;
        x.lineWidth = 6;
        x.beginPath();
        x.arc(0, -250, 130, 1.18, 1.94);
        x.stroke();
      },
      fass = (glas, tinte, h) => {
        x.fillStyle = glas;
        rr(x, -80, -120, 160, 130, 26);
        x.fill();
        x.fillStyle = tinte;
        rr(x, -68, -78, 136, 78, 18);
        x.fill();
        x.fillStyle = glas;
        x.fillRect(-36, -148, 72, 34);
        x.fillStyle = h;
        rr(x, -46, -166, 92, 26, 8);
        x.fill();
        x.fillStyle = '#ffffff40';
        rr(x, -62, -106, 16, 88, 8);
        x.fill();
      },
      feder = (f, h) => {
        x.fillStyle = f;
        x.beginPath();
        x.moveTo(0, 0);
        x.quadraticCurveTo(-46, -110, 34, -250);
        x.quadraticCurveTo(70, -120, 0, 0);
        x.fill();
        x.strokeStyle = h;
        x.lineWidth = 5;
        x.beginPath();
        x.moveTo(-4, 20);
        x.quadraticCurveTo(6, -110, 32, -240);
        x.stroke();
      },
      dreieck = (f, h, luft) => {
        x.fillStyle = f;
        x.beginPath();
        x.moveTo(-170, 0);
        x.lineTo(0, -170);
        x.lineTo(170, 0);
        x.closePath();
        x.moveTo(-70, -30);
        x.lineTo(70, -30);
        x.lineTo(0, -100);
        x.closePath();
        x.fill('evenodd');
        x.strokeStyle = h;
        x.lineWidth = 4;
        x.beginPath();
        for (let k = -7; k < 8; k++) {
          x.moveTo(k * 20, 0);
          x.lineTo(k * 20, k % 5 ? -10 : -18);
        }
        x.stroke();
      },
      lupe = (f, glas) => {
        x.strokeStyle = f;
        x.lineCap = 'round';
        x.lineWidth = 30;
        x.beginPath();
        x.moveTo(0, 10);
        x.lineTo(0, -90);
        x.stroke();
        x.fillStyle = glas;
        el(x, 0, -170, 72, 72);
        x.fill();
        x.lineWidth = 17;
        x.stroke();
        x.strokeStyle = '#ffffff66';
        x.lineWidth = 8;
        x.beginPath();
        x.arc(0, -170, 48, 3.5, 4.5);
        x.stroke();
      },
      klammer = (f, q) => {
        x.strokeStyle = f;
        x.lineWidth = 13;
        x.lineCap = 'round';
        x.beginPath();
        x.moveTo(-40, 10);
        x.lineTo(-40, -190);
        x.arc(0, -190, 40, Math.PI, 0);
        x.lineTo(40, -50);
        x.arc(14, -50, 26, 0, Math.PI);
        x.lineTo(-12, -170);
        x.stroke();
      },
      spitzer = (f, h) => {
        teil(f, [
          [-110, 0],
          [-78, -120],
          [78, -120],
          [110, 0],
        ]);
        teil(h, [
          [-50, -34],
          [-34, -98],
          [52, -98],
          [66, -34],
        ]);
        x.fillStyle = '#ffffff55';
        x.fillRect(-36, -74, 92, 9);
        x.fillStyle = f;
        el(x, 8, -52, 8, 8);
        x.fill();
      };
    if (w == 1) {
      an(420, 0.95, () => zirkel('#7fa3b8', '#5d8299'));
      an(1190, 0.8, () => dreieck('#f3d27acc', '#a97b2c'), -0.12);
    } else if (w == 2) {
      an(380, 0.95, () => lupe('#8f6fd6', '#9ff3ff30'), 0.2);
      an(1180, 0.95, () => fass('#7d8be0', '#33e0d0', '#c77dff'));
    } else if (w == 3) {
      an(430, 1, () => klammer('#ff8fab'), 0.18);
      an(1210, 0.9, () => zirkel('#e8a0b8', '#c97a9a'), -0.08);
    } else if (w == 4) {
      an(400, 0.9, () => dreieck('#8fd3f0cc', '#3a86ad'), 0.08);
      an(1200, 0.95, () => klammer('#5fa8d3'), -0.2);
    } else if (w == 5) {
      an(410, 1, () => spitzer('#a14a4a', '#6d262d'));
      an(1200, 0.95, () => zirkel('#a8574f', '#7c3238'), 0.05);
    } else {
      an(400, 1, () => fass('#4a4f9e', '#2438c9', '#8b7ad6'));
      an(520, 1, () => feder('#8b90d8', '#5a5fb0'), 0.24);
      an(1210, 0.95, () => lupe('#5b5aa8', '#ffe06626'), -0.18);
    }
  }
  function stiftbaum(x, a, y, q, k) {
    x.save();
    x.translate(a, y);
    x.scale(q, q);
    x.fillStyle = '#e9b35f';
    x.fillRect(-7, -60, 14, 170);
    x.fillStyle = '#d1943c';
    x.fillRect(2, -60, 5, 170);
    const f = ['#2f8f57', '#399f61', '#4bb071'][k % 3];
    x.fillStyle = f;
    if (k % 2) {
      x.beginPath();
      x.moveTo(-42, -50);
      x.lineTo(0, -150);
      x.lineTo(42, -50);
      x.closePath();
      x.fill();
      x.fillStyle = '#ffffff22';
      x.beginPath();
      x.moveTo(-42, -50);
      x.lineTo(0, -150);
      x.lineTo(-8, -50);
      x.fill();
    } else {
      el(x, 0, -95, 44, 48);
      x.fill();
      x.fillStyle = '#ffffff22';
      el(x, -14, -108, 22, 24);
      x.fill();
    }
    x.restore();
  }
  function tanne(x, a, y, q) {
    x.save();
    x.translate(a, y);
    x.scale(q, q);
    x.fillStyle = '#8a6a57';
    x.fillRect(-6, -30, 12, 140);
    for (let i = 0; i < 3; i++) {
      x.beginPath();
      x.moveTo(-44 + i * 9, -24 - i * 32);
      x.lineTo(0, -86 - i * 32);
      x.lineTo(44 - i * 9, -24 - i * 32);
      x.closePath();
      x.fillStyle = '#2f86b5';
      x.fill();
      x.beginPath();
      x.moveTo(-20 + i * 4, -58 - i * 32);
      x.lineTo(0, -86 - i * 32);
      x.lineTo(20 - i * 4, -58 - i * 32);
      x.lineTo(8, -52 - i * 32);
      x.lineTo(0, -60 - i * 32);
      x.lineTo(-10, -51 - i * 32);
      x.closePath();
      x.fillStyle = '#fff';
      x.fill();
    }
    x.restore();
  }
  function kristall(x, a, y, q, f, al = 1) {
    x.save();
    x.translate(a, y);
    x.scale(q, q);
    x.globalAlpha = al;
    for (const [d, h, w] of [
      [-26, 70, -0.25],
      [24, 82, 0.22],
      [0, 120, 0],
    ]) {
      x.save();
      x.translate(d, 0);
      x.rotate(w);
      x.beginPath();
      x.moveTo(-15, 10);
      x.lineTo(-17, -h * 0.7);
      x.lineTo(0, -h);
      x.lineTo(17, -h * 0.7);
      x.lineTo(15, 10);
      x.closePath();
      x.fillStyle = f;
      x.fill();
      x.fillStyle = '#ffffff55';
      x.beginPath();
      x.moveTo(-17, -h * 0.7);
      x.lineTo(0, -h);
      x.lineTo(-2, 10);
      x.lineTo(-15, 10);
      x.fill();
      x.restore();
    }
    x.restore();
  }
  function wolke(x, a, y, q, f) {
    x.save();
    x.translate(a, y);
    x.scale(q, q);
    x.fillStyle = f;
    x.beginPath();
    for (const [i, j, r] of [
      [-60, 8, 34],
      [-22, -14, 46],
      [28, -6, 40],
      [66, 12, 28],
      [0, 18, 44],
    ]) {
      x.moveTo(i + r, j);
      x.arc(i, j, r, 0, TAU);
    }
    x.fill();
    x.restore();
  }
  /* Hochkant ist viel Himmel zu sehen: Dort ziehen Kritzeleien aus dem Matheheft vorbei */
  const KRITZEL = ['a² + b²', 'π', '3 · 7', '√16', '½', '100 %', 'x = 4', '△', '7 − 9', '0,5', '□ + 3', '∠'];
  function kritzeln(c, w, camx, b, h, t) {
    c.save();
    c.textAlign = 'center';
    c.fillStyle = w == 1 || w == 4 || w == 3 ? '#ffffff' : '#cfd8ff';
    for (let i = 0; i < 7; i++) {
      const B = b + 260,
        x = ((((i * 197 - camx * (0.05 + (i % 3) * 0.02) - t * (3 + (i % 3) * 2)) % B) + B) % B) - 130,
        y = h * (0.22 + ((i * 5) % 7) * 0.052) + Math.sin(t * 0.8 + i * 2) * 6;
      c.save();
      c.translate(x, y);
      c.rotate(Math.sin(t * 0.5 + i) * 0.12);
      c.globalAlpha = 0.34 + (i % 3) * 0.08;
      c.font = `800 ${30 + (i % 3) * 13}px "Baloo 2",sans-serif`;
      c.fillText(KRITZEL[(i * 5 + w) % KRITZEL.length], 0, 0);
      c.restore();
    }
    c.restore();
  }
  function hintergrund(c, w, camx, camy, b, h, t, s) {
    const p = WELTEN[w];
    if (!hg.g || hg.w != w || hg.h != h || hg.s != s) {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, p.himmel[0]);
      g.addColorStop(0.55, p.himmel[1]);
      g.addColorStop(1, p.himmel[2]);
      if (hg.w != w || hg.s != s) hg.l = null;
      hg = { w, h, g, s, l: hg.l || [0, 1, 2].map(i => schicht(w, i, Math.min(1.25, s))) };
    }
    c.fillStyle = hg.g;
    c.fillRect(0, 0, b, h);
    if (w == 1 || w == 4) {
      const sx = b * 0.8 - camx * 0.01,
        sy = h * 0.17;
      c.fillStyle = '#fff7c255';
      el(c, sx, sy, 74);
      c.fill();
      c.fillStyle = w == 1 ? '#ffe066' : '#fff';
      el(c, sx, sy, 44);
      c.fill();
      for (let i = 0; i < 5; i++) {
        const x = ((((i * 420 + t * 7 - camx * 0.06) % (b + 400)) + b + 400) % (b + 400)) - 200;
        wolke(c, x, h * (0.12 + rnd(i) * 0.24), 0.55 + rnd(i + 2) * 0.5, '#ffffffcc');
      }
    }
    if (w == 3) {
      c.fillStyle = '#fff3c0';
      el(c, b * 0.72, h * 0.3, 70);
      c.fill();
    }
    if (w == 6 || w == 2) {
      for (let i = 0; i < (w == 6 ? 50 : 26); i++) {
        c.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t * 1.2 + i));
        c.fillStyle = w == 6 ? '#fff' : '#9ff3ff';
        const x = (((rnd(i) * b * 1.4 - camx * 0.03) % b) + b) % b;
        c.fillRect(x, rnd(i + 60) * h * 0.6, 2.4, 2.4);
      }
      c.globalAlpha = 1;
      /* Am Handy quer füllen die Türme den Himmel, dort bliebe vom Mond nur ein Splitter */
      if (w == 6 && h > 580) {
        c.fillStyle = '#fff6d0';
        c.beginPath();
        /* quer sitzt der Mond kleiner und höher, damit ihn kein Turm zerschneidet */
        const mr = h > b * 1.02 ? 46 : 27,
          mx = b * (h > 900 ? 0.24 : h > b * 1.02 ? 0.42 : 0.63),
          my = h > b * 1.02 ? Math.max(66, Math.min(h * 0.3, h - 770)) : h * 0.095;
        c.arc(mx, my, mr, 0.55, 5.25);
        c.arc(mx + mr * 0.43, my - mr * 0.22, mr * 0.83, 4.95, 0.85, true);
        c.closePath();
        c.fill();
      }
    }
    if (h > b * 1.02) kritzeln(c, w, camx, b, h, t);
    [0.12, 0.28, 0.5].forEach((f, i) => {
      const B = 1600,
        o = (((camx * f) % B) + B) % B,
        y = h - 620 + [40, 70, 120][i] - camy * f * 0.5;
      if (w == 2 && !i && y > 0) {
        c.fillStyle = p.fern;
        c.fillRect(0, 0, b, y + 1);
      }
      for (let x = -o; x < b; x += B) c.drawImage(hg.l[i], Math.floor(x), y, B + 1, 620);
    });
  }

  /* ---- Boden: Karopapier mit farbiger Kante, in Streifen zwischengespeichert ---- */
  let kb = { v: null, m: {} };
  function streifen(W, i, s) {
    const p = WELTEN[W.welt],
      [c, x] = lein(8 * K + 16, F.H * K, s);
    x.translate(8, 0);
    const at = (a, b) => F.tile(W, a, b),
      fest = (a, b) => at(a, b) == '#';
    for (let u = -1; u < 9; u++)
      for (let y = 0; y < F.H; y++) {
        const a = i * 8 + u,
          X = u * K,
          Y = y * K,
          t = at(a, y);
        if (a < 0 || a >= W.b) continue;
        if (t == '#') {
          x.fillStyle = p.papier;
          x.fillRect(X, Y, K + 0.6, K + 0.6);
          x.strokeStyle = p.karo;
          x.lineWidth = 1.2;
          x.beginPath();
          for (let k = 0; k < 3; k++) {
            x.moveTo(X + k * 16 + 0.5, Y);
            x.lineTo(X + k * 16 + 0.5, Y + K);
            x.moveTo(X, Y + k * 16 + 0.5);
            x.lineTo(X + K, Y + k * 16 + 0.5);
          }
          x.stroke();
          const q = rnd(a * 31 + y * 7);
          if (q > 0.93 && fest(a, y - 1)) {
            x.fillStyle = p.karo;
            x.font = '800 22px "Baloo 2",sans-serif';
            x.textAlign = 'center';
            x.fillText('πΣ√∞%÷'[Math.floor(rnd(a + y) * 6)], X + 24, Y + 32);
          }
        }
      }
    /* Schatten und Kanten */
    for (let u = -1; u < 9; u++)
      for (let y = 0; y < F.H; y++) {
        const a = i * 8 + u,
          X = u * K,
          Y = y * K;
        if (a < 0 || a >= W.b || !fest(a, y)) continue;
        const o = !fest(a, y - 1),
          l = !fest(a - 1, y) && a > 0,
          r = !fest(a + 1, y) && a < W.b - 1,
          un = !fest(a, y + 1) && y < F.H - 1;
        x.strokeStyle = LI;
        x.lineWidth = 3;
        x.beginPath();
        if (l) {
          x.moveTo(X, Y);
          x.lineTo(X, Y + K);
        }
        if (r) {
          x.moveTo(X + K, Y);
          x.lineTo(X + K, Y + K);
        }
        if (un) {
          x.moveTo(X, Y + K);
          x.lineTo(X + K, Y + K);
        }
        x.stroke();
        if (l) {
          x.fillStyle = '#ffffff88';
          x.fillRect(X + 2, Y, 4, K);
        }
        if (r) {
          x.fillStyle = '#2a1d3f1c';
          x.fillRect(X + K - 9, Y, 8, K);
        }
        if (o) {
          x.fillStyle = '#2a1d3f22';
          x.fillRect(X, Y + 15, K, 6);
          const L = l ? X - 5 : X,
            R = r ? X + K + 5 : X + K;
          x.beginPath();
          x.moveTo(L, Y + 2);
          x.lineTo(R, Y + 2);
          x.lineTo(R, Y + 13);
          const n = 4,
            d = (R - L) / n;
          for (let k = 0; k < n; k++) x.quadraticCurveTo(R - d * (k + 0.5), Y + (W.welt == 5 ? 30 : 23), R - d * (k + 1), Y + 13);
          x.closePath();
          x.fillStyle = p.top;
          x.fill();
          x.lineWidth = 3;
          x.strokeStyle = LI;
          x.beginPath();
          x.moveTo(L, Y + 1);
          x.lineTo(R, Y + 1);
          if (r) {
            x.lineTo(R, Y + 13);
          }
          if (l) {
            x.moveTo(L, Y + 1);
            x.lineTo(L, Y + 13);
          }
          x.stroke();
          x.lineWidth = 2.4;
          x.strokeStyle = p.top2;
          x.beginPath();
          x.moveTo(R, Y + 13);
          for (let k = 0; k < n; k++) x.quadraticCurveTo(R - d * (k + 0.5), Y + (W.welt == 5 ? 30 : 23), R - d * (k + 1), Y + 13);
          x.stroke();
          x.strokeStyle = '#ffffff77';
          x.lineWidth = 2.5;
          x.beginPath();
          x.moveTo(L + 4, Y + 6);
          x.lineTo(R - 4, Y + 6);
          x.stroke();
          if (W.welt == 1 && !at(a, y - 1)) {
            const q = rnd(a * 17);
            x.strokeStyle = '#2f9a3f';
            x.lineWidth = 2.6;
            if (q > 0.5) {
              for (const e of [-5, 0, 5]) {
                x.beginPath();
                x.moveTo(X + 20 + e, Y + 1);
                x.quadraticCurveTo(X + 20 + e, Y - 6, X + 20 + e * 1.7, Y - 10);
                x.stroke();
              }
            }
            if (q > 0.86) {
              x.beginPath();
              x.moveTo(X + 34, Y);
              x.lineTo(X + 34, Y - 16);
              x.stroke();
              for (let k = 0; k < 5; k++) {
                el(x, X + 34 + Math.cos(k * 1.257) * 5, Y - 20 + Math.sin(k * 1.257) * 5, 4);
                x.fillStyle = q > 0.93 ? '#ff8bb5' : '#fff';
                x.fill();
              }
              el(x, X + 34, Y - 20, 3);
              x.fillStyle = '#ffd23f';
              x.fill();
            }
          }
          if (W.welt == 4 && !at(a, y - 1) && rnd(a * 5) > 0.6) {
            x.fillStyle = '#fff';
            el(x, X + 24, Y + 1, 18, 7);
            x.fill();
          }
        }
      }
    for (let u = -1; u < 9; u++)
      for (let y = 0; y < F.H; y++) {
        const a = i * 8 + u,
          X = u * K,
          Y = y * K,
          t = at(a, y);
        if (!t || t == '#' || a < 0) continue;
        if (t == '=') {
          /* Lineal */ const l = at(a - 1, y) != '=',
            r = at(a + 1, y) != '=';
          x.fillStyle = '#ffd95e';
          x.fillRect(X, Y, K + 0.5, 20);
          x.fillStyle = '#fff3';
          x.fillRect(X, Y + 2, K, 5);
          x.fillStyle = '#e0a92d';
          x.fillRect(X, Y + 15, K, 5);
          x.strokeStyle = '#7a5510';
          x.lineWidth = 1.6;
          x.beginPath();
          for (let k = 0; k < 6; k++) {
            x.moveTo(X + k * 8 + 4, Y + 1);
            x.lineTo(X + k * 8 + 4, Y + (k % 3 == 0 ? 10 : 6));
          }
          x.stroke();
          x.strokeStyle = LI;
          x.lineWidth = 3;
          x.beginPath();
          x.moveTo(X, Y);
          x.lineTo(X + K, Y);
          x.moveTo(X, Y + 20);
          x.lineTo(X + K, Y + 20);
          if (l) {
            x.moveTo(X, Y);
            x.lineTo(X, Y + 20);
          }
          if (r) {
            x.moveTo(X + K, Y);
            x.lineTo(X + K, Y + 20);
          }
          x.stroke();
        }
        if (t == 'B') {
          rr(x, X + 2, Y + 2, K - 4, K - 4, 7);
          fs(x, '#e29a4b');
          x.strokeStyle = '#a9611f';
          x.lineWidth = 3;
          x.beginPath();
          x.moveTo(X + 5, Y + 17);
          x.lineTo(X + K - 5, Y + 17);
          x.moveTo(X + 5, Y + 32);
          x.lineTo(X + K - 5, Y + 32);
          x.stroke();
          x.fillStyle = '#ffc983';
          x.fillRect(X + 7, Y + 6, K - 14, 4);
          x.fillStyle = '#fff';
          rr(x, X + 13, Y + 13, 22, 20, 4);
          x.fill();
          x.fillStyle = '#a9611f';
          x.font = '900 16px "Baloo 2",sans-serif';
          x.textAlign = 'center';
          x.fillText('+1', X + 24, Y + 29);
        }
        if (t == 'U') {
          rr(x, X + 2, Y + 2, K - 4, K - 4, 9);
          fs(x, '#b04df0');
          x.fillStyle = '#d79bff';
          rr(x, X + 6, Y + 5, K - 12, 9, 4);
          x.fill();
          x.fillStyle = '#ffd23f';
          x.fillRect(X + 20, Y + 3, 8, K - 6);
          x.fillRect(X + 3, Y + 20, K - 6, 8);
          el(x, X + 17, Y + 3, 8, 5, -0.5);
          fs(x, '#ffd23f', 2);
          el(x, X + 31, Y + 3, 8, 5, 0.5);
          fs(x, '#ffd23f', 2);
        }
        if (t == '^') {
          for (let k = 0; k < 3; k++) {
            const q = X + 8 + k * 16;
            x.beginPath();
            x.moveTo(q - 8, Y + K);
            x.lineTo(q - 8, Y + 30);
            x.lineTo(q, Y + 10);
            x.lineTo(q + 8, Y + 30);
            x.lineTo(q + 8, Y + K);
            x.closePath();
            fs(x, ['#ff5d5d', '#ffb02e', '#4dabf7'][k], 2.6);
            x.beginPath();
            x.moveTo(q - 7, Y + 30);
            x.lineTo(q, Y + 11);
            x.lineTo(q + 7, Y + 30);
            x.quadraticCurveTo(q + 3, Y + 26, q, Y + 30);
            x.quadraticCurveTo(q - 3, Y + 26, q - 7, Y + 30);
            fs(x, '#ffe3b8', 1.6);
            x.beginPath();
            x.moveTo(q - 2.6, Y + 17);
            x.lineTo(q, Y + 10);
            x.lineTo(q + 2.6, Y + 17);
            x.closePath();
            x.fillStyle = LI;
            x.fill();
          }
        }
      }
    return c;
  }
  function boden(c, W, camx, camy, b, s) {
    if (kb.W !== W || kb.s !== s) {
      kb = { W, s, m: {} };
      W.neu = W.leer = null;
    }
    if (W.leer) {
      for (const [x, y] of W.leer)
        for (const i of [(x >> 3) - 1, x >> 3, (x >> 3) + 1]) {
          const m = kb.m[i],
            u = x - i * 8;
          if (m && u >= -1 && u < 9) m.getContext('2d').clearRect(u * K, y * K, K, K);
        }
      W.leer = null;
    }
    if (W.neu) {
      for (const i of W.neu) delete kb.m[i];
      W.neu = null;
    }
    const a = Math.floor(camx / (8 * K)) - 0,
      e = Math.floor((camx + b) / (8 * K));
    for (let i = Math.max(0, a); i <= e && i * 8 < W.b; i++) {
      const m = kb.m[i] || (kb.m[i] = streifen(W, i, s));
      c.save();
      c.beginPath();
      c.rect(i * 8 * K - camx - (i == 0 ? 8 : 0), -60, 8 * K + 0.7 + (i == 0 ? 8 : 0), 2400);
      c.clip();
      c.drawImage(m, i * 8 * K - camx - 8, -camy, 8 * K + 16, F.H * K);
      c.restore();
    }
    if (F.H * K - camy < 2000) {
      const p = WELTEN[W.welt];
      c.fillStyle = p.papier;
      for (let x = Math.max(0, Math.floor(camx / K)); x <= Math.min(W.b - 1, (camx + b) / K); x++)
        if (F.tile(W, x, F.H - 1) == '#') c.fillRect(x * K - camx - 0.3, F.H * K - camy - 1, K + 0.8, 500);
    }
    for (const k in kb.m) if (k < a - 3 || k > e + 3) delete kb.m[k];
    /* Bröselbretter (Notizzettel) */
    for (let x = Math.floor(camx / K); x <= (camx + b) / K; x++)
      for (let y = 0; y < F.H; y++)
        if (F.tile(W, x, y) == 'c') {
          const q = W.br && W.br[x + ',' + y],
            w = q ? Math.sin(q.t * 70) * 2 : 0,
            X = x * K - camx + w,
            Y = y * K - camy;
          rr(c, X + 1, Y, K - 2, 18, 4);
          fs(c, q ? '#ffb3a0' : '#ffe98a', 2.8);
          c.strokeStyle = '#c9a227';
          c.lineWidth = 1.5;
          c.beginPath();
          c.moveTo(X + 8, Y + 8);
          c.lineTo(X + K - 14, Y + 8);
          c.moveTo(X + 8, Y + 12);
          c.lineTo(X + K - 22, Y + 12);
          c.stroke();
        }
  }

  /* ---- Fibo ---- */
  const FELL = {
    fibo: ['#ff8a2a', '#d9610f', '#fff3e0'],
    polar: ['#f4f8ff', '#bccbe6', '#ffffff'],
    nacht: ['#3d3a63', '#25223f', '#cfd0ff'],
    mint: ['#2fd3a5', '#149474', '#eafff8'],
    pink: ['#ff7ac1', '#d4468f', '#fff0f8'],
    gold: ['#ffcf33', '#d99a00', '#fffbe0'],
    galaxie: ['#6b4dff', '#3d1fc0', '#dff'],
  };
  const CAPE = {
    rot: ['#e8334a', '#a3142c'],
    blau: ['#2f7bff', '#1546b0'],
    gruen: ['#25b35a', '#0f7337'],
    schwarz: ['#33323f', '#111'],
    regenbogen: null,
    klecks: ['#5b8cff', '#2a3fb0'],
    kristall: ['#c77dff', '#7b2cbf'],
    sturm: ['#38d9a9', '#087f5b'],
    frost: ['#d0f4ff', '#66c5e8'],
    glut: ['#ff922b', '#c92a2a'],
    teufel: ['#5f3dc4', '#1a1133'],
  };
  /* z: {vx,vy,boden,t,blick,skin,cape,hut,blinzel,stoss,gleitet,jubel,ducken} */
  function fibo(c, x, y, z, q = 1) {
    const [f1, f2, f3] = FELL[z.skin || 'fibo'] || FELL.fibo,
      t = z.t || 0,
      lauf = z.boden && Math.abs(z.vx) > 30,
      ph = lauf ? t * (8 + Math.abs(z.vx) * 0.022) : 0,
      luft = !z.boden,
      b = z.blick || 1;
    const wip = lauf ? Math.abs(Math.cos(ph)) * 5 : Math.sin(t * 2.6) * 1.1,
      cp = CAPE[z.cape || 'rot'];
    c.save();
    c.translate(x, y);
    c.scale(b * q, q);
    const sq = z.sq || 0;
    c.scale(1 + sq, 1 - sq);
    if (z.stoss > 0) {
      c.translate(0, -14);
      c.rotate(0.75);
      c.translate(0, 14);
    } else if (z.aua) c.rotate(-0.35);
    else if (lauf) {
      /* in den Lauf hineinlegen, bei jedem Schritt leicht federn */
      c.rotate(0.08 + Math.min(0.2, Math.abs(z.vx) * 0.0007));
      c.scale(1 + Math.cos(ph * 2) * 0.035, 1 - Math.cos(ph * 2) * 0.045);
    } else if (luft && !z.dreh) {
      /* Strecksprung hoch, Hocke beim Fallen */
      const s = Math.max(-0.1, Math.min(0.13, -(z.vy || 0) / 5200));
      c.rotate(-0.1 * s * 10 * 0.5);
      c.scale(1 - s * 0.7, 1 + s);
    }
    if (z.dreh) (c.translate(0, -26), c.rotate(z.dreh), c.translate(0, 26));
    const vyn = Math.max(-1, Math.min(1, (z.vy || 0) / 600));
    /* Schwanz */
    c.save();
    c.translate(-10, -15 - wip);
    c.rotate(-0.35 + (lauf ? 0.18 + Math.sin(ph * 2 - 1.2) * 0.22 : Math.sin(t * 3) * 0.16) + vyn * 0.6);
    c.beginPath();
    c.moveTo(4, 4);
    c.bezierCurveTo(-14, 12, -36, 4, -36, -14);
    c.bezierCurveTo(-34, -30, -18, -24, -12, -16);
    c.bezierCurveTo(-8, -10, -2, -6, 5, -5);
    c.closePath();
    fs(c, f1, 2.8);
    c.beginPath();
    c.moveTo(-35.5, -10);
    c.bezierCurveTo(-37, -29, -20, -27, -14, -19);
    c.quadraticCurveTo(-24, -20, -26, -9);
    c.quadraticCurveTo(-31, -14, -35.5, -10);
    c.fillStyle = f3;
    c.fill();
    c.restore();
    /* Umhang */
    const v = Math.min(1, Math.abs(z.vx || 0) / 300),
      weh = Math.sin(t * 11) * 3 * (v + 0.2),
      gl = z.gleitet;
    c.beginPath();
    c.moveTo(1, -31 - wip);
    if (gl) {
      c.lineTo(-34, -52);
      c.quadraticCurveTo(-46, -36 + weh, -36, -24);
      c.quadraticCurveTo(-18, -34, 2, -22);
    } else {
      const ex = -16 - 20 * v,
        ey = -6 - 12 * v + vyn * -16;
      c.quadraticCurveTo(-12 - 8 * v, -28, ex, ey + weh);
      c.quadraticCurveTo(ex + 9, ey + 5 - weh, ex + 14, ey + 2);
      c.quadraticCurveTo(-4, -14, 6, -20 - wip);
    }
    c.closePath();
    let cf = cp ? cp[0] : null;
    if (!cp) {
      const g = c.createLinearGradient(-30, -36, 4, 0);
      ['#ff4d4d', '#ffb52e', '#ffee4d', '#3ddc68', '#3da5ff', '#a65cff'].forEach((k, i) => g.addColorStop(i / 5, k));
      cf = g;
    }
    fs(c, cf, 2.8);
    /* Beine */
    for (const s of [1, -1]) {
      let fx = s * 6,
        fy = 0,
        o = 0;
      if (lauf) {
        fx = Math.sin(ph + (s > 0 ? 0 : Math.PI)) * 18.5;
        fy = -Math.max(0, Math.cos(ph + (s > 0 ? 0 : Math.PI))) * 13;
        /* Die Figur lehnt sich nach vorn: Der vordere Fuß muss trotzdem auf dem Boden bleiben */
        fy -= fx * Math.tan(0.08 + Math.min(0.2, Math.abs(z.vx) * 0.0007));
      } else if (luft) {
        fx = s > 0 ? 9 : -9;
        fy = vyn < 0 ? (s > 0 ? -9 : -2) : s > 0 ? -3 : -6;
      }
      c.beginPath();
      c.moveTo(s * 4, -14 - wip);
      c.lineTo(fx * 0.7, -7 + fy * 0.6);
      c.lineWidth = 9;
      c.strokeStyle = LI;
      c.lineCap = 'round';
      c.stroke();
      c.lineWidth = 5;
      c.strokeStyle = f2;
      c.stroke();
      rr(c, fx - 6, fy - 7, 15, 8, 4);
      fs(c, s > 0 ? '#4a3b63' : '#3a2d52', 2.4);
    }
    /* Körper */
    el(c, 0, -19 - wip, 12.5, 13);
    fs(c, f1, 2.8);
    el(c, 4, -17 - wip, 7.5, 9.5);
    c.fillStyle = f3;
    c.fill();
    /* Arm */
    const arm = (ax, w) => {
      c.save();
      c.translate(ax, -24 - wip);
      c.rotate(w);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(2, 13);
      c.lineWidth = 9.5;
      c.strokeStyle = LI;
      c.stroke();
      c.lineWidth = 5.6;
      c.strokeStyle = f1;
      c.stroke();
      el(c, 2, 14, 4.8);
      fs(c, '#fff', 2.2);
      c.restore();
    };
    if (!z.jubel && !z.aua) {
      c.save();
      c.translate(3, -24 - wip);
      let ar = lauf ? Math.sin(ph) * 0.9 : luft ? (vyn < 0.1 ? -2.4 : -1.3) : Math.sin(t * 2.6) * 0.08;
      if (z.stoss > 0) ar = -1.6;
      c.rotate(ar);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(2, 12);
      c.lineWidth = 9.5;
      c.strokeStyle = LI;
      c.stroke();
      c.lineWidth = 5.6;
      c.strokeStyle = f1;
      c.stroke();
      el(c, 2, 13, 4.6);
      fs(c, '#fff', 2.2);
      c.restore();
    }
    /* Kopf */
    c.save();
    c.translate(3 + (lauf ? Math.sin(ph * 2 + 0.6) * 1.6 : 0), -41 - wip * 1.25 + (lauf ? Math.sin(ph * 2) * 2.2 : 0));
    c.rotate(
      (lauf ? Math.sin(ph * 2) * 0.075 - 0.05 : 0) +
        vyn * 0.12 +
        (z.aua ? -0.3 : 0) +
        (z.stoss > 0 ? 0.16 : 0) +
        (z.leer ? Math.sin(t * 2) * 0.12 : 0),
    );
    for (const s of [-1, 1]) {
      c.save();
      c.translate(s * 10 - 2, -11);
      c.rotate(s * 0.25 + vyn * -0.2 * s - (lauf ? 0.2 + Math.sin(ph * 2 - 0.9) * 0.14 : 0) + (s < 0 ? Math.sin(t * 1.7) * 0.05 : 0));
      c.beginPath();
      c.moveTo(-8, 5);
      c.quadraticCurveTo(-7, -15, s * 2, -20);
      c.quadraticCurveTo(8, -12, 8, 5);
      c.closePath();
      fs(c, f1, 2.8);
      c.beginPath();
      c.moveTo(-3.6, 2);
      c.quadraticCurveTo(-3, -9, s * 1.4, -13);
      c.quadraticCurveTo(4, -7, 4, 2);
      c.closePath();
      c.fillStyle = '#4a2338';
      c.fill();
      c.restore();
    }
    c.beginPath();
    c.moveTo(-18, -1);
    c.bezierCurveTo(-18, -17, 14, -19, 17, -4);
    c.bezierCurveTo(23, -1, 25, 5, 20, 8);
    c.bezierCurveTo(12, 14, -18, 15, -18, -1);
    c.closePath();
    fs(c, f1, 2.8);
    c.beginPath();
    c.moveTo(-14, 5);
    c.quadraticCurveTo(-2, 4, 3, 1);
    c.quadraticCurveTo(12, -3, 18, 0);
    c.quadraticCurveTo(23, 4, 19, 7);
    c.bezierCurveTo(12, 12, -8, 13, -14, 5);
    c.fillStyle = f3;
    c.fill();
    /* Augen */
    const zu = t % 3.7 < 0.12 || z.aua;
    for (const [ex, r] of [
      [-1, 5.2],
      [10.5, 4.6],
    ]) {
      if (zu) {
        c.beginPath();
        c.moveTo(ex - 4, -3);
        c.quadraticCurveTo(ex, z.aua ? -6 : -1, ex + 4, -3);
        c.lineWidth = 2.4;
        c.strokeStyle = LI;
        c.stroke();
      } else {
        el(c, ex, -3, r, r * 1.22);
        fs(c, '#fff', 1.8);
        el(c, ex + 1.5, -2.4 + vyn * 1.5, r * 0.55, r * 0.72);
        c.fillStyle = LI;
        c.fill();
        el(c, ex + 2.4, -4.4 + vyn * 1.5, 1.3);
        c.fillStyle = '#fff';
        c.fill();
      }
    }
    el(c, 21, 1.5, 3.6, 2.9);
    c.fillStyle = LI;
    c.fill();
    c.beginPath();
    c.moveTo(17, 6);
    c.quadraticCurveTo(13, z.jubel ? 12 : 9, 8, 7);
    c.lineWidth = 2;
    c.strokeStyle = LI;
    c.stroke();
    if (z.jubel) {
      c.beginPath();
      c.moveTo(17, 5.5);
      c.quadraticCurveTo(14, 13, 8, 7);
      c.fillStyle = '#c2264b';
      c.fill();
    }
    if (z.aua) {
      el(c, 14, 7, 4, 5);
      c.fillStyle = '#7a1f3a';
      c.fill();
    }
    hut(c, z.hut, t);
    c.restore();
    if (z.jubel) {
      arm(11, -2.5 + Math.sin(t * 14) * 0.25);
      arm(-9, 2.5 - Math.sin(t * 14) * 0.25);
    }
    if (z.aua) {
      arm(9, -1.9);
      arm(-7, 1.9);
    }
    c.restore();
  }
  function hut(c, h, t) {
    if (!h) return;
    if (h == 'krone') {
      c.beginPath();
      c.moveTo(-13, -12);
      c.lineTo(-15, -28);
      c.lineTo(-7, -20);
      c.lineTo(0, -31);
      c.lineTo(6, -20);
      c.lineTo(14, -28);
      c.lineTo(11, -12);
      c.closePath();
      fs(c, '#ffd23f', 2.6);
      el(c, -1, -17, 2.6);
      c.fillStyle = '#e8334a';
      c.fill();
    }
    if (h == 'kappe') {
      c.beginPath();
      c.moveTo(-16, -8);
      c.bezierCurveTo(-16, -27, 13, -27, 13, -9);
      c.closePath();
      fs(c, '#2f7bff', 2.6);
      c.beginPath();
      c.moveTo(10, -9);
      c.quadraticCurveTo(26, -12, 28, -6);
      c.quadraticCurveTo(18, -6, 10, -7);
      c.closePath();
      fs(c, '#1546b0', 2.4);
      c.fillStyle = '#fff';
      c.font = '900 11px sans-serif';
      c.textAlign = 'center';
      c.fillText('π', -1, -12);
    }
    if (h == 'brille') {
      for (const x of [-2, 11]) {
        rr(c, x - 6, -8, 12, 9, 3);
        fs(c, '#17131f', 2);
      }
      c.beginPath();
      c.moveTo(3, -5);
      c.lineTo(6, -5);
      c.moveTo(-8, -5);
      c.lineTo(-17, -7);
      c.lineWidth = 2.4;
      c.strokeStyle = '#17131f';
      c.stroke();
      c.fillStyle = '#ffffff77';
      c.fillRect(-6, -6, 3, 4);
      c.fillRect(7, -6, 3, 4);
    }
    if (h == 'kopfhoerer') {
      c.beginPath();
      c.arc(-3, -6, 16, Math.PI * 1.02, Math.PI * 1.9);
      c.lineWidth = 5;
      c.strokeStyle = LI;
      c.stroke();
      c.lineWidth = 2.4;
      c.strokeStyle = '#3ee6c4';
      c.stroke();
      rr(c, -19, -8, 9, 14, 4);
      fs(c, '#3ee6c4', 2.4);
    }
    if (h == 'zauber') {
      c.beginPath();
      c.moveTo(-18, -9);
      c.lineTo(-8, -14);
      c.quadraticCurveTo(-8, -34, 6, -44);
      c.quadraticCurveTo(4, -26, 10, -14);
      c.lineTo(18, -10);
      c.quadraticCurveTo(0, -5, -18, -9);
      fs(c, '#5a2bd1', 2.6);
      c.fillStyle = '#ffd23f';
      c.font = '12px sans-serif';
      c.fillText('★', -5, -17);
    }
    if (h == 'helm') {
      el(c, 2, -3, 25, 24);
      c.fillStyle = '#bfeaff44';
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = '#fff';
      c.stroke();
      c.beginPath();
      c.arc(2, -3, 19, -2.4, -1.5);
      c.lineWidth = 3;
      c.strokeStyle = '#ffffffcc';
      c.stroke();
    }
    if (h == 'blume') {
      for (let i = 0; i < 6; i++) {
        el(c, -9 + Math.cos(i * 1.047) * 5.5, -15 + Math.sin(i * 1.047) * 5.5, 4.4);
        fs(c, '#ff8bd0', 1.4);
      }
      el(c, -9, -15, 3.4);
      c.fillStyle = '#ffd23f';
      c.fill();
    }
    if (h == 'irokese') {
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        c.moveTo(-15 + i * 5, -11 - i * (4 - i) * 0.7);
        c.lineTo(-20 + i * 7, -29 + Math.abs(i - 2) * 3);
        c.lineTo(-8 + i * 5, -12 - i * (4 - i) * 0.7);
        c.closePath();
        fs(c, ['#ff4d6d', '#ff9f1c', '#ffe14d', '#3ddc84', '#3da5ff'][i], 2);
      }
    }
    if (h == 'doktor') {
      c.beginPath();
      c.moveTo(-20, -16);
      c.lineTo(-1, -24);
      c.lineTo(19, -16);
      c.lineTo(-1, -9);
      c.closePath();
      fs(c, '#26232f', 2.4);
      c.beginPath();
      c.moveTo(-1, -16);
      c.lineTo(-17, -13);
      c.lineTo(-17, -3);
      c.lineWidth = 2;
      c.strokeStyle = '#ffd23f';
      c.stroke();
      el(c, -17, -1, 2.6);
      c.fillStyle = '#ffd23f';
      c.fill();
    }
  }

  /* ---- Gegner: Tintenkleckse ---- */
  const KF = {
    k: ['#3b5bdb', '#1c338f'],
    h: ['#12b886', '#077a57'],
    f: ['#e64980', '#9c1c50'],
    t: ['#495057', '#212529'],
    s: ['#d0f4ff', '#5bb8dd'],
    g: ['#ff8fa3', '#3b6fd6'],
    l: ['#ff922b', '#c92a2a'],
    r: ['#f03e3e', '#8f1414'],
  };
  /* Augen der Endgegner: jeder schaut anders */
  function bossaugen(c, w, x, y, r, bl, ab, t) {
    const zu = t % 3.7 < 0.12;
    for (const s of [-1, 1]) {
      const X = x + s * ab;
      c.save();
      c.translate(X, y);
      if (zu) c.scale(1, 0.12);
      if (w == 2) {
        /* geschliffen: Rauten mit Schlitz */
        c.beginPath();
        c.moveTo(-r * 1.25, s * 3);
        c.lineTo(0, -r);
        c.lineTo(r * 1.25, -s * 3);
        c.lineTo(0, r * 0.9);
        c.closePath();
        fs(c, '#e8fbff', 2.6);
        c.fillStyle = LI;
        c.fillRect(bl * r * 0.35 - 2.4, -r * 0.62, 4.8, r * 1.2);
      } else if (w == 5) {
        /* glühende Halbmonde */
        c.beginPath();
        c.moveTo(-r * 1.1, -s * 6 - 2);
        c.lineTo(r * 1.1, s * 6 - 2);
        c.quadraticCurveTo(r * 0.9, r * 1.1, 0, r * 1.1);
        c.quadraticCurveTo(-r * 0.9, r * 1.1, -r * 1.1, -s * 6 - 2);
        c.closePath();
        fs(c, '#fff3bf', 2.8);
        el(c, bl * 4, 4, 4.5, 5.5);
        c.fillStyle = '#c92a2a';
        c.fill();
      } else if (w == 6) {
        /* schmale Teufelsaugen */
        el(c, 0, 0, r * 0.95, r * 1.15, s * 0.25);
        fs(c, '#ffe14d', 2.8);
        el(c, bl * 4, 1, 3, r * 0.75);
        c.fillStyle = LI;
        c.fill();
      } else {
        /* 1 kugelrund und ungleich, 3 und 4 mit schwerem Lid */
        const g = w == 1 ? (s < 0 ? 1.22 : 0.86) : 1;
        el(c, 0, 0, r * g, r * 1.12 * g);
        fs(c, '#fff', 2.6);
        el(c, bl * r * 0.35, 1, r * 0.42 * g, r * 0.52 * g);
        c.fillStyle = LI;
        c.fill();
        el(c, bl * r * 0.35 - 2.5, -3, 2.4);
        c.fillStyle = '#fff';
        c.fill();
        if (w > 2) {
          c.beginPath();
          c.ellipse(0, 0, r * 1.02, r * 1.14, 0, Math.PI, TAU);
          c.closePath();
          c.fillStyle = w == 3 ? '#12b886' : '#a5dcf0';
          c.save();
          c.translate(0, -4);
          c.fill();
          c.restore();
        }
      }
      c.restore();
      /* Brauen */
      if (w != 5) {
        c.beginPath();
        c.moveTo(X + s * r, y - r * (w == 4 ? 1.1 : 1.45));
        c.lineTo(X - s * r * 0.8, y - r * (w == 4 ? 1.45 : 0.75));
        c.lineWidth = w == 4 ? 3 : 4;
        c.strokeStyle = LI;
        c.lineCap = 'round';
        c.stroke();
      }
    }
  }
  function augen(c, x, y, r, bl, bose = 1, ab = 9) {
    for (const s of [-1, 1]) {
      el(c, x + s * ab, y, r, r * 1.15);
      fs(c, '#fff', 2);
      el(c, x + s * ab + bl * r * 0.35, y + 1, r * 0.45, r * 0.55);
      c.fillStyle = LI;
      c.fill();
      if (bose) {
        c.beginPath();
        c.moveTo(x + s * (ab + r), y - r * 1.25);
        c.lineTo(x + s * (ab - r * 0.8), y - r * 0.55);
        c.lineWidth = 3.2;
        c.strokeStyle = LI;
        c.lineCap = 'round';
        c.stroke();
      }
    }
  }
  const KH = {
    k: ['#6ea0ff', '#3a62d8'],
    h: ['#3ee0ab', '#0f9a70'],
    f: ['#ff7eb0', '#c23a78'],
    t: ['#8a94a0', '#4a525a'],
    s: ['#d0f4ff', '#5bb8dd'],
    g: ['#ff9db0', '#5a8cf0'],
    l: ['#ffa94d', '#e03131'],
    r: ['#ff6b6b', '#b92525'],
  };
  function gegner(c, o, x, y, hx, dunkel) {
    if (dunkel && !o.tot) {
      el(c, x, y - 20, 38, 34);
      c.fillStyle = '#ffffff26';
      c.fill();
    }
    const [f, d] = (dunkel ? KH : KF)[o.typ],
      t = o.t,
      bl = o.vx ? Math.sign(o.vx) : hx < o.x ? -1 : 1;
    c.save();
    c.translate(x, y);
    if (o.tot) {
      const p = Math.max(0, o.platt / 0.35);
      c.globalAlpha = p;
      c.scale(1.5 - p * 0.2, 0.25);
      el(c, 0, -10, 24, 18);
      fs(c, f);
      c.restore();
      return;
    }
    if (o.typ == 's') {
      /* Rutscher: Klecks im Eiswürfel. Nach dem Treffer saust der Würfel los */
      const g = o.gleit > 0;
      if (g) {
        for (let i = 1; i < 4; i++) {
          c.beginPath();
          c.moveTo(-bl * (26 + i * 9), -8 * i);
          c.lineTo(-bl * (44 + i * 12), -8 * i);
          c.lineWidth = 3;
          c.strokeStyle = '#ffffffcc';
          c.stroke();
        }
        c.rotate(Math.sin(t * 30) * 0.05);
      } else c.rotate(Math.sin(t * 7) * 0.06);
      rr(c, -21, -37, 42, 37, 8);
      fs(c, f);
      el(c, 0, -14, 14, 12);
      c.fillStyle = '#3b5bdb';
      c.fill();
      rr(c, -16, -33, 7, 17, 3);
      c.fillStyle = '#ffffffcc';
      c.fill();
      c.beginPath();
      c.moveTo(-23, -36);
      c.quadraticCurveTo(-12, -46, 0, -39);
      c.quadraticCurveTo(12, -47, 23, -36);
      c.quadraticCurveTo(12, -29, 4, -33);
      c.quadraticCurveTo(-8, -28, -23, -36);
      fs(c, '#fff', 2.6);
      augen(c, bl * 3, -16, 5.4, bl, g ? 0 : 1);
    } else if (o.typ == 'g') {
      /* Radierer: halb rosa, halb blau, nimmt schnaubend Anlauf */
      const wut = o.wut > 0,
        matt = o.matt > 0;
      if (wut) c.translate(o.wut > 1.4 ? Math.sin(t * 60) * 2.5 : 0, 0);
      c.transform(1, 0, wut && o.wut < 1.4 ? -bl * 0.22 : 0, 1, 0, 0);
      for (const s of [-1, 1]) {
        el(c, s * 12, -2 + (matt ? 0 : Math.max(0, Math.sin(t * (wut ? 26 : 9) + s * 1.6)) * -4), 8, 5);
        fs(c, '#5a3b4a', 2.4);
      }
      rr(c, -23, -38, 46, 35, 9);
      fs(c, f);
      c.save();
      rr(c, -23, -38, 46, 35, 9);
      c.clip();
      c.fillStyle = d;
      c.fillRect(bl > 0 ? -23 : 5, -38, 18, 35);
      c.fillStyle = '#ffffff55';
      c.fillRect(-23, -36, 46, 6);
      c.restore();
      rr(c, -23, -38, 46, 35, 9);
      fs(c, null, 3);
      augen(c, bl * 7, -23, 5.6, bl, wut ? 1 : 0, 8);
      if (matt)
        for (let i = 0; i < 3; i++) {
          sternPfad(c, Math.cos(t * 5 + i * 2.1) * 20, -48 + Math.sin(t * 5 + i * 2.1) * 5, 6);
          fs(c, '#ffe14d', 1.8);
        }
      if (wut) {
        el(c, bl * 32, -14 - ((t * 40) % 12), 4 + ((t * 9) % 3));
        c.fillStyle = '#ffffffaa';
        c.fill();
      }
      c.beginPath();
      c.moveTo(bl * 7 - 6, -10);
      c.quadraticCurveTo(bl * 7, wut ? -15 : -7, bl * 7 + 6, -10);
      c.lineWidth = 2.6;
      c.strokeStyle = LI;
      c.stroke();
    } else if (o.typ == 'l') {
      /* Lavaspringer: glühender Tropfen */
      const st = Math.max(-0.2, Math.min(0.25, -(o.vy || 0) / 2600));
      c.scale((o.vy > 0 ? 1 : 1) - st, 1 + Math.abs(st));
      el(c, 0, -20, 30, 30);
      c.fillStyle = '#ffb34738';
      c.fill();
      c.beginPath();
      if (o.vy > 0) {
        c.moveTo(0, -56);
        c.bezierCurveTo(6, -40, 20, -32, 20, -17);
        c.arc(0, -17, 20, 0, 3.1416);
        c.bezierCurveTo(-20, -32, -6, -40, 0, -56);
      } else {
        c.moveTo(0, 14);
        c.bezierCurveTo(6, 0, 20, -6, 20, -20);
        c.arc(0, -20, 20, 0, 3.1416, true);
        c.bezierCurveTo(-20, -6, -6, 0, 0, 14);
      }
      c.closePath();
      fs(c, f);
      el(c, 0, -16, 11, 10);
      c.fillStyle = '#ffd43b';
      c.fill();
      augen(c, bl * 2, -21, 5.6, bl);
    } else if (o.typ == 'k' || o.typ == 'r') {
      const w = Math.sin(t * 9) * 0.07;
      c.scale(1 + w, 1 - w);
      if (o.typ == 'r') {
        for (let i = -2; i <= 2; i++) {
          c.beginPath();
          c.moveTo(i * 9 - 6, -24 + Math.abs(i) * 3);
          c.lineTo(i * 11, -45 + Math.abs(i) * 6);
          c.lineTo(i * 9 + 6, -24 + Math.abs(i) * 3);
          c.closePath();
          fs(c, '#ffe3b8', 2.6);
        }
      }
      c.beginPath();
      c.moveTo(-21, 0);
      c.bezierCurveTo(-27, -14, -18, -34, 0, -34);
      if (o.typ == 'k') c.quadraticCurveTo(3, -44, 9, -42);
      c.bezierCurveTo(20, -34, 27, -14, 21, 0);
      c.quadraticCurveTo(14, -6, 10, 0);
      c.quadraticCurveTo(3, -5, -3, 0);
      c.quadraticCurveTo(-11, -6, -21, 0);
      c.closePath();
      fs(c, f);
      el(c, -9, -26, 5, 3.4, -0.5);
      c.fillStyle = '#ffffff77';
      c.fill();
      augen(c, bl * 3, -18, 6, bl);
      c.beginPath();
      c.moveTo(bl * 3 - 6, -6);
      c.quadraticCurveTo(bl * 3, -11, bl * 3 + 6, -6);
      c.lineWidth = 2.6;
      c.strokeStyle = LI;
      c.stroke();
    } else if (o.typ == 'h') {
      const st = o.vy ? Math.max(-0.22, Math.min(0.22, -o.vy / 2600)) : Math.sin(t * 5) * 0.05 - (o.ruhe < 0.25 ? 0.16 : 0);
      c.scale(1 - st, 1 + st);
      c.beginPath();
      c.moveTo(-18, -3);
      c.bezierCurveTo(-24, -22, -14, -40, 0, -40);
      c.bezierCurveTo(14, -40, 24, -22, 18, -3);
      c.closePath();
      fs(c, f);
      for (const s of [-1, 1]) {
        el(c, s * 13, -2, 8, 5);
        fs(c, d, 2.6);
        c.beginPath();
        c.moveTo(s * 8, -37);
        c.lineTo(s * 14, -49);
        c.lineWidth = 3;
        c.stroke();
        el(c, s * 14, -50, 3.6);
        fs(c, '#ffd23f', 2);
      }
      el(c, -8, -32, 4.4, 3, -0.5);
      c.fillStyle = '#ffffff77';
      c.fill();
      augen(c, bl * 2, -23, 5.6, bl, 0, 8);
      el(c, bl * 2, -11, 4, o.vy ? 5 : 2.4);
      c.fillStyle = LI;
      c.fill();
    } else if (o.typ == 'f') {
      const fl = Math.sin(t * 16);
      for (const s of [-1, 1]) {
        c.save();
        c.translate(s * 14, -18);
        c.rotate(s * (-0.3 + fl * 0.55));
        c.beginPath();
        c.moveTo(0, 4);
        c.quadraticCurveTo(s * 18, -22, s * 34, -8);
        c.quadraticCurveTo(s * 27, -5, s * 26, 3);
        c.quadraticCurveTo(s * 18, 0, s * 14, 8);
        c.quadraticCurveTo(s * 7, 4, 0, 8);
        c.closePath();
        fs(c, d, 2.6);
        c.restore();
      }
      el(c, 0, -16, 18, 17);
      fs(c, f);
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 6, -30);
        c.lineTo(s * 13, -41);
        c.lineTo(s * 15, -26);
        c.closePath();
        fs(c, f, 2.6);
      }
      augen(c, bl * 2, -17, 5.4, bl, 1, 7.5);
      c.beginPath();
      c.moveTo(-4, -6);
      c.lineTo(-2, -1);
      c.lineTo(0, -6);
      c.moveTo(1, -6);
      c.lineTo(3, -1);
      c.lineTo(5, -6);
      c.fillStyle = '#fff';
      c.fill();
      c.lineWidth = 1.4;
      c.stroke();
    } else {
      /* Tintenfass */ const l = o.lad < 0.35 ? 0.1 : 0;
      c.scale(1 + l, 1 - l);
      c.beginPath();
      c.moveTo(-22, 0);
      c.lineTo(-24, -24);
      c.quadraticCurveTo(-22, -33, -11, -34);
      c.lineTo(11, -34);
      c.quadraticCurveTo(22, -33, 24, -24);
      c.lineTo(22, 0);
      c.closePath();
      fs(c, '#cfe4ff');
      c.beginPath();
      c.moveTo(-20, -3);
      c.lineTo(-21.5, -19);
      c.quadraticCurveTo(-8, -24 + Math.sin(t * 4) * 2, 21, -19);
      c.lineTo(20, -3);
      c.closePath();
      c.fillStyle = '#3b3fb5';
      c.fill();
      rr(c, -13, -46, 26, 13, 4);
      fs(c, '#6b4226');
      augen(c, bl * 3, -16, 5.6, bl);
      c.fillStyle = '#fff9';
      c.fillRect(-17, -27, 4, 20);
    }
    c.restore();
  }

  /* ---- Endgegner ---- */
  const BF = [
    null,
    ['#3b5bdb', '#22388f'],
    ['#b04df0', '#6d1ba8'],
    ['#20c997', '#0b7a5b'],
    ['#66d9f2', '#2389b0'],
    ['#ff6b35', '#a82a10'],
    ['#d6203a', '#7d0c1f'],
  ];
  function boss(c, b, x, y, t) {
    const [f, d] = BF[b.typ],
      h = b.max - b.hp;
    c.save();
    c.translate(x, y);
    if (b.phase == 'rollen') {
      c.translate(0, -55);
      c.rotate(b.dreh || 0);
      c.translate(0, 55);
    }
    const at = Math.sin(t * 3) * 0.03,
      wa = b.phase == 'warn' ? Math.sin(b.t * 40) * 0.04 : 0,
      mu = b.phase == 'muede' || b.phase == 'frage' || b.phase == 'benommen';
    if (b.weg) c.globalAlpha = 1 - b.weg;
    c.scale(1 + at + wa + (mu ? 0.06 : 0), 1 - at - (mu ? 0.08 : 0));
    if (b.phase == 'tot') {
      c.rotate(b.t * 2);
      c.scale(Math.max(0.02, 1 - b.t / 2.4), Math.max(0.02, 1 - b.t / 2.4));
    }
    const w = b.typ,
      warnt = b.phase == 'warn',
      strich = (br, f1, ...p) => {
        c.beginPath();
        c.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]);
        c.lineCap = 'round';
        c.lineWidth = br + 5;
        c.strokeStyle = LI;
        c.stroke();
        c.lineWidth = br;
        c.strokeStyle = f1;
        c.stroke();
      };
    /* Jeder Endgegner hat seinen eigenen Umriss. fy verschiebt das Gesicht */
    let fy = 0;
    if (w == 1) {
      /* Riesenklecks: breite Pfütze mit Spritzern */
      for (const [q, r, n] of [
        [-74, 9, 0],
        [80, 7, 2],
        [-60, 6, 4],
      ]) {
        el(c, q, -78 - Math.abs(Math.sin(t * 2.4 + n)) * 26, r, r * 1.25);
        fs(c, f, 4);
      }
      c.beginPath();
      c.moveTo(-88, 0);
      c.bezierCurveTo(-98, -26, -66, -26, -66, -52);
      c.bezierCurveTo(-66, -92, -36, -100, -22, -98);
      c.bezierCurveTo(-14, -124, 2, -136, 12, -130);
      c.bezierCurveTo(24, -122, 6, -112, 18, -99);
      c.bezierCurveTo(48, -98, 66, -78, 66, -50);
      c.bezierCurveTo(66, -24, 98, -26, 88, 0);
      c.closePath();
      fs(c, f, 5);
      c.save();
      c.clip();
      el(c, 24, -6, 84, 34);
      c.fillStyle = d + '88';
      c.fill();
      c.restore();
      el(c, -34, -76, 14, 8, -0.7);
      c.fillStyle = '#ffffff88';
      c.fill();
    } else if (w == 2) {
      /* Kristallkralle: nur Kanten und Spitzen */
      for (const q of [-1, 1]) {
        c.beginPath();
        c.moveTo(q * 40, -44);
        c.lineTo(q * (92 + (warnt ? 8 : 0)), -86);
        c.lineTo(q * 80, -46);
        c.lineTo(q * 98, -30);
        c.lineTo(q * 66, -22);
        c.lineTo(q * 44, -20);
        c.closePath();
        fs(c, '#7ef0ff', 4);
      }
      const eck = [-46, 0, -64, -40, -42, -84, -26, -76, -30, -124, -8, -92, 6, -142, 18, -94, 38, -120, 36, -76, 62, -46, 48, 0];
      c.beginPath();
      for (let i = 0; i < eck.length; i += 2) c.lineTo(eck[i], eck[i + 1]);
      c.closePath();
      fs(c, f, 5);
      c.save();
      c.clip();
      for (const [col, ...p] of [
        ['#d9a6ff', -64, -40, -42, -84, -8, -92, -30, -36],
        [d + 'aa', 62, -46, 48, 0, 6, 0, 30, -36],
        ['#ffffff66', -30, -124, -8, -92, -26, -76],
        ['#ffffff55', 6, -142, 18, -94, 4, -96],
      ]) {
        c.beginPath();
        for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
        c.closePath();
        c.fillStyle = col;
        c.fill();
      }
      c.restore();
    } else if (w == 3) {
      /* Sturmschwinge: Vogel aus Wolke, große Flügel, Schnabel */
      const fl = mu ? 1.9 + Math.sin(t * 3) * 0.1 : Math.sin(t * (b.phase == 'sturm' || warnt ? 20 : 7));
      for (const q of [-1, 1]) {
        c.save();
        c.translate(q * 40, -62);
        c.rotate(q * (-0.15 + fl * 0.38));
        c.beginPath();
        c.moveTo(0, 14);
        c.quadraticCurveTo(q * 36, -70, q * 112, -44);
        c.quadraticCurveTo(q * 88, -34, q * 92, -14);
        c.quadraticCurveTo(q * 68, -18, q * 68, 4);
        c.quadraticCurveTo(q * 46, -4, q * 42, 22);
        c.quadraticCurveTo(q * 18, 14, 0, 26);
        c.closePath();
        fs(c, d, 4);
        c.restore();
      }
      for (const q of [-1, 1]) strich(5, '#ffb02e', q * 16, -12, q * 18, -4, q * 24, 0);
      c.beginPath();
      c.moveTo(0, -8);
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI / 2 + (i / 10) * Math.PI * 2,
          r = i % 2 ? 60 : 49;
        c.quadraticCurveTo(Math.cos(a - 0.31) * r * 1.12, -57 + Math.sin(a - 0.31) * r * 1.02, Math.cos(a) * 49, -57 + Math.sin(a) * 47);
      }
      c.closePath();
      fs(c, f, 5);
      el(c, 0, -34, 30, 24);
      c.fillStyle = '#d3f9e8';
      c.fill();
      for (const q of [-14, 0, 14]) {
        c.beginPath();
        c.moveTo(q - 7, -100);
        c.quadraticCurveTo(q * 1.6 - 12, -128, q * 2.2 + 4, -134 + Math.abs(q));
        c.quadraticCurveTo(q * 1.4 + 8, -116, q + 8, -100);
        c.closePath();
        fs(c, '#fff', 3.6);
      }
    } else if (w == 4) {
      /* Frosti: zwei Schneekugeln, Mütze, Schal, Stockarme */
      const arm = warnt ? -34 : Math.sin(t * 3) * 8;
      for (const q of [-1, 1]) strich(5, '#8a5a34', q * 44, -44, q * 70, -52 + arm / 2, q * 90, -66 + arm);
      el(c, 0, -34, 58, 39);
      fs(c, '#e7f8ff', 5);
      el(c, 16, -20, 38, 20);
      c.fillStyle = '#a5dcf088';
      c.fill();
      el(c, 0, -88, 43, 38);
      fs(c, '#f8fdff', 5);
      rr(c, -40, -60, 80, 15, 7);
      fs(c, '#ff5d73', 4);
      rr(c, 14, -52, 16, 34, 6);
      fs(c, '#ff5d73', 4);
      c.beginPath();
      c.moveTo(-40, -106);
      c.bezierCurveTo(-34, -150, 34, -150, 40, -106);
      c.closePath();
      fs(c, f, 4);
      rr(c, -46, -115, 92, 16, 8);
      fs(c, '#fff', 4);
      el(c, 0, -142, 12);
      fs(c, '#fff', 4);
      fy = -26;
    } else if (w == 5) {
      /* Glutklecks: zerlaufender Lavaberg mit glühenden Rissen */
      for (let i = -2; i <= 2; i++) {
        c.beginPath();
        c.moveTo(i * 17 - 13, -92 + Math.abs(i) * 11);
        c.quadraticCurveTo(i * 20 - 8, -126 - Math.sin(t * 9 + i) * 12, i * 24, -148 + Math.abs(i) * 18 - (warnt ? 16 : 0));
        c.quadraticCurveTo(i * 20 + 12, -120, i * 17 + 13, -92 + Math.abs(i) * 11);
        c.closePath();
        fs(c, i % 2 ? '#ffd23f' : '#ff9b3d', 3.6);
      }
      c.beginPath();
      c.moveTo(-94, 0);
      c.quadraticCurveTo(-84, -16, -66, -18);
      c.quadraticCurveTo(-56, -88, -30, -102);
      c.quadraticCurveTo(0, -112, 30, -102);
      c.quadraticCurveTo(56, -88, 66, -18);
      c.quadraticCurveTo(84, -16, 94, 0);
      c.closePath();
      fs(c, '#6b2119', 5);
      c.save();
      c.clip();
      c.beginPath();
      c.moveTo(-60, -120);
      c.lineTo(60, -120);
      c.lineTo(56, -44);
      for (let i = 0; i < 6; i++) {
        const q = 56 - i * 22.4;
        c.quadraticCurveTo(q - 4, -8 + Math.sin(t * 2 + i * 1.9) * 12, q - 11, -10 + Math.sin(t * 2 + i * 1.9) * 12);
        c.quadraticCurveTo(q - 18, -8, q - 22.4, -46);
      }
      c.closePath();
      c.fillStyle = f;
      c.fill();
      c.lineWidth = 4;
      c.strokeStyle = '#ffd23f';
      c.stroke();
      c.restore();
    } else {
      /* Fehlerteufel: schmal, Hörner, Arme, Dreizack, Umhang, Schwanz */
      const heb = warnt ? -30 : Math.sin(t * 3) * 5;
      c.beginPath();
      c.moveTo(-26, -78);
      c.quadraticCurveTo(-74, -30, -66 + Math.sin(t * 3) * 6, 0);
      c.lineTo(66 + Math.sin(t * 3 + 1) * 6, 0);
      c.quadraticCurveTo(74, -30, 26, -78);
      c.closePath();
      fs(c, '#3b2a6b', 4);
      strich(6, f, 26, -12, 66, 6, 82, -30, 92, -56, 84, -66);
      c.beginPath();
      c.moveTo(84, -92);
      c.lineTo(70, -64);
      c.lineTo(98, -64);
      c.closePath();
      fs(c, f, 4);
      for (const q of [-1, 1]) strich(9, d, q * 14, -14, q * 16, -6, q * 20, 0);
      c.beginPath();
      c.moveTo(-30, -14);
      c.bezierCurveTo(-46, -40, -52, -112, 0, -112);
      c.bezierCurveTo(52, -112, 46, -40, 30, -14);
      c.quadraticCurveTo(0, 0, -30, -14);
      c.closePath();
      fs(c, f, 5);
      for (const q of [-1, 1]) {
        c.beginPath();
        c.moveTo(q * 18, -104);
        c.quadraticCurveTo(q * 26, -146, q * 62, -150);
        c.quadraticCurveTo(q * 50, -122, q * 42, -86);
        c.closePath();
        fs(c, '#ffe3b8', 4);
      }
      strich(8, f, -34, -44, -60, -40, -64, -62 + heb);
      strich(8, f, 34, -44, 52, -28, 60, -46);
      strich(5, '#ffd23f', -66, -4 + heb, -66, -60 + heb, -66, -116 + heb);
      c.beginPath();
      c.moveTo(-84, -138 + heb);
      c.quadraticCurveTo(-86, -112 + heb, -66, -112 + heb);
      c.quadraticCurveTo(-46, -112 + heb, -48, -138 + heb);
      c.moveTo(-66, -112 + heb);
      c.lineTo(-66, -146 + heb);
      c.lineWidth = 9;
      c.strokeStyle = LI;
      c.stroke();
      c.lineWidth = 4.5;
      c.strokeStyle = '#ffd23f';
      c.stroke();
      el(c, -65, -62 + heb, 8);
      fs(c, f, 3.4);
      fy = -10;
    }
    c.translate(0, fy);
    const bl = b.blick;
    if (mu) {
      for (const s of [-1, 1]) {
        c.save();
        c.translate(s * 21, -60);
        c.rotate(t * 3 * s);
        c.beginPath();
        for (let a = 0; a < 14; a++) c.lineTo(Math.cos(a * 0.9) * a * 0.95, Math.sin(a * 0.9) * a * 0.95);
        c.lineWidth = 3.6;
        c.strokeStyle = '#fff';
        c.stroke();
        c.restore();
      }
      el(c, 0, -28, 12, 8 + Math.sin(t * 4) * 3);
      c.fillStyle = LI;
      c.fill();
      for (let i = 0; i < 3; i++) {
        const a = t * 3 + i * 2.1;
        c.fillStyle = '#ffd23f';
        c.font = '22px sans-serif';
        c.textAlign = 'center';
        c.fillText('★', Math.cos(a) * 56, -126 + Math.sin(a) * 12);
      }
      if (b.phase == 'benommen') {
        /* Pfeil: hier drauf! */
        const q = -172 - fy + Math.sin(t * 8) * 9;
        c.beginPath();
        c.moveTo(-13, q - 30);
        c.lineTo(13, q - 30);
        c.lineTo(13, q - 8);
        c.lineTo(28, q - 8);
        c.lineTo(0, q + 22);
        c.lineTo(-28, q - 8);
        c.lineTo(-13, q - 8);
        c.closePath();
        fs(c, '#ffe14d', 4.5);
      }
    } else if (b.treff > 0 || b.phase == 'getroffen') {
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 21 - 10, -70);
        c.lineTo(s * 21 + 10, -52);
        c.moveTo(s * 21 + 10, -70);
        c.lineTo(s * 21 - 10, -52);
        c.lineWidth = 5;
        c.strokeStyle = LI;
        c.stroke();
      }
      el(c, 0, -28, 16, 11);
      c.fillStyle = LI;
      c.fill();
    } else {
      if (w == 3 || w == 4) {
        /* Schnabel oder Möhrennase statt breitem Maul */
        bossaugen(c, w, bl * 6, -64, 13, bl, 18, t);
        c.beginPath();
        c.moveTo(bl * 4, -56);
        c.quadraticCurveTo(bl * 30, -56, bl * (w == 4 ? 48 : 40), w == 4 ? -48 : -36);
        c.quadraticCurveTo(bl * 20, -40, bl * 4, -42);
        c.closePath();
        fs(c, '#ff922b', 3.6);
        c.beginPath();
        c.moveTo(-14, -32);
        c.quadraticCurveTo(0, warnt ? -40 : -24, 14, -32);
        c.lineWidth = 4;
        c.strokeStyle = LI;
        c.stroke();
      } else {
        bossaugen(c, w, bl * 6, -60, 14, bl, 20, t);
        c.beginPath();
        if (w == 1) {
          /* Blubbermund mit zwei Zahnstummeln */
          el(c, bl * 6, -26, 17, warnt ? 15 : 9 + Math.sin(t * 4) * 2);
          fs(c, LI, 3);
          c.fillStyle = '#fff';
          c.fillRect(bl * 6 - 10, -35, 7, 7);
          c.fillRect(bl * 6 + 4, -35, 6, 6);
        } else if (w == 2) {
          /* Zickzackmaul */
          for (let i = 0; i < 7; i++) c.lineTo(bl * 6 - 27 + i * 9, -28 + (i % 2 ? 9 : 0));
          c.lineWidth = 5;
          c.strokeStyle = LI;
          c.stroke();
        } else {
          c.moveTo(bl * 6 - 28, -32);
          c.quadraticCurveTo(bl * 6, -12, bl * 6 + 28, -32);
          c.quadraticCurveTo(bl * 6, w == 5 ? -34 : -22, bl * 6 - 28, -32);
          fs(c, w == 5 ? '#ffe066' : LI, 3);
        }
        for (let i = -1; i < 2 && w == 6; i++) {
          c.beginPath();
          c.moveTo(bl * 6 + i * 13 - 5, -27 + Math.abs(i) * -1);
          c.lineTo(bl * 6 + i * 13, -18);
          c.lineTo(bl * 6 + i * 13 + 5, -27);
          c.closePath();
          c.fillStyle = '#fff';
          c.fill();
        }
      }
    }
    for (let i = 0; i < h && i < 4; i++) {
      c.save();
      c.translate([-36, 34, -14, 20][i], [-34, -78, -90, -18][i]);
      c.rotate(0.5 + i);
      c.fillStyle = '#ffd9b0';
      c.fillRect(-13, -5, 26, 10);
      c.lineWidth = 2;
      c.strokeStyle = LI;
      c.strokeRect(-13, -5, 26, 10);
      c.restore();
    }
    c.restore();
  }

  /* ---- Gegenstände ---- */
  function muenze(c, x, y, t) {
    const s = Math.cos(t * 4 + x * 0.01),
      b = Math.max(0.18, Math.abs(s));
    el(c, x, y, 13 * b, 13);
    fs(c, '#ffd23f', 2.6, '#8a5a00');
    if (b > 0.45) {
      el(c, x, y, 8.6 * b, 8.6);
      c.lineWidth = 1.8;
      c.strokeStyle = '#d99a00';
      c.stroke();
      c.save();
      c.translate(x, y);
      c.scale(b, 1);
      c.fillStyle = '#9a6500';
      c.font = '900 13px "Baloo 2",sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('1', 0, 1.5);
      c.restore();
      c.textBaseline = 'alphabetic';
    }
    el(c, x - 4 * b, y - 6, 2 * b, 2.6);
    c.fillStyle = '#fff';
    c.fill();
  }
  function sternPfad(c, x, y, r, w = 0, i = 0.48) {
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + w + (k * Math.PI) / 5,
        q = k % 2 ? r * i : r;
      c[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    c.closePath();
  }
  function stern(c, x, y, t, r = 21) {
    y += Math.sin(t * 3) * 4;
    c.save();
    c.globalAlpha = 0.4;
    c.fillStyle = '#fff6b0';
    for (let k = 0; k < 8; k++) {
      const a = t * 0.8 + (k * TAU) / 8;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a - 0.12) * 42, y + Math.sin(a - 0.12) * 42);
      c.lineTo(x + Math.cos(a + 0.12) * 42, y + Math.sin(a + 0.12) * 42);
      c.fill();
    }
    c.restore();
    sternPfad(c, x, y, r, Math.sin(t * 2) * 0.12, 0.52);
    fs(c, '#ffe14d', 3.4, '#8a5a00');
    sternPfad(c, x - 2, y - 2, r * 0.55, Math.sin(t * 2) * 0.12, 0.52);
    c.fillStyle = '#fffbd0';
    c.fill();
  }
  function gabe(c, g, x, y, t) {
    y += Math.sin(t * 4) * 3;
    el(c, x, y, 19);
    fs(c, { schild: '#4dabf7', magnet: '#ff6b6b', turbo: '#ffd43b' }[g], 3);
    el(c, x - 6, y - 8, 6, 4, -0.5);
    c.fillStyle = '#fff8';
    c.fill();
    if (g == 'schild') {
      c.beginPath();
      c.moveTo(x, y - 11);
      c.lineTo(x + 9, y - 7);
      c.quadraticCurveTo(x + 9, y + 7, x, y + 12);
      c.quadraticCurveTo(x - 9, y + 7, x - 9, y - 7);
      c.closePath();
      fs(c, '#fff', 2);
    }
    if (g == 'magnet') {
      c.beginPath();
      c.arc(x, y + 1, 7.5, Math.PI, 0);
      c.lineTo(x + 7.5, y + 9);
      c.moveTo(x - 7.5, y + 1);
      c.lineTo(x - 7.5, y + 9);
      c.lineWidth = 7;
      c.strokeStyle = '#fff';
      c.lineCap = 'butt';
      c.stroke();
    }
    if (g == 'turbo') {
      c.beginPath();
      c.moveTo(x + 4, y - 13);
      c.lineTo(x - 8, y + 2);
      c.lineTo(x - 1, y + 2);
      c.lineTo(x - 4, y + 13);
      c.lineTo(x + 9, y - 3);
      c.lineTo(x + 1, y - 3);
      c.closePath();
      fs(c, '#fff', 2);
    }
  }
  function feder(c, x, y, p) {
    const h = p > 0 ? 34 : 20;
    c.strokeStyle = '#adb5bd';
    c.lineWidth = 5;
    c.beginPath();
    for (let i = 0; i <= 4; i++) {
      c[i ? 'lineTo' : 'moveTo'](x + (i % 2 ? 14 : -14), y - 2 - (i * h) / 5);
    }
    c.strokeStyle = LI;
    c.lineWidth = 7;
    c.stroke();
    c.strokeStyle = '#dee2e6';
    c.lineWidth = 3.4;
    c.stroke();
    rr(c, x - 24, y - h - 7, 48, 11, 5);
    fs(c, '#ff4d6d', 3);
    c.fillStyle = '#ffb3c1';
    c.fillRect(x - 18, y - h - 5, 30, 3);
  }
  /* Tintensee unter der Floßfahrt */
  function see(c, x0, x1, y, h, w, t) {
    const [f1, f2] = { 2: ['#4636b8', '#8f7bff'], 4: ['#2b6fb0', '#a5e4ff'], 5: ['#d9400f', '#ffd43b'], 6: ['#1b2470', '#6f7dff'] }[w] || [
      '#2f2a8c',
      '#6d68e0',
    ];
    for (const [d, f, a] of [
      [0, f2, 1],
      [9, f1, 1],
    ]) {
      c.beginPath();
      c.moveTo(x0, y + 700);
      for (let x = x0; x < x1 + 24; x += 24) c.lineTo(Math.min(x, x1), y + d + Math.sin(x * 0.021 + t * 2 + d) * 5);
      c.lineTo(x1, y + 700);
      c.closePath();
      c.globalAlpha = a;
      c.fillStyle = f;
      c.fill();
    }
    c.fillStyle = f2;
    for (let i = 0; i < (x1 - x0) / 170; i++) {
      const X = x0 + 60 + i * 170,
        p = (t * 0.5 + rnd(i)) % 1;
      el(c, X, y + 70 - p * 48, 3 + p * 4);
      c.globalAlpha = 0.5 * (1 - p);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  /* Floß: in jeder Welt aus etwas anderem */
  function floss(c, o, x, y, w, t) {
    const s = Math.sin(t * 2.4) * 2;
    c.save();
    c.translate(x, y);
    if (w == 4) {
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(o.w, 0);
      c.lineTo(o.w - 16, 30);
      c.lineTo(o.w * 0.6, 40);
      c.lineTo(o.w * 0.3, 32);
      c.lineTo(14, 36);
      c.closePath();
      fs(c, '#dff6ff', 3.4);
      c.fillStyle = '#fff';
      c.fillRect(6, 2, o.w - 12, 7);
    } else if (w == 5) {
      rr(c, 0, 0, o.w, 30, 9);
      fs(c, '#6b2f2a', 3.4);
      c.strokeStyle = '#ff922b';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(20, 30);
      c.lineTo(40, 14);
      c.lineTo(70, 24);
      c.lineTo(110, 10);
      c.lineTo(150, 28);
      c.stroke();
    } else {
      /* drei zusammengebundene Buntstifte */
      ['#ffd43b', '#ff8787', '#69db7c'].forEach((f, i) => {
        c.beginPath();
        c.moveTo(0, i * 11);
        c.lineTo(o.w - 22, i * 11);
        c.lineTo(o.w, i * 11 + 5.5);
        c.lineTo(o.w - 22, i * 11 + 11);
        c.lineTo(0, i * 11 + 11);
        c.closePath();
        fs(c, f, 2.8);
      });
      c.fillStyle = '#8a5a34';
      for (const q of [26, o.w - 52]) c.fillRect(q, -2, 9, 37);
    }
    /* Fähnchen */
    c.beginPath();
    c.moveTo(12, 0);
    c.lineTo(12, -52);
    c.lineWidth = 4;
    c.strokeStyle = LI;
    c.stroke();
    c.beginPath();
    c.moveTo(12, -52);
    c.quadraticCurveTo(30, -56 + s * 2, 44, -44 + s);
    c.quadraticCurveTo(28, -40 + s, 12, -34);
    c.closePath();
    fs(c, '#ff4d6d', 3);
    c.restore();
  }
  /* Hindernis beim Raketenritt: zwei dicke Stifte mit Lücke */
  /* Zahl in einer Blase: im Zahlentor und über dem Wasser */
  function zahlkugel(c, x, y, h, f, art = 0) {
    const r = 46;
    c.globalAlpha = art == 2 ? 0.35 : 1;
    el(c, x, y, r + 5);
    c.fillStyle = '#ffffff55';
    c.fill();
    el(c, x, y, r);
    fs(c, art == 1 ? '#b2f2bb' : art == 3 ? '#ffc9c9' : '#fffdf7', 6, f);
    el(c, x, y, r + 3.5);
    fs(c, null, 2.6);
    c.fillStyle = LI;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `800 ${h.length > 5 ? 23 : h.length > 3 ? 29 : 36}px "Baloo 2",sans-serif`;
    c.fillText(h, x, y + 2);
    c.textBaseline = 'alphabetic';
    c.globalAlpha = 1;
  }
  function tor(c, o, x, y0, t, TOR) {
    pfeiler(c, o, x, y0, t, TOR[0][0], TOR[1][1]);
    /* Radiergummi in der Mitte trennt die beiden Öffnungen */
    const y = TOR[0][1] - y0,
      h = TOR[1][0] - TOR[0][1];
    rr(c, x - 34, y, 68, h, 12);
    fs(c, '#ff8fa3', 4);
    c.fillStyle = '#4c6ef5';
    c.fillRect(x + 8, y + 2, 14, h - 4);
    c.fillStyle = '#ffffff66';
    c.fillRect(x - 26, y + 6, 32, 6);
  }
  function pfeiler(c, o, x, y0, t, oben = o.m - o.l / 2, unten = o.m + o.l / 2) {
    const f = [
        ['#ff6b6b', '#c92a2a'],
        ['#4dabf7', '#1864ab'],
        ['#ffd43b', '#e08e00'],
        ['#69db7c', '#2b8a3e'],
        ['#da77f2', '#862e9c'],
      ][o.i % 5],
      stift = (s, y, l) => {
        c.save();
        c.translate(x, y);
        c.scale(1, s);
        c.beginPath();
        c.rect(-27, 34, 54, l);
        fs(c, f[0], 4);
        c.fillStyle = f[1];
        c.fillRect(11, 36, 14, l);
        c.fillStyle = '#ffffff66';
        c.fillRect(-20, 36, 8, l);
        c.beginPath();
        c.moveTo(-27, 36);
        c.lineTo(-8, 7);
        c.quadraticCurveTo(0, 0, 8, 7);
        c.lineTo(27, 36);
        c.closePath();
        fs(c, '#ffe3b8', 4);
        c.beginPath();
        c.moveTo(-10, 10);
        c.quadraticCurveTo(0, -4, 10, 10);
        c.lineTo(6, 16);
        c.lineTo(-6, 16);
        c.closePath();
        c.fillStyle = f[1];
        c.fill();
        c.restore();
      };
    stift(1, unten - y0, 900);
    stift(-1, oben - y0, 900);
  }
  /* Gefahr der Welt */
  function falle(c, o, x, y, t, y0, b) {
    const w = o.phase == 'warn' ? Math.sin(o.t * 55) * 3 : 0;
    if (o.typ == 'kristall') {
      if (o.phase == 'weg') {
        c.globalAlpha = Math.max(0, 1 - o.t * 1.5);
        for (let i = 0; i < 5; i++) {
          c.fillStyle = i % 2 ? '#9ff3ff' : '#c77dff';
          c.fillRect(x - 34 + i * 15, y - 10 - o.t * 40 * (1 + rnd(i)), 9, 9);
        }
        c.globalAlpha = Math.min(1, Math.max(0, o.t - 1.8) * 1.4);
        y = o.y0 - y0;
      }
      c.save();
      c.translate(x + w, y);
      if (o.phase != 'fall') {
        c.beginPath();
        c.rect(-3, -700, 6, 640);
        c.fillStyle = '#2a1d3f88';
        c.fill();
      }
      c.beginPath();
      c.moveTo(-20, -62);
      c.lineTo(20, -62);
      c.lineTo(13, -20);
      c.lineTo(0, 6);
      c.lineTo(-13, -20);
      c.closePath();
      fs(c, '#7ef0ff', 4);
      c.beginPath();
      c.moveTo(-20, -62);
      c.lineTo(0, -62);
      c.lineTo(0, 6);
      c.lineTo(-13, -20);
      c.closePath();
      c.fillStyle = '#ffffff88';
      c.fill();
      c.restore();
      c.globalAlpha = 1;
      if (o.phase == 'warn' || o.phase == 'fall') {
        el(c, x, b, 30, 6);
        c.fillStyle = '#0008';
        c.fill();
      }
    } else if (o.typ == 'boe') {
      /* Pusteblume im Topf zeigt, wann der Wind kommt */
      const q = o.an ? o.ri * 0.7 : Math.sin(t * 2) * 0.08;
      rr(c, x - 13, b - 20, 26, 20, 5);
      fs(c, '#ff8fab', 3);
      c.save();
      c.translate(x, b - 20);
      c.rotate(q);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -44);
      c.lineWidth = 4;
      c.strokeStyle = '#2b8a3e';
      c.stroke();
      for (let i = 0; i < 9; i++) {
        el(c, Math.cos(i * 0.7) * 13, -54 + Math.sin(i * 0.7) * 13, 5);
        fs(c, '#fff', 1.6, '#8f84a8');
      }
      c.restore();
      if (o.an)
        for (let i = 0; i < 7; i++) {
          const p = (t * 1.5 + i * 0.29) % 1,
            X = x - o.ri * 200 + o.ri * p * 420,
            Y = b - 26 - ((i * 47) % 200);
          c.globalAlpha = Math.sin(p * Math.PI) * 0.9;
          c.beginPath();
          c.moveTo(X, Y);
          c.quadraticCurveTo(X - o.ri * 30, Y - 8, X - o.ri * 62, Y + 2);
          c.lineWidth = 4;
          c.lineCap = 'round';
          c.strokeStyle = '#fff';
          c.stroke();
        }
      c.globalAlpha = 1;
    } else if (o.typ == 'schnee') {
      /* Schneeball-Kanone, holt kurz vor dem Schuss Luft */
      const q = Math.max(0, Math.min(1, (o.t - 2.1) / 0.6));
      c.save();
      c.translate(x, b);
      c.scale(1 + q * 0.12, 1 - q * 0.1);
      rr(c, -26, -18, 52, 18, 6);
      fs(c, '#5c7cfa', 3.4);
      rr(c, -20, -62, 40, 48, 14);
      fs(c, '#91a7ff', 3.4);
      el(c, 0, -62, 22, 9);
      fs(c, '#2a1d3f', 3.4);
      if (q > 0) {
        el(c, 0, -64 - q * 5, 15 * q);
        fs(c, '#fff', 2.6);
      }
      augen(c, 0, -38, 5, 0, 1, 8);
      c.restore();
    } else if (o.typ == 'geysir') {
      el(c, x, b, 36, 8);
      fs(c, '#ff922b', 3.4);
      el(c, x, b, 22, 4);
      c.fillStyle = '#ffe066';
      c.fill();
      if (Math.floor(t * 3 + x) % 2) {
        el(c, x + 8, b - 8, 4);
        c.fillStyle = '#ffd43b';
        c.fill();
      }
    } else if (o.typ == 'stempel') {
      const wa = o.warn ? Math.sin(t * 60) * 3 : 0;
      el(c, x, b, 42, 6);
      c.fillStyle = o.warn ? '#ff4d5ecc' : '#0004';
      c.fill();
      c.fillStyle = '#495057';
      c.fillRect(x - 6 + wa, -200, 12, y + 110);
      rr(c, x - 17 + wa, y - 100, 34, 64, 12);
      fs(c, '#b5793f', 4);
      rr(c, x - 46 + wa, y - 42, 92, 30, 7);
      fs(c, '#d6995a', 4);
      rr(c, x - 42 + wa, y - 14, 84, 13, 4);
      fs(c, '#ff4d5e', 3.4);
    }
  }
  function faehre(c, o, x, y, t) {
    /* Papierflieger/Radiergummi */ rr(c, x, y, o.w, o.h + 4, 8);
    fs(c, '#ff8fab', 3.2);
    c.save();
    c.beginPath();
    c.rect(x + o.w * 0.62, y, o.w, o.h + 6);
    c.clip();
    rr(c, x, y, o.w, o.h + 4, 8);
    fs(c, '#4dabf7', 3.2);
    c.restore();
    c.fillStyle = '#fff7';
    c.fillRect(x + 8, y + 4, o.w - 16, 4);
    for (const s of [0.22, 0.78]) {
      const g = 10 + Math.sin(t * 20 + s * 9) * 4;
      c.beginPath();
      c.moveTo(x + o.w * s - 6, y + o.h + 6);
      c.lineTo(x + o.w * s, y + o.h + 10 + g);
      c.lineTo(x + o.w * s + 6, y + o.h + 6);
      c.fillStyle = '#ffd43b';
      c.fill();
    }
  }
  function wind(c, o, x, y, t) {
    c.save();
    c.globalAlpha = 0.2;
    c.fillStyle = '#fff';
    c.fillRect(x, y, o.w, o.h);
    c.globalAlpha = 0.75;
    c.strokeStyle = '#fff';
    c.lineWidth = 3;
    c.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const p = (t * 1.6 + i * 0.5 + o.x * 0.013) % 1;
      c.beginPath();
      const X = x + 14 + i * 20,
        Y = y + o.h * (1 - p);
      c.moveTo(X, Y);
      c.quadraticCurveTo(X + 7, Y - 9, X, Y - 18);
      c.stroke();
    }
    c.restore();
  }
  function tropfen(c, d, x, y) {
    c.save();
    c.translate(x, y);
    if (d.ball) {
      c.rotate(d.x * 0.05);
      el(c, 0, 0, 19);
      fs(c, '#f4fcff', 3.4);
      el(c, -6, -6, 5, 3);
      c.fillStyle = '#a5d8ff';
      c.fill();
      el(c, 7, 5, 3);
      c.fill();
      c.restore();
      return;
    }
    if (d.welle) {
      c.scale(d.vx < 0 ? -1 : 1, 1);
      c.beginPath();
      c.moveTo(-22, 12);
      c.quadraticCurveTo(-14, -22, 14, -18);
      c.quadraticCurveTo(4, -10, 20, 12);
      c.closePath();
      fs(c, '#3b3fb5', 3);
    } else {
      c.rotate(Math.atan2(d.vy, d.vx) - Math.PI / 2);
      c.beginPath();
      c.moveTo(0, -18);
      c.quadraticCurveTo(12, 0, 8, 7);
      c.quadraticCurveTo(0, 15, -8, 7);
      c.quadraticCurveTo(-12, 0, 0, -18);
      fs(c, '#3b3fb5', 2.8);
      el(c, -3, 4, 2.4, 3.4);
      c.fillStyle = '#fff9';
      c.fill();
    }
    c.restore();
  }
  function tintenwand(c, x, h, t, p, dunkel) {
    /* p: 0 zu … 1 weg */ c.save();
    c.globalAlpha = 1 - p;
    const b = 48;
    c.beginPath();
    c.moveTo(x - 8, -80);
    for (let y = -80; y <= h; y += 24) c.lineTo(x - 4 + Math.sin(y * 0.05 + t * 3) * 7 - p * 40, y);
    for (let y = h; y >= -80; y -= 24) c.lineTo(x + b + 4 + Math.sin(y * 0.06 - t * 2.6) * 7 + p * 40, y);
    c.closePath();
    if (dunkel) fs(c, null, 10, '#ffffff88');
    fs(c, dunkel ? '#5b54e6' : '#2f2a8c', 4);
    c.fillStyle = dunkel ? '#8a84ff' : '#4e49c9';
    for (let i = 0; i < 7; i++)
      if (true) {
        const y = ((i * 110 + t * 50) % (h + 60)) - 30;
        el(c, x + 14 + rnd(i) * 20, y, 6, 14);
        c.fill();
      }
    const gy = h - 150;
    el(c, x + 24, gy, 30, 28);
    fs(c, '#2f2a8c', 4);
    augen(c, x + 20, gy - 4, 9, -1, 1, 12);
    c.beginPath();
    c.moveTo(x + 8, gy + 14);
    c.quadraticCurveTo(x + 20, gy + 7, x + 32, gy + 14);
    c.lineWidth = 3;
    c.strokeStyle = '#fff';
    c.stroke();
    c.restore();
  }
  const AF = ['#ff6b6b', '#ffb02e', '#4dabf7'];
  function antwort(c, W, s, i, n, camx, camy, t) {
    const x = F.feld(W, s, i, n) - camx,
      y = F.BODEN * K - camy,
      weg = s.fehlt.includes(i),
      f = AF[i % 3];
    c.save();
    if (weg) c.globalAlpha = 0.28;
    if (s.a == 'block') {
      const by = F.BLOCKU - camy - 68 + Math.sin(t * 2.4 + i) * 2.5;
      c.fillStyle = '#2a1d3f22';
      el(c, x, y + 4, 52, 6);
      c.fill();
      rr(c, x - 70, by, 140, 68, 14);
      fs(c, f, 4);
      rr(c, x - 63, by + 6, 126, 54, 10);
      c.fillStyle = '#fffdf7';
      c.fill();
      for (const s2 of [-1, 1]) {
        el(c, x + s2 * 52, by - 1, 5);
        fs(c, '#dee2e6', 2);
      }
    }
    if (s.a == 'tuer') {
      rr(c, x - 46, y - 118, 92, 118, [40, 40, 4, 4]);
      fs(c, f, 4.5);
      rr(c, x - 34, y - 104, 68, 104, [30, 30, 2, 2]);
      fs(c, s.nah == i ? '#fff3bf' : '#3a2d52', 3);
      if (s.nah == i) {
        c.fillStyle = '#ffe066';
        sternPfad(c, x, y - 52, 16, t);
        c.fill();
      } else {
        el(c, x + 20, y - 46, 5);
        fs(c, '#ffd23f', 2);
      }
      rr(c, x - 70, y - 196, 140, 62, 12);
      fs(c, '#fffdf7', 4, f);
      if (!s.antw) {
        c.fillStyle = '#c9c2d6';
        c.font = '800 34px "Baloo 2",sans-serif';
        c.textAlign = 'center';
        c.fillText('?', x, y - 153);
      }
      c.fillStyle = LI;
      c.fillRect(x - 2, y - 134, 4, 16);
    }
    if (s.a == 'kanone') {
      const a = s.fehlt.includes(i) ? 0 : Math.sin(t * 3 + i) * 0.02;
      c.save();
      c.translate(x, y);
      c.rotate(a);
      c.beginPath();
      c.moveTo(-34, -20);
      c.lineTo(-42, -92);
      c.lineTo(42, -92);
      c.lineTo(34, -20);
      c.closePath();
      fs(c, '#495057', 4.5);
      c.fillStyle = '#ffffff2a';
      c.fillRect(-30, -84, 12, 60);
      rr(c, -49, -102, 98, 18, 8);
      fs(c, f, 4);
      el(c, 0, -93, 34, 5);
      c.fillStyle = '#16121f';
      c.fill();
      c.restore();
      for (const s2 of [-1, 1]) {
        el(c, x + s2 * 28, y - 12, 15);
        fs(c, '#a9611f', 4);
        el(c, x + s2 * 28, y - 12, 5);
        fs(c, '#ffd23f', 2);
      }
      /* Schild hängt über der Mündung, damit Fibo es nie verdeckt */
      c.lineWidth = 6;
      c.strokeStyle = LI;
      c.beginPath();
      c.moveTo(x - 56, y - 95);
      c.lineTo(x - 56, y - 170);
      c.moveTo(x + 56, y - 95);
      c.lineTo(x + 56, y - 170);
      c.stroke();
      rr(c, x - 66, y - 214, 132, 52, 10);
      fs(c, '#fffdf7', 3.6, f);
    }
    c.restore();
  }
  /* Zahlenstrahl auf dem Boden: großes Lineal mit 11 Strichen */
  function strahl(c, W, s, X, Y, t, fmt) {
    const x0 = s.mx - X,
      y = F.BODEN * K - Y,
      b = 5 * F.STRICH + 34;
    c.save();
    rr(c, x0 - b, y - 2, b * 2, 46, 8);
    fs(c, '#ffd95e', 4);
    c.fillStyle = '#fff6';
    c.fillRect(x0 - b + 4, y + 2, b * 2 - 8, 6);
    c.strokeStyle = '#5a3d05';
    c.textAlign = 'center';
    c.fillStyle = LI;
    for (let i = 0; i < 11; i++) {
      const x = x0 + (i - 5) * F.STRICH,
        g = i % 5 == 0;
      c.lineWidth = g ? 4 : 2.6;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x, y + (g ? 19 : 12));
      c.stroke();
      if (g) {
        c.font = '800 21px "Baloo 2",sans-serif';
        c.fillText(s.skala ? fmt(s.skala.lo + i * s.skala.s) : '?', x, y + 39);
      }
    }
    if (s.nah >= 0 && !s.offen) {
      const x = x0 + (s.nah - 5) * F.STRICH,
        q = y - 74 + Math.sin(t * 7) * 4;
      c.beginPath();
      c.moveTo(x - 11, q - 14);
      c.lineTo(x + 11, q - 14);
      c.lineTo(x, q + 3);
      c.closePath();
      fs(c, '#ff7a1a', 3.4);
    }
    for (const i of s.fehlt || []) {
      const x = x0 + (i - 5) * F.STRICH;
      c.strokeStyle = '#e8334a';
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(x - 7, y + 3);
      c.lineTo(x + 7, y + 17);
      c.moveTo(x + 7, y + 3);
      c.lineTo(x - 7, y + 17);
      c.stroke();
    }
    if (s.offen) {
      const x = x0 + ((s.skala ? s.skala.i : 5) - 5) * F.STRICH;
      sternPfad(c, x, y - 20, 16, t);
      fs(c, '#51cf66', 3);
    }
    c.restore();
  }
  /* Zahlenpumpe: drei Tasten in der Luft, Anzeige darüber */
  function pumpe(c, W, s, X, Y, t) {
    const by = F.BLOCKU - Y - 68;
    c.save();
    for (let i = 0; i < 4; i++) {
      const x = F.feld(W, s, i, 4) - X,
        h = s.stups == i && s.stupsT > 0 ? -14 : 0;
      rr(c, x - 62, by + h, 124, 68, 16);
      fs(c, ['#4dabf7', '#51cf66', '#ffb02e', '#ff7b9c'][i], 4);
      c.fillStyle = '#ffffff55';
      rr(c, x - 52, by + h + 6, 104, 12, 6);
      c.fill();
      c.fillStyle = '#fff';
      c.strokeStyle = LI;
      c.lineWidth = 7;
      c.lineJoin = 'round';
      c.font = '800 38px "Baloo 2",sans-serif';
      c.textAlign = 'center';
      const l = ['−1', '+1', '+5', '+10'][i];
      c.strokeText(l, x, by + h + 47);
      c.fillText(l, x, by + h + 47);
    }
    c.restore();
  }
  function anzeige(c, s, X, Y) {
    const x = s.mx - X,
      y = F.BODEN * K - Y;
    c.save();
    rr(c, x - 58, y + 8, 116, 50, 12);
    fs(c, '#16121f', 4);
    c.fillStyle = s.offen ? '#8dffb0' : '#ffe066';
    c.font = '800 38px "Baloo 2",sans-serif';
    c.textAlign = 'center';
    c.fillText(String(s.wert || 0), x, y + 46);
    c.restore();
  }
  /* Jagd: Seifenblasen mit Karten */
  function karten(c, W, s, X, Y, t) {
    s.karten.forEach((k, i) => {
      if (k.weg) return;
      const [x, y] = F.karteOrt(s, i, W.t);
      c.save();
      c.globalAlpha = k.zu > 0 ? 0.4 : 1;
      el(c, x - X, y - Y, 78, 37);
      fs(c, k.zu > 0 ? '#ffc9c9' : '#ffffff', 4, k.zu > 0 ? '#c92a2a' : '#1c7ed6');
      el(c, x - X - 48, y - Y - 18, 10, 5, -0.6);
      c.fillStyle = '#74c0fc';
      c.fill();
      c.restore();
    });
  }
  /* Fehlerteufelchen */
  function teufel(c, x, y, t, q = 1, lacht = 1) {
    c.save();
    c.translate(x, y + Math.sin(t * 3) * 5);
    c.scale(q, q);
    const fl = Math.sin(t * 18);
    for (const s2 of [-1, 1]) {
      c.save();
      c.translate(s2 * 16, -24);
      c.rotate(s2 * (fl * 0.4 - 0.2));
      c.beginPath();
      c.moveTo(0, 6);
      c.quadraticCurveTo(s2 * 14, -20, s2 * 30, -10);
      c.quadraticCurveTo(s2 * 24, -2, s2 * 22, 6);
      c.quadraticCurveTo(s2 * 12, 2, 0, 10);
      c.closePath();
      fs(c, '#7d0c1f', 2.6);
      c.restore();
    }
    c.beginPath();
    c.moveTo(8, -6);
    c.quadraticCurveTo(30, 8, 34, -10);
    c.lineWidth = 6;
    c.strokeStyle = LI;
    c.stroke();
    c.lineWidth = 2.6;
    c.strokeStyle = '#d6203a';
    c.stroke();
    c.beginPath();
    c.moveTo(34, -22);
    c.lineTo(27, -9);
    c.lineTo(41, -9);
    c.closePath();
    fs(c, '#d6203a', 2.4);
    c.beginPath();
    c.moveTo(-19, -2);
    c.bezierCurveTo(-26, -18, -18, -42, 0, -42);
    c.bezierCurveTo(18, -42, 26, -18, 19, -2);
    c.quadraticCurveTo(10, -8, 4, 0);
    c.quadraticCurveTo(-5, -8, -10, 0);
    c.quadraticCurveTo(-15, -5, -19, -2);
    c.closePath();
    fs(c, '#e8334a', 3);
    for (const s2 of [-1, 1]) {
      c.beginPath();
      c.moveTo(s2 * 8, -38);
      c.quadraticCurveTo(s2 * 11, -52, s2 * 21, -52);
      c.quadraticCurveTo(s2 * 18, -42, s2 * 16, -31);
      c.closePath();
      fs(c, '#ffe3b8', 2.6);
    }
    augen(c, -1, -24, 6.4, -1, 1, 8.5);
    c.beginPath();
    if (lacht) {
      c.moveTo(-10, -13);
      c.quadraticCurveTo(-1, -2 - Math.abs(fl) * 2, 9, -13);
      c.closePath();
      fs(c, '#5b0a1a', 2);
      c.fillStyle = '#fff';
      c.fillRect(-6, -12.5, 4, 3.5);
      c.fillRect(2, -12.5, 4, 3.5);
    } else {
      c.moveTo(-8, -8);
      c.quadraticCurveTo(-1, -15, 8, -8);
      c.lineWidth = 2.8;
      c.strokeStyle = LI;
      c.stroke();
    }
    c.restore();
  }
  /* Begleiter */
  function begleiter(c, a, x, y, t) {
    c.save();
    c.translate(x, y + Math.sin(t * 4) * 4);
    if (a == 'kleckschen') {
      c.beginPath();
      c.moveTo(-12, 8);
      c.bezierCurveTo(-17, -6, -10, -17, 0, -17);
      c.quadraticCurveTo(3, -24, 7, -21);
      c.bezierCurveTo(13, -14, 17, -4, 12, 8);
      c.quadraticCurveTo(6, 4, 0, 8);
      c.quadraticCurveTo(-6, 4, -12, 8);
      c.closePath();
      fs(c, '#63e6be', 2.6);
      augen(c, 2, -5, 4, 1, 0, 5.5);
    }
    if (a == 'flieger') {
      c.rotate(-0.15 + Math.sin(t * 3) * 0.12);
      c.beginPath();
      c.moveTo(-18, -6);
      c.lineTo(20, -10);
      c.lineTo(-4, 8);
      c.closePath();
      fs(c, '#fff', 2.6);
      c.beginPath();
      c.moveTo(-4, 8);
      c.lineTo(20, -10);
      c.lineTo(-2, 16);
      c.closePath();
      fs(c, '#a5d8ff', 2.4);
    }
    if (a == 'pingu') {
      el(c, 0, -5, 13, 16);
      fs(c, '#3b4a6b', 2.6);
      el(c, 2, -2, 8, 11);
      c.fillStyle = '#fff';
      c.fill();
      augen(c, 2, -12, 3.6, 1, 0, 4.5);
      c.beginPath();
      c.moveTo(3, -8);
      c.lineTo(13, -5);
      c.lineTo(3, -3);
      c.closePath();
      fs(c, '#ffa94d', 2);
      const f = Math.sin(t * 9) * 0.5;
      el(c, -12, -4, 3.6, 9, 0.5 + f);
      fs(c, '#3b4a6b', 2);
      for (const q of [-5, 5]) {
        el(c, q, 11, 5, 2.6);
        fs(c, '#ffa94d', 2);
      }
    }
    if (a == 'funke') {
      const f = Math.sin(t * 11) * 3;
      c.beginPath();
      c.moveTo(-13, 4);
      c.quadraticCurveTo(-16, -12, -6, -15);
      c.quadraticCurveTo(-4, -22, 1, -28 - f);
      c.quadraticCurveTo(6, -18, 8, -14);
      c.quadraticCurveTo(16, -10, 13, 4);
      c.quadraticCurveTo(0, 16, -13, 4);
      c.closePath();
      fs(c, '#ff7a1a', 2.6);
      el(c, 0, 0, 8, 7);
      c.fillStyle = '#ffe066';
      c.fill();
      augen(c, 1, -5, 3.8, 1, 0, 5);
    }
    if (a == 'teufelchen') {
      for (const q of [-1, 1]) {
        c.beginPath();
        c.moveTo(q * 5, -16);
        c.quadraticCurveTo(q * 7, -26, q * 15, -25);
        c.quadraticCurveTo(q * 13, -18, q * 11, -12);
        c.closePath();
        fs(c, '#ffe3b8', 2.2);
        el(c, q * 16, -4 + Math.sin(t * 14) * 3, 7, 4, q * -0.6);
        fs(c, '#9775fa', 2);
      }
      el(c, 0, -5, 13);
      fs(c, '#7048e8', 2.6);
      augen(c, 1, -7, 4, 1, 0, 5);
      c.beginPath();
      c.arc(1, -1, 5, 0.3, 2.8);
      c.lineWidth = 2.2;
      c.strokeStyle = LI;
      c.stroke();
    }
    if (a == 'birne') {
      el(c, 0, -6, 13, 13);
      fs(c, '#ffe066', 2.6);
      rr(c, -6, 6, 12, 8, 2);
      fs(c, '#adb5bd', 2.4);
      augen(c, 1, -7, 3.6, 1, 0, 5);
      c.globalAlpha = 0.3 + 0.15 * Math.sin(t * 5);
      el(c, 0, -6, 22);
      c.fillStyle = '#fff3bf';
      c.fill();
    }
    c.restore();
  }
  /* bewegte Kleinigkeiten im Vordergrund, je Welt andere */
  function vorne(c, w, b, h, camx, t) {
    const n = w == 1 ? 10 : w == 2 ? 14 : 26;
    for (let i = 0; i < n; i++) {
      const v = rnd(i + 3),
        sx = camx * (0.6 + v * 0.5);
      let x,
        y,
        g = 2 + v * 3;
      if (w == 4) {
        y = (t * (40 + v * 50) + rnd(i) * h) % h;
        x = rnd(i * 7) * b + Math.sin(t + i) * 20 - sx;
      } else if (w == 5) {
        y = h - ((t * (40 + v * 70) + rnd(i) * h) % h);
        x = rnd(i * 7) * b + Math.sin(t * 2 + i) * 16 - sx;
      } else if (w == 6) {
        y = (t * (150 + v * 90) + rnd(i) * h) % h;
        x = rnd(i * 7) * b - sx;
      } else if (w == 3) {
        y = rnd(i) * h * 0.8 + Math.sin(t + i) * 18;
        x = rnd(i * 7) * b + t * (30 + v * 60) - sx;
      } else {
        y = rnd(i) * h * 0.75 + Math.sin(t * 0.8 + i * 2) * 24;
        x = rnd(i * 7) * b + t * 14 - sx;
      }
      x = ((x % b) + b) % b;
      c.globalAlpha = 0.35 + 0.45 * v;
      if (w == 1) {
        el(c, x, y, g, g * 0.6, t + i);
        c.fillStyle = i % 3 ? '#fff' : '#ffd1e3';
        c.fill();
      } else if (w == 2) {
        sternPfad(c, x, y, g * (1 + Math.sin(t * 4 + i) * 0.5), 0, 0.25);
        c.fillStyle = '#b8f4ff';
        c.fill();
      } else if (w == 3) {
        c.save();
        c.translate(x, y);
        c.rotate(t + i);
        c.fillStyle = '#fff';
        c.fillRect(-g, -g * 0.7, g * 2, g * 1.4);
        c.restore();
      } else if (w == 6) {
        c.fillStyle = '#8b9bff';
        c.fillRect(x, y, 2, g * 3.4);
      } else {
        el(c, x, y, g);
        c.fillStyle = w == 4 ? '#fff' : i % 2 ? '#ffb35c' : '#ff6b35';
        c.fill();
      }
    }
    c.globalAlpha = 1;
  }
  function dunkelheit(c, x, y, b, h, t, hell = 1) {
    const g = c.createRadialGradient(x, y, 95 * hell, x, y, 290 * hell + Math.sin(t * 6) * 6);
    g.addColorStop(0, '#08051800');
    g.addColorStop(0.7, '#080518b8');
    g.addColorStop(1, '#080518e0');
    c.fillStyle = g;
    c.fillRect(0, 0, b, h);
  }
  function welle(c, x, h, t) {
    c.save();
    c.beginPath();
    c.moveTo(-60, -20);
    for (let y = -20; y <= h + 20; y += 18) c.lineTo(x + Math.sin(y * 0.045 + t * 5) * 16 + Math.sin(y * 0.02 - t * 3) * 10, y);
    c.lineTo(-60, h + 20);
    c.closePath();
    fs(c, '#2f2a8c', 0);
    c.lineWidth = 9;
    c.strokeStyle = '#ffffffb0';
    c.stroke();
    c.lineWidth = 5;
    c.strokeStyle = LI;
    c.stroke();
    if (x > 20) {
      c.fillStyle = '#5c56dd';
      for (let i = 0; i < 9; i++) {
        el(c, x - 40 - rnd(i) * 90, (i * 83 + t * 80) % (h + 40), 10 + rnd(i) * 9);
        c.fill();
      }
      augen(c, x - 46, h * 0.4, 19, 1, 1, 25);
      c.beginPath();
      c.moveTo(x - 84, h * 0.4 + 34);
      c.quadraticCurveTo(x - 46, h * 0.4 + 78, x - 8, h * 0.4 + 34);
      c.closePath();
      fs(c, LI, 3);
      c.fillStyle = '#fff';
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.moveTo(x - 76 + i * 17, h * 0.4 + 36);
        c.lineTo(x - 68 + i * 17, h * 0.4 + 50);
        c.lineTo(x - 60 + i * 17, h * 0.4 + 36);
        c.fill();
      }
    }
    c.restore();
  }
  /* Mauseloch zum Geheimraum: ein abgelöstes Papiereck, aus dem es ab und zu blinkt */
  function loch(c, x, y, t, nah, raus) {
    c.save();
    c.translate(x, y);
    c.scale(1.55, 1.55);
    if (!raus) {
      /* leiser Schimmer verrät, dass hier etwas ist */
      el(c, 0, -18, 34 + Math.sin(t * 2.5) * 4, 28);
      c.fillStyle = '#ffe14d33';
      c.fill();
    }
    c.beginPath();
    c.moveTo(-24, 1);
    c.bezierCurveTo(-26, -44, 26, -44, 24, 1);
    c.closePath();
    fs(c, raus ? '#ffe9a8' : '#2a2140', 4);
    if (!raus) {
      c.beginPath();
      c.moveTo(24, 1);
      c.bezierCurveTo(26, -44, -4, -38, -12, -30);
      c.quadraticCurveTo(14, -26, 24, 1);
      c.closePath();
      fs(c, '#fff8e1', 3);
      const z = (t * 0.7) % 3;
      if (z < 0.5) augen(c, -6, -12, 4, 1, 1, 6);
    } else {
      c.fillStyle = LI;
      c.font = '800 20px "Baloo 2",sans-serif';
      c.textAlign = 'center';
      c.fillText('↑', 0, -8);
    }
    if (nah) {
      c.fillStyle = '#ffe14d';
      sternPfad(c, 22, -46 + Math.sin(t * 6) * 3, 9, t * 2);
      c.fill();
    }
    c.restore();
  }
  function geysir(c, g, x, y) {
    if (g.t < 0.9) {
      c.globalAlpha = 0.5 + 0.5 * Math.sin(g.t * 30);
      el(c, x, y, 34, 8);
      c.fillStyle = '#ffd43b';
      c.fill();
      c.globalAlpha = 1;
      for (let i = 0; i < 3; i++) {
        el(c, x - 16 + i * 16, y - 4 - Math.abs(Math.sin(g.t * 14 + i)) * 14, 5);
        fs(c, '#ff922b', 2);
      }
    } else {
      const p = Math.min(1, (g.t - 0.9) * 6) * Math.min(1, (1.7 - g.t) * 4);
      rr(c, x - 28, y - 240 * p, 56, 240 * p + 4, 26);
      fs(c, '#ff6b35', 4);
      rr(c, x - 13, y - 215 * p, 26, 215 * p, 13);
      c.fillStyle = '#ffe066';
      c.fill();
    }
  }
  function tresor(c, x, y, t, auf, nah) {
    c.save();
    c.translate(x, y);
    rr(c, -62, -112, 124, 112, 14);
    fs(c, '#7c8ba1', 5);
    rr(c, -50, -100, 100, 88, 8);
    fs(c, auf ? '#2a2140' : '#a9b8cc', 4);
    if (auf) {
      for (let i = 0; i < 9; i++) muenze(c, -30 + (i % 5) * 15, -24 - ((i / 5) | 0) * 14, t + i);
    } else {
      c.save();
      c.translate(14, -56);
      c.rotate(t * 0.6);
      el(c, 0, 0, 21);
      fs(c, '#e9eef5', 4);
      for (let i = 0; i < 4; i++) {
        c.rotate(TAU / 4);
        c.fillStyle = LI;
        c.fillRect(-3, -29, 6, 16);
      }
      el(c, 0, 0, 6);
      c.fillStyle = '#ff6b6b';
      c.fill();
      c.restore();
      rr(c, -42, -78, 26, 44, 5);
      fs(c, '#16121f', 2.4);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = nah ? '#8dffb0' : '#5b7';
        c.fillRect(-38 + (i % 2) * 11, -73 + (i >> 1) * 13, 7, 8);
      }
    }
    for (const s of [-1, 1]) {
      rr(c, s * 44 - 9, -4, 18, 8, 3);
      fs(c, '#495057', 3);
    }
    c.restore();
  }
  function fahne(c, x, y, an, t) {
    c.strokeStyle = LI;
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x, y - 104);
    c.stroke();
    c.strokeStyle = '#ffe3b8';
    c.lineWidth = 3;
    c.stroke();
    const w = Math.sin(t * 6) * 4;
    c.beginPath();
    c.moveTo(x + 2, y - 102);
    c.quadraticCurveTo(x + 22, y - 108 + w, x + 46, y - 98 + w);
    c.lineTo(x + 46, y - 68 + w);
    c.quadraticCurveTo(x + 22, y - 78 + w, x + 2, y - 70);
    c.closePath();
    fs(c, an ? '#40c057' : '#ced4da', 3);
    c.fillStyle = '#fff';
    c.font = '900 20px sans-serif';
    c.textAlign = 'center';
    c.fillText(an ? '✓' : '', x + 24, y - 78 + w);
  }
  function ziel(c, x, y, t) {
    c.save();
    c.translate(x, y);
    for (const s2 of [-1, 1]) {
      rr(c, s2 * 62 - 9, -150, 18, 150, 5);
      fs(c, '#ffd43b', 4);
      c.fillStyle = '#f59f00';
      c.fillRect(s2 * 62 + 1, -146, 6, 144);
      c.beginPath();
      c.moveTo(s2 * 62 - 9, -150);
      c.lineTo(s2 * 62, -180);
      c.lineTo(s2 * 62 + 9, -150);
      c.closePath();
      fs(c, '#ffe3b8', 4);
      el(c, s2 * 62, -179, 3.5);
      c.fillStyle = LI;
      c.fill();
    }
    c.beginPath();
    c.moveTo(-60, -140);
    c.quadraticCurveTo(0, -128 + Math.sin(t * 3) * 4, 60, -140);
    c.lineTo(60, -92);
    c.quadraticCurveTo(0, -80 + Math.sin(t * 3) * 4, -60, -92);
    c.closePath();
    fs(c, '#e8334a', 4);
    c.fillStyle = '#fff';
    c.font = '800 32px "Baloo 2",sans-serif';
    c.textAlign = 'center';
    c.fillText('ZIEL', 0, -100);
    for (let i = 0; i < 5; i++) {
      const a = t * 1.4 + i * 1.26;
      sternPfad(c, Math.cos(a) * 36, -44 + Math.sin(a) * 26, 8, a);
      c.fillStyle = '#ffe066';
      c.fill();
    }
    c.restore();
  }
  function rakete(c, x, y, w, t, z) {
    /* Bleistift-Rakete */ c.save();
    c.translate(x, y);
    c.rotate(w);
    const g = 18 + Math.sin(t * 40) * 7;
    c.beginPath();
    c.moveTo(-58, -9);
    c.quadraticCurveTo(-70 - g, 0, -58, 9);
    c.fillStyle = '#ff922b';
    c.fill();
    c.beginPath();
    c.moveTo(-58, -5);
    c.quadraticCurveTo(-64 - g * 0.5, 0, -58, 5);
    c.fillStyle = '#fff3bf';
    c.fill();
    rr(c, -60, -14, 18, 28, 4);
    fs(c, '#ff8fab');
    c.fillStyle = '#ced4da';
    c.fillRect(-44, -14, 8, 28);
    c.strokeRect(-44, -14, 8, 28);
    c.fillStyle = '#ffd43b';
    c.fillRect(-36, -14, 70, 28);
    c.fillStyle = '#f59f00';
    c.fillRect(-36, 5, 70, 9);
    c.lineWidth = 3;
    c.strokeStyle = LI;
    c.strokeRect(-36, -14, 70, 28);
    c.beginPath();
    c.moveTo(34, -14);
    c.lineTo(64, 0);
    c.lineTo(34, 14);
    c.closePath();
    fs(c, '#ffe3b8');
    c.beginPath();
    c.moveTo(54, -5);
    c.lineTo(65, 0);
    c.lineTo(54, 5);
    c.closePath();
    c.fillStyle = LI;
    c.fill();
    c.restore();
    fibo(c, x - 6, y - 8, { ...z, boden: true, vx: 0, t, blick: 1 }, 0.95);
  }
  return {
    see,
    floss,
    tor,
    zahlkugel,
    pfeiler,
    falle,
    strahl,
    pumpe,
    anzeige,
    karten,
    teufel,
    begleiter,
    vorne,
    dunkelheit,
    welle,
    loch,
    geysir,
    WELTEN,
    FELL,
    CAPE,
    lein,
    rr,
    el,
    fs,
    hintergrund,
    boden,
    fibo,
    gegner,
    boss,
    muenze,
    stern,
    sternPfad,
    gabe,
    feder,
    faehre,
    wind,
    tropfen,
    tintenwand,
    antwort,
    tresor,
    fahne,
    ziel,
    rakete,
    wolke,
    LI,
    AF,
    rnd,
  };
})();
