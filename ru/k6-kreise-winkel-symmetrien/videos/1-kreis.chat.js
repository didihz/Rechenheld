/* Fragen für den Chat zum Video 1 „Der Kreis“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, tipp, kreisteile, svg, text, punkt, ziel, linie, farbe } = VCB;
const N = { M: ['den Mittelpunkt', 'der Mittelpunkt'], r: ['den Radius', 'der Radius'], d: ['den Durchmesser', 'der Durchmesser'] };
const hund = () => {
  const r = zuf(3, 6), W = [20, 95, 150, 215, 290], k = zuf(0, 4), P = (a, q) => [100 + q * Math.cos(a * Math.PI / 180), 90 - q * Math.sin(a * Math.PI / 180)];
  const bild = svg(200, 180, punkt(100, 90, farbe.T, 7) + W.map((a, i) => { const q = i === k ? 42 : 72, [x, y] = P(a, q); return ziel(i, 'Hund ' + (i + 1), x - 17, y - 17, 34, 34, text(x, y + 9, '🐕', 'style="font-size:25px"')); }).join(''), 'Pfahl in der Mitte, fünf Hunde außen herum', 280);
  return tipp({ video: [0, 33.7], q: `Die Leine ist ${r} m lang und am Pfahl fest. 🐕<br><b>Bei welchem Hund ist sie nicht gespannt?</b> Tippe ihn an.`, bild, r: k, nah: () => 'Dieser Hund ist genauso weit weg wie die meisten anderen.', tipps: ['Vergleiche den Abstand zum Pfahl.', 'Einer steht <b>näher</b> am Pfahl.'], lob: `Alle anderen stehen genau ${r} m vom Pfahl weg: auf einem <b>Kreis</b>.`, loesung: 'Dieser Hund steht näher. Alle anderen stehen auf einem Kreis.' });
};
const kreis = () => wahl({ video: [22.7, 33.7], q: 'Der Hund läuft mit gespannter Leine einmal herum.<br><b>Warum entsteht ein Kreis?</b>', r: 'Er ist immer gleich weit vom Pfahl weg', falsch: [['Er läuft immer gleich schnell', 'Auch wenn er langsam läuft, bleibt es ein Kreis.'], ['Er läuft immer geradeaus', 'Dann würde die Leine reißen. 😅 Was ändert sich nie?']], tipps: ['Was bleibt bei einer gespannten Leine immer <b>gleich</b>?'], lob: 'Alle Punkte auf dem Kreis sind gleich weit von der Mitte weg.', loesung: '<b>Er ist immer gleich weit vom Pfahl weg.</b>' });
const teile = () => {
  const r = einer(['M', 'r', 'd', 'r', 'd']);
  return tipp({ video: [33.7, 56.2], q: `<b>Tippe ${N[r][0]} an.</b>`, bild: kreisteile(true), r, nah: w => w === 's' ? 'Diese Strecke geht <b>nicht</b> durch die Mitte.' : `Das ist ${N[w][1]}.`, tipps: ['<b>Radius</b>: von der Mitte zum Rand.<br><b>Durchmesser</b>: von Rand zu Rand durch die Mitte.'], lob: r === 'M' ? 'M liegt genau in der Mitte.' : r === 'r' ? 'Der Radius geht von der Mitte zum Rand.' : 'Der Durchmesser geht von Rand zu Rand durch die Mitte.', loesung: r === 'M' ? 'M liegt in der Mitte.' : r === 'r' ? 'Der <b>Radius</b> geht von der Mitte zum Rand.' : 'Der <b>Durchmesser</b> geht von Rand zu Rand durch die Mitte.' });
};
const zuD = () => {
  const r = einer([zuf(2, 9), zuf(11, 79) / 10]);
  return zahl({ video: [33.7, 56.2], q: `Der Radius ist <b>${komma(r)} cm</b>.<br><b>Wie lang ist der Durchmesser?</b> (in cm)`, bild: kreisteile(false, ['r', 'M']), r: +(2 * r).toFixed(1), nah: [[r / 2, 'Der Durchmesser ist <b>länger</b> als der Radius.'], [r, 'Der Durchmesser geht durch den <b>ganzen</b> Kreis.']], tipps: ['Wie oft passt der Radius in den Durchmesser?', `d = 2 · r = 2 · ${komma(r)}`], lob: `d = 2 · ${komma(r)} cm = ${komma(2 * r)} cm.`, loesung: `d = 2 · ${komma(r)} cm = <b>${komma(2 * r)} cm</b>.` });
};
const zirkel = () => {
  const d = zuf(5, 15);
  return zahl({ video: [56.2, 81.4], q: `Du willst einen Kreis mit <b>d = ${d} cm</b> zeichnen.<br><b>Wie weit öffnest du den Zirkel?</b> (in cm)`, r: d / 2, nah: [[d, 'Dann wird der Kreis <b>doppelt</b> so groß. Der Zirkel misst von der Mitte aus.'], [2 * d, 'Das ist viel zu groß. Du brauchst den Radius.']], tipps: ['Der Zirkel geht von der <b>Mitte</b> bis zum Rand.', `${d} : 2`], lob: `r = ${d} cm : 2 = ${komma(d / 2)} cm.`, loesung: `Du stellst den <b>Radius</b> ein: ${d} cm : 2 = <b>${komma(d / 2)} cm</b>.` });
};
const alltag = () => {
  const [t, d] = einer([['Eine Pizza hat 30 cm Durchmesser. 🍕', 30], ['Ein Rad hat 70 cm Durchmesser. 🚲', 70], ['Ein Trampolin hat 4 m Durchmesser.', 4]]), x = zuf(1, 2) * (d > 10 ? 10 : 1), i = d / 2 > x;
  return wahl({ video: [22.7, 56.2], q: `${t} Ein Punkt liegt ${komma(i ? d / 2 - x / 2 : d / 2 + x)} ${d > 10 ? 'cm' : 'm'} von der Mitte weg.<br><b>Liegt er im Kreis?</b>`, r: i ? 'Ja, innen' : 'Nein, außen', fest: ['Ja, innen', 'Nein, außen'], falsch: [[i ? 'Nein, außen' : 'Ja, innen', `Vergleiche mit dem <b>Radius</b>: ${d} : 2.`]], tipps: ['Rechne zuerst den Radius aus.'], lob: `Der Radius ist ${komma(d / 2)} ${d > 10 ? 'cm' : 'm'}.`, loesung: `Der Radius ist ${komma(d / 2)} ${d > 10 ? 'cm' : 'm'}. Also: <b>${i ? 'innen' : 'außen'}</b>.` });
};
VCB.chat('1-kreis', {
  teile: [
    { t: 'Immer gleich weit', video: [0, 33.7], weiter: ['1-immer-gleich-weit.html', 'Immer gleich weit'], fragen: [hund, kreis] },
    { t: 'Radius und Durchmesser', video: [33.7, 92.4], weiter: ['2-zirkel-einstellen.html', 'Den Zirkel einstellen'], fragen: [teile, zuD, zirkel, alltag] },
  ],
  lexikon: [[/radius|\br\b/, 'Der <b>Radius</b> r geht von der Mitte bis zum Rand.'], [/durchmesser|\bd\b/, 'Der <b>Durchmesser</b> d geht von Rand zu Rand durch die Mitte: d = 2 · r.'], [/mittelpunkt|mitte/, 'Der <b>Mittelpunkt</b> M liegt genau in der Mitte.'], [/zirkel/, 'Am <b>Zirkel</b> stellst du immer den Radius ein.'], [/kreis/, 'Beim <b>Kreis</b> sind alle Punkte am Rand gleich weit von der Mitte weg.']],
});
})();
