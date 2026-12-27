/* Fragen für den Chat zum Video „Flächen berechnen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, hoehenbild } = VCB;
const nicht = (r, l) => l.filter((x, i) => x[0] !== r && l.findIndex(y => y[0] === x[0]) === i);
const schieben = () => wahl({ video: [0, 19.6], q: 'Du schneidest vom Parallelogramm links ein Dreieck ab und legst es rechts an. ✂️<br><b>Was passiert mit der Fläche?</b>', bild: hoehenbild('para', { g: 'g', h: 'h' }), r: 'Sie bleibt gleich', falsch: [['Sie wird kleiner', 'Wirfst du das Dreieck weg oder legst du es wieder an?'], ['Sie wird größer', 'Kommt Papier dazu?']], tipps: ['Probier es mit einem Blatt Papier aus.'], lob: 'Deshalb kannst du wie beim Rechteck rechnen.', loesung: '<b>Sie bleibt gleich.</b> Es ist dasselbe Papier, nur umgelegt.' });
const para = () => {
  const g = zuf(5, 12), h = zuf(3, 8), s = h + 1, r = g * h;
  return zahl({ video: [0, 19.6], q: '<b>Wie groß ist die Fläche?</b> (in cm²)', bild: hoehenbild('para', { g: g + ' cm', h: h + ' cm', s: s + ' cm' }), r, nah: nicht(r, [[g * s, 'Du hast die <b>schräge</b> Seite genommen. Du brauchst die Höhe.'], [r / 2, 'Halbieren musst du nur beim Dreieck.'], [2 * (g + s), 'Das ist der <b>Umfang</b>.'], [g + h, 'Nimm die beiden Zahlen <b>mal</b>.']]), tipps: ['Grundseite mal Höhe. Welche Zahl ist die Höhe?', `${g} · ${h}`], lob: `Die ${s} cm brauchst du nicht.`, loesung: `${g} · ${h} = <b>${r}</b> cm².` });
};
const dreieck = () => {
  const g = zuf(3, 8) * 2, h = zuf(3, 9), r = g * h / 2;
  return zahl({ video: [19.6, 45.6], q: '<b>Wie groß ist die Fläche?</b> (in cm²)', bild: hoehenbild('dreieck', { g: g + ' cm', h: h + ' cm' }), r, nah: nicht(r, [[g * h, 'So groß sind <b>zwei</b> Dreiecke zusammen.'], [g + h, 'Rechne Grundseite <b>mal</b> Höhe.'], [r / 2, 'Du hast einmal zu viel halbiert.']]), tipps: ['Zwei gleiche Dreiecke sind ein Parallelogramm.', `${g} · ${h} = ${g * h}. Und die Hälfte?`], lob: `Die Hälfte von ${g * h}.`, loesung: `${g} · ${h} : 2 = <b>${r}</b> cm².` });
};
const verdoppelt = () => {
  const r = zuf(6, 30);
  return zahl({ video: [19.6, 45.6], q: `Aus <b>zwei gleichen</b> Dreiecken legst du ein Parallelogramm. Es ist ${2 * r} cm² groß.<br><b>Wie groß ist ein Dreieck?</b> (in cm²)`, r, nah: [[4 * r, 'Ein Dreieck ist <b>kleiner</b> als beide zusammen.'], [2 * r, 'So groß sind beide zusammen.']], tipps: ['Beide Dreiecke sind gleich groß.'], lob: 'Ein Dreieck ist immer die Hälfte.', loesung: `${2 * r} : 2 = <b>${r}</b> cm².` });
};
const T = () => { let a, c, h; do { a = zuf(6, 12); c = zuf(2, a - 2); h = zuf(2, 8); } while ((a + c) * h % 2); return [a, c, h]; };
const grund = () => {
  const [a, c] = T();
  return zahl({ video: [45.6, 77], q: `Zwei gleiche Trapeze liegen nebeneinander, eins auf dem Kopf. Sie bilden ein Parallelogramm.<br><b>Wie lang ist die Grundseite?</b> (in cm)`, bild: hoehenbild('trapez', { g: a + ' cm', c: c + ' cm', h: 'h' }), r: a + c, nah: nicht(a + c, [[2 * a, 'Das zweite Trapez steht auf dem <b>Kopf</b>. Welche Seite liegt dann unten?'], [a * c, 'Die Seiten liegen <b>hintereinander</b>.'], [a, 'Daneben liegt noch ein Trapez.']]), tipps: ['Unten liegt einmal die lange und einmal die kurze Seite.'], lob: `${a} + ${c} = ${a + c}.`, loesung: `Lang und kurz zusammen: ${a} + ${c} = <b>${a + c}</b> cm.` });
};
const trapez = () => {
  const [a, c, h] = T(), r = (a + c) * h / 2;
  return zahl({ video: [45.6, 77], q: '<b>Wie groß ist die Fläche?</b> (in cm²)', bild: hoehenbild('trapez', { g: a + ' cm', c: c + ' cm', h: h + ' cm' }), r, nah: nicht(r, [[(a + c) * h, 'So groß sind <b>zwei</b> Trapeze. Nimm die Hälfte.'], [a * h, 'Du hast nur die <b>lange</b> Seite genommen.'], [a * c * h / 2, 'Die beiden parallelen Seiten werden <b>zusammengezählt</b>.'], [a + c * h / 2, 'Rechne zuerst die Klammer: a + c.']]), tipps: ['Zähle zuerst die beiden parallelen Seiten zusammen.', `${a + c} · ${h}, dann die Hälfte.`], lob: `(${a} + ${c}) · ${h} : 2`, loesung: `${a + c} · ${h} : 2 = <b>${r}</b> cm².` });
};
VCB.chat('1-flaechenberechnung', {
  teile: [
    { t: 'Schneiden und schieben', video: [0, 19.6], weiter: ['2-schneiden-schieben.html', 'Schneiden und schieben'], fragen: [schieben, para] },
    { t: 'Das Dreieck ist die Hälfte', video: [19.6, 45.6], weiter: ['5-dreieck-rechnen.html', 'Dreieck rechnen'], fragen: [verdoppelt, dreieck] },
    { t: 'Das Trapez', video: [45.6, 77], weiter: ['7-trapez-rechnen.html', 'Trapez rechnen'], fragen: [grund, trapez] },
  ],
  lexikon: [[/trapez/, 'Ein <b>Trapez</b> hat zwei parallele Seiten a und c. Fläche: (a + c) · h : 2.'], [/parallelogramm/, 'Beim <b>Parallelogramm</b> rechnest du Grundseite mal Höhe.'], [/hoehe/, 'Die <b>Höhe</b> steht immer senkrecht auf der Grundseite.'], [/dreieck/, 'Ein <b>Dreieck</b> ist halb so groß wie das Parallelogramm: g · h : 2.'], [/flaeche|formel/, 'Parallelogramm: g · h. Dreieck: g · h : 2. Trapez: (a + c) · h : 2.']],
});
})();
