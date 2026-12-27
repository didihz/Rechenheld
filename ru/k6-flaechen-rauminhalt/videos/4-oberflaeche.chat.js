/* Fragen für den Chat zum Video 4 „Oberfläche“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, quader, netz, farbe } = VCB;
// a lang, b tief, c hoch
const M = () => { const [a, b, c] = mische([2, 3, 4, 5, 6, 7]).slice(0, 3); const l = Math.max(a, b, c), r = [a, b, c].filter(x => x !== l); return { a: l, b: r[0], c: r[1] }; };
const bild = ({ a, b, c }) => { const e = Math.min(18, 130 / a); return quader(a * e, c * e, b * e * .6, { namen: [a + ' cm', '', b + ' cm'] }).replace(/(<svg[^>]*>)/, `$1<text x="36" y="${24 + b * e * .36 + c * e / 2 + 5}" text-anchor="end" font-size="14">${c} cm</text>`); };
const NETZ = [[1, 0, 'oben'], [1, 1, 'hinten'], [0, 2, 'links'], [1, 2, 'unten'], [2, 2, 'rechts'], [1, 3, 'vorne']], PAAR = { oben: 'unten', unten: 'oben', hinten: 'vorne', vorne: 'hinten', links: 'rechts', rechts: 'links' };
const paar = () => {
  const s = einer(Object.keys(PAAR));
  return tipp({ video: [16.1, 31.1], q: `Das Geschenk ist aufgeklappt. 🎁<br><b>Welche Fläche ist genauso groß wie „${s}“?</b> Tippe sie an.`, bild: netz(NETZ.map(([x, y, t]) => [x, y, t, t === s ? farbe.O : undefined]), { tippen: true, breiten: [52, 96, 52], hoehen: [62, 40, 62, 40] }).replace(/font-size:20px/g, 'font-size:14px'), r: PAAR[s], nah: () => 'Vergleiche Länge und Breite. Denk an das, was <b>gegenüber</b> liegt.', tipps: ['Beim Quader sind <b>gegenüber</b> liegende Flächen gleich.', 'Klappe es im Kopf wieder zu.'], lob: `${s[0].toUpperCase() + s.slice(1)} und ${PAAR[s]} liegen sich gegenüber.`, loesung: `Es ist <b>${PAAR[s]}</b>. Gegenüber liegende Flächen sind gleich.` });
};
const eine = () => {
  const m = M(), [w, x, y] = einer([['vordere', m.a, m.c], ['obere', m.a, m.b], ['rechte', m.b, m.c]]);
  return zahl({ video: [31.1, 59.1], q: `<b>Wie groß ist die ${w} Fläche?</b> (in cm²)`, bild: bild(m), r: x * y, nah: [[m.a * m.c, 'Das ist die Fläche <b>vorne</b>.'], [m.a * m.b, 'Das ist die Fläche <b>oben</b>.'], [m.b * m.c, 'Das ist die Fläche an der <b>Seite</b>.'], [2 * (x + y), 'Das ist der Umfang.'], [x + y, 'Fläche heißt <b>mal</b>.'], [m.a * m.b * m.c, 'Eine Fläche braucht nur <b>zwei</b> Längen.']].filter(z => z[0] !== x * y), tipps: ['Welche <b>zwei</b> Längen gehören zu dieser Fläche?', `${x} · ${y}`], lob: `${x} cm · ${y} cm = ${x * y} cm².`, loesung: `${x} cm · ${y} cm = <b>${x * y} cm²</b>.` });
};
const malZwei = () => {
  const m = M(), v = m.a * m.c, o = m.a * m.b, s = m.b * m.c, S = v + o + s;
  return zahl({ video: [31.1, 59.1], q: `Vorne ${v} cm², oben ${o} cm², Seite ${s} cm².<br><b>Wie viel Papier brauchst du für das ganze Geschenk?</b> 🎁 (in cm²)`, r: 2 * S, nah: [[S, 'Das sind erst <b>drei</b> Flächen. Wie viele hat der Quader?'], [6 * S, 'Jede dieser Flächen gibt es nur <b>zweimal</b>.']], tipps: ['Wie viele Flächen hat der Quader? Wie viele kennst du schon?', `${v} + ${o} + ${s} = ${S}. Und jede Fläche gibt es zweimal.`], lob: `2 · ${S} = ${2 * S} cm².`, loesung: `${v} + ${o} + ${s} = ${S} und 2 · ${S} = <b>${2 * S} cm²</b>.` });
};
const wuerfel = () => {
  const a = zuf(2, 9);
  return zahl({ video: [59.1, 73.1], q: `Ein Würfel hat ${a} cm lange Kanten. 🎲<br><b>Wie groß ist seine Oberfläche?</b> (in cm²)`, r: 6 * a * a, nah: [[a * a, 'Das ist nur <b>eine</b> Fläche.'], [a * a * a, 'Das ist der <b>Rauminhalt</b>.'], [4 * a * a, 'Vergiss oben und unten nicht.'], [6 * a, `Eine Fläche ist ${a} · ${a} groß.`]].filter(z => z[0] !== 6 * a * a), tipps: ['Rechne zuerst <b>eine</b> Fläche aus.', `${a} · ${a} = ${a * a}. Wie viele Flächen hat ein Würfel?`], lob: `6 · ${a * a} = ${6 * a * a} cm².`, loesung: `Eine Fläche: ${a * a} cm². 6 · ${a * a} = <b>${6 * a * a} cm²</b>.` });
};
const allein = () => {
  const m = M(), v = m.a * m.c, o = m.a * m.b, s = m.b * m.c, S = v + o + s;
  return zahl({ video: [31.1, 83.4], q: 'Rechne im Heft: <b>Wie groß ist die Oberfläche?</b> ✏️ (in cm²)', bild: bild(m), r: 2 * S, nah: [[S, 'Fast! Jede Fläche gibt es <b>zweimal</b>.'], [m.a * m.b * m.c, 'Das ist der <b>Rauminhalt</b>. Gesucht ist das Papier außen.'], [S + v, 'Nimm die ganze Summe mal 2.']], tipps: ['Rechne drei Flächen aus: vorne, oben, Seite.', `${v} + ${o} + ${s} = ${S}. Und dann?`], lob: `${v} + ${o} + ${s} = ${S}, mal 2 sind ${2 * S} cm².`, loesung: `${v} + ${o} + ${s} = ${S} und 2 · ${S} = <b>${2 * S} cm²</b>.` });
};
VCB.chat('4-oberflaeche', {
  teile: [
    { t: 'Aufklappen', video: [0, 31.1], weiter: ['8-geschenkpapier.html', 'Wie viel Geschenkpapier?'], fragen: [paar, eine] },
    { t: 'Oberfläche berechnen', video: [31.1, 83.4], weiter: ['8-geschenkpapier.html', 'Wie viel Geschenkpapier?'], fragen: [malZwei, wuerfel, allein] },
  ],
  lexikon: [[/oberflaeche/, 'Die <b>Oberfläche</b> sind alle Flächen außen zusammen. So viel Papier brauchst du.'], [/wuerfel/, 'Beim <b>Würfel</b> sind alle 6 Flächen gleich: eine ausrechnen, dann mal 6.'], [/rauminhalt|volumen/, 'Der <b>Rauminhalt</b> ist das, was hineinpasst. Die Oberfläche ist außen herum.'], [/quader|flaeche|rechne/, 'Rechne vorne, oben und Seite aus. Addiere sie. Dann <b>mal 2</b>.']],
});
})();
