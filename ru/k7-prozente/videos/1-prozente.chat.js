/* Fragen für den Chat zum Video „Prozente“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, zahl, wahl, hundert } = VCB;
const kaestchen = () => {
  const v = zuf(12, 88);
  return zahl({ video: [0, 22.6], q: '100 Kästchen sind das Ganze.<br><b>Wie viel Prozent sind gefärbt?</b>', bild: hundert(v), r: v, nah: [[100 - v, 'So viele sind <b>weiß</b>.'], [v + 1, 'Ganz knapp. Zähl die letzte Spalte noch einmal.'], [v - 1, 'Ganz knapp. Zähl die letzte Spalte noch einmal.']].filter(x => x[0] !== v), tipps: ['Eine volle Spalte sind 10 Kästchen.', 'Ein Kästchen ist 1 Prozent.'], lob: 'Prozent heißt: von hundert.', loesung: `${v} von 100 Kästchen sind <b>${v} %</b>.` });
};
const alsKomma = () => {
  const p = einer([zuf(2, 9), zuf(12, 98), zuf(2, 9) * 10]);
  return zahl({ video: [0, 22.6], q: `<b>Schreibe ${p} % als Kommazahl.</b>`, r: p / 100, nah: [[p / 10, 'Prozent sind <b>Hundertstel</b>. Das sind zwei Stellen hinter dem Komma.'], [p, 'Teile noch durch 100.']], tipps: ['Prozent heißt: von hundert. Teile durch 100.', '35 % sind 0,35.'], lob: `${p} von 100 sind ${komma(p / 100)}.`, loesung: `${p} : 100 = <b>${komma(p / 100)}</b>.` });
};
const anteil = () => {
  const [p, t, x] = einer([[50, 'die Hälfte', 2], [25, 'ein Viertel', 4], [20, 'ein Fünftel', 5], [10, 'ein Zehntel', 10]]), alle = ['die Hälfte', 'ein Viertel', 'ein Fünftel', 'ein Zehntel'];
  return wahl({ video: [0, 22.6], q: `<b>Wie viel sind ${p} % vom Ganzen?</b>`, bild: hundert(p), r: t, fest: alle, falsch: alle.filter(a => a !== t).map(a => [a, `Wie oft passt ${p} in 100?`]), tipps: [`Wie oft passt ${p} in 100?`], lob: `${p} passt ${x}-mal in 100.`, loesung: `${p} passt ${x}-mal in 100. Das ist <b>${t}</b>.` });
};
const D = [['👕 Ein Hemd', 'das Hemd'], ['👟 Ein Paar Schuhe', 'das Paar Schuhe'], ['🎒 Ein Rucksack', 'der Rucksack'], ['🎧 Ein Kopfhörer', 'der Kopfhörer']];
const zehn = () => {
  const g = zuf(3, 19) * 10, [n] = einer(D);
  return zahl({ video: [22.6, 44.4], q: `${n} kostet ${g} €. Das sind 100 %.<br><b>Wie viel Euro sind 10 %?</b>`, r: g / 10, nah: [[g / 100, 'Das ist <b>1 %</b>.'], [g - 10, '10 % sind nicht 10 €. Teile das Ganze in 10 gleiche Teile.'], [10, '10 % sind nicht 10 €. Teile das Ganze in 10 gleiche Teile.']].filter(x => x[0] !== g / 10), tipps: ['Wie viele Teile mit 10 % sind das Ganze?', `${g} : 10`], lob: 'Mit 10 % kommst du schnell zu 20 %, 30 % und mehr.', loesung: `${g} : 10 = <b>${g / 10}</b>. Das sind ${g / 10} €.` });
};
const rab = () => { const g = zuf(4, 15) * 10, p = einer([20, 30, 40]); return [g, p, g * p / 100]; };
const rabatt = () => {
  const [g, p, r] = rab(), [n] = einer(D);
  return zahl({ video: [22.6, 44.4], q: `${n} kostet ${g} €. Es gibt ${p} % Rabatt.<br><b>Wie viel Euro sparst du?</b>`, r, nah: [[g / 10, `Das sind erst <b>10 %</b>. Du brauchst ${p} %.`], [g - r, 'So viel musst du noch <b>bezahlen</b>.'], [p, `${p} % sind nicht einfach ${p} €. Fang mit 10 % an.`]].filter(x => x[0] !== r), tipps: [`Rechne zuerst 10 % aus: ${g} : 10.`, `10 % sind ${g / 10} €. Nimm das mal ${p / 10}.`], lob: `10 % sind ${g / 10} €, also ${p / 10} · ${g / 10}.`, loesung: `10 % sind ${g / 10} €. ${p} % sind <b>${r} €</b>.` });
};
const neu = () => {
  const [g, p, r] = rab(), [n, d] = einer(D);
  return zahl({ video: [22.6, 44.4], q: `${n} kostet ${g} €. Es gibt ${p} % Rabatt.<br><b>Was kostet ${d} jetzt?</b>`, r: g - r, nah: [[r, 'So viel <b>sparst</b> du. Wie viel bleibt übrig?'], [g - p, `${p} % sind nicht einfach ${p} €. Rechne erst den Rabatt in Euro aus.`], [g + r, 'Rabatt heißt: Es wird <b>billiger</b>.']].filter(x => x[0] !== g - r), tipps: ['Rechne zuerst den Rabatt in Euro aus.', `Du sparst ${r} €. Zieh das ab.`], lob: `${g} − ${r} = ${g - r}.`, loesung: `Du sparst ${r} €. ${g} − ${r} = <b>${g - r} €</b>.` });
};
const satz = () => {
  const [g, t] = einer([[25, 10], [25, 5], [20, 7], [20, 12], [30, 6], [30, 12], [50, 15], [40, 10], [40, 14], [25, 16]]), r = t / g * 100;
  return zahl({ video: [44.4, 82], q: `Von <b>${g}</b> Kindern haben <b>${t}</b> ein Haustier. 🐹<br><b>Wie viel Prozent sind das?</b>`, r, nah: [[t / g, `Fast fertig. ${komma(t / g)} sind wie viele <b>Hundertstel</b>?`], [t, `Das ist die Anzahl. Gesucht ist der Anteil von <b>hundert</b>.`], [100 - r, 'So viel Prozent haben <b>kein</b> Haustier.']].filter(x => x[0] !== r), tipps: ['Teil durch Ganzes.', `${t} : ${g} = ${komma(t / g)}. Wie viel Prozent sind das?`], lob: `${t} : ${g} = ${komma(t / g)}.`, loesung: `${t} : ${g} = ${komma(t / g)}. Das sind <b>${r} %</b>.` });
};
const vergleich = () => {
  const [a, b, c, d] = einer([[10, 25, 12, 40], [6, 20, 10, 50], [9, 30, 10, 40], [15, 50, 10, 25], [8, 40, 6, 20]]), A = a / b * 100, C = c / d * 100;
  return wahl({ video: [44.4, 82], q: `🚲 Klasse 7a: ${a} von ${b} kommen mit dem Rad.<br>Klasse 7b: ${c} von ${d}.<br><b>Wo ist der Anteil größer?</b>`, r: A > C ? '7a' : '7b', fest: ['7a', '7b', 'Gleich groß'], falsch: [[A > C ? '7b' : '7a', 'Schau nicht nur auf die Anzahl. Die Klassen sind <b>verschieden groß</b>.'], ['Gleich groß', 'Rechne beide Anteile in Prozent um.']], tipps: ['Rechne für jede Klasse: Teil durch Ganzes.', `7a: ${a} : ${b} = ${komma(a / b)}.`], lob: `7a: ${A} %, 7b: ${C} %.`, loesung: `7a: ${A} %, 7b: ${C} %. Also <b>${A > C ? '7a' : '7b'}</b>.` });
};
VCB.chat('1-prozente', {
  teile: [
    { t: 'Was ist Prozent?', video: [0, 22.6], weiter: ['11-mindeststandard.html', 'Mindeststandard'], fragen: [kaestchen, alsKomma, anteil] },
    { t: 'Den Rabatt berechnen', video: [22.6, 44.4], weiter: ['5-dreisatz-prozentwert.html', 'Prozentwert mit Dreisatz'], fragen: [zehn, rabatt, neu] },
    { t: 'Wie viel Prozent sind das?', video: [44.4, 82], weiter: ['6-dreisatz-prozentsatz.html', 'Prozentsatz mit Dreisatz'], fragen: [satz, vergleich] },
  ],
  lexikon: [[/grundwert|ganze/, 'Der <b>Grundwert</b> ist das Ganze. Er ist immer 100 %.'], [/prozentwert/, 'Der <b>Prozentwert</b> ist der Teil, zum Beispiel 16 €.'], [/prozentsatz/, 'Der <b>Prozentsatz</b> ist der Anteil in Prozent. Rechne: Teil durch Ganzes.'], [/rabatt/, '<b>Rabatt</b> heißt: Es wird billiger. Rechne zuerst 10 % aus.'], [/prozent|%/, '<b>Prozent</b> heißt: von hundert. 1 % ist ein Hundertstel.']],
});
})();
