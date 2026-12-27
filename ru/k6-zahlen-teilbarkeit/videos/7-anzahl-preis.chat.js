/* Fragen für den Chat zum Video 7 „Anzahl und Preis“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tabelle } = VCB;
const WAREN = [['Kinokarten', 'Kinokarte', 'Karten', '🎟️', 6, 11], ['Eiskugeln', 'Eiskugel', 'Kugeln', '🍦', 2, 3], ['Hefte', 'Heft', 'Hefte', '📓', 2, 4], ['Bälle', 'Ball', 'Bälle', '⚽', 5, 12], ['Pizzen', 'Pizza', 'Pizzen', '🍕', 7, 12]];
const auf = () => { const w = einer(WAREN), e = zuf(w[4], w[5]), a = zuf(3, 6), b = einer([2, 3, 4, 5, 6, 7, 8].filter(x => x !== a)); return { w, e, a, b, A: a * e, B: b * e }; };
const zuerst = () => {
  const { w, a, b, A } = auf();
  return wahl({ video: [0, 28.3], q: `${w[3]} ${a} ${w[0]} kosten ${A} €. Du brauchst ${b}.<br><b>Was rechnest du zuerst aus?</b>`, r: `Den Preis für 1`, falsch: [[`${A} · ${b}`, `${A} € ist schon der Preis für ${a} Stück. Das wird viel zu viel.`], [`${A} + ${b}`, 'Euro und Stück kannst du nicht zusammenzählen.']], tipps: [`Von ${a} direkt auf ${b} ist schwer. Welche Zahl hilft <b>dazwischen</b>?`], lob: `Rechne auf 1: ${A} € : ${a}.`, loesung: `<b>Den Preis für 1:</b> ${A} € : ${a}.` });
};
const fuerEins = () => {
  const { w, e, a, A } = auf();
  return zahl({ video: [28.3, 45.5], q: `<b>Was kostet 1 ${w[1]}?</b> ${w[3]}`, bild: tabelle([[w[2], 'Preis'], [a, A + ' €'], [1, '? €']], 100), r: e, nah: [[A - a, `Du verteilst ${A} € auf ${a} Stück. Was rechnest du?`], [A * a, 'Ein Stück kostet <b>weniger</b> als alle zusammen.']], tipps: [`Von ${a} auf 1: Du teilst durch <b>${a}</b>. Mach das auch beim Preis.`, `${A} : ${a}`], lob: `${A} € : ${a} = ${e} €.`, loesung: `${A} € : ${a} = <b>${e} €</b>.` });
};
const fuerViele = () => {
  const { w, e, a, b, A, B } = auf();
  return zahl({ video: [45.5, 64.5], q: `<b>Was kosten ${b} ${w[0]}?</b> ${w[3]}`, bild: tabelle([[w[2], 'Preis'], [a, A + ' €'], [1, e + ' €'], [b, '? €']], 100), r: B, nah: [[A * b, `Rechne mit dem Preis für <b>1</b>, nicht für ${a}.`], [e + b, 'Jedes Stück kostet gleich viel. Was rechnest du?'], [A, `So viel kosten ${a}.`]], tipps: ['Schau auf die Zeile mit der <b>1</b>.', `Von 1 auf ${b}: mal ${b}. Also ${e} · ${b}.`], lob: `${e} € · ${b} = ${B} €.`, loesung: `${e} € · ${b} = <b>${B} €</b>.` });
};
const irrtum = () => {
  const { w, a, A, e } = auf(), b = a + 2, name = einer(['Tom', 'Mia', 'Can', 'Lea']);
  return wahl({ video: [28.3, 75.7], q: `${a} ${w[0]} kosten ${A} €. ${name} sagt: „${b} sind 2 mehr. Also kosten sie ${A + 2} €.“<br><b>Was sagst du?</b>`, r: 'Falsch: Jedes Stück kostet mehr als 1 €', falsch: [['Das stimmt', `Dann würden 2 ${w[0]} zusammen nur 2 € kosten.`], ['Falsch: Es wird billiger', 'Mehr Stück kosten auch mehr Geld.']], tipps: ['Was kostet <b>ein</b> Stück?', `${A} € : ${a} = ${e} €. Und zwei Stück?`], lob: `Zwei mehr kosten ${2 * e} € mehr.`, loesung: `<b>Falsch.</b> Ein Stück kostet ${e} €. Zwei mehr kosten also ${2 * e} € mehr.` });
};
const ganz = () => {
  const { w, e, a, b, A, B } = auf();
  return zahl({ video: [17.3, 75.7], q: `Jetzt allein: ${a} ${w[0]} kosten ${A} €. ${w[3]}<br><b>Wie viel kosten ${b}?</b>`, r: B, nah: [[e, 'Das ist der Preis für <b>1</b>. Weiter!'], [A * b, `${A} € ist der Preis für ${a}, nicht für 1.`], [A + b - a, 'Rechne zuerst den Preis für <b>1</b> aus.']].filter(x => x[0] !== B), tipps: ['Mach eine Tabelle: erst auf <b>1</b>, dann auf ' + b + '.', 'So sieht sie aus:' + tabelle([[w[2], 'Preis'], [a, A + ' €'], [1, '? €'], [b, '? €']], 100)], lob: `${A} : ${a} = ${e} und ${e} · ${b} = ${B}.`, loesung: `${A} : ${a} = ${e} und ${e} · ${b} = <b>${B} €</b>.` });
};
VCB.chat('7-anzahl-preis', {
  teile: [
    { t: 'Zuerst auf 1 rechnen', video: [0, 45.5], weiter: ['11-preise.html', 'Erst auf 1, dann auf viele'], fragen: [zuerst, fuerEins] },
    { t: 'Dann auf viele', video: [45.5, 75.7], weiter: ['11-preise.html', 'Erst auf 1, dann auf viele'], fragen: [fuerViele, irrtum, ganz] },
  ],
  lexikon: [[/dreisatz|tabelle|auf (1|eins)|auf viele/, 'Schreibe drei Zeilen: was du weißt, dann die <b>1</b>, dann die neue Anzahl. Links und rechts rechnest du dasselbe.'], [/preis|kostet|kosten/, 'Preis für 1: <b>teilen</b>. Preis für viele: <b>malnehmen</b>.']],
});
})();
