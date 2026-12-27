/* Fragen für den Chat zum Video 5 „Rauminhalt“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, stapel, quader } = VCB;
const M = () => { let a, b, c; do { a = zuf(3, 6); b = zuf(2, 4); c = zuf(2, 5); } while (new Set([a, b, c]).size < 3); return [a, b, c]; };
const schicht = () => {
  const [a, b] = M();
  return zahl({ video: [16.9, 40.9], q: 'Das ist die unterste Schicht. 🧊<br><b>Wie viele Würfel sind das?</b>', bild: stapel(a, b, 1), r: a * b, nah: [[a, 'Das ist nur die <b>vordere Reihe</b>.'], [a + b, `Es sind ${b} Reihen mit je ${a}.`]], tipps: ['Wie viele Würfel sind in einer Reihe? Wie viele Reihen sind es?', `${a} · ${b}`], lob: `${b} Reihen mit je ${a}: ${a * b} Würfel.`, loesung: `${b} Reihen mit je ${a}: <b>${a * b}</b> Würfel.` });
};
const alle = () => {
  const [a, b, c] = M();
  return zahl({ video: [16.9, 40.9], q: `Eine Schicht hat ${a * b} Würfel. <b>Wie viele Würfel sind es zusammen?</b>`, bild: stapel(a, b, c), r: a * b * c, nah: [[a * b, 'Das ist nur <b>eine</b> Schicht.'], [a * b + c, `Jede Schicht hat ${a * b} Würfel. Was rechnest du?`], [a * c + a * b + b * c, 'Du hast nur die Würfel gezählt, die du siehst. Innen sind auch welche.'], [a * c, 'Das ist nur die Wand <b>vorne</b>.']].filter(x => x[0] !== a * b * c), tipps: ['Wie viele Schichten liegen übereinander?', `${c} Schichten mit je ${a * b} Würfeln.`], lob: `${c} · ${a * b} = ${a * b * c}.`, loesung: `${c} Schichten mit je ${a * b}: <b>${a * b * c}</b>.` });
};
const formel = () => {
  const a = zuf(4, 9), [b, c] = mische([2, 3, 4, 5]).slice(0, 2), e = 14;
  return zahl({ video: [40.9, 66.5], q: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch.<br><b>Wie groß ist der Rauminhalt?</b> (in cm³)`, bild: quader(a * e, c * e, b * e * .6, { namen: [a + ' cm', c + ' cm', b + ' cm'] }), r: a * b * c, nah: [[a + b + c, 'Rauminhalt heißt <b>mal</b>: Boden mal Höhe.'], [a * b, 'Das ist nur der <b>Boden</b>. Und die Höhe?'], [2 * (a * b + a * c + b * c), 'Das ist die <b>Oberfläche</b>.']].filter(x => x[0] !== a * b * c), tipps: ['Erst der <b>Boden</b>, dann mal die Höhe.', `${a} · ${b} = ${a * b}. Dann mal ${c}.`], lob: `${a} · ${b} = ${a * b} und ${a * b} · ${c} = ${a * b * c} cm³.`, loesung: `V = ${a} · ${b} · ${c} = <b>${a * b * c} cm³</b>.` });
};
const wuerfel = () => {
  const a = zuf(2, 6);
  return zahl({ video: [40.9, 77.5], q: `Ein Würfel hat ${a} cm lange Kanten. 🎲<br><b>Wie groß ist sein Rauminhalt?</b> (in cm³)`, r: a ** 3, nah: [[3 * a, `Nicht ${a} · 3. Lang mal breit mal hoch!`], [a * a, 'Das ist nur der <b>Boden</b>.'], [6 * a * a, 'Das ist die <b>Oberfläche</b>.']].filter(x => x[0] !== a ** 3), tipps: ['Beim Würfel sind lang, breit und hoch <b>gleich</b>.', `${a} · ${a} · ${a}`], lob: `${a} · ${a} · ${a} = ${a ** 3} cm³.`, loesung: `${a} · ${a} · ${a} = <b>${a ** 3} cm³</b>.` });
};
const hoehe = () => {
  const [a, b, c] = M();
  return zahl({ video: [16.9, 77.5], q: `Knobelfrage: In eine Kiste passen genau ${a * b * c} Würfel. In eine Schicht passen ${a * b}.<br><b>Wie viele Schichten sind es?</b>`, bild: stapel(a, b, 1), r: c, nah: [[a * b * c - a * b, 'So viele Würfel fehlen noch. Wie viele <b>Schichten</b> sind das?']].filter(x => x[0] !== c), tipps: [`${a * b} · ? = ${a * b * c}`], lob: `${a * b} · ${c} = ${a * b * c}.`, loesung: `${a * b * c} : ${a * b} = <b>${c}</b>.` });
};
const was = () => {
  const [q, r] = einer([['Wie viel Wasser passt in das Aquarium? 🐠', 'Rauminhalt'], ['Wie viel Papier brauchst du zum Einpacken? 🎁', 'Oberfläche'], ['Wie viel Sand passt in den Sandkasten?', 'Rauminhalt'], ['Du streichst eine Holzkiste außen an. 🎨', 'Oberfläche']]);
  return wahl({ video: [40.9, 77.5], q: `${q}<br><b>Was musst du ausrechnen?</b>`, r, fest: ['Rauminhalt', 'Oberfläche'], falsch: [[r === 'Rauminhalt' ? 'Oberfläche' : 'Rauminhalt', r === 'Rauminhalt' ? 'Es geht um das, was <b>hineinpasst</b>.' : 'Es geht um das, was <b>außen</b> ist.']], tipps: ['Geht es um innen oder um außen?'], lob: r === 'Rauminhalt' ? 'Er sagt, wie viel hineinpasst. Einheit: cm³.' : 'Sie ist außen herum. Einheit: cm².', loesung: `<b>${r}</b>. ${r === 'Rauminhalt' ? 'Er sagt, wie viel hineinpasst.' : 'Sie ist außen herum.'}` });
};
VCB.chat('5-rauminhalt', {
  teile: [
    { t: 'Schicht für Schicht', video: [0, 40.9], weiter: ['9-schicht-fuer-schicht.html', 'Schicht für Schicht'], fragen: [schicht, alle, hoehe] },
    { t: 'Mit der Formel', video: [40.9, 77.5], weiter: ['10-volumen.html', 'Volumen berechnen'], fragen: [formel, wuerfel, was] },
  ],
  lexikon: [[/kubik|cm3|cm³|einheit/, '<b>1 cm³</b> ist ein Würfel mit 1 cm langen Kanten.'], [/schicht/, 'Eine <b>Schicht</b> ist eine Lage Würfel. Zähle eine aus und nimm sie mal die Anzahl der Schichten.'], [/oberflaeche/, 'Die <b>Oberfläche</b> ist außen herum. Der Rauminhalt ist das, was hineinpasst.'], [/rauminhalt|volumen|formel|rechne/, '<b>Rauminhalt</b> (Volumen): V = a · b · c. Erst der Boden, dann mal die Höhe.']],
});
})();
