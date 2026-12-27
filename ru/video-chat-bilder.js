/* Bilder und Helfer für die Fragen im Chat zum Video (gehört zu video-chat.js) */
window.VCB = (() => {
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const einer = a => a[zuf(0, a.length - 1)];
const mische = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const komma = (n, stellen) => (stellen === undefined ? String(+n.toFixed(6)) : n.toFixed(stellen)).replace('.', ',').replace('-', '−');
const euro = n => komma(n, 2) + '\u00a0€';
const gleich = (a, b) => Math.abs(a - b) < 1e-6;
const NENNER = { 2: 'Halbe', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 6: 'Sechstel', 7: 'Siebtel', 8: 'Achtel', 9: 'Neuntel', 10: 'Zehntel', 11: 'Elftel', 12: 'Zwölftel', 13: 'Dreizehntel', 14: 'Vierzehntel', 15: 'Fünfzehntel', 16: 'Sechzehntel', 18: 'Achtzehntel', 20: 'Zwanzigstel', 100: 'Hundertstel' };
const bruch = (z, n, g) => `<span role="math" aria-label="${g ? g + ' ' : ''}${z} ${NENNER[n] || 'durch ' + n}" data-s="${g ? g + ' ' : ''}${z} ${NENNER[n] || 'durch ' + n}">${g ? `<b>${g}</b>` : ''}<span class="vc-br"><i>${z}</i><i>${n}</i></span></span>`;

/* ---------- Fragen kurz schreiben ---------- */
// nah: typische Fehler als [[wert, Rückmeldung]]; r: richtige Antwort; tol: so weit darf man daneben liegen
const zahl = f => ({ art: 'zahl', pruefe: z => gleich(z, f.r) || Math.abs(z - f.r) <= (f.tol || 0) || (f.nah || []).find(n => gleich(n[0], z))?.[1], loesung: `Es ist <b>${komma(f.r)}</b>.`, ...f });
const zeit = f => ({ ...zahl(f), art: 'zeit' });
// richtig ist z/n; form: 'gemischt' | 'kuerzen' | 'nenner' (genau dieser Nenner); nah: [[z, n, Rückmeldung]]
const ggt = (a, b) => b ? ggt(b, a % b) : a;
const bruchf = f => {
  const g = f.form === 'gemischt' ? Math.floor(f.z / f.n) : 0, k = f.form === 'kuerzen' ? ggt(f.z, f.n) : 1;
  return { art: 'bruch', r: { g, z: f.z / k - g * f.n, n: f.n / k }, loesung: `Es ist ${bruch(f.z / k - g * f.n, f.n / k, g)}.`, ...f, pruefe: b => {
    const o = b.g * b.n + b.z;
    if (o * f.n === f.z * b.n) return f.form === 'gemischt' ? b.g === g || 'Das ist gleich viel. Wie viele <b>Ganze</b> sind es?' : f.form === 'kuerzen' ? ggt(b.z, b.n) === 1 || 'Der Wert stimmt. Du kannst aber noch weiter <b>kürzen</b>.' : f.form === 'nenner' ? b.n === f.n || `Der Wert stimmt. Gesucht ist aber der Nenner <b>${f.n}</b>.` : true;
    return (f.nah || []).find(n => n[0] === o && n[1] === b.n)?.[2] || (b.n === 1 && o === f.z ? 'So viele Stücke stimmt. Schreib den ganzen <b>Bruch</b>.' : o === f.n && b.n === f.z ? 'Oben und unten sind <b>vertauscht</b>.' : undefined);
  } };
};
const tipp = f => ({ art: 'tipp', pruefe: w => w === String(f.r) || (typeof f.nah === 'function' ? f.nah(w) : (f.nah || []).find(n => String(n[0]) === w)?.[1]), loesung: 'Hier siehst du die Lösung im Bild.', ...f });
// falsch: [[text, Rückmeldung]]; fest: Reihenfolge der Texte
const wahl = f => {
  const opts = [[f.r, true], ...f.falsch.map(([t, m]) => [t, false, m])];
  return { art: 'wahl', loesung: `Richtig ist: <b>${f.r}</b>.`, ...f, opts: f.fest ? f.fest.map(t => opts.find(o => o[0] === t)) : opts, fest: !!f.fest };
};

/* ---------- Bilder ---------- */
// Klasse 6 ist blau, Klasse 5 grün: Grundfarbe der Seite übernehmen
const BLAU = typeof document !== 'undefined' && getComputedStyle(document.documentElement).getPropertyValue('--g').trim() === '#1f5fa8';
const [G, H, HELL, MITTE, VOLL] = BLAU ? ['#1f5fa8', '#d3e4f7', '#ecf3fb', '#a3c6ec', '#6fa3dc'] : ['#1f7a4d', '#d2ebde', '#ecf7f1', '#a5d6bd', '#5fb487'];
const T = '#1d2430', R = '#c92a2a', B = '#1864ab', O = '#f5b82e';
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
  if (raster) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if (raster === 'voll' || !i || !j) s += `<rect x="${x + i * e}" y="${y + j * e}" width="${e}" height="${e}" fill="${MITTE}" stroke="#fff" stroke-width="1.5"/>`;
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
// Streifen mit n Feldern; farben = [[Anzahl, Farbe]]; faerben = Felder antippbar; lang = immer volle Breite (zum Vergleichen)
function streifen(n, farben = [], { faerben, weg = 0, lang } = {}) {
  const reihen = n > 6 && faerben ? 2 : 1, sp = n / reihen, b = lang ? 280 / sp : Math.min(56, 280 / sp), h = reihen > 1 ? 52 : 50; let s = '', f = [];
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
  let s = ''; werte.forEach((v, k) => { for (let i = 0; i < 100; i++) s += `<rect x="${3 + k * 140 + Math.floor(i / 10) * 12}" y="${3 + i % 10 * 12}" width="12" height="12" fill="${i < v ? (k ? '#74a9d8' : VOLL) : '#fff'}" stroke="#8a97a8" stroke-width=".8"/>`; });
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
  punkte.forEach(([x, y, n, f]) => { s += punkt(X(x), Y(y), f || B, 6) + text(X(x) + (x === 8 || x > 0 && x < 4 ? -13 : 13), Y(y) + (y ? -9 : 22), n); });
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
  let s = vieleck([P[0], Q[0], Q[1], P[1]], HELL) + vieleck([P[1], Q[1], Q[2], P[2]], MITTE) + vieleck(P, farbig === 'Fläche' ? '#f08c7d' : H);
  const vers = [[Q[3], P[3]], [Q[3], Q[0]], [Q[3], Q[2]]]; vers.forEach(([a, c]) => { s += linie(...a, ...c, G, 1.8, 'stroke-dasharray="5 5"'); });
  if (farbig === 'Kante') s += linie(...P[1], ...P[2], R, 7);
  if (farbig === 'Ecke') s += punkt(...P[1], R, 9);
  if (alle === 'Ecken') [...P, ...Q].forEach((p, i) => { s += punkt(...p, B, 10) + text(p[0], p[1] + 5, i + 1, 'style="font-size:12px;fill:#fff"'); });
  if (alle === 'Kanten') P.forEach((p, i) => { const n = (i + 1) % 4; [[p, P[n], [B, O][i % 2]], [Q[i], Q[n], [B, O][i % 2]], [p, Q[i], R]].forEach(([a, c, f]) => { s += linie(...a, ...c, f, 5); }); });
  if (namen) s += text(x + b / 2, y + h + 19, namen[0]) + text(x + b + t + 6, y + d[1] + h / 2, namen[1], 'style="text-anchor:start"') + text(x + b + t / 2 + 8, y + h + 14, namen[2], 'style="text-anchor:start"');
  return svg(x + b + t + 60, y + h + 26, s, 'Quader');
}
const KOERPER = {
  Würfel: () => vieleck([[14, 34], [14, 78], [58, 78], [58, 34]]) + vieleck([[14, 34], [32, 18], [76, 18], [58, 34]], HELL) + vieleck([[58, 34], [76, 18], [76, 62], [58, 78]], MITTE),
  Quader: () => vieleck([[6, 42], [6, 76], [66, 76], [66, 42]]) + vieleck([[6, 42], [24, 26], [84, 26], [66, 42]], HELL) + vieleck([[66, 42], [84, 26], [84, 60], [66, 76]], MITTE),
  Kugel: () => `<circle cx="45" cy="48" r="32" fill="${H}" stroke="${G}" stroke-width="2.5"/><ellipse cx="45" cy="48" rx="32" ry="9" fill="none" stroke="${G}" stroke-width="1.6" stroke-dasharray="4 4"/>`,
  Zylinder: () => `<path d="M19 26V72A26 9 0 0 0 71 72V26" fill="${H}" stroke="${G}" stroke-width="2.5"/><ellipse cx="45" cy="26" rx="26" ry="9" fill="${HELL}" stroke="${G}" stroke-width="2.5"/>`,
  Kegel: () => `<path d="M17 72L45 14L73 72A28 9 0 0 1 17 72" fill="${H}" stroke="${G}" stroke-width="2.5"/>`,
  Pyramide: () => vieleck([[10, 64], [44, 14], [50, 80]]) + vieleck([[50, 80], [44, 14], [80, 58]], MITTE),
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

/* ---------- Bilder für Klasse 6 ---------- */
const rechnung = t => `<span class="kopf" style="font-family:ui-monospace,Menlo,Consolas,monospace;white-space:pre;line-height:1.35">${t}</span>`;
// Punktefeld mit Reihen und Rest
function punkte(reihen, spalten, rest = 0) {
  const e = Math.min(24, 280 / Math.max(spalten, 1)), h = reihen + (rest ? 1 : 0); let s = '';
  for (let j = 0; j < h; j++) for (let i = 0; i < (j < reihen ? spalten : rest); i++) s += punkt(4 + e * (i + .5), 4 + e * (j + .5), j < reihen ? G : R, e * .34);
  return svg(spalten * e + 8, h * e + 8, s, `${reihen} Reihen mit je ${spalten} Punkten${rest ? ', Rest ' + rest : ''}`);
}
// Zahlenkarten; markiert/weg = Stellen in der Reihe; tippen = antippbar (Wert = Stelle)
function karten(werte, { tippen, markiert = [], weg = [] } = {}) {
  const n = werte.length, b = Math.min(58, 296 / n), s = werte.map((w, i) => {
    const x = 2 + i * b, k = `<rect x="${x + 2}" y="4" width="${b - 6}" height="44" rx="8" fill="${markiert.includes(i) ? MITTE : HELL}" stroke="${G}" stroke-width="2"/>` + text(x + b / 2 - 1, 33, w, `style="font-size:${b < 42 ? 15 : 19}px"`) + (weg.includes(i) ? linie(x + 6, 44, x + b - 8, 8, R, 3) : '');
    return tippen ? ziel(i, 'Karte ' + w, x, 2, b - 2, 48, k) : k;
  }).join('');
  return svg(n * b + 4, 52, s, 'Zahlenkarten');
}
// Zahlengerade von −n bis n; tippen = Striche antippbar (Wert = Zahl); bogen = [[von, bis, Text]]
function gerade(n, { tippen, marken = [], bogen = [] } = {}) {
  const X = v => 150 + v * 126 / n; let s = linie(10, 70, 290, 70) + '<path d="M294 70l-9-5v10z"/>';
  for (let v = -n; v <= n; v++) {
    s += linie(X(v), 63, X(v), 77, T, v ? 2 : 4) + (n < 7 || v % 2 === 0 ? text(X(v), 96, komma(v), 'style="font-size:12.5px"') : '');
    if (tippen) s += ziel(v, 'Strich bei ' + komma(v), X(v) - 63 / n, 44, 126 / n, 46);
  }
  bogen.forEach(([a, b, t]) => { s += `<path d="M${X(a)} 62Q${(X(a) + X(b)) / 2} 14 ${X(b)} 60" fill="none" stroke="${G}" stroke-width="2.5"/>` + text((X(a) + X(b)) / 2, 28, t, `style="font-size:12.5px;fill:${G}"`); });
  marken.forEach(([v, t]) => { s += punkt(X(v), 70, R, 7) + (t ? text(X(v), 50, t, `style="fill:${R}"`) : ''); });
  const oben = bogen.length || marken.some(m => m[1]);
  return svg(300, 104, s, 'Zahlengerade', 420).replace('0 0 300 104', oben ? '0 0 300 104' : '0 42 300 62');
}
function thermometer(v) {
  const Y = g => 96 - g * 7; let s = `<rect x="38" y="8" width="16" height="172" rx="8" fill="#fff" stroke="${T}" stroke-width="2"/><rect x="42" y="${Y(v)}" width="8" height="${184 - Y(v)}" fill="${G}"/><circle cx="46" cy="186" r="14" fill="${G}" stroke="${T}" stroke-width="2"/>`;
  for (let g = -10; g <= 10; g++) s += linie(58, Y(g), g % 5 ? 64 : 70, Y(g), T, g ? 1.4 : 3) + (g % 5 ? '' : text(88, Y(g) + 5, komma(g)));
  return svg(150, 204, s, 'Thermometer', 170);
}
// Koordinatensystem mit vier Feldern, −4 bis 4; punkte = [[x,y,Name]], weg = [x,y]
function vierfeld(pkt = [], { tippen, weg } = {}) {
  const X = x => 150 + x * 32, Y = y => 150 - y * 32, k = 'style="font-size:12px"'; let s = '';
  for (let i = -4; i <= 4; i++) s += linie(X(i), Y(-4), X(i), Y(4), '#c9d3de', 1.2) + linie(X(-4), Y(i), X(4), Y(i), '#c9d3de', 1.2) + (i ? text(X(i), 166, komma(i), k) + text(138, Y(i) + 4, komma(i), k) : '');
  s += linie(12, 150, 288, 150) + linie(150, 288, 150, 12) + '<path d="M296 150l-10-5v10zM150 4l-5 10h10z"/>' + text(289, 140, 'x') + text(163, 16, 'y');
  if (weg) s += linie(150, 150, X(weg[0]), 150, G, 5) + linie(X(weg[0]), 150, X(weg[0]), Y(weg[1]), O, 5) + punkt(X(weg[0]), Y(weg[1]), R, 6);
  pkt.forEach(([x, y, n]) => { s += punkt(X(x), Y(y), R, 6) + text(X(x) + 13, Y(y) - 8, n); });
  if (tippen) for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) s += ziel(`${x}|${y}`, 'Punkt gesetzt', X(x) - 16, Y(y) - 16, 32, 32);
  return svg(300, 300, s, 'Koordinatensystem', 380);
}
// Säulendiagramm [[Name, Wert]]; oben = Werte über den Säulen
function saeulen(daten, { max = 8, schritt = 1, oben, tippen, achse = true } = {}) {
  const Y = v => 160 - v * 140 / max, b = 240 / daten.length; let s = '';
  if (achse) for (let v = 0; v <= max; v += schritt) s += linie(36, Y(v), 290, Y(v), '#c9d3de', 1.2) + text(30, Y(v) + 4, v, 'style="font-size:12px;text-anchor:end"');
  s += linie(36, 160, 290, 160) + (achse ? linie(36, 160, 36, 14) : '');
  daten.forEach(([n, v], i) => { const x = 44 + i * b, k = `<rect x="${x + b * .15}" y="${Y(v)}" width="${b * .7}" height="${160 - Y(v)}" fill="${MITTE}" stroke="${G}" stroke-width="2"/>` + (oben ? text(x + b / 2, Y(v) - 5, v, 'style="font-size:14px"') : '') + text(x + b / 2, 178, n, `style="font-size:${daten.length > 4 ? 12 : 13.5}px"`); s += tippen ? ziel(n, n, x + 1, 6, b - 2, 178, k) : k; });
  return svg(300, 186, s, 'Säulendiagramm', 400);
}
// Strichliste: immer 5 zusammen
function striche(n) {
  let s = '', x = 6; for (let r = n; r > 0; r -= 5) { for (let i = 0; i < Math.min(r, 4); i++) s += linie(x + i * 9, 6, x + i * 9, 36, T, 3); if (r > 4) s += linie(x - 5, 30, x + 32, 12, G, 3.5); x += 50; }
  return svg(Math.max(x - 6, 60), 42, s, 'Strichliste');
}
// Tabelle; erste Zeile = Kopf
function tabelle(zeilen, b = 84) {
  return svg(zeilen[0].length * b + 4, zeilen.length * 34 + 4, zeilen.map((z, j) => z.map((c, i) => `<rect x="${2 + i * b}" y="${2 + j * 34}" width="${b}" height="34" fill="${j ? '#fff' : H}" stroke="${G}" stroke-width="2"/>` + text(2 + i * b + b / 2, 24 + j * 34, c)).join('')).join(''), 'Tabelle');
}
// Winkel w im Feld 90×90 oder größer; d = Drehung, l = Schenkellänge
function winkel(w, { d = 0, l = 38, x = 45, y = 48, r = 16, name = '', L = l } = {}) {
  const P = (a, q) => [x + q * Math.cos(a * Math.PI / 180), y - q * Math.sin(a * Math.PI / 180)].map(v => +v.toFixed(1));
  const bogen = w === 360 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${MITTE}" stroke="${G}" stroke-width="2"/>` : w === 90 ? '' : `<path d="M${x} ${y}L${P(d, r)}A${r} ${r} 0 ${w > 180 ? 1 : 0} 0 ${P(d + w, r)}Z" fill="${MITTE}" stroke="${G}" stroke-width="2"/>`;
  const recht = w === 90 ? `<path d="M${x} ${y}L${P(d, r)}A${r} ${r} 0 0 0 ${P(d + 90, r)}Z" fill="${MITTE}" stroke="${G}" stroke-width="2"/>` + punkt(...P(d + 45, r * .55), T, 2.2) : '';
  return bogen + recht + linie(x, y, ...P(d, l)) + linie(x, y, ...P(d + w, L)) + punkt(x, y, T, 3.5) + (name ? text(...P(d + w / 2, r + 13), name) : '');
}
const winkelbild = (w, o) => svg(200, 130, winkel(w, { x: w > 180 ? 100 : 100 - 60 * Math.cos(w * Math.PI / 360) * Math.cos(w * Math.PI / 360) + 10, y: w > 180 ? 65 : 112, l: w > 180 ? 55 : 85, r: 26, ...o }), 'Ein Winkel', 260);
// Geodreieck-Skala: innen beginnt die 0 rechts, außen links
function gradmesser(w) {
  const P = (a, q) => [150 + q * Math.cos(a * Math.PI / 180), 150 - q * Math.sin(a * Math.PI / 180)]; let s = `<path d="M22 150A128 128 0 0 1 278 150Z" fill="${HELL}" stroke="${G}" stroke-width="2"/>`;
  for (let a = 0; a <= 180; a += 5) s += linie(...P(a, 128), ...P(a, a % 10 ? 122 : 116), G, 1.6);
  s += linie(150, 150, 290, 150, T, 3) + linie(150, 150, ...P(w, 142), R, 3) + punkt(150, 150, T, 4);
  const rand = `paint-order:stroke;stroke:${HELL};stroke-width:4px`;   // Zahlen bleiben auch auf dem Schenkel lesbar
  for (let a = 0; a <= 180; a += 20) { const [x, y] = P(a, 104), [X, Y] = P(a, 80), o = a === 0 || a === 180 ? -5 : 4; s += text(x, y + o, 180 - a, `style="font-size:11px;fill:#5a6475;${rand}"`) + text(X, Y + o, a, `style="font-size:11.5px;fill:${G};${rand}"`); }
  return svg(300, 160, s, 'Geodreieck mit zwei Skalen', 420);
}
// Kreis mit Strecken zum Antippen: M, Radius, Durchmesser, Sehne
function kreisteile(tippen, nur) {
  const Z = { M: ['Punkt in der Mitte', punkt(100, 84, T, 6), 80, 64, 40, 40], r: ['Blaue Strecke', linie(100, 84, 121, 15, G, 5) + linie(100, 84, 121, 15, 'transparent', 24), 96, 16, 30, 46], d: ['Rote Strecke', linie(32, 112, 168, 56, R, 5) + linie(32, 112, 168, 56, 'transparent', 24), 112, 58, 54, 24], s: ['Gelbe Strecke', linie(50, 136, 142, 142, O, 5) + linie(50, 136, 142, 142, 'transparent', 24), 60, 128, 74, 24] };
  return svg(200, 166, `<circle cx="100" cy="84" r="72" fill="${HELL}" stroke="${T}" stroke-width="3"/>` + ['s', 'd', 'r', 'M'].filter(k => !nur || nur.includes(k)).map(k => tippen ? ziel(k, Z[k][0], ...Z[k].slice(2), Z[k][1]) : Z[k][1]).join(''), 'Kreis mit Strecken', 280);
}
// Zimmer mit Ecke: ganz a×b, oben rechts fehlt c×d. masse = Beschriftung [oben, links, unten, rechts]
function eckform(a, b, c, d, { teilen, loch, masse } = {}) {
  const e = Math.min(190 / a, 130 / b), x = 52, y = 24, W = a * e, Q = b * e, u = c * e, v = d * e, xe = x + W - u, ye = y + v, m = masse || [a - c, b, a, b - d].map(k => k + ' m');
  let s = vieleck([[x, y], [xe, y], [xe, ye], [x + W, ye], [x + W, y + Q], [x, y + Q]]);
  if (teilen) s += linie(xe, ye, xe, y + Q, R, 3, 'stroke-dasharray="6 5"') + text((x + xe) / 2, y + Q / 2 + 5, 'A') + text(xe + u / 2, ye + (Q - v) / 2 + 5, 'B');
  if (loch) s += `<rect x="${xe}" y="${y}" width="${u}" height="${v}" fill="#fff" stroke="${R}" stroke-width="2.5" stroke-dasharray="6 5"/>` + text(xe + u / 2, y + v / 2 + 5, 'fehlt', 'style="font-size:12px"');
  s += text((x + xe) / 2, 16, m[0]) + text(x - 6, y + Q / 2 + 5, m[1], 'style="text-anchor:end"') + text(x + W / 2, y + Q + 20, m[2]) + text(x + W + 6, (ye + y + Q) / 2 + 5, m[3], 'style="text-anchor:start"');
  return svg(x + W + 52, y + Q + 28, s, 'Zimmer mit Ecke');
}
// Stapel aus Einheitswürfeln: a lang, b tief, c hoch; schichten = so viele sind gefüllt
function stapel(a, b, c) {
  const e = 24, tx = 12, ty = 9, x = 6, y = 6 + b * ty; let s = '';
  for (let i = 0; i < a; i++) for (let j = 0; j < c; j++) s += vieleck([[x + i * e, y + j * e], [x + i * e + e, y + j * e], [x + i * e + e, y + j * e + e], [x + i * e, y + j * e + e]], H);
  for (let i = 0; i < a; i++) for (let k = 0; k < b; k++) { const X = x + i * e + k * tx, Y = y - k * ty; s += vieleck([[X, Y], [X + e, Y], [X + e + tx, Y - ty], [X + tx, Y - ty]], HELL); }
  for (let j = 0; j < c; j++) for (let k = 0; k < b; k++) { const X = x + a * e + k * tx, Y = y + j * e - k * ty; s += vieleck([[X, Y], [X, Y + e], [X + tx, Y + e - ty], [X + tx, Y - ty]], MITTE); }
  return svg(x + a * e + b * tx + 6, y + c * e + 6, s, `Quader aus Würfeln: ${a} lang, ${b} breit, ${c} hoch`);
}
// Hunderterfeld als Malfeld: a Streifen nach rechts, b nach oben
function malfeld(a, b) {
  let s = ''; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) s += `<rect x="${12 + i * 13}" y="${4 + j * 13}" width="13" height="13" fill="${i < a && j >= 10 - b ? VOLL : '#fff'}" stroke="#8a97a8" stroke-width=".8"/>`;
  s += linie(12, 142, 12 + a * 13, 142, R, 4) + linie(5, 134, 5, 134 - b * 13, O, 4); return svg(150, 148, s, 'Hunderterfeld', 190);
}
// Druckbuchstaben mit genauer Symmetrie, Feld 100×100
const BUCHSTABEN = {
  A: 'M15 90L50 10L85 90M28 60H72', T: 'M12 14H88M50 14V90', M: 'M14 90V10L50 60L86 10V90', W: 'M10 10L30 90L50 30L70 90L90 10', U: 'M18 10V58Q18 88 50 88Q82 88 82 58V10',
  E: 'M80 14H22V86H80M22 50H72', K: 'M22 10V90M80 10L22 50L80 90', D: 'M22 14V86H46Q80 86 80 50Q80 14 46 14Z', H: 'M18 10V90M82 10V90M18 50H82', X: 'M16 10L84 90M84 10L16 90',
  S: 'M78 26C70 8 26 8 24 30C23 50 77 50 76 70C74 92 30 92 22 74', Z: 'M16 14H84L16 86H84', N: 'M18 90V10L82 90V10', F: 'M24 90V14H80M24 50H70', L: 'M24 10V86H80', P: 'M24 90V14H56Q80 14 80 34Q80 54 56 54H24',
};
const buchstabe = (b, f = G) => `<path d="${BUCHSTABEN[b]}" fill="none" stroke="${f}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`;
// Karogitter 8×6 mit Zentrum Z in der Mitte
function drehgitter({ figuren = [], pkt = [], tippen, weg } = {}) {
  const X = x => 12 + x * 34, Y = y => 12 + y * 34; let s = '';
  for (let i = 0; i <= 8; i++) s += linie(X(i), Y(0), X(i), Y(6), '#c9d3de', 1.2) + (i < 7 ? linie(X(0), Y(i), X(8), Y(i), '#c9d3de', 1.2) : '');
  figuren.forEach(([p, f]) => { s += vieleck(p.map(([x, y]) => [X(x), Y(y)]), f, 'fill-opacity=".8"'); });
  if (weg) s += linie(X(weg[0]), Y(weg[1]), X(weg[2]), Y(weg[1]), O, 4) + linie(X(weg[2]), Y(weg[1]), X(weg[2]), Y(weg[3]), O, 4);
  s += punkt(X(4), Y(3), T, 6) + text(X(4) + 13, Y(3) - 7, 'Z');
  pkt.forEach(([x, y, n, f]) => { s += punkt(X(x), Y(y), f || B, 6) + text(X(x) + (x === 8 || x > 0 && x < 4 ? -13 : 13), Y(y) + (y ? -8 : 22), n); });
  if (tippen) for (let x = 0; x <= 8; x++) for (let y = 0; y <= 6; y++) if (x !== 4 || y !== 3) s += ziel(`${x}|${y}`, 'Punkt gesetzt', X(x) - 17, Y(y) - 17, 34, 34);
  return svg(296, 228, s, 'Karogitter mit dem Punkt Z', 400);
}

/* ---------- Bilder für Klasse 7 bis 9 ---------- */
// Geraden y = m·x + n im Feld 0..xm × 0..ym; sy = Schritt auf der y-Achse; dreieck = [x, y, rechts, hoch]
function graf(geraden, { xm = 6, ym = 12, sx = 1, sy = 2, xn = 'x', yn = 'y', pkt = [], dreieck } = {}) {
  const X = x => 40 + x * 224 / xm, Y = y => 196 - y * 160 / ym, k = 'style="font-size:12.5px"'; let s = '';
  for (let x = 0; x <= xm; x += sx) s += linie(X(x), Y(0), X(x), Y(ym), '#c9d3de', 1.2) + text(X(x), 213, x, k);
  for (let y = 0; y <= ym; y += sy) s += linie(X(0), Y(y), X(xm), Y(y), '#c9d3de', 1.2) + (y ? text(33, Y(y) + 4, y, 'style="font-size:12.5px;text-anchor:end"') : '');
  s += linie(40, 196, 276, 196) + linie(40, 196, 40, 26) + text(278, 213, xn, 'style="font-size:13px;text-anchor:end"').replace('x="278" y="213"', 'x="296" y="188"') + text(40, 16, yn, 'style="font-size:13px"');
  geraden.forEach(([m, n, f, name]) => {
    let a = 0, b = xm; if (n + m * b > ym) b = (ym - n) / m; if (m < 0 && n + m * b < 0) b = -n / m;
    s += linie(X(a), Y(n), X(b), Y(n + m * b), f || R, 4) + (name ? text(X(b) - 4, Y(n + m * b) - 8, name, `style="font-size:13px;fill:${f || R}"`) : '');
  });
  if (dreieck) { const [x, y, r, h] = dreieck; s += linie(X(x), Y(y), X(x + r), Y(y), G, 4) + linie(X(x + r), Y(y), X(x + r), Y(y + h), O, 4); }
  pkt.forEach(([x, y]) => { s += punkt(X(x), Y(y), B, 6); });
  return svg(302, 220, s, 'Koordinatensystem mit Gerade', 380);
}
// Rechtwinkliges Dreieck, rechter Winkel unten rechts oder gedreht; namen = [unten, Höhe, schräg]
function rechtwinklig([a, b, c] = [], { tippen, gedreht } = {}) {
  const P = gedreht ? [[40, 130], [220, 130], [104.8, 43.6]] : [[40, 130], [200, 130], [200, 30]];
  const [A, B2, C] = P, S = [[A, B2, gedreht ? c : a], [B2, C, b], [A, C, gedreht ? a : c]], ids = gedreht ? ['h', 'k2', 'k1'] : ['k1', 'k2', 'h'];
  const lage = gedreht ? [[130, 151], [178, 76], [58, 78]] : [[120, 151], [230, 86], [98, 68]];
  const q = gedreht ? [[96, 55.4], [107.8, 64.2], [116.6, 52.4]] : [[185, 130], [185, 115], [200, 115]];
  let s = vieleck(P) + `<path d="M${q.map(x => x.join(' ')).join('L')}" fill="none" stroke="${T}" stroke-width="2"/>`;
  S.forEach(([p, r, n], i) => {
    const l = linie(...p, ...r, tippen ? [B, O, R][i] : T, tippen ? 6 : 3) + (n ? text(...lage[i], n) : ''), mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2;
    s += tippen ? ziel(ids[i], ['Blaue Seite', 'Gelbe Seite', 'Rote Seite'][i], mx - 22, my - 18, 44, 36, l + linie(...p, ...r, 'transparent', 24)) : l;
  });
  return svg(260, 160, s, 'Rechtwinkliges Dreieck', 320);
}
// Dreieck aus zwei Winkeln unten; namen = [links, rechts, oben]
function dreieckbild(a, b, namen) {
  const g = Math.PI / 180, ta = Math.tan(a * g), tb = Math.tan(b * g), w0 = 190, h0 = a === 90 ? w0 * tb : b === 90 ? w0 * ta : w0 * ta * tb / (ta + tb), f = Math.min(1, 150 / h0), w = w0 * f, h = h0 * f;
  const x = 130 - w / 2, sp = a === 90 ? x : x + h / ta, P = [[x, h + 22], [x + w, h + 22], [sp, 22]], M = [(P[0][0] + P[1][0] + sp) / 3, (2 * (h + 22) + 22) / 3];
  const nah = p => { const dx = M[0] - p[0], dy = M[1] - p[1], l = Math.hypot(dx, dy), q = Math.min(34, l * .75); return [p[0] + dx / l * q, p[1] + dy / l * q + 5]; };
  return svg(260, h + 34, vieleck(P) + P.map((p, i) => text(...nah(p), namen[i], 'style="font-size:14px"')).join(''), 'Dreieck', 320);
}
// Drei Seiten: Grundseite c, links b, rechts a
function dreiseit(c, b, a) {
  const e = Math.min(200 / c, 130 / Math.min(a, b)), x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(b * b - x * x), h = y * e;
  const P = [[30, h + 16], [30 + c * e, h + 16], [30 + x * e, 16]];
  return svg(290, h + 42, vieleck(P) + text(30 + c * e / 2, h + 36, c + ' cm') + text(6 + x * e / 2, h / 2 + 8, b + ' cm') + text(56 + (c + x) * e / 2, h / 2 + 12, a + ' cm'), 'Dreieck mit drei Seiten', 330);
}
// 'para' | 'dreieck' | 'trapez' mit Höhe; namen = { g, h, s, c }
function hoehenbild(art, { g, h, s: sch, c }) {
  const P = { para: [[70, 30], [230, 30], [190, 120], [30, 120]], dreieck: [[80, 30], [220, 120], [30, 120]], trapez: [[80, 30], [170, 30], [220, 120], [30, 120]] }[art], x = P[0][0];
  let s = vieleck(P) + linie(x, 30, x, 120, R, 3, 'stroke-dasharray="6 5"') + text(x + 8, 82, h, `style="fill:${R};text-anchor:start"`) + text((30 + P[P.length - 2][0]) / 2, 141, g);
  if (sch) s += text(38, 70, sch, 'style="text-anchor:end"'); if (c) s += text(125, 22, c);
  return svg(270, 150, s, { para: 'Parallelogramm', dreieck: 'Dreieck', trapez: 'Trapez' }[art], 320);
}
// Waage im Gleichgewicht: k Kisten und e Kugeln links, r Kugeln rechts
function waage(k, e, r) {
  const kugeln = (n, x, sp) => Array.from({ length: n }, (_, i) => punkt(x + i % sp * 15, 81 - Math.floor(i / sp) * 15, O, 6.5)).join('');
  let s = ''; for (let i = 0; i < k; i++) s += `<rect x="${8 + i * 27}" y="64" width="24" height="24" rx="3" fill="${MITTE}" stroke="${G}" stroke-width="2"/>` + text(20 + i * 27, 81, 'x');
  s += kugeln(e, 18 + k * 27, Math.max(1, Math.min(4, Math.floor((134 - k * 27) / 15)))) + kugeln(r, 176, 8);
  s += linie(4, 91, 142, 91, T, 4) + linie(162, 91, 296, 91, T, 4) + linie(73, 91, 73, 106) + linie(229, 91, 229, 106) + linie(73, 106, 229, 106, T, 4) + `<path d="M151 106l-16 26h32z" fill="${T}"/>`;
  return svg(300, 136, s, `Waage: links ${k} Kisten und ${e} Kugeln, rechts ${r} Kugeln`, 400).replace('0 0 300 136', '0 26 300 110');
}
// Dreiecksprisma, 90×90
const DREIECKSPRISMA = () => vieleck([[8, 76], [26, 36], [70, 20], [52, 60]], HELL) + vieleck([[26, 36], [70, 20], [88, 60], [44, 76]], MITTE) + vieleck([[8, 76], [44, 76], [26, 36]]);
// Kreis mit r oder d
function kreisbild(art, t) {
  return svg(170, 150, `<circle cx="85" cy="75" r="66" fill="${H}" stroke="${G}" stroke-width="2.5"/>` + linie(art === 'd' ? 19 : 85, 75, 151, 75, R, 4) + punkt(85, 75, T, 5) + text(art === 'd' ? 85 : 118, 66, t), 'Kreis', 210);
}
// Zylinder mit Radius und Höhe
const dose = (r, h) => svg(200, 160, `<path d="M40 34V126A50 16 0 0 0 140 126V34" fill="${H}" stroke="${G}" stroke-width="2.5"/><ellipse cx="90" cy="34" rx="50" ry="16" fill="${HELL}" stroke="${G}" stroke-width="2.5"/>` + linie(90, 34, 140, 34, R, 3) + punkt(90, 34, T, 3.5) + text(148, 33, r, `style="text-anchor:start;fill:${R}"`) + text(150, 86, h, 'style="text-anchor:start"'), 'Dose', 250);
// Türme aus Steinen
const tuerme = w => svg(w.length * 56 + 8, Math.max(...w) * 20 + 28, w.map((n, i) => Array.from({ length: n }, (_, k) => `<rect x="${10 + i * 56}" y="${Math.max(...w) * 20 - k * 20 - 16}" width="40" height="18" rx="3" fill="${MITTE}" stroke="${G}" stroke-width="2"/>`).join('') + text(30 + i * 56, Math.max(...w) * 20 + 21, n)).join(''), 'Türme aus Steinen');

/* ---------- Antworten, die in jedem Chat gleich sind ---------- */
const allgemein = [
  [/\bki\b|roboter|\becht|wer bist/, 'Ich bin der Rechenheld-Bot. Meine Fragen und Tipps sind vorbereitet.'],
  [/^(hallo|hi|hey)\b/, 'Hallo! 👋'],
];
const chat = (datei, d) => { (window.VIDEO_CHATS = window.VIDEO_CHATS || {})[datei] = { hallo: 'Hey! 👋 Hast du das Video gesehen? Dann zeig mir, was du verstanden hast.<br><b>Womit starten wir?</b>', ...d, lexikon: [...d.lexikon, ...allgemein] }; };

return { zuf, einer, mische, fmt, komma, euro, gleich, bruch, NENNER, zahl, zeit, tipp, wahl, chat, svg, text, linie, punkt, vieleck, ziel, rechteck, strahl, spruenge, tafel, kreise, streifen, hundert, koordinaten, spiegel, netz, falte, quader, KOERPER, VIERECKE, form, einzeln, auswahl, abc, linienpaar, ggt, bruchf, rechnung, punkte, karten, gerade, thermometer, vierfeld, saeulen, striche, tabelle, winkel, winkelbild, gradmesser, kreisteile, eckform, stapel, malfeld, buchstabe, drehgitter, graf, rechtwinklig, dreieckbild, dreiseit, hoehenbild, waage, DREIECKSPRISMA, kreisbild, dose, tuerme, farbe: { G, H, T, R, B, O, HELL, MITTE, VOLL } };
})();
