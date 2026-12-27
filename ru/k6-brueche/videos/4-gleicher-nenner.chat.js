/* Fragen für den Chat zum Video 4 „Gleicher Nenner“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, ggt, bruch, NENNER, zahl, wahl, bruchf, streifen, farbe } = VCB;
const { VOLL: V, O } = farbe, summe = () => { const n = zuf(7, 13), a = zuf(2, n - 4), b = zuf(1, n - a - 1); return [a, b, n]; }, rest = () => { const n = zuf(7, 13), a = zuf(4, n - 1), b = zuf(1, a - 1); return [a, b, n]; };
const plus = () => {
  const [a, b, n] = summe();
  return bruchf({ video: [0, 40.1], q: `Am Zaun sind ${bruch(a, n)} blau und ${bruch(b, n)} gelb. 🎨<br><b>Welcher Bruchteil ist gestrichen?</b>`, bild: streifen(n, [[a, V], [b, O]]), z: a + b, n, nah: [[a + b, 2 * n, `Zähle die Bretter im Bild. Sind es ${2 * n} geworden?`], [n - a - b, n, 'Das ist der weiße Teil.']], tipps: ['Zähle die farbigen Bretter.', `Oben ${a} + ${b}. Der Nenner bleibt ${n}.`], lob: `${a} + ${b} = ${a + b}. Der Nenner bleibt ${n}.`, loesung: `${bruch(a, n)} + ${bruch(b, n)} = ${bruch(a + b, n)}.` });
};
const irrtum = () => {
  const [a, b, n] = summe(), name = einer(['Tom', 'Mia', 'Can', 'Lea']);
  return wahl({ video: [21.6, 40.1], q: `${name} rechnet: ${bruch(a, n)} + ${bruch(b, n)} = ${bruch(a + b, 2 * n)}<br><b>Was sagst du?</b>`, r: 'Der Nenner bleibt gleich', falsch: [['Das stimmt', 'Bekommt der Zaun neue Bretter, wenn du ihn streichst?'], ['Oben ist etwas falsch', `Oben stimmt: ${a} + ${b} = ${a + b}. Schau nach <b>unten</b>.`]], tipps: ['Der Nenner zählt <b>alle</b> Bretter. Werden es mehr?', 'Schau ins Bild:' + streifen(n, [[a, V], [b, O]])], lob: `Es sind immer noch ${NENNER[n]}.`, loesung: `<b>Der Nenner bleibt gleich.</b> Richtig ist ${bruch(a + b, n)}.` });
};
const luecke = () => {
  const [a, b, n] = summe();
  return zahl({ video: [21.6, 40.1], q: `${bruch(a, n)} + ${bruch('?', n)} = 1<br><b>Welche Zahl fehlt?</b>`, r: n - a, nah: [[1 - a, 'Schreibe die 1 als Bruch.'], [n, `${n} ${NENNER[n]} sind schon das Ganze.`]], tipps: [`1 Ganzes = ${bruch(n, n)}`, `${a} + ? = ${n}`], lob: `${a} + ${n - a} = ${n}. Das ist ein Ganzes.`, loesung: `Es fehlt die <b>${n - a}</b>, denn ${a} + ${n - a} = ${n}.` });
};
const minus = () => {
  const [a, b, n] = rest();
  return bruchf({ video: [40.1, 61.1], q: `${bruch(a, n)} vom Riegel sind da. Du isst ${bruch(b, n)}. 🍫<br><b>Wie viel bleibt?</b>`, bild: streifen(n, [[a, V]], { weg: b }), z: a - b, n, nah: [[a + b, n, 'Es wird etwas <b>weggenommen</b>.'], [a, n, 'Die Stücke mit Kreuz sind weg.'], [a - b, 0, 'Der Nenner bleibt gleich.']], tipps: ['Zähle die farbigen Stücke <b>ohne</b> Kreuz.', `Oben ${a} − ${b}. Der Nenner bleibt ${n}.`], lob: `${a} − ${b} = ${a - b}. Der Nenner bleibt ${n}.`, loesung: `${bruch(a, n)} − ${bruch(b, n)} = ${bruch(a - b, n)}.` });
};
const kuerze = () => {
  const [n, e] = einer([[12, 4], [12, 8], [12, 6], [10, 4], [10, 6], [15, 5], [15, 10], [9, 3], [9, 6], [8, 4]]), m = zuf(1, n - e - 1), a = e + m;
  return bruchf({ video: [40.1, 72.2], q: `${bruch(a, n)} − ${bruch(m, n)}<br><b>Rechne aus und kürze so weit wie möglich.</b>`, z: e, n, form: 'kuerzen', nah: [[a + m, n, 'Es ist eine <b>Minusaufgabe</b>.']], tipps: ['Rechne zuerst nur die Zähler.', `Du bekommst ${bruch(e, n)}. Welche Zahl passt in ${e} und in ${n}?`], lob: `${bruch(e, n)}, gekürzt mit ${ggt(e, n)}.`, loesung: `${bruch(e, n)}, gekürzt mit ${ggt(e, n)}: ${bruch(e / ggt(e, n), n / ggt(e, n))}.` });
};
const geht = () => {
  const n = einer([5, 7, 8, 9]), m = n + 1, ja = Math.random() < .5;
  return wahl({ video: [61.1, 72.2], q: `${bruch(2, n)} + ${bruch(3, ja ? n : m)}<br><b>Kannst du sofort die Zähler addieren?</b>`, r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ja ? 'Nein' : 'Ja', 'Schau auf die <b>Nenner</b>. Sind sie gleich?']], tipps: ['Sind alle Stücke <b>gleich groß</b>?'], lob: ja ? 'Die Nenner sind gleich.' : 'Die Stücke sind verschieden groß.', loesung: ja ? '<b>Ja.</b> Die Nenner sind gleich.' : '<b>Nein.</b> Die Nenner sind verschieden, also auch die Stücke.' });
};
VCB.chat('4-gleicher-nenner', {
  teile: [
    { t: 'Brüche plus', video: [0, 40.1], weiter: ['7-schokolade-teilen.html', 'Eine Tafel für zwei'], fragen: [plus, irrtum, luecke] },
    { t: 'Brüche minus', video: [40.1, 72.2], weiter: ['7-schokolade-teilen.html', 'Eine Tafel für zwei'], fragen: [minus, geht, kuerze] },
  ],
  lexikon: [[/kuerz/, '<b>Kürzen</b>: oben und unten durch dieselbe Zahl teilen.'], [/nenner/, 'Der <b>Nenner</b> steht unten. Beim Plus und Minus bleibt er gleich.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Mit ihm rechnest du.'], [/plus|minus|addier|subtrahier|rechne/, 'Rechne nur die Zähler. Der Nenner bleibt gleich.']],
});
})();
