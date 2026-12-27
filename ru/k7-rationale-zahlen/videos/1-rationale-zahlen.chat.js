/* Fragen für den Chat zum Video „Rechnen mit Minuszahlen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, zahl, wahl, tipp, gerade } = VCB;
const m = komma, k = v => v < 0 ? `(${m(v)})` : m(v);
const landen = () => {
  const a = zuf(1, 4), b = zuf(a + 1, a + 6), r = a - b;
  return tipp({ video: [0, 32.6], q: `Am Morgen sind es <b>${a} °C</b>. Dann wird es <b>${b} Grad kälter</b>. ❄️<br>Tippe an, wo du landest.`, bild: gerade(6, { tippen: true }), r, nah: w => +w === a + b ? 'Du bist nach rechts gegangen. Dort wird es <b>wärmer</b>.' : +w === -r ? 'Der Abstand zur Null stimmt. Auf welcher <b>Seite</b> bist du?' : `Starte bei ${a} und geh ${b} Schritte nach links.`, tipps: ['Kälter heißt: nach <b>links</b>.', `Starte bei ${a}. Bis zur Null sind es ${a} Schritte.`], lob: `${a} − ${b} = ${m(r)}.`, loesung: `${a} − ${b} = <b>${m(r)}</b>:` + gerade(6, { marken: [[a], [r]], bogen: [[a, r, '−' + b]] }) });
};
const hoch = () => {
  let a, b; do { a = zuf(2, 9); b = zuf(2, 12); } while (a === b); const r = b - a;
  return zahl({ video: [0, 32.6], q: `<b>−${a} + ${b} = ?</b>`, r, nah: [[-r, 'Fast! Schau auf das <b>Vorzeichen</b>. Gehst du über die Null?'], [a + b, `Du startest bei <b>−${a}</b>, nicht bei ${a}.`], [-a - b, 'Plus heißt: nach <b>rechts</b>.']], tipps: ['Stell dir die Zahlengerade vor. Plus geht nach rechts.', `Von −${a} bis zur Null sind es ${a} Schritte.`], lob: b > a ? `${a} Schritte bis zur Null, dann noch ${r}.` : 'Du bleibst links von der Null.', loesung: `−${a} + ${b} = <b>${m(r)}</b>.` });
};
const schein = () => {
  const b = zuf(2, 6), a = zuf(1, 9);
  return zahl({ video: [32.6, 52.3], q: `💶 Du hast mit einem Schuldschein zusammen <b>${a} €</b>. Jemand nimmt dir den Schuldschein über <b>${b} €</b> weg.<br><b>Wie viel hast du jetzt?</b>`, r: a + b, nah: [[a - b, 'Dir werden <b>Schulden</b> weggenommen, kein Geld.']], tipps: ['Schulden weg: Bist du reicher oder ärmer?'], lob: `Schulden wegnehmen macht reicher: ${a} − (−${b}) = ${a + b}.`, loesung: `Du hast ${b} € mehr: <b>${a + b} €</b>.` });
};
const minusMinus = () => {
  const a = einer([zuf(2, 9), -zuf(2, 9)]); let b; do b = zuf(2, 9); while (b === -a); const r = a + b;
  return zahl({ video: [32.6, 52.3], q: `<b>${m(a)} − (−${b}) = ?</b>`, r, nah: [[a - b, 'Zweimal minus direkt hintereinander. Was wird daraus?'], [-r, 'Fast! Schau noch einmal auf das <b>Vorzeichen</b>.']], tipps: ['Aus minus und minus wird <b>plus</b>.', `${m(a)} + ${b}`], lob: `${m(a)} + ${b} = ${m(r)}.`, loesung: `${m(a)} − (−${b}) = ${m(a)} + ${b} = <b>${m(r)}</b>.` });
};
const plusMinus = () => {
  const a = zuf(4, 9), b = zuf(2, 3);
  return wahl({ video: [32.6, 52.3], q: `Zu deinen ${a} € kommt ein Schuldschein über ${b} € dazu: <b>${a} + (−${b})</b><br><b>Was ist gleich viel?</b>`, r: `${a} − ${b}`, falsch: [[`${a} + ${b}`, 'Mit einem Schuldschein mehr bist du nicht reicher.'], [`${a} · ${b}`, 'Hier wird nichts malgenommen.']], tipps: ['Bist du mit dem Schuldschein reicher oder ärmer?'], lob: `Du hast noch ${a - b} €.`, loesung: `<b>${a} − ${b}</b>. Du hast noch ${a - b} €.` });
};
const malEins = () => {
  const a = zuf(2, 9), b = zuf(2, 9), v = einer([0, 1]), t = v ? `${a} · (−${b})` : `−${a} · ${b}`;
  return zahl({ video: [52.3, 95], q: `<b>${t} = ?</b>`, r: -a * b, nah: [[a * b, 'Die Zahl stimmt. Schau auf die <b>Vorzeichen</b>: gleich oder verschieden?'], [v ? a - b : b - a, 'Hier wird <b>malgenommen</b>.']].filter((x, i, l) => x[0] !== -a * b && l.findIndex(y => y[0] === x[0]) === i), tipps: ['Rechne erst ohne Vorzeichen.', 'Verschiedene Vorzeichen: Das Ergebnis ist negativ.'], lob: 'Verschiedene Vorzeichen, also negativ.', loesung: `${t} = <b>−${a * b}</b>. Verschiedene Vorzeichen geben minus.` });
};
const reihe = () => {
  const b = zuf(2, 6), t = n => `${m(n)} · (−${b}) = ${m(-n * b)}`;
  return zahl({ video: [52.3, 95], q: `${t(2)}<br>${t(1)}<br>0 · (−${b}) = 0<br><b>Wie geht es weiter? −1 · (−${b}) = ?</b>`, r: b, nah: [[-b, `Von Zeile zu Zeile kommen ${b} <b>dazu</b>.`], [0, `Es kommen noch ${b} dazu.`]], tipps: ['Schau nur auf die Ergebnisse. Wie viel kommt jedes Mal dazu?'], lob: 'So siehst du: Minus mal minus gibt plus.', loesung: `Es kommen immer ${b} dazu: 0 + ${b} = <b>${b}</b>.` });
};
const zeichen = () => {
  const s = [einer([1, -1]), einer([1, -1])], a = s[0] * zuf(2, 9), b = s[1] * zuf(2, 9), p = s[0] === s[1];
  return wahl({ video: [52.3, 95], q: `${m(a)} · ${k(b)}<br><b>Ist das Ergebnis positiv oder negativ?</b>`, r: p ? 'positiv' : 'negativ', fest: ['positiv', 'negativ'], falsch: [[p ? 'negativ' : 'positiv', 'Vergleiche die beiden Vorzeichen: gleich oder verschieden?']], tipps: ['Gleiche Vorzeichen: positiv. Verschiedene Vorzeichen: negativ.'], lob: `${m(a)} · ${k(b)} = ${m(a * b)}.`, loesung: `<b>${p ? 'Positiv' : 'Negativ'}.</b> Die Vorzeichen sind ${p ? 'gleich' : 'verschieden'}.` });
};
VCB.chat('1-rationale-zahlen', {
  teile: [
    { t: 'Plus und minus auf der Zahlengeraden', video: [0, 32.6], weiter: ['1-zahlen-aufzug.html', 'Zahlen-Aufzug'], fragen: [landen, hoch] },
    { t: 'Minus eine Minuszahl', video: [32.6, 52.3], weiter: ['3-rechnen-ueben.html', 'Rechnen üben'], fragen: [schein, minusMinus, plusMinus] },
    { t: 'Malnehmen', video: [52.3, 95], weiter: ['3-rechnen-ueben.html', 'Rechnen üben'], fragen: [malEins, reihe, zeichen] },
  ],
  lexikon: [[/schuld/, '<b>Schulden</b> sind Minuszahlen. Nimmt dir jemand Schulden weg, hast du mehr.'], [/vorzeichen|mal/, 'Beim Malnehmen gilt: <b>gleiche</b> Vorzeichen geben plus, <b>verschiedene</b> geben minus.'], [/zahlengerade/, 'Auf der <b>Zahlengeraden</b> geht plus nach rechts und minus nach links.'], [/minus|negativ/, 'Minus und minus direkt hintereinander wird <b>plus</b>: 3 − (−2) = 5.']],
});
})();
