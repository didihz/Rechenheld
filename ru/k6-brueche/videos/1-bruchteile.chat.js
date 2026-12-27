/* Fragen für den Chat zum Video 1 „Bruchteile“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, bruch, NENNER, zahl, wahl, bruchf, streifen, svg, farbe } = VCB;
const V = farbe.VOLL;
// ein Kreis mit n gleichen Stücken, z gefärbt
const kuchen = (z, n) => svg(120, 120, [...Array(n)].map((_, i) => { const P = k => { const a = 2 * Math.PI * k / n - Math.PI / 2; return `${(60 + 54 * Math.cos(a)).toFixed(1)} ${(60 + 54 * Math.sin(a)).toFixed(1)}`; }; return `<path d="M60 60L${P(i)}A54 54 0 0 1 ${P(i + 1)}Z" fill="${i < z ? V : '#fff'}" stroke="${farbe.T}" stroke-width="2.5"/>`; }).join(''), `Kuchen mit ${n} Stücken, ${z} gefärbt`, 170);
const echt = (a = 5, b = 11) => { let z, n; do { n = zuf(a, b); z = zuf(2, n - 1); } while (2 * z === n || VCB.ggt(z, n) > 1); return [z, n]; };
const alle = () => {
  const [z, n] = echt(5, 10);
  return zahl({ video: [16.9, 27.9], q: 'So viel Kuchen ist noch da. 🍰<br><b>Welche Zahl kommt unten in den Bruch?</b>', bild: kuchen(z, n), r: n, nah: [[z, 'Das sind nur die gefärbten Stücke. Die kommen nach <b>oben</b>.'], [n - z, 'Das sind nur die weißen Stücke.']], tipps: ['Unten steht der <b>Nenner</b>. Er zählt <b>alle</b> Stücke.'], lob: `${n} gleich große Stücke. Der <b>Nenner</b> ist ${n}.`, loesung: `Unten steht die <b>${n}</b>. Der Nenner zählt alle Stücke.` });
};
const lesen = () => {
  const [z, n] = echt();
  return bruchf({ video: [16.9, 44.4], q: '<b>Welcher Bruchteil ist gefärbt?</b> Schreibe zum Beispiel 1/2.', bild: Math.random() < .5 ? kuchen(z, n) : streifen(n, [[z, V]]), z, n, nah: [[z, n - z, 'Unten stehen <b>alle</b> Teile, nicht nur die weißen.'], [n - z, n, 'Das ist der <b>weiße</b> Teil.']], tipps: ['Zähle zuerst <b>alle</b> Teile. Das kommt nach unten.', `Unten steht ${n}. Oben stehen die gefärbten Teile.`], lob: `${z} von ${n} Teilen sind gefärbt.`, loesung: `${z} von ${n} Teilen sind gefärbt: ${bruch(z, n)}.` });
};
const fehlt = () => {
  const [z, n] = echt();
  return bruchf({ video: [44.4, 55.5], q: `${bruch(z, n)} vom Riegel sind noch da. 🍫<br><b>Welcher Bruchteil fehlt bis zum Ganzen?</b>`, z: n - z, n, nah: [[z, n, 'So viel ist noch <b>da</b>. Wie viel fehlt?'], [n, n, 'Das ist der ganze Riegel.']], tipps: [`Der ganze Riegel hat ${n} Stücke.`, 'Zähle die weißen Stücke:' + streifen(n, [[z, V]])], lob: `${bruch(z, n)} + ${bruch(n - z, n)} = ${bruch(n, n)} = 1.`, loesung: `Es fehlen ${bruch(n - z, n)}:` + streifen(n, [[z, V]]) });
};
const gerecht = () => {
  const n = einer([3, 4, 5]), ja = Math.random() < .4, W = ja ? Array(n).fill(270 / n) : { 3: [40, 115, 115], 4: [100, 45, 80, 45], 5: [30, 60, 60, 60, 60] }[n]; let x = 4;
  const bild = svg(280, 62, W.map((w, i) => { const r = `<rect x="${x}" y="4" width="${w}" height="52" fill="${i ? '#fff' : V}" stroke="#1d2430" stroke-width="2.5"/>`; x += w; return r; }).join(''), 'Geteiltes Rechteck', 360);
  return wahl({ video: [55.5, 67.9], q: `<b>Ist genau ${bruch(1, n)} gefärbt?</b>`, bild, r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ja ? 'Nein' : 'Ja', ja ? 'Alle Teile sind gleich groß.' : 'Schau auf die <b>Größe</b> der Teile.']], tipps: ['Wäre das <b>gerecht</b> geteilt?'], lob: ja ? 'Alle Teile sind gleich groß.' : 'Die Teile sind verschieden groß.', loesung: ja ? `<b>Ja.</b> Es sind ${n} gleich große Teile.` : '<b>Nein.</b> Bei einem Bruch müssen alle Teile gleich groß sein.' });
};
const faerben = () => {
  const [z, n] = echt(5, 9);
  return { art: 'faerben', video: [27.9, 44.4], q: `Jetzt du: <b>Färbe so, dass genau ${bruch(n - z, n)} weiß bleiben.</b>`, bild: streifen(n, [], { faerben: true }), pruefe: k => k === z || (k === n - z ? 'So viele sollen <b>weiß</b> bleiben.' : k === 0 ? 'Tippe auf die Felder. Sie werden farbig.' : `Zähle die weißen Felder. Es sind ${n - k}.`), tipps: [`Der Streifen hat ${n} Felder. Wie viele bleiben weiß?`, `${n - z === 1 ? '1 Feld bleibt' : n - z + ' Felder bleiben'} weiß. Färbe den Rest.`], lob: `${z} gefärbt, ${n - z} weiß: zusammen ${bruch(n, n)}.`, loesung: `So bleiben ${bruch(n - z, n)} weiß:` + streifen(n, [[z, V]]) };
};
const wort = () => {
  const [z, n] = echt(), oben = Math.random() < .5;
  return wahl({ video: [16.9, 79.2], q: `Bei ${bruch(z, n)}: <b>Wie heißt die Zahl ${oben ? 'oben' : 'unten'}?</b>`, r: oben ? 'Zähler' : 'Nenner', fest: ['Zähler', 'Nenner'], falsch: [[oben ? 'Nenner' : 'Zähler', oben ? `Der Nenner <b>nennt</b> die Art der Stücke: ${NENNER[n]}. Er steht unten.` : 'Der Zähler <b>zählt</b> die gefärbten Stücke. Er steht oben.']], tipps: ['Der <b>Zähler</b> zählt. Der <b>Nenner</b> nennt den Namen der Stücke.'], lob: oben ? 'Er zählt die gefärbten Stücke.' : `Er nennt die Stücke: ${NENNER[n]}.`, loesung: oben ? '<b>Zähler</b>: Er zählt die Stücke.' : `<b>Nenner</b>: Er nennt die Stücke: ${NENNER[n]}.` });
};
VCB.chat('1-bruchteile', {
  teile: [
    { t: 'Einen Bruch lesen', video: [0, 44.4], weiter: ['1-bruchteile-faerben.html', 'Bruchteile färben'], fragen: [alle, lesen, wort] },
    { t: 'Bis zum Ganzen', video: [44.4, 79.2], weiter: ['1-bruchteile-faerben.html', 'Bruchteile färben'], fragen: [fehlt, faerben, gerecht] },
  ],
  lexikon: [[/nenner/, 'Der <b>Nenner</b> steht unten. Er sagt, wie viele gleich große Teile es sind.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Er zählt die gefärbten Teile.'], [/ganze/, 'Ein <b>Ganzes</b> sind alle Teile zusammen: ' + bruch(7, 7) + ' = 1.'], [/bruch/, 'Ein <b>Bruch</b> ist ein Teil vom Ganzen. Alle Teile sind gleich groß.']],
});
})();
