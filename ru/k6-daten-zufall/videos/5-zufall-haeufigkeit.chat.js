/* Fragen für den Chat zum Video 5 „Zufall und Häufigkeit“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, bruch, zahl, wahl, bruchf, svg, farbe } = VCB;
// Würfe als Kreise: Treffer gefüllt
const wuerfe = (z, n) => { const p = mische([...Array(n)].map((_, i) => i < z)); return svg(260, Math.ceil(n / 10) * 26 + 4, p.map((t, i) => { const x = 13 + i % 10 * 26, y = 15 + Math.floor(i / 10) * 26; return `<circle cx="${x}" cy="${y}" r="10.5" fill="${t ? farbe.G : '#fff'}" stroke="${farbe.T}" stroke-width="1.5"/>` + (t ? `<path d="M${x - 4} ${y}l3 4l6-7" fill="none" stroke="#fff" stroke-width="2.4"/>` : `<path d="M${x - 3.5} ${y - 3.5}l7 7m0-7l-7 7" stroke="#5a6475" stroke-width="1.8"/>`); }).join(''), `${z} Treffer bei ${n} Würfen`); };
const absolut = () => {
  const n = einer([10, 20]), z = zuf(3, n === 10 ? 8 : 9);
  return zahl({ video: [43.7, 60.7], q: 'Lea wirft auf den Korb. 🏀<br><b>Wie groß ist die absolute Häufigkeit der Treffer?</b>', bild: wuerfe(z, n), r: z, nah: [[n, 'Das sind alle Würfe. Gefragt sind die <b>Treffer</b>.'], [n - z, 'Das sind die Fehlwürfe.'], [z / n, 'Das ist die <b>relative</b> Häufigkeit.']], tipps: ['Absolut heißt einfach: <b>Wie oft?</b>', 'Zähle die Treffer mit dem Haken.'], lob: `Lea trifft ${z}-mal.`, loesung: `Absolut heißt: Wie oft? Es sind <b>${z}</b> Treffer.` });
};
const relativ = () => {
  const n = einer([10, 20]), z = einer(n === 10 ? [3, 7, 9] : [7, 9, 11, 13]);
  return bruchf({ video: [43.7, 60.7], q: '<b>Wie groß ist die relative Häufigkeit der Treffer?</b> Schreibe einen Bruch.', bild: wuerfe(z, n), z, n, nah: [[z, n - z, 'Unten stehen <b>alle</b> Würfe, nicht nur die Fehlwürfe.'], [n - z, n, 'Das sind die Fehlwürfe.'], [z, 1, 'Das ist die absolute Häufigkeit. Schreibe: <b>von wie vielen</b>?']], tipps: ['Relativ heißt: Wie oft <b>von allen</b>?', `Oben die Treffer, unten alle ${n} Würfe.`], lob: `${z} von ${n} Würfen.`, loesung: `${z} von ${n} Würfen: ${bruch(z, n)}.` });
};
const besser = () => {
  let a, b; do { a = zuf(3, 8); b = zuf(4, 15); } while (b <= a || b >= 2 * a);
  return wahl({ video: [0, 43.7], q: `Ada: <b>${a}</b> Treffer bei 10 Würfen.<br>Ben: <b>${b}</b> Treffer bei 20 Würfen.<br><b>Wer trifft besser?</b>`, r: 'Ada', fest: ['Ada', 'Ben'], falsch: [['Ben', 'Ben hat mehr Treffer. Aber er durfte auch <b>öfter</b> werfen.']], tipps: ['Ist es gerecht, nur die Treffer zu zählen?', `Stell dir vor, Ada wirft auch 20-mal. Dann hätte sie etwa ${2 * a} Treffer.`], lob: `${bruch(a, 10)} = ${bruch(2 * a, 20)}, und das ist mehr als ${bruch(b, 20)}.`, loesung: `<b>Ada</b>: ${bruch(a, 10)} = ${bruch(2 * a, 20)}. Ben hat nur ${bruch(b, 20)}.` });
};
const prozent = () => {
  const n = einer([10, 20, 50]), k = 100 / n, z = zuf(2, Math.min(n - 1, 19));
  return zahl({ video: [43.7, 60.7], q: `Ein Glücksrad wird ${n}-mal gedreht. ${z}-mal kommt Blau.<br><b>Wie viel Prozent sind das?</b>`, r: z * k, nah: [[z, `Das sind ${z} von <b>${n}</b>. Prozent heißt: von 100.`], [z / n, 'Das ist die Dezimalzahl. Wie viele von <b>100</b> sind es?']], tipps: ['Prozent heißt: von <b>hundert</b>. Erweitere auf Nenner 100.', `${bruch(z, n)} = ${bruch('?', 100)}. Erweitere mit ${k}.`], lob: `${bruch(z, n)} = ${bruch(z * k, 100)} = ${z * k} %.`, loesung: `${bruch(z, n)} = ${bruch(z * k, 100)} = <b>${z * k} %</b>.` });
};
const muenze = () => {
  const n = zuf(3, 5), k = einer(['Kopf', 'Zahl']);
  return wahl({ video: [60.7, 80.7], q: `🪙 ${n}-mal hintereinander kam <b>${k}</b>.<br><b>Was kommt beim nächsten Wurf?</b>`, r: 'Das weiß niemand', falsch: [['Kopf', 'Kann sein. Aber ist das <b>sicher</b>? Die Münze merkt sich nichts.'], ['Zahl', 'Kann sein. Aber ist das <b>sicher</b>? Die Münze merkt sich nichts.']], tipps: ['Weiß die Münze, was vorher kam?'], lob: 'Die Münze merkt sich nichts. Kopf und Zahl sind immer gleich möglich.', loesung: '<b>Das weiß niemand.</b> Die Münze merkt sich nichts.' });
};
const viele = () => {
  const n = einer([1000, 2000, 5000]);
  return wahl({ video: [60.7, 80.7], q: `🪙 Du wirfst eine Münze ${VCB.fmt(n)}-mal.<br><b>Was erwartest du?</b>`, r: `Ungefähr ${VCB.fmt(n / 2)}-mal Kopf`, falsch: [[`Genau ${VCB.fmt(n / 2)}-mal Kopf`, 'Fast! Aber beim Zufall klappt es selten <b>ganz genau</b>.'], ['Das kann alles sein, zum Beispiel 10-mal Kopf', 'Bei wenigen Würfen schwankt es stark. Bei sehr <b>vielen</b> nicht mehr.']], tipps: ['Kopf und Zahl sind gleich möglich. Wie oft kommt Kopf bei sehr vielen Würfen?'], lob: 'Bei sehr vielen Würfen kommt etwa die Hälfte Kopf.', loesung: `<b>Ungefähr ${VCB.fmt(n / 2)}-mal.</b> Bei sehr vielen Würfen kommt etwa die Hälfte Kopf.` });
};
VCB.chat('5-zufall-haeufigkeit', {
  teile: [
    { t: 'Gerecht vergleichen', video: [0, 60.7], weiter: ['aufgabengenerator.html', 'Mehr Aufgaben'], fragen: [besser, absolut, relativ, prozent] },
    { t: 'Der Zufall', video: [60.7, 92.1], weiter: ['9-wuerfeln.html', 'Welche Zahl gewinnt?'], fragen: [muenze, viele] },
  ],
  lexikon: [[/absolut/, '<b>Absolute Häufigkeit</b>: Wie oft? Zum Beispiel 4 Treffer.'], [/relativ|anteil/, '<b>Relative Häufigkeit</b>: Wie oft von allen? Zum Beispiel 4 von 10: ' + bruch(4, 10) + '.'], [/prozent|%/, '<b>Prozent</b> heißt: von hundert.'], [/haeufig/, '<b>Häufigkeit</b> sagt, wie oft etwas vorkommt.'], [/zufall/, 'Beim <b>Zufall</b> weiß niemand vorher, was kommt.']],
});
})();
