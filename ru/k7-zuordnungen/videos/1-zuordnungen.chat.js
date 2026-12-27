/* Fragen für den Chat zum Video „Der Dreisatz“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, euro, zahl, wahl, tabelle } = VCB;
const W = [['🍦', 'Kugeln Eis', 'Kugel Eis', [1.2, 1.5, 1.6, 1.8]], ['📓', 'Hefte', 'Heft', [.6, .8, .9, 1.1]], ['🥨', 'Brezeln', 'Brezel', [.7, .9, 1.2]], ['🖍️', 'Stifte', 'Stift', [.6, .7, 1.3]]];
const kauf = () => { const [ic, m, e, p] = einer(W), x = einer(p), a = zuf(3, 5); let b; do b = zuf(2, 9); while (b === a || b === a * 2); return { ic, m, e, x, a, b, A: +(a * x).toFixed(2), B: +(b * x).toFixed(2) }; };
const eins = () => {
  const { ic, m, e, x, a, A } = kauf();
  return zahl({ video: [0, 26.4], q: `${ic} ${a} ${m} kosten ${euro(A)}.<br><b>Was kostet eins davon?</b> (in €)`, r: x, nah: [[+(a * A).toFixed(2), 'Eins kostet <b>weniger</b> als alle zusammen.'], [+(A - a).toFixed(2), 'Teile den Preis gerecht auf.'], [Math.round(x * 100), 'Das sind <b>Cent</b>. Wie viel Euro sind das?']].filter(y => Math.abs(y[0] - x) > 1e-6), tipps: ['Von mehreren auf eins: Du teilst.', `${komma(A, 2)} : ${a}`], lob: 'Jetzt kannst du jede Anzahl ausrechnen.', loesung: `${komma(A, 2)} : ${a} = <b>${euro(x)}</b>.` });
};
const viele = () => {
  const { ic, m, x, a, b, A, B } = kauf();
  return zahl({ video: [0, 44], q: `${ic} ${a} ${m} kosten ${euro(A)}.<br><b>Wie viel Euro kosten ${b}?</b>`, bild: tabelle([['Anzahl', 'Preis'], [a, euro(A)], [1, '?'], [b, '?']], 100), r: B, nah: [[x, `So viel kostet <b>eins</b>. Du willst ${b}.`], [+(A + b - a).toFixed(2), 'Geh zuerst zurück auf <b>eins</b>.'], [+(A * b).toFixed(2), `${euro(A)} ist der Preis für ${a}, nicht für eins.`]].filter(y => Math.abs(y[0] - B) > 1e-6), tipps: ['Rechne zuerst aus, was eins kostet.', `Eins kostet ${euro(x)}. Nimm das mal ${b}.`], lob: `Erst : ${a}, dann · ${b}.`, loesung: `Eins kostet ${euro(x)}. ${b} · ${komma(x, 2)} = <b>${euro(B)}</b>.` });
};
const reicht = () => {
  const { ic, m, x, a, b, A, B } = kauf(), ja = einer([0, 1]), g = ja ? Math.ceil(B) + zuf(0, 1) : Math.max(1, Math.ceil(B) - zuf(1, 2));
  const ok = g >= B;
  return wahl({ video: [0, 26.4], q: `${ic} ${a} ${m} kosten ${euro(A)}. Du hast <b>${g} €</b>.<br><b>Reicht das für ${b}?</b>`, r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', `Rechne nach: Was kostet eins? Und dann ${b}?`]], tipps: ['Rechne zuerst aus, was eins kostet.', `Eins kostet ${euro(x)}.`], lob: `${b} kosten ${euro(B)}.`, loesung: `<b>${ok ? 'Ja' : 'Nein'}.</b> ${b} kosten ${euro(B)}.` });
};
const S = [['Mehr Äpfel kaufen → der Preis', 1], ['Länger wandern → die Strecke', 1], ['Mehr Leute helfen → die Zeit zum Streichen', 0], ['Schneller fahren → die Zeit bis zum Ziel', 0], ['Mehr Kinder teilen eine Pizza → das Stück für jeden', 0], ['Mehr Benzin tanken → die Kosten', 1]];
const richtung = () => {
  const [t, p] = einer(S), [a, b] = t.split(' → ');
  return wahl({ video: [44, 77], q: `${a}:<br><b>Wird ${b} mehr oder weniger?</b>`.replace('Wird die Kosten', 'Werden die Kosten'), r: p ? 'mehr' : 'weniger', fest: ['mehr', 'weniger'], falsch: [[p ? 'weniger' : 'mehr', 'Stell es dir genau vor. Nimm zum Beispiel <b>doppelt so viel</b>.']], tipps: ['Denk dir ein Beispiel mit Zahlen aus.'], lob: p ? 'Je mehr, desto mehr: Rechne links und rechts gleich.' : 'Je mehr, desto weniger: Rechne rechts umgekehrt.', loesung: `Es wird <b>${p ? 'mehr' : 'weniger'}</b>. ${p ? 'Das heißt proportional.' : 'Das heißt antiproportional.'}` });
};
const L = [[4, 6, 3], [3, 8, 4], [2, 12, 3], [6, 4, 3], [5, 6, 3], [4, 9, 6], [3, 10, 5], [6, 5, 2]];
const allein = () => {
  const [a, h] = einer(L);
  return zahl({ video: [44, 77], q: `🎨 ${a} Leute streichen ein Zimmer in ${h} Stunden.<br><b>Wie viele Stunden braucht einer allein?</b>`, r: a * h, nah: [[h / a, 'Allein geht es nicht schneller. Braucht einer <b>mehr</b> oder weniger Zeit?'], [h, 'Einer schafft weniger als alle zusammen.']], tipps: ['Einer allein braucht länger.', `${a}-mal so lange`], lob: 'Weniger Leute, mehr Zeit.', loesung: `Er braucht ${a}-mal so lange: ${a} · ${h} = <b>${a * h}</b> Stunden.` });
};
const andere = () => {
  const [a, h, b] = einer(L), r = a * h / b;
  return zahl({ video: [44, 77], q: `🎨 ${a} Leute brauchen ${h} Stunden.<br><b>Wie viele Stunden brauchen ${b} Leute?</b>`, bild: tabelle([['Leute', 'Stunden'], [a, h], [1, '?'], [b, '?']], 100), r, nah: [[a * h, `So lange braucht <b>einer</b>. Jetzt teilen sich ${b} die Arbeit.`], [h / a * b, 'Sind es mehr oder weniger Leute? Und die Zeit?'], [h - (a - b), 'Geh zuerst auf <b>eine</b> Person.']].filter((x, i, l) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => y[0] === x[0]) === i), tipps: ['Wie lange braucht einer allein?', `Einer braucht ${a * h} Stunden. ${b} Leute teilen sich das.`], lob: `${a * h} : ${b} = ${r}.`, loesung: `Einer braucht ${a * h} Stunden. ${a * h} : ${b} = <b>${r}</b> Stunden.` });
};
VCB.chat('1-zuordnungen', {
  teile: [
    { t: 'Erst auf eins, dann hoch', video: [0, 44], weiter: ['3-proportional-ueben.html', 'Proportional üben'], fragen: [eins, viele, reicht] },
    { t: 'Mal geht es andersherum', video: [44, 77], weiter: ['2-zuordnungen-ueben.html', 'Zuordnungen üben'], fragen: [richtung, allein, andere] },
  ],
  lexikon: [[/antiprop/, '<b>Antiproportional</b> heißt: je mehr, desto weniger. Rechne rechts genau umgekehrt.'], [/prop/, '<b>Proportional</b> heißt: doppelt so viel links, doppelt so viel rechts.'], [/dreisatz/, 'Beim <b>Dreisatz</b> gehst du erst auf eins und dann auf die gesuchte Anzahl.'], [/zuordnung/, 'Eine <b>Zuordnung</b> gehört zu zwei Größen, zum Beispiel Anzahl und Preis.']],
});
})();
