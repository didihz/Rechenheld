/* Fragen für den Chat zum Video 5 „Achsensymmetrie“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, buchstabe, spiegel, svg, linie, vieleck, abc, farbe } = VCB;
// halbe Figur links von der Achse, [x, y] mit Achse bei x = 4
const HALB = [[[4, 0], [2, 1], [1, 3], [4, 4]], [[4, 1], [1, 0], [2, 2], [1, 4], [4, 3]], [[4, 0], [3, 2], [1, 2], [2, 4], [4, 4]], [[4, 1], [2, 0], [0, 2], [3, 4], [4, 3]]];
const sp = p => p.map(([x, y]) => [8 - x, y]), schieb = p => { const m = Math.min(...p.map(q => q[0])); return p.map(([x, y]) => [x - m + 4, y]); };
const mini = (f, g) => { const z = (p, c) => vieleck(p.map(([x, y]) => [6 + x * 10, 24 + y * 11]), c, 'fill-opacity=".85"'); return z(f, farbe.MITTE) + z(g, farbe.O) + linie(46, 16, 46, 78, farbe.R, 2.5, 'stroke-dasharray="5 4"'); };
const aufklappen = () => {
  const f = einer(HALB), kopf = p => p.map(([x, y]) => [x, 4 - y]), w = mische([['a', sp(f)], ['b', schieb(f)], ['c', kopf(sp(f))]]);
  return tipp({ video: [0, 26.9], q: 'Das Papier ist an der roten Linie gefaltet.<br><b>Was siehst du beim Aufklappen?</b> Tippe es an.', bild: abc(w.map(([n, g]) => [n, mini(f, g)])), r: 'a', nah: x => x === 'b' ? 'Hier wurde <b>verschoben</b>, nicht gefaltet.' : 'Hier steht die rechte Seite auf dem <b>Kopf</b>.', tipps: ['Stell dir einen <b>Schmetterling</b> vor. 🦋', 'Beide Seiten müssen beim Zuklappen genau aufeinander liegen.'], lob: 'Beide Seiten passen genau aufeinander.', loesung: 'Nur hier passen beide Seiten genau aufeinander.' });
};
const abstand = () => {
  const x = zuf(0, 3), y = zuf(1, 4), k = 4 - x;
  return zahl({ video: [26.9, 52.9], q: '<b>Wie viele Kästchen rechts von der Achse liegt der Bildpunkt A′?</b>', bild: spiegel({ punkte: [[x, y, 'A']] }), r: k, nah: [[2 * k, 'So weit ist es von A bis A′. Zähle nur ab der <b>Achse</b>.'], [x, 'Zähle von A bis zur <b>roten Achse</b>.']].filter(z => z[0] !== k), tipps: ['Zähle die Kästchen von A bis zur Achse.', 'Auf der anderen Seite ist es <b>genauso weit</b>.'], lob: `${k} links, ${k} rechts.`, loesung: `Von A bis zur Achse sind es ${k}, also auch rechts <b>${k}</b>.` });
};
const punkt = () => {
  const x = zuf(0, 3), y = zuf(1, 4), r = `${8 - x}|${y}`, k = 4 - x;
  return tipp({ video: [26.9, 52.9], q: '<b>Spiegele A an der roten Achse.</b> Tippe auf die Stelle von A′.', bild: spiegel({ punkte: [[x, y, 'A']], tippen: true }), r, nah: w => { const [a, b] = w.split('|').map(Number); return b !== y ? 'Bleib auf der <b>gleichen Höhe</b>.' : a < 4 ? 'A′ liegt auf der <b>anderen</b> Seite der Achse.' : 'Auf beiden Seiten muss es <b>gleich weit</b> bis zur Achse sein.'; }, tipps: ['Zähle von A bis zur Achse. Bleib auf der gleichen Höhe.', `${k} Kästchen bis zur Achse, dann noch einmal ${k}.`], lob: `${k} Kästchen links, ${k} Kästchen rechts.`, loesung: `Es sind ${k} Kästchen bis zur Achse, dann noch einmal ${k}:` + spiegel({ punkte: [[x, y, 'A'], [8 - x, y, 'A′', farbe.R]], hilfe: [[x, 8 - x, y]] }) });
};
const B = { A: 1, T: 1, M: 1, W: 1, E: 1, K: 1, D: 1, U: 1, H: 2, X: 2, S: 0, N: 0, F: 0, L: 0, P: 0, Z: 0 };
const gross = b => svg(100, 100, buchstabe(b), 'Buchstabe ' + b, 130);
let letzter;
const achsen = () => {
  const b = letzter = einer(Object.keys(B).filter(x => x !== letzter)), r = B[b], T = ['Keine Achse', '1 Achse', '2 Achsen'];
  return wahl({ video: [52.9, 71.9], q: '<b>Wie viele Symmetrieachsen hat der Buchstabe?</b>', bild: gross(b), r: T[r], fest: T, falsch: T.filter((_, i) => i !== r).map(t => [t, r === 2 ? 'Probiere es senkrecht <b>und</b> waagerecht.' : r === 1 ? t === '2 Achsen' ? 'Eine Achse passt. Probiere die andere Richtung noch einmal.' : (/[EKD]/.test(b) ? 'Falte ihn in Gedanken von oben nach unten.' : 'Falte ihn in Gedanken von links nach rechts.') : 'Schreibe ihn auf Papier und falte. Passt es irgendwo?']), tipps: ['Schreibe den Buchstaben auf Papier und <b>falte</b> ihn.', 'Probiere die Faltlinie senkrecht und waagerecht.'], lob: r === 2 ? 'Er passt senkrecht und waagerecht.' : r ? (/[EKD]/.test(b) ? 'Die Achse liegt waagerecht.' : 'Die Achse steht senkrecht.') : 'Kein Falten passt.', loesung: `<b>${T[r]}.</b> ${r === 2 ? 'Du kannst senkrecht und waagerecht falten.' : r ? (/[EKD]/.test(b) ? 'Die Achse liegt waagerecht.' : 'Die Achse steht senkrecht.') : 'Kein Falten passt.'}` });
};
const fehler = () => {
  const p = mische([[1, 0], [0, 3], [3, 4], [2, 2]]).slice(0, 3), k = zuf(0, 2), N = 'ABC', q = p.map(([x, y], i) => i === k ? [8 - x + (x > 1 ? 1 : -1), y] : [8 - x, y]);
  return wahl({ video: [26.9, 83.7], q: 'Ein Punkt wurde falsch gespiegelt. 🕵️<br><b>Welcher?</b>', bild: spiegel({ punkte: [...p.map(([x, y], i) => [x, y, N[i]]), ...q.map(([x, y], i) => [x, y, N[i] + '′', farbe.R])] }), r: N[k] + '′', fest: [...N].map(n => n + '′'), falsch: [0, 1, 2].filter(i => i !== k).map(i => [N[i] + '′', `${N[i]} und ${N[i]}′ sind beide ${4 - p[i][0]} ${4 - p[i][0] === 1 ? 'Kästchen' : 'Kästchen'} von der Achse weg. Das passt.`]), tipps: ['Zähle für jeden Punkt die Kästchen bis zur Achse, links und rechts.'], lob: `${N[k]} ist ${4 - p[k][0]} Kästchen weg, ${N[k]}′ aber ${q[k][0] - 4}.`, loesung: `<b>${N[k]}′</b>. ${N[k]} ist ${4 - p[k][0]} Kästchen weg, ${N[k]}′ aber ${q[k][0] - 4}.` });
};
VCB.chat('5-achsensymmetrie', {
  teile: [
    { t: 'Falten und spiegeln', video: [0, 52.9], weiter: ['10-spiegeln.html', 'Aufklappen und spiegeln'], fragen: [aufklappen, abstand, punkt, fehler] },
    { t: 'Achsen suchen', video: [52.9, 71.9], weiter: ['9-falten.html', 'Wo kannst du falten?'], fragen: [achsen, achsen] },
  ],
  lexikon: [[/achse/, 'Die <b>Symmetrieachse</b> ist die Faltlinie. Beide Seiten passen genau aufeinander.'], [/bildpunkt/, 'Der <b>Bildpunkt</b> A′ ist der gespiegelte Punkt. Er ist gleich weit von der Achse weg wie A.'], [/spiegel/, 'Zähle die Kästchen bis zur Achse. Auf der anderen Seite genauso weit.'], [/symmetr/, '<b>Achsensymmetrisch</b> heißt: Du kannst die Figur falten und beide Seiten passen genau aufeinander.']],
});
})();
