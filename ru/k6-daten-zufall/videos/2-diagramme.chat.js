/* Fragen für den Chat zum Video 2 „Diagramme“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, saeulen, tabelle } = VCB;
const SPORT = () => mische(['Fußball', 'Tanzen', 'Judo', 'Reiten', 'Turnen']).slice(0, 3), TAGE = ['Mo', 'Di', 'Mi', 'Do'], LANG = { Mo: 'Montag', Di: 'Dienstag', Mi: 'Mittwoch', Do: 'Donnerstag' };
const werte = (n, a, b) => mische([...Array(b - a + 1)].map((_, i) => i + a)).slice(0, n);
const beliebt = () => {
  const s = SPORT(), w = werte(3, 2, 8), D = s.map((n, i) => [n, w[i]]), viel = Math.random() < .5, r = s[w.indexOf(viel ? Math.max(...w) : Math.min(...w))];
  return tipp({ video: [0, 43.6], q: `<b>Welcher Sport ist am ${viel ? 'beliebtesten' : 'wenigsten beliebt'}?</b> Tippe die Säule an.`, bild: saeulen(D, { tippen: true }), r, nah: x => `Es gibt eine ${viel ? 'höhere' : 'niedrigere'} Säule.`, tipps: [`Suche die ${viel ? 'höchste' : 'niedrigste'} Säule.`], lob: `${r}: ${w[s.indexOf(r)]} Kinder.`, loesung: `Es ist <b>${r}</b> mit ${w[s.indexOf(r)]} Kindern.` });
};
const bauen = () => {
  const [n] = SPORT(), v = zuf(3, 9);
  return { art: 'saeule', name: n, video: [17.6, 43.6], q: `Diesen Sport mögen ${v} Kinder: ${n}.<br><b>Baue die Säule.</b>`, pruefe: h => h === v || (h < v ? 'Die Säule ist noch zu niedrig.' : 'Die Säule ist zu hoch.'), tipps: [`Die Säule muss genau bis zur ${v} gehen.`, 'Zwischen zwei Zahlen links liegt noch ein Strich. Er ist 1 mehr.'], lob: `Sie geht genau bis zur ${v}.`, loesung: `Die Säule geht bis zur <b>${v}</b>.` };
};
const schritt = () => {
  const s = einer([5, 10, 20]), w = werte(4, 1, 6).map(x => x * s), D = TAGE.map((t, i) => [t, w[i]]);
  return zahl({ video: [43.6, 67.1], q: 'Besucher im Schwimmbad. 🏊<br><b>Für wie viele Besucher steht ein Kästchen nach oben?</b>', bild: saeulen(D, { max: 6 * s, schritt: s }), r: s, nah: [[1, 'Schau links auf die Zahlen. Sie gehen nicht 1, 2, 3.'], [6 * s, 'Das ist die größte Zahl. Wie groß ist <b>ein</b> Schritt?']], tipps: ['Lies links die Zahlen von unten nach oben.', `0, ${s}, ${2 * s} …`], lob: `Die Zahlen gehen in ${s}er-Schritten.`, loesung: `0, ${s}, ${2 * s} … Ein Kästchen sind <b>${s}</b> Besucher.` });
};
const ablesen = () => {
  const s = einer([5, 10, 20]), w = werte(4, 1, 6).map(x => x * s), i = zuf(0, 3), D = TAGE.map((t, k) => [t, w[k]]);
  return zahl({ video: [43.6, 67.1], q: `<b>Wie viele Besucher waren am ${LANG[TAGE[i]]} da?</b>`, bild: saeulen(D, { max: 6 * s, schritt: s }), r: w[i], nah: [[w[i] / s, `Du hast Kästchen gezählt. Ein Kästchen sind <b>${s}</b> Besucher.`], ...w.filter(x => x !== w[i]).map(x => [x, `Das ist ein anderer Tag. Suche unten <b>${TAGE[i]}</b>.`])], tipps: [`Suche unten <b>${TAGE[i]}</b>. Gehe oben von der Säule nach links zur Zahl.`, `Ein Kästchen sind ${s} Besucher.`], lob: `Du hast auf die Schritte geachtet.`, loesung: `Oben von der Säule nach links: <b>${w[i]}</b>.` });
};
const unterschied = () => {
  const s = einer([5, 10]), w = werte(4, 1, 6).map(x => x * s), [a, b] = mische([0, 1, 2, 3]).slice(0, 2).sort((x, y) => w[y] - w[x]), D = TAGE.map((t, k) => [t, w[k]]);
  return zahl({ video: [43.6, 91.2], q: `<b>Wie viele Besucher waren es am ${LANG[TAGE[a]]} mehr als am ${LANG[TAGE[b]]}?</b>`, bild: saeulen(D, { max: 6 * s, schritt: s }), r: w[a] - w[b], nah: [[w[a] + w[b], 'Das sind beide Tage <b>zusammen</b>.'], [(w[a] - w[b]) / s, `Ein Kästchen sind <b>${s}</b> Besucher.`], [w[a], `So viele waren es am ${LANG[TAGE[a]]}. Und wie viele <b>mehr</b>?`]], tipps: ['Lies zuerst beide Säulen ab.', `${w[a]} − ${w[b]}`], lob: `${w[a]} − ${w[b]} = ${w[a] - w[b]}.`, loesung: `${w[a]} − ${w[b]} = <b>${w[a] - w[b]}</b>.` });
};
const fehler = () => {
  const s = SPORT(), w = werte(3, 2, 8), k = zuf(0, 2), D = s.map((n, i) => [n, i === k ? (w[k] > 5 ? w[k] - 2 : w[k] + 2) : w[i]]);
  return tipp({ video: [17.6, 43.6], q: 'Tabelle und Diagramm passen nicht zusammen. 🕵️<br><b>Welche Säule ist falsch?</b> Tippe sie an.', bild: tabelle([s, w], 88) + saeulen(D, { tippen: true }), r: s[k], nah: x => `${x}: ${w[s.indexOf(x)]} in der Tabelle, ${w[s.indexOf(x)]} im Diagramm. Das passt.`, tipps: ['Vergleiche jede Säule mit der Zahl in der Tabelle.'], lob: `Die Säule muss bis zur ${w[k]} gehen.`, loesung: `Falsch ist <b>${s[k]}</b>. Die Säule muss bis zur ${w[k]} gehen.` });
};
VCB.chat('2-diagramme', {
  teile: [
    { t: 'Ein Säulendiagramm zeichnen', video: [0, 43.6], weiter: ['4-saeulen-bauen.html', 'Säulen bauen'], fragen: [beliebt, bauen, fehler] },
    { t: 'Auf die Schritte achten', video: [43.6, 77.3], weiter: ['3-diagramme-lesen.html', 'Eine Woche am Eisstand'], fragen: [schritt, ablesen, unterschied] },
  ],
  lexikon: [[/achse/, 'Eine <b>Achse</b> ist die Linie am Rand. Links stehen die Zahlen, unten die Namen.'], [/schritt|kaestchen/, 'Lies links die Zahlen: 0, 5, 10 … Dann ist ein Kästchen <b>5</b>.'], [/saeule|diagramm/, 'Im <b>Säulendiagramm</b> zeigt die Höhe der Säule die Anzahl.']],
});
})();
