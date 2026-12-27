/* Bilder und Helfer für die Fragen im Chat zum Video (gehört zu video-chat.js) */
window.VCB = (() => {
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const einer = a => a[zuf(0, a.length - 1)];
const mische = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const komma = (n, stellen) => (stellen === undefined ? String(+n.toFixed(6)) : n.toFixed(stellen)).replace('.', ',');
const euro = n => komma(n, 2) + '\u00a0€';
const gleich = (a, b) => Math.abs(a - b) < 1e-6;
const NENNER = { 2: 'Halbe', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 6: 'Sechstel', 7: 'Siebtel', 8: 'Achtel', 9: 'Neuntel', 10: 'Zehntel', 12: 'Zwölftel' };
const bruch = (z, n, g) => `<span role="math" aria-label="${g ? g + ' ' : ''}${z} ${NENNER[n] || 'durch ' + n}" data-s="${g ? g + ' ' : ''}${z} ${NENNER[n] || 'durch ' + n}">${g ? `<b>${g}</b>` : ''}<span class="vc-br"><i>${z}</i><i>${n}</i></span></span>`;

/* ---------- Fragen kurz schreiben ---------- */
// nah: typische Fehler als [[wert, Rückmeldung]]; r: richtige Antwort
const zahl = f => ({ art: 'zahl', pruefe: z => gleich(z, f.r) || (f.nah || []).find(n => gleich(n[0], z))?.[1], loesung: `Es ist <b>${komma(f.r)}</b>.`, ...f });
const zeit = f => ({ ...zahl(f), art: 'zeit' });
const tipp = f => ({ art: 'tipp', pruefe: w => w === String(f.r) || (typeof f.nah === 'function' ? f.nah(w) : (f.nah || []).find(n => String(n[0]) === w)?.[1]), loesung: 'Hier siehst du die Lösung im Bild.', ...f });
// falsch: [[text, Rückmeldung]]; fest: Reihenfolge der Texte
const wahl = f => {
  const opts = [[f.r, true], ...f.falsch.map(([t, m]) => [t, false, m])];
  return { art: 'wahl', loesung: `Richtig ist: <b>${f.r}</b>.`, ...f, opts: f.fest ? f.fest.map(t => opts.find(o => o[0] === t)) : opts, fest: !!f.fest };
};

/* ---------- Bilder ---------- */
const G = '#1f7a4d', H = '#d2ebde', T = '#1d2430', R = '#c92a2a', B = '#1864ab', O = '#f5b82e';
const svg = (w, h, s, label, max = w * 1.25) => `<svg viewBox="0 0 ${w} ${h}" style="max-width:${max}px" role="group" aria-label="${label}" font-weight="800" fill="${T}">${s}</svg>`;
const text = (x, y, t, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" ${o}>${t}</text>`;
const linie = (x, y, X, Y, f = T, b = 2.5, o = '') => `<path d="M${x} ${y}L${X} ${Y}" stroke="${f}" stroke-width="${b}" stroke-linecap="round" fill="none" ${o}/>`;
const punkt = (x, y, f = B, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const vieleck = (p, f = H, o = '') => `<path d="M${p.map(q => q.join(' ')).join('L')}Z" fill="${f}" stroke="${G}" stroke-width="2.5" stroke-linejoin="round" ${o}/>`;
// Feld zum Antippen: s = Zeichnung darin
const ziel = (w, name, x, y, b, h, s = '') => `<g data-w="${w}" data-name="${name}">${s}<rect class="ziel" x="${x}" y="${y}" width="${b}" height="${h}" rx="8"/></g>`;

// Rechteck a×b. raster: 'voll' | 'rand' (erste Reihe und Spalte) | nichts; innen, oben, links: Beschriftung
function rechteck(a, b, { raster, innen, oben, links, farbe = H, e = Math.min(26, 220 / a, 150 / b) } = {}) {
  const x = 52, y = 26, w = a * e, h = b * e; let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${raster === 'rand' ? '#fff' : farbe}"/>`;
  if (raster) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if (raster === 'voll' || !i || !j) s += `<rect x="${x + i * e}" y="${y + j * e}" width="${e}" height="${e}" fill="#a5d6bd" stroke="#fff" stroke-width="1.5"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${T}" stroke-width="2.5"/>`;
  if (oben) s += text(x + w / 2, 17, oben); if (links) s += text(x - 8, y + h / 2 + 5, links, 'style="text-anchor:end"'); if (innen) s += text(x + w / 2, y + h / 2 + 5, innen);
  return svg(Math.max(x + w + 12, 170), y + h + 8, s, `Rechteck ${oben || ''} ${links || ''} ${innen || ''}`);
}
// Zahlenstrahl mit n Schritten; namen(i) = Beschriftung; pfeil = Schritt; tippen = Striche antippbar
function strahl(n, namen, { pfeil, tippen, frage = '?' } = {}) {
  const X = i => 24 + i * 252 / n; let s = linie(14, 60, 290, 60) + `<path d="M290 60l-8-5v10z"/>`;
  for (let i = 0; i <= n; i++) {
    const t = namen(i); s += linie(X(i), 53, X(i), 67) + (t ? text(X(i), 86, t, 'style="font-size:12px"') : '');
    if (tippen) s += ziel(i, 'Strich ' + i, X(i) - 126 / n, 36, 252 / n, 40);
  }
  if (pfeil !== undefined) s += linie(X(pfeil), 24, X(pfeil), 46, R, 3) + `<path d="M${X(pfeil)} 52l-6-10h12z" fill="${R}"/>` + text(X(pfeil), 17, frage, `style="fill:${R}"`);
  return svg(300, 94, s, 'Zahlenstrahl', 420);
}
// Sprünge auf einem Strahl: punkte = [Beschriftung], spruenge = [Beschriftung] dazwischen
function spruenge(punkte, namen) {
  const n = punkte.length - 1, X = i => 34 + i * 232 / n; let s = linie(20, 62, 284, 62);
  punkte.forEach((p, i) => { s += linie(X(i), 55, X(i), 69) + text(X(i), 88, p, 'style="font-size:13px"'); });
  namen.forEach((t, i) => { s += `<path d="M${X(i)} 54Q${(X(i) + X(i + 1)) / 2} 14 ${X(i + 1) - 2} 52" fill="none" stroke="${G}" stroke-width="2.5"/>` + text((X(i) + X(i + 1)) / 2, 24, t, `style="font-size:13px;fill:${G}"`); });
  return svg(300, 94, s, 'Sprünge', 400);
}
function tafel(n, namen) {
  const z = [...String(n)], k = namen.slice(-z.length), b = 48;
  return svg(z.length * b + 4, 72, z.map((c, i) => `<rect x="${2 + i * b}" y="2" width="${b}" height="66" fill="#fff" stroke="${G}" stroke-width="2"/><rect x="${2 + i * b}" y="2" width="${b}" height="22" fill="${H}" stroke="${G}" stroke-width="2"/>` + text(2 + i * b + b / 2, 18, k[i], 'style="font-size:13px"') + text(2 + i * b + b / 2, 55, c, 'style="font-size:25px"')).join(''), 'Stellenwerttafel ' + n);
}
// Kreise mit je n Stücken, zusammen z gefärbt; ab = so viele davon durchgestrichen
function kreise(z, n) {
  const k = Math.ceil(z / n), w = 92; let s = '';
  for (let c = 0; c < k; c++) for (let i = 0; i < n; i++) {
    const a = 2 * Math.PI * i / n - Math.PI / 2, e = a + 2 * Math.PI / n, x = 46 + c * w, P = q => `${(x + 40 * Math.cos(q)).toFixed(1)} ${(46 + 40 * Math.sin(q)).toFixed(1)}`;
    s += `<path d="M${x} 46L${P(a)}A40 40 0 ${n < 2 ? 1 : 0} 1 ${P(e)}Z" fill="${c * n + i < z ? O : '#fff'}" stroke="${T}" stroke-width="2"/>`;
  }
  return svg(k * w, 92, s, `${z} Stücke, ein Kreis hat ${n}`);
}
// Streifen mit n Feldern; farben = [[Anzahl, Farbe]]; faerben = Felder antippbar
function streifen(n, farben = [], { faerben, weg = 0 } = {}) {
  const reihen = n > 6 && faerben ? 2 : 1, sp = n / reihen, b = Math.min(56, 280 / sp), h = reihen > 1 ? 52 : 50; let s = '', f = [];
  farben.forEach(([a, c]) => { for (let i = 0; i < a; i++) f.push(c); });
  for (let i = 0; i < n; i++) {
    const x = 3 + i % sp * b, y = 3 + Math.floor(i / sp) * h;
    s += `<path d="M${x} ${y}h${b}v${h}h${-b}z" stroke="${T}" stroke-width="2" ${faerben ? 'data-f' : `fill="${f[i] || '#fff'}"`}/>`;
    if (i < f.length && i >= f.length - weg) s += linie(x + 6, y + 8, x + b - 6, y + h - 8, R, 4) + linie(x + b - 6, y + 8, x + 6, y + h - 8, R, 4);
  }
  return svg(sp * b + 6, reihen * h + 6, s, `Streifen mit ${n} Feldern`);
}
// Hunderterfeld: v Kästchen gefärbt (spaltenweise = Zehntel)
function hundert(...werte) {
  let s = ''; werte.forEach((v, k) => { for (let i = 0; i < 100; i++) s += `<rect x="${3 + k * 140 + Math.floor(i / 10) * 12}" y="${3 + i % 10 * 12}" width="12" height="12" fill="${i < v ? (k ? '#74a9d8' : '#5fb487') : '#fff'}" stroke="#8a97a8" stroke-width=".8"/>`; });
  return svg(werte.length * 140 - 14, 126, s, 'Hunderterfeld', werte.length * 170);
}
/* Koordinatensystem 0 bis 6; punkte = [[x,y,Name]], weg = [x,y] zeigt rechts und hoch */
function koordinaten(punkte = [], { tippen, weg } = {}) {
  const X = x => 28 + x * 42, Y = y => 280 - y * 42; let s = '';
  for (let i = 0; i <= 6; i++) s += linie(X(i), Y(0), X(i), Y(6), '#c9d3de', 1.2) + linie(X(0), Y(i), X(6), Y(i), '#c9d3de', 1.2) + text(X(i), 299, i, 'style="font-size:13px"') + (i ? text(14, Y(i) + 5, i, 'style="font-size:13px"') : '');
  s += linie(X(0), Y(0), X(6) + 14, Y(0)) + linie(X(0), Y(0), X(0), Y(6) - 14) + text(X(6) + 8, Y(0) - 8, 'x') + text(X(0) + 12, Y(6) - 6, 'y');
  if (weg) s += linie(X(0), Y(0), X(weg[0]), Y(0), G, 5) + linie(X(weg[0]), Y(0), X(weg[0]), Y(weg[1]), B, 5) + punkt(X(weg[0]), Y(weg[1]), R, 6);
  punkte.forEach(([x, y, n]) => { s += punkt(X(x), Y(y), R) + text(X(x) + 13, Y(y) - 8, n); });
  if (tippen) for (let x = 0; x <= 6; x++) for (let y = 0; y <= 6; y++) s += ziel(`${x}|${y}`, `(${x} | ${y})`, X(x) - 21, Y(y) - 21, 42, 42);
  return svg(302, 304, s, 'Koordinatensystem', 360);
}
/* Gitter mit Spiegelachse in der Mitte (Spalte 4 von 8); figuren = [[punkte, farbe]], punkte = [[x,y,Name,Farbe]] */
function spiegel({ figuren = [], punkte = [], tippen, hilfe = [] } = {}) {
  const X = x => 12 + x * 34, Y = y => 12 + y * 34; let s = '';
  for (let i = 0; i <= 8; i++) s += linie(X(i), Y(0), X(i), Y(5), '#c9d3de', 1.2) + (i < 6 ? linie(X(0), Y(i), X(8), Y(i), '#c9d3de', 1.2) : '');
  s += linie(X(4), 4, X(4), Y(5) + 8, R, 3, 'stroke-dasharray="7 6"');
  figuren.forEach(([p, f]) => { s += vieleck(p.map(([x, y]) => [X(x), Y(y)]), f, 'fill-opacity=".8"'); });
  hilfe.forEach(([a, b, y]) => { s += linie(X(a), Y(y), X(b), Y(y), O, 4); });
  punkte.forEach(([x, y, n, f]) => { s += punkt(X(x), Y(y), f || B, 6) + text(X(x) + (x < 4 ? -12 : 13), Y(y) - 9, n); });
  if (tippen) for (let x = 0; x <= 8; x++) for (let y = 0; y <= 5; y++) if (x !== 4) s += ziel(`${x}|${y}`, 'Punkt gesetzt', X(x) - 17, Y(y) - 17, 34, 34);
  return svg(296, 196, s, 'Karogitter mit roter Spiegelachse', 400);
}
/* Netz aus Feldern [[spalte, zeile, Beschriftung, Farbe]]; breiten/hoehen je Spalte und Zeile */
function netz(felder, { tippen, breiten, hoehen, e = 44 } = {}) {
  const mx = Math.min(...felder.map(f => f[0])), my = Math.min(...felder.map(f => f[1])), sp = Math.max(...felder.map(f => f[0])) - mx + 1, ze = Math.max(...felder.map(f => f[1])) - my + 1;
  const W = breiten || Array(sp).fill(e), Hh = hoehen || Array(ze).fill(e), sum = (a, n) => a.slice(0, n).reduce((x, y) => x + y, 3);
  const s = felder.map(([x, y, t, f]) => {
    const i = x - mx, j = y - my, a = sum(W, i), b = sum(Hh, j), q = `<rect x="${a}" y="${b}" width="${W[i]}" height="${Hh[j]}" fill="${f || H}" stroke="${T}" stroke-width="2.5"/>` + (t ? text(a + W[i] / 2, b + Hh[j] / 2 + 7, t, 'style="font-size:20px"') : '');
    return tippen && !f ? ziel(t, 'Fläche ' + t, a, b, W[i], Hh[j], q) : q;
  }).join('');
  return svg(sum(W, sp) + 3, sum(Hh, ze) + 3, s, 'Netz', sum(W, sp) * 1.4);
}
// Würfelnetz falten: liefert je Feld die Würfelseite 0 bis 5; Gegenseiten: 0-1, 2-3, 4-5
function falte(felder) {
  const da = {}, key = (x, y) => x + ',' + y, menge = new Set(felder.map(f => key(f[0], f[1])));
  const geh = (x, y, [u, o, n, s, w, e]) => {
    if (!menge.has(key(x, y)) || key(x, y) in da) return; da[key(x, y)] = u;
    geh(x + 1, y, [e, w, n, s, u, o]); geh(x - 1, y, [w, e, n, s, o, u]); geh(x, y - 1, [n, s, o, u, w, e]); geh(x, y + 1, [s, n, u, o, w, e]);
  };
  geh(felder[0][0], felder[0][1], [0, 1, 2, 3, 4, 5]);
  return felder.map(f => da[key(f[0], f[1])]);
}
/* Quader als Kantenbild; farbig: 'Fläche' | 'Kante' | 'Ecke' */
function quader(b, h, t, { farbig, alle, namen } = {}) {
  const x = 40, y = 24 + t * .6, d = [t, -t * .6], P = [[x, y], [x + b, y], [x + b, y + h], [x, y + h]], Q = P.map(p => [p[0] + d[0], p[1] + d[1]]);
  let s = vieleck([P[0], Q[0], Q[1], P[1]], '#ecf7f1') + vieleck([P[1], Q[1], Q[2], P[2]], '#a5d6bd') + vieleck(P, farbig === 'Fläche' ? '#f08c7d' : H);
  const vers = [[Q[3], P[3]], [Q[3], Q[0]], [Q[3], Q[2]]]; vers.forEach(([a, c]) => { s += linie(...a, ...c, G, 1.8, 'stroke-dasharray="5 5"'); });
  if (farbig === 'Kante') s += linie(...P[1], ...P[2], R, 7);
  if (farbig === 'Ecke') s += punkt(...P[1], R, 9);
  if (alle === 'Ecken') [...P, ...Q].forEach((p, i) => { s += punkt(...p, B, 10) + text(p[0], p[1] + 5, i + 1, 'style="font-size:12px;fill:#fff"'); });
  if (alle === 'Kanten') P.forEach((p, i) => { const n = (i + 1) % 4; [[p, P[n], [B, O][i % 2]], [Q[i], Q[n], [B, O][i % 2]], [p, Q[i], R]].forEach(([a, c, f]) => { s += linie(...a, ...c, f, 5); }); });
  if (namen) s += text(x + b / 2, y + h + 19, namen[0]) + text(x + b + t + 6, y + d[1] + h / 2, namen[1], 'style="text-anchor:start"') + text(x + b + t / 2 + 8, y + h + 14, namen[2], 'style="text-anchor:start"');
  return svg(x + b + t + 60, y + h + 26, s, 'Quader');
}
const KOERPER = {
  Würfel: () => vieleck([[14, 34], [14, 78], [58, 78], [58, 34]]) + vieleck([[14, 34], [32, 18], [76, 18], [58, 34]], '#ecf7f1') + vieleck([[58, 34], [76, 18], [76, 62], [58, 78]], '#a5d6bd'),
  Quader: () => vieleck([[6, 42], [6, 76], [66, 76], [66, 42]]) + vieleck([[6, 42], [24, 26], [84, 26], [66, 42]], '#ecf7f1') + vieleck([[66, 42], [84, 26], [84, 60], [66, 76]], '#a5d6bd'),
  Kugel: () => `<circle cx="45" cy="48" r="32" fill="${H}" stroke="${G}" stroke-width="2.5"/><ellipse cx="45" cy="48" rx="32" ry="9" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="4 4"/>`,
  Zylinder: () => `<path d="M19 26V72A26 9 0 0 0 71 72V26" fill="${H}" stroke="${G}" stroke-width="2.5"/><ellipse cx="45" cy="26" rx="26" ry="9" fill="#ecf7f1" stroke="${G}" stroke-width="2.5"/>`,
  Kegel: () => `<path d="M17 72L45 14L73 72A28 9 0 0 1 17 72" fill="${H}" stroke="${G}" stroke-width="2.5"/>`,
  Pyramide: () => vieleck([[10, 64], [44, 14], [50, 80]]) + vieleck([[50, 80], [44, 14], [80, 58]], '#a5d6bd'),
};
const VIERECKE = {
  Quadrat: [[20, 20], [70, 20], [70, 70], [20, 70]], Rechteck: [[8, 26], [82, 26], [82, 66], [8, 66]], Raute: [[45, 14], [82, 45], [45, 76], [8, 45]],
  Parallelogramm: [[26, 26], [86, 26], [64, 66], [4, 66]], Trapez: [[28, 24], [62, 24], [84, 68], [6, 68]], Drachen: [[45, 8], [72, 32], [45, 82], [18, 32]],
};
const form = n => KOERPER[n] ? KOERPER[n]() : vieleck(VIERECKE[n]);
const einzeln = n => svg(92, 90, form(n), 'Figur', 130);
// Bildtafel zum Antippen, 3 je Reihe; mit = nur zeigen, mit Namen
function auswahl(namen, mit) {
  return svg(300, Math.ceil(namen.length / 3) * 104, namen.map((n, i) => `<g transform="translate(${i % 3 * 100 + 4},${Math.floor(i / 3) * 104})">${mit ? form(n) + text(46, 100, n, 'style="font-size:12.5px"') : ziel(n, 'Bild ' + (i + 1), 0, 0, 92, 102, form(n) + text(82, 98, i + 1, 'style="font-size:13px;fill:#5a6475"'))}</g>`).join(''), 'Auswahl', 400);
}
// Drei Bilder A, B, C zum Antippen; zeichnungen = [[wert, svg-Inhalt 90×90]]
const abc = z => svg(300, 112, z.map(([w, s], i) => `<g transform="translate(${i * 100 + 4},0)">${ziel(w, 'Bild ' + 'ABC'[i], 0, 0, 92, 110, s + text(46, 106, 'ABC'[i]))}</g>`).join(''), 'Drei Bilder', 400);
// Zwei Linien im Feld 90×90 mit Winkel w (0 = parallel), gedreht um d Grad
function linienpaar(w, d) {
  const g = (cx, cy, a, l = 38) => { const x = Math.cos(a * Math.PI / 180) * l, y = Math.sin(a * Math.PI / 180) * l; return linie(cx - x, cy - y, cx + x, cy + y); };
  if (w) return g(46, 46, d) + g(46, 46, d + w);
  const q = (d + 90) * Math.PI / 180, x = Math.cos(q) * 13, y = Math.sin(q) * 13; return g(46 - x, 46 - y, d) + g(46 + x, 46 + y, d);
}

/* ---------- Antworten, die in jedem Chat gleich sind ---------- */
const allgemein = [
  [/\bki\b|roboter|\becht|wer bist/, 'Ich bin der Rechenheld-Bot. Meine Fragen und Tipps sind vorbereitet.'],
  [/^(hallo|hi|hey)\b/, 'Hallo! 👋'],
];
const chat = (datei, d) => { (window.VIDEO_CHATS = window.VIDEO_CHATS || {})[datei] = { hallo: 'Hey! 👋 Hast du das Video gesehen? Dann zeig mir, was du verstanden hast.<br><b>Womit starten wir?</b>', ...d, lexikon: [...d.lexikon, ...allgemein] }; };

return { zuf, einer, mische, fmt, komma, euro, gleich, bruch, NENNER, zahl, zeit, tipp, wahl, chat, svg, text, linie, punkt, vieleck, ziel, rechteck, strahl, spruenge, tafel, kreise, streifen, hundert, koordinaten, spiegel, netz, falte, quader, KOERPER, VIERECKE, form, einzeln, auswahl, abc, linienpaar, farbe: { G, H, T, R, B, O } };
})();
