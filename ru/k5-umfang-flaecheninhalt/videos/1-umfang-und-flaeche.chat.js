/* Fragen für den Chat zum Video 1 „Umfang und Flächeninhalt“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, rechteck, svg, text } = VCB;
// Seiten so, dass Umfang, Fläche und Summe verschieden sind
const seiten = (max = 9) => { let a, b; do { a = zuf(4, max); b = zuf(2, 6); } while (a <= b || a * b === 2 * (a + b)); return [a, b]; };
const legen = () => {
  const [a, b] = seiten(8);
  return zahl({ video: [12.6, 30.5], q: 'Das Rechteck ist noch nicht fertig ausgelegt.<br><b>Wie viele Quadrate passen hinein?</b>', bild: rechteck(a, b, { raster: 'rand' }), r: a * b, nah: [[a + b - 1, 'So viele liegen schon da. Wie viele passen <b>insgesamt</b>?'], [a + b, 'Nicht plus. Wie viele <b>Reihen</b> gibt es?'], [2 * (a + b), 'Das ist der Rand. Gesucht ist alles <b>innen</b>.']],
    tipps: ['Wie viele passen in <b>eine Reihe</b>?', `${a} in einer Reihe. Und ${b} Reihen.`], lob: `${b} Reihen mit je ${a}: ${a} · ${b} = <b>${a * b}</b>.`, loesung: `${a} · ${b} = <b>${a * b}</b>:` + rechteck(a, b, { raster: 'voll' }) });
};
const flaeche = () => {
  const [a, b] = seiten(12);
  return zahl({ video: [37.7, 62.5], q: '<b>Wie groß ist der Flächeninhalt?</b>', bild: rechteck(a, b, { oben: a + ' cm', links: b + ' cm', innen: 'A = ?' }), r: a * b, nah: [[a + b, 'Du hast plus gerechnet. Denk an <b>Reihen</b> aus Quadraten.'], [2 * (a + b), 'Das ist der <b>Umfang</b>. Gesucht ist die Fläche.'], [2 * a * b, 'Doppelt so viel. Länge mal Breite reicht.']],
    tipps: ['Stell dir <b>Reihen</b> aus kleinen Quadraten vor.', 'Länge <b>mal</b> Breite.'], lob: `${a} · ${b} = <b>${a * b} cm²</b>.`, loesung: `Länge mal Breite: ${a} · ${b} = <b>${a * b} cm²</b>.` });
};
const doppelt = () => {
  const [a, b] = seiten(8);
  return wahl({ video: [20.9, 42.3], q: `Ein Beet ist ${a} m lang und ${b} m breit. Du machst es <b>doppelt so lang</b>.<br><b>Was passiert mit der Fläche?</b>`, r: 'Sie wird doppelt so groß', falsch: [['Sie wird um 2 m² größer', 'Zeichne es. Wie viele Quadrate kommen dazu?'], ['Sie bleibt gleich', 'Es kommen Quadrate dazu. Wie viele?']], tipps: ['Mach eine <b>Skizze</b>.', `Vorher ${a} · ${b}, nachher ${2 * a} · ${b}.`], lob: `Aus ${a * b} m² werden ${2 * a * b} m².`, loesung: `<b>Sie wird doppelt so groß.</b> Aus ${a * b} m² werden ${2 * a * b} m².` });
};
const ameise = () => {
  const [a, b] = seiten(9);
  return zahl({ video: [66.5, 89], q: 'Eine Ameise läuft einmal außen herum. 🐜<br><b>Wie viele cm läuft sie?</b>', bild: rechteck(a, b, { oben: a + ' cm', links: b + ' cm', farbe: '#fff' }), r: 2 * (a + b), nah: [[a + b, 'Das ist erst der halbe Weg. Wie viele Seiten gibt es?'], [a * b, 'Das ist die <b>Fläche</b>. Die Ameise läuft nur am Rand.'], [2 * a + b, 'Eine Seite fehlt noch.'], [a + 2 * b, 'Eine Seite fehlt noch.']],
    tipps: ['Fahre mit dem Finger außen herum. Wie viele Seiten?', `${a} + ${b} + ${a} + ${b}`], lob: `2 · ${a} + 2 · ${b} = <b>${2 * (a + b)} cm</b>.`, loesung: `2 · ${a} + 2 · ${b} = <b>${2 * (a + b)} cm</b>.` });
};
const quadrat = () => {
  const s = einer([3, 5, 6, 7, 8, 9, 10]);
  return zahl({ video: [71.3, 89], q: `Ein Quadrat hat ${s} cm lange Seiten.<br><b>Wie viele cm ist der Umfang?</b>`, r: 4 * s, nah: [[s * s, 'Das ist die <b>Fläche</b>. Gesucht ist der Rand.'], [2 * s, 'Das sind nur zwei Seiten.'], [3 * s, 'Eine Seite fehlt noch.']], tipps: ['Wie viele Seiten hat ein Quadrat?', 'Alle vier Seiten sind gleich lang.'], lob: `4 · ${s} cm = <b>${4 * s} cm</b>.`, loesung: `Vier gleiche Seiten: 4 · ${s} cm = <b>${4 * s} cm</b>.` });
};
const SITUATION = [['Du streichst eine Wand. 🖌️', 1], ['Du klebst eine Borte rund um dein Zimmer.', 0], ['Du säst Rasen. 🌱', 1], ['Ein Hase bekommt einen Zaun. 🐰', 0], ['Du rahmst ein Bild ein. 🖼️', 0], ['Du legst Fliesen in der Küche.', 1], ['Du läufst einmal um den Sportplatz. 🏃', 0], ['Du beklebst einen Tisch mit Folie.', 1], ['Du nähst Spitze an den Rand einer Decke.', 0]];
const rand = () => {
  const [s, f] = einer(SITUATION), r = f ? 'Den Flächeninhalt' : 'Den Umfang';
  return wahl({ video: [93.7, 110.6], q: `${s}<br><b>Was brauchst du?</b>`, r, fest: ['Den Umfang', 'Den Flächeninhalt'], falsch: [[f ? 'Den Umfang' : 'Den Flächeninhalt', f ? 'Hier wird alles <b>innen</b> bedeckt.' : 'Hier geht es nur um den <b>Rand</b>.']], tipps: ['Geht es <b>außen herum</b> oder wird alles <b>ausgefüllt</b>?'], lob: f ? 'Alles innen wird bedeckt.' : 'Es geht außen herum.', loesung: `<b>${r}</b>.` });
};
const einheit = () => {
  const f = Math.random() < .5, n = zuf(12, 40);
  return wahl({ video: [30.8, 42.3], q: `Ein Kind schreibt nur „${n}“. Es hat ${f ? 'den Flächeninhalt' : 'den Umfang'} eines Rechtecks berechnet.<br><b>Welche Einheit fehlt?</b>`, r: f ? 'cm²' : 'cm', fest: ['cm', 'cm²'], falsch: [[f ? 'cm' : 'cm²', f ? 'cm misst eine <b>Länge</b>. Womit legst du eine Fläche aus?' : 'cm² sind kleine <b>Quadrate</b>. Der Umfang ist aber ein Weg.']], tipps: ['Zählst du kleine <b>Quadrate</b> oder misst du einen <b>Weg</b>?'], lob: f ? 'Flächen misst du mit kleinen Quadraten.' : 'Der Umfang ist ein Weg.', loesung: f ? '<b>cm²</b>, also Quadratzentimeter.' : '<b>cm</b>, denn der Umfang ist ein Weg.' });
};
const gaerten = () => {
  const u = einer([10, 9, 8]), [x, y] = mische({ 10: [[6, 4], [8, 2], [7, 3], [9, 1]], 9: [[5, 4], [7, 2], [8, 1]], 8: [[5, 3], [6, 2], [7, 1], [4, 4]] }[u]).slice(0, 2), F = p => p[0] * p[1], links = F(x) > F(y), e = 15;
  const bild = raster => { let X = 40, s = ''; [x, y].forEach(([a, b]) => { s += `<rect x="${X}" y="24" width="${a * e}" height="${b * e}" fill="#a5d6bd" stroke="#8a5a2b" stroke-width="3"/>`; if (raster) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += `<rect x="${X + i * e}" y="${24 + j * e}" width="${e}" height="${e}" fill="none" stroke="#fff"/>`; s += text(X + a * e / 2, 17, a + ' m', 'style="font-size:13px"') + text(X - 18, 24 + b * e / 2 + 5, b + ' m', 'style="font-size:13px"'); X += a * e + 46; }); return svg(X - 34, 92, s, 'Zwei Gärten', 420); };
  return wahl({ video: [112.2, 136], q: `Beide Gärten haben ${2 * u} m Zaun.<br><b>Welcher hat mehr Rasen?</b>`, bild: bild(), r: links ? 'Der linke' : 'Der rechte', fest: ['Der linke', 'Der rechte', 'Beide gleich viel'], falsch: [[links ? 'Der rechte' : 'Der linke', 'Rechne beide Flächen aus.'], ['Beide gleich viel', 'Gleicher Zaun heißt nicht gleicher Rasen. Rechne nach.']], tipps: ['Rechne bei jedem Garten Länge mal Breite.', 'Zähle die Quadrate:' + bild(true)], lob: `Links ${F(x)} m², rechts ${F(y)} m². Gleicher Umfang, andere Fläche.`, loesung: `<b>${links ? 'Der linke' : 'Der rechte'}.</b> Links ${F(x)} m², rechts ${F(y)} m².` });
};
VCB.chat('1-umfang-und-flaeche', {
  teile: [
    { t: 'Flächeninhalt', video: [9.4, 62.5], weiter: ['3-schoko-trick.html', 'Schoko-Trick'], fragen: [legen, flaeche, doppelt] },
    { t: 'Umfang', video: [63.8, 89], weiter: ['4-aussen-herum.html', 'Außen herum'], fragen: [ameise, quadrat] },
    { t: 'Zaun oder Rasen?', video: [90.5, 136], weiter: ['5-rand-oder-innen.html', 'Rand oder innen?'], fragen: [rand, einheit, gaerten] },
  ],
  lexikon: [
    [/umfang|rand|zaun/, 'Der <b>Umfang</b> ist der Weg einmal außen herum.'], [/quadratz|cm2|cm²|einheit/, '<b>1 cm²</b> ist ein Quadrat: 1 cm lang und 1 cm breit.'], [/flaeche|rasen|inhalt/, 'Der <b>Flächeninhalt</b> sagt, wie viele Quadrate hineinpassen. Beim Rechteck: Länge mal Breite.'],
  ],
});
})();
