/* Fragen für den Chat zum Video 1 „Brüche und Kommazahlen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, bruch, NENNER, zahl, wahl, streifen, hundert, svg } = VCB;
const echt = () => { const n = einer([4, 5, 6, 8, 10]); return [einer([...Array(n - 3)].map((_, i) => i + 2)), n]; };
const faerben = () => {
  let z, n; do [z, n] = echt(); while (2 * z === n);
  return { art: 'faerben', video: [8, 20.1], q: `<b>Färbe ${bruch(z, n)}.</b> Tippe auf die Felder.`, bild: streifen(n, [], { faerben: true }), pruefe: k => k === z || (k === n - z ? 'Du hast den Rest gefärbt. Was sagt die Zahl <b>oben</b>?' : k === 0 ? 'Tippe auf die Felder. Sie werden grün.' : `Der Streifen hat ${n} Felder. Wie viele davon nimmst du?`),
    tipps: ['Die Zahl <b>oben</b> (Zähler) sagt, wie viele Teile du nimmst.', `Färbe ${z} von ${n} Feldern.`], lob: `${z} von ${n} gleich großen Teilen.`, loesung: `So sind ${bruch(z, n)} gefärbt:` + streifen(n, [[z, '#5fb487']]) };
};
const ablesen = () => {
  let z, n; do [z, n] = echt(); while (2 * z === n);
  return { art: 'bruch', video: [8, 20.1], q: '<b>Welcher Bruchteil ist gelb?</b> Schreibe zum Beispiel 1/2.', bild: streifen(n, [[z, '#f5b82e']]), pruefe: b => { const o = b.g * b.n + b.z, u = b.n; return o * n === z * u || (o === n && u === z ? 'Zähler und Nenner sind <b>vertauscht</b>.' : o === z && u === n - z ? `Unten stehen <b>alle</b> Teile, nicht nur die weißen.` : o === n - z && u === n ? 'Das ist der weiße Teil.' : undefined); },
    tipps: ['Wie viele Teile gibt es <b>insgesamt</b>? Das ist der Nenner unten.', `Unten steht ${n}. Oben stehen die gelben Teile.`], lob: `${z} von ${n} Teilen: ${bruch(z, n)}.`, loesung: `${z} von ${n} Teilen sind gelb: ${bruch(z, n)}.` };
};
const gerecht = () => {
  const n = einer([3, 4, 5]), ja = Math.random() < .4, W = ja ? Array(n).fill(270 / n) : { 3: [50, 110, 110], 4: [30, 60, 90, 90], 5: [30, 50, 50, 70, 70] }[n]; let x = 4;
  const bild = svg(280, 74, W.map((w, i) => { const r = `<rect x="${x}" y="4" width="${w}" height="64" fill="${i ? '#fff' : '#5fb487'}" stroke="#1d2430" stroke-width="2.5"/>`; x += w; return r; }).join(''), 'Geteiltes Rechteck', 360);
  return wahl({ video: [21.4, 36.2], q: `<b>Ist hier genau ${bruch(1, n)} gefärbt?</b>`, bild, r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ja ? 'Nein' : 'Ja', ja ? 'Alle Teile sind gleich groß.' : 'Schau auf die <b>Größe</b> der Teile.']], tipps: ['Wäre das <b>gerecht</b> geteilt?'], lob: ja ? 'Alle Teile sind gleich groß.' : 'Die Teile sind nicht gleich groß.', loesung: ja ? `<b>Ja.</b> Es sind ${n} gleich große Teile.` : '<b>Nein.</b> Bei einem Bruch müssen alle Teile gleich groß sein.' });
};
const anteil = () => { const n = einer([3, 4, 5, 6]), z = zuf(2, n - 1), t = zuf(2, 7); return [z, n, t, n * t]; };
const erster = () => {
  const [z, n, , g] = anteil();
  return wahl({ video: [44.8, 58.6], q: `Du suchst ${bruch(z, n)} von ${g} €.<br><b>Womit fängst du an?</b>`, r: `${g} : ${n}`, falsch: [[`${g} : ${z}`, 'In wie viele gleiche Teile teilst du? Schau nach <b>unten</b>.'], [`${g} − ${n}`, 'Du verteilst das Geld in gleiche Haufen. Was rechnest du dafür?']], tipps: ['Verteile das Geld zuerst in <b>gleiche Haufen</b>.', 'Geteilt durch unten, mal oben.'], lob: `So bekommst du ${bruch(1, n)}.`, loesung: `<b>${g} : ${n}</b>. So bekommst du ${bruch(1, n)}.` });
};
const teil = () => {
  const [z, n, t, g] = anteil(), [ic, w] = einer([['🍎', 'Äpfeln'], ['🍓', 'Erdbeeren'], ['⚽', 'Bällen'], ['✏️', 'Stiften']]);
  const bild = svg(n * 56 + 4, 24 + Math.ceil(t / 2) * 24, [...Array(n)].map((_, i) => `<rect x="${4 + i * 56}" y="3" width="48" height="${16 + Math.ceil(t / 2) * 24}" rx="8" fill="${i < z ? '#d2ebde' : '#fff'}" stroke="#1f7a4d" stroke-width="2"/>` + [...Array(t)].map((_, k) => `<text x="${8 + i * 56 + k % 2 * 21}" y="${27 + Math.floor(k / 2) * 24}" font-size="17">${ic}</text>`).join('')).join(''), 'Gleiche Gruppen');
  return zahl({ video: [44.8, 76.1], q: `<b>Wie viele sind ${bruch(z, n)} von ${g} ${w}?</b> ${ic}`, r: z * t, nah: [[t, `Das ist erst ${bruch(1, n)}. Du brauchst ${z} davon.`], [g - z * t, 'Das ist der <b>Rest</b>.'], [g / z, 'Teile durch die Zahl <b>unten</b>.'], [g * z, 'Erst <b>teilen</b>, dann malnehmen.']].filter(x => x[0] !== z * t),
    tipps: [`Verteile ${g} in <b>${n}</b> gleiche Gruppen.`, 'Nimm die grünen Gruppen:' + bild], lob: `${g} : ${n} = ${t} und ${t} · ${z} = <b>${z * t}</b>.`, loesung: `${g} : ${n} = ${t} und ${t} · ${z} = <b>${z * t}</b>:` + bild });
};
const paar = () => { const a = zuf(4, 9), b = zuf(2, a - 1) * 10 + zuf(1, 9); return [a, b, '0,' + a, '0,' + b]; };
const groesser = () => {
  const [a, b, x, y] = paar();
  return wahl({ video: [82.7, 121.3], q: '<b>Welche Zahl ist größer?</b>', r: x, fest: mische([x, y]), falsch: [[y, `${b} ist mehr als ${a}. Aber hier steht ein <b>Komma</b> davor.`]], tipps: ['Häng eine Null an, bis beide <b>gleich lang</b> sind.'], lob: `${x}0 ist mehr als ${y}.`, loesung: `<b>${x}</b> ist größer:` + hundert(a * 10, b) });
};
const feld = () => {
  const v = einer([zuf(2, 9) * 10 + zuf(1, 9), zuf(2, 9)]);
  return zahl({ video: [98.1, 108.8], q: 'Das ganze Quadrat ist 1.<br><b>Welche Kommazahl ist gefärbt?</b>', bild: hundert(v), r: v / 100, nah: [[v, 'So viele Kästchen sind es. Das ganze Quadrat ist aber <b>1</b>.'], [v / 10, v < 10 ? 'Ein ganzer Streifen ist 0,1. Hier ist es <b>weniger</b>.' : 'Es ist weniger als ein ganzes Quadrat.']], tipps: ['Ein Streifen ist ein <b>Zehntel</b>: 0,1. Ein Kästchen ist ein <b>Hundertstel</b>: 0,01.', `${Math.floor(v / 10)} Streifen und ${v % 10} Kästchen.`], lob: `${v} von 100 Kästchen: <b>${komma(v / 100)}</b>.`, loesung: `${v} von 100 Kästchen: <b>${komma(v / 100)}</b>.` });
};
const nullen = () => {
  const a = zuf(2, 8);
  return wahl({ video: [113.3, 121.3], q: `Du hängst eine Null an: Aus 0,${a} wird 0,${a}0.<br><b>Wird die Zahl größer?</b>`, r: 'Nein, sie bleibt gleich', falsch: [['Ja, zehnmal so groß', 'Das gilt bei ganzen Zahlen. Schau ins Hunderterfeld:' + hundert(a * 10)], ['Ja, ein bisschen', `Vergleiche ${a} Streifen mit ${a}0 Kästchen.`]], tipps: [`0,${a} sind ${a} Streifen. Wie viele Kästchen sind das?`], lob: `${a} Zehntel sind ${a}0 Hundertstel.`, loesung: `<b>Nein.</b> ${a} Zehntel sind ${a}0 Hundertstel.` });
};
VCB.chat('1-brueche-und-kommazahlen', {
  teile: [
    { t: 'Was ist ein Bruch?', video: [5.4, 36.2], weiter: ['3-bruch-ablesen.html', 'Bruch ablesen'], fragen: [faerben, ablesen, gerecht] },
    { t: 'Bruchteil von einer Zahl', video: [37.5, 76.1], weiter: ['4-kekse-verteilen.html', 'Kekse verteilen'], fragen: [erster, teil] },
    { t: '0,5 oder 0,35?', video: [77.4, 138.3], weiter: ['9-dezimalzahlen-vergleichen.html', 'Dezimalzahlen vergleichen'], fragen: [feld, nullen, groesser] },
  ],
  lexikon: [
    [/nenner/, 'Der <b>Nenner</b> steht unten. Er sagt, in wie viele gleiche Teile du teilst.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Er sagt, wie viele Teile du nimmst.'], [/zehntel|hundertstel|komma/, 'Nach dem Komma kommen <b>Zehntel</b>, dann <b>Hundertstel</b>.'], [/bruchteil|von einer/, 'Geteilt durch <b>unten</b>, mal <b>oben</b>.'], [/bruch/, 'Ein <b>Bruch</b> ist ein Teil vom Ganzen. Alle Teile sind gleich groß.'],
  ],
});
})();
