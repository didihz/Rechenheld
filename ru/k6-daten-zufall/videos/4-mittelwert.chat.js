/* Fragen für den Chat zum Video 4 „Mittelwert“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, tipp, karten, svg, text, farbe } = VCB;
// Zahlen mit Mittelwert m
const reihe = (n, m, max = 9) => { let w; do { w = [...Array(n - 1)].map(() => zuf(1, max)); w.push(n * m - w.reduce((a, b) => a + b, 0)); } while (w[n - 1] < 1 || w[n - 1] > max || new Set(w).size < n - 1 || w.every(x => x === m)); return mische(w); }, sum = w => w.reduce((a, b) => a + b, 0);
const NAMEN = ['Mia', 'Jon', 'Sara', 'Tom'];
const tuerme = (w, linie) => svg(260, 176, w.map((v, i) => [...Array(v)].map((_, k) => `<rect x="${14 + i * 60}" y="${140 - k * 15}" width="46" height="13" rx="3" fill="${farbe.MITTE}" stroke="${farbe.G}" stroke-width="1.5"/>`).join('') + text(37 + i * 60, 172, NAMEN[i])).join('') + (linie ? `<path d="M4 ${154.5 - linie * 15}H256" stroke="${farbe.R}" stroke-width="3" stroke-dasharray="7 5"/>` : ''), 'Türme aus Stickern');
const gerecht = () => {
  const m = zuf(3, 6), w = reihe(4, m);
  return zahl({ video: [0, 29.9], q: 'Alle sollen <b>gleich viele</b> Sticker haben. Schiebe in Gedanken.<br><b>Wie viele bekommt jedes Kind?</b>', bild: tuerme(w), r: m, nah: [[sum(w), 'So viele Sticker sind es <b>zusammen</b>.'], [Math.max(...w), 'So viele hat nur ein Kind. Es muss abgeben.']], tipps: ['Nimm oben vom höchsten Turm weg. Lege es auf den niedrigsten.', 'So hoch werden alle Türme:' + tuerme(w, m)], lob: `Alle Türme sind dann ${m} hoch. Das ist der <b>Mittelwert</b>.`, loesung: `Jedes Kind bekommt <b>${m}</b>:` + tuerme(w, m) });
};
const abgeben = () => {
  let m, w; do { m = zuf(4, 6); w = reihe(4, m); } while (w[0] <= m);
  return zahl({ video: [0, 29.9], q: `Am Ende hat jedes Kind ${m} Sticker.<br><b>Wie viele muss Mia abgeben?</b>`, bild: tuerme(w, m), r: w[0] - m, nah: [[w[0], 'So viele hat Mia jetzt.'], [m, 'So viele <b>behält</b> Mia.']].filter(x => x[0] !== w[0] - m), tipps: ['Schau, was bei Mia <b>über</b> der roten Linie liegt.'], lob: `${w[0]} − ${m} = ${w[0] - m}.`, loesung: `Mia gibt <b>${w[0] - m}</b> ab: ${w[0]} − ${m}.` });
};
const erster = () => {
  const n = einer([4, 5]), m = zuf(4, 8), w = reihe(n, m, 14), s = sum(w);
  return wahl({ video: [29.9, 49.9], q: `Mittelwert von ${w.join(', ')}.<br><b>Welche Rechnung stimmt?</b>`, r: `${s} : ${n}`, falsch: [[`${s} : 2`, `Es sind ${n} Zahlen, nicht zwei.`], [`${Math.max(...w)} − ${Math.min(...w)}`, 'Das ist die <b>Spannweite</b>.']], tipps: [`Zusammen sind es ${s}. Wie viele Zahlen sind es?`], lob: `Summe durch Anzahl: ${s} : ${n} = ${m}.`, loesung: `<b>${s} : ${n}</b>. Summe durch Anzahl.` });
};
const rechnen = () => {
  const n = einer([3, 4, 5]), m = zuf(4, 9), w = reihe(n, m, 15), s = sum(w), o = [...w].sort((a, b) => a - b);
  return zahl({ video: [29.9, 77], q: '<b>Berechne den Mittelwert.</b>', bild: karten(w), r: m, nah: [[s, `Das ist die Summe. Und jetzt? Es sind ${n} Zahlen.`], [s / 2, `Teile durch die <b>Anzahl</b>. Es sind ${n} Zahlen.`], ...(n % 2 ? [[o[(n - 1) / 2], 'Das ist der <b>Median</b>, nicht der Mittelwert.']] : [])].filter(x => x[0] !== m), tipps: ['Rechne zuerst alle Zahlen zusammen.', `${w.join(' + ')} = ${s}. Teile durch ${n}.`], lob: `${s} : ${n} = ${m}.`, loesung: `${w.join(' + ')} = ${s} und ${s} : ${n} = <b>${m}</b>.` });
};
const mitKomma = () => {
  const n = einer([2, 4, 5]); let w, s; do { w = [...Array(n)].map(() => zuf(1, 6)); s = sum(w); } while (s % n === 0 || s * 10 % n); const r = s / n;
  return zahl({ video: [49.9, 66.9], q: `Tore: ${w.join(', ')} ⚽<br><b>Wie viele Tore sind es im Durchschnitt?</b>`, r, nah: [[s, `Das sind alle Tore. Teile durch ${n} Spiele.`], [Math.floor(r), 'Es bleibt ein Rest. Rechne mit <b>Komma</b> weiter.'], [Math.ceil(r), 'Nicht runden. Rechne mit <b>Komma</b> weiter.']], tipps: [`Zusammen sind es ${s} Tore in ${n} Spielen.`, `${s} : ${n} geht nicht glatt auf. Rechne mit Komma.`], lob: `${s} : ${n} = ${komma(r)}. Halbe Tore gibt es nicht, einen Mittelwert mit Komma schon.`, loesung: `${s} : ${n} = <b>${komma(r)}</b>.` });
};
const knobel = () => {
  let m, a, b; do { m = zuf(4, 8); a = zuf(2, 12); b = zuf(2, 12); } while (3 * m - a - b < 1 || 3 * m - a - b === m || a === b);
  const r = 3 * m - a - b;
  return zahl({ video: [49.9, 77], q: `Knobelfrage: Der Mittelwert ist <b>${m}</b>. <b>Welche Zahl fehlt?</b>`, bild: karten([a, b, '?']), r, nah: [[3 * m, 'Das ist die Summe. Zieh die beiden Zahlen ab.'], [m, `Dann wäre der Mittelwert nicht ${m}. Rechne nach.`]], tipps: [`Wie groß muss die Summe sein? 3 · ${m}`, `${a} + ${b} + ? = ${3 * m}`], lob: `${a} + ${b} + ${r} = ${3 * m} und ${3 * m} : 3 = ${m}.`, loesung: `Die Summe muss ${3 * m} sein. Es fehlt die <b>${r}</b>.` });
};
VCB.chat('4-mittelwert', {
  teile: [
    { t: 'Gerecht verteilen', video: [0, 29.9], weiter: ['7-gleich-hohe-tuerme.html', 'Gleich hohe Türme'], fragen: [gerecht, abgeben] },
    { t: 'Den Mittelwert berechnen', video: [29.9, 77], weiter: ['8-mittelwert-rechnen.html', 'Den Mittelwert berechnen'], fragen: [erster, rechnen, mitKomma, knobel] },
  ],
  lexikon: [[/mittelwert|durchschnitt/, '<b>Mittelwert</b> oder <b>Durchschnitt</b>: Summe durch Anzahl. Er sagt, wie viel jeder bei gerechtem Verteilen bekommt.'], [/summe/, 'Die <b>Summe</b> ist das Ergebnis von plus.'], [/anzahl/, 'Die <b>Anzahl</b> sagt, wie viele Zahlen es sind.'], [/median/, 'Der <b>Median</b> steht in der Mitte der Rangliste. Der Mittelwert wird berechnet.']],
});
})();
