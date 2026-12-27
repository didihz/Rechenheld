/* Fragen für den Chat zum Video „Daten und Wahrscheinlichkeit“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, bruchf, bruch, karten, tuerme } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const turm = () => {
  let w; do w = [zuf(1, 7), zuf(1, 7), zuf(1, 7)]; while ((w[0] + w[1] + w[2]) % 3 || new Set(w).size < 2); const s = w[0] + w[1] + w[2], r = s / 3;
  return zahl({ video: [0, 25.2], q: 'Verteile die Steine, bis alle Türme gleich hoch sind.<br><b>Wie hoch ist dann jeder Turm?</b>', bild: tuerme(w), r, nah: nicht(r, [[s, 'So viele Steine sind es <b>zusammen</b>. Verteile sie auf 3 Türme.'], [Math.max(...w), 'So hoch ist der höchste Turm. Er gibt Steine ab.']]), tipps: ['Nimm oben Steine weg und leg sie auf die kleinen Türme.', `Zusammen sind es ${s} Steine auf 3 Türmen.`], lob: 'Das ist der Mittelwert.', loesung: `${w.join(' + ')} = ${s}. ${s} : 3 = <b>${r}</b>.` });
};
const T = () => { const b = zuf(7, 12), k = [b, b + 1, b + 2, b + 4], s = k.reduce((x, y) => x + y); let g = 60; while ((s + g) % 5) g++; return { w: [...k, g], m: (s + g) / 5, med: b + 2 }; };
const passt = () => {
  const { w, m, med } = T();
  return wahl({ video: [0, 45.9], q: `💶 Taschengeld von fünf Freunden. Der Mittelwert ist ${m} €.<br><b>Bekommt also jeder ungefähr ${m} €?</b>`, bild: karten(w), r: 'Nein', fest: ['Ja', 'Nein'], falsch: [['Ja', `Schau dir die Karten an. Wer bekommt ungefähr ${m} €?`]], tipps: ['Welche Zahl passt nicht zu den anderen?'], lob: `Die ${w[4]} € ziehen den Mittelwert nach oben.`, loesung: `<b>Nein.</b> Die ${w[4]} € ziehen den Mittelwert nach oben. Besser passt der Median: ${med} €.` });
};
const reihe = () => { const s = new Set(); while (s.size < 5) s.add(zuf(2, 19)); let w; do w = mische([...s]); while (w[2] === [...s].sort((a, b) => a - b)[2]); return [w, [...w].sort((a, b) => a - b)]; };
const median = () => {
  const [w, o] = reihe(), sum = w.reduce((a, b) => a + b);
  return zahl({ video: [25.2, 60.6], q: '<b>Wie groß ist der Median?</b>', bild: karten(w), r: o[2], nah: nicht(o[2], [[w[2], 'Das ist die Mitte, aber die Karten sind noch nicht <b>sortiert</b>.'], [sum / 5, 'Das ist der <b>Mittelwert</b>.']]), tipps: ['Sortiere zuerst von klein nach groß.', 'Nimm dann die Karte in der Mitte.'], lob: `Sortiert: ${o.join(', ')}.`, loesung: `Sortiert: ${o.join(', ')}. In der Mitte ist <b>${o[2]}</b>.` });
};
const hoechster = () => {
  const [, o] = reihe();
  return wahl({ video: [25.2, 60.6], q: `Aus der <b>${o[4]}</b> wird eine <b>${o[4] * 10}</b>.<br><b>Was passiert mit dem Median?</b>`, bild: karten(o), r: 'Er bleibt gleich', falsch: [['Er wird größer', 'Welche Karte liegt in der Mitte? Ändert sie sich?'], ['Er wird kleiner', 'Welche Karte liegt in der Mitte? Ändert sie sich?']], tipps: ['Schau auf die Karte in der Mitte.'], lob: `In der Mitte liegt immer noch die ${o[2]}.`, loesung: `<b>Er bleibt gleich.</b> In der Mitte liegt immer noch die ${o[2]}.` });
};
const chance = () => {
  const [t, z] = einer([['eine 4', 1], ['eine gerade Zahl', 3], ['mehr als 4', 2], ['weniger als 3', 2], ['keine 6', 5], ['eine 5 oder 6', 2]]);
  return bruchf({ video: [60.6, 92], q: `🎲 Du würfelst einmal.<br><b>Wie groß ist die Chance auf ${t}?</b> Schreibe einen Bruch, zum Beispiel 4/6.`.replace('4/6', z === 1 ? '2/6' : '1/6'), z, n: 6, tipps: ['Wie viele Zahlen auf dem Würfel passen?', `${z} von 6`], lob: 'Passende Möglichkeiten durch alle.', loesung: `${z} von 6 ${z === 1 ? 'Seite passt' : 'Seiten passen'}: ${bruch(z, 6)}.` });
};
const beutel = () => {
  let a, b; do { a = zuf(1, 6); b = zuf(1, 6); } while (a === b); const n = a + b;
  return bruchf({ video: [60.6, 92], q: `Im Beutel sind <b>${a} rote</b> und <b>${b} blaue</b> Kugeln. Du ziehst eine.<br><b>Wie groß ist die Chance auf Rot?</b> (als Bruch)`, z: a, n, nah: [[a, b, 'Unten stehen <b>alle</b> Kugeln, auch die roten.'], [b, n, 'Das ist die Chance auf <b>Blau</b>.']], tipps: ['Wie viele Kugeln sind es zusammen?', `${a} von ${n}`], lob: `${a} von ${n} Kugeln sind rot.`, loesung: `${a} von ${n} Kugeln sind rot: ${bruch(a, n)}.` });
};
const merkt = () => {
  const n = zuf(3, 5);
  return wahl({ video: [60.6, 92], q: `🎲 Du hast ${n}-mal hintereinander eine 6 gewürfelt.<br><b>Wie ist die Chance auf eine 6 beim nächsten Wurf?</b>`, r: 'Genauso: 1 von 6', falsch: [['Kleiner als sonst', 'Weiß der Würfel, was vorher war?'], ['Größer als sonst', 'Der Würfel hat keine Glückssträhne. Hat er sich verändert?']], tipps: ['Wie viele Seiten hat der Würfel jetzt?'], lob: 'Der Würfel merkt sich nichts.', loesung: '<b>1 von 6.</b> Der Würfel merkt sich nichts.' });
};
VCB.chat('1-daten-wahrscheinlichkeit', {
  teile: [
    { t: 'Mittelwert: gerecht verteilen', video: [0, 25.2], weiter: ['4-tuerme-ausgleichen.html', 'Türme ausgleichen'], fragen: [turm, passt] },
    { t: 'Median: der in der Mitte', video: [25.2, 60.6], weiter: ['5-median.html', 'Median'], fragen: [median, hoechster] },
    { t: 'Zufall und viele Versuche', video: [60.6, 92], weiter: ['7-beutel-ziehen.html', 'Beutel ziehen'], fragen: [chance, beutel, merkt] },
  ],
  lexikon: [[/median/, '<b>Median</b>: Sortiere alle Werte und nimm den in der Mitte.'], [/mittelwert|durchschnitt/, '<b>Mittelwert</b>: alles zusammenzählen und durch die Anzahl teilen.'], [/wahrscheinlich|chance|zufall/, '<b>Wahrscheinlichkeit</b>: passende Möglichkeiten geteilt durch alle.']],
});
})();
