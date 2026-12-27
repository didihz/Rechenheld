/* Fragen für den Chat zum Video „Lineare Funktionen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, graf } = VCB;
const T = () => { let m, n; do { m = einer([1, 2, 3]); n = zuf(1, 3) * 2; } while (m === n); return [m, n]; };
const bild = (m, n) => graf([[m, n]], { xm: 6, ym: 20, xn: 'km', yn: '€', pkt: Array.from({ length: 5 }, (_, x) => [x, m * x + n]) });
const start = () => {
  const [m, n] = T();
  return zahl({ video: [0, 21.3], q: '🚕 So viel kostet ein Taxi.<br><b>Wie viel Euro zahlst du schon bei 0 Kilometern?</b>', bild: bild(m, n), r: n, nah: [[m + n, 'Das ist der Preis bei <b>1</b> Kilometer.'], [0, 'Einsteigen kostet schon etwas. Schau links auf die €-Achse.']], tipps: ['Wo beginnt die Gerade links?'], lob: 'Das ist der Startwert.', loesung: `Die Gerade beginnt bei <b>${n} €</b>.` });
};
const schritt = () => {
  const [m, n] = T();
  return zahl({ video: [0, 44.5], q: `🚕 0 km kosten ${n} €. 1 km kostet ${m + n} €. 2 km kosten ${2 * m + n} €.<br><b>Wie viel Euro kommen bei jedem Kilometer dazu?</b>`, r: m, nah: [[m + n, 'Das ist der Preis für 1 km. Wie groß ist der <b>Schritt</b>?'], [n, 'Das zahlst du nur <b>einmal</b> beim Einsteigen.']], tipps: ['Vergleiche den Preis für 1 km und 2 km.'], lob: 'Das ist die Steigung m.', loesung: `Von ${m + n} € auf ${2 * m + n} € sind es <b>${m} €</b>.` });
};
const O = [['🚕 Ein Taxi kostet', 'beim Einsteigen und', 'für jeden Kilometer'], ['🛴 Ein Roller kostet', 'zum Start und', 'für jede halbe Stunde'], ['🎳 Bowling kostet', 'für die Schuhe und', 'für jedes Spiel']];
const gleichung = () => {
  const [m, n] = [zuf(2, 5), zuf(6, 9)], o = einer(O);
  return wahl({ video: [21.3, 44.5], q: `${o[0]} ${n} € ${o[1]} ${m} € ${o[2]}.<br><b>Welche Gleichung passt?</b>`, r: `y = ${m}x + ${n}`, falsch: [[`y = ${n}x + ${m}`, 'Was zahlst du nur <b>einmal</b>? Das steht ohne x.'], [`y = ${m + n}x`, `Die ${n} € zahlst du nicht jedes Mal.`]], tipps: ['m steht vor dem x. Es kommt <b>immer wieder</b> dazu.', `Der Startwert n ist ${n}.`], lob: `Startwert ${n}, Steigung ${m}.`, loesung: `<b>y = ${m}x + ${n}</b>. Der Startwert ist ${n}, die Steigung ${m}.` });
};
const einsetzen = () => {
  const m = zuf(2, 5), n = zuf(3, 9), x = zuf(5, 10), r = m * x + n;
  return zahl({ video: [21.3, 44.5], q: `<b>y = ${m}x + ${n}</b><br>Setze ${x} für x ein. <b>Wie groß ist y?</b>`, r, nah: [[m + x + n, `${m}x heißt: ${m} <b>mal</b> x.`], [m * x, `Es fehlen noch <b>+ ${n}</b>.`], [m * (x + n), 'Erst mal, dann plus.'], [+`${m}${x}` + n, `${m}x heißt: ${m} <b>mal</b> x.`]].filter((y, i, l) => y[0] !== r && l.findIndex(z => z[0] === y[0]) === i), tipps: [`${m}x heißt: ${m} mal ${x}.`, `${m * x} + ${n}`], lob: `${m} · ${x} + ${n} = ${r}.`, loesung: `${m} · ${x} + ${n} = <b>${r}</b>.` });
};
const steigt = () => {
  const m = zuf(2, 6), n = zuf(2, 15), f = einer([0, 1]);
  return wahl({ video: [44.5, 77], q: `<b>y = ${f ? '−' : ''}${m}x + ${n}</b><br><b>Steigt oder fällt die Gerade?</b>`, r: f ? 'Sie fällt' : 'Sie steigt', fest: ['Sie steigt', 'Sie fällt'], falsch: [[f ? 'Sie steigt' : 'Sie fällt', 'Schau nur auf die Zahl <b>vor dem x</b>.']], tipps: ['Setze x = 0 und x = 1 ein. Wird y größer?'], lob: f ? 'm ist negativ.' : 'm ist positiv.', loesung: `<b>${f ? 'Sie fällt' : 'Sie steigt'}.</b> m ist ${f ? 'negativ' : 'positiv'}.` });
};
const K = () => { const m = einer([2, 3]), t = zuf(3, 6); return [m, t, m * t]; };
const kerze = () => {
  const [m, t, n] = K();
  return wahl({ video: [44.5, 77], q: `🕯️ Eine Kerze ist ${n} cm hoch. Jede Stunde wird sie ${m} cm kürzer.<br><b>Welche Gleichung passt?</b>`, r: `y = −${m}x + ${n}`, falsch: [[`y = ${m}x + ${n}`, 'Dann würde die Kerze <b>wachsen</b>.'], [`y = −${n}x + ${m}`, `Was ist der Startwert: ${n} oder ${m}?`]], tipps: ['Womit startet die Kerze?', 'Kürzer werden heißt: m ist negativ.'], lob: `Start bei ${n}, dann immer ${m} weniger.`, loesung: `<b>y = −${m}x + ${n}</b>. Start bei ${n}, jede Stunde ${m} weniger.` });
};
const aus = () => {
  const [m, t, n] = K();
  return zahl({ video: [44.5, 77], q: `🕯️ So brennt eine Kerze ab.<br><b>Nach wie vielen Stunden ist sie weg?</b>`, bild: graf([[-m, n]], { xm: 8, ym: 20, xn: 'Std.', yn: 'cm' }), r: t, nah: [[n, 'So <b>hoch</b> war sie am Anfang.']].filter(x => x[0] !== t), tipps: ['Wann ist die Höhe 0 cm?', 'Schau, wo die Gerade unten ankommt.'], lob: `Nach ${t} Stunden ist die Höhe 0.`, loesung: `Die Gerade kommt bei <b>${t}</b> Stunden unten an.` });
};
VCB.chat('1-lineare-funktionen', {
  teile: [
    { t: 'Tabelle und Graph', video: [0, 21.3], weiter: ['6-treppe.html', 'Treppe'], fragen: [start, schritt] },
    { t: 'Die Gleichung', video: [21.3, 44.5], weiter: ['8-gleichung-ablesen.html', 'Gleichung ablesen'], fragen: [gleichung, einsetzen] },
    { t: 'Steigt oder fällt?', video: [44.5, 77], weiter: ['10-kanu-und-kerze.html', 'Kanu und Kerze'], fragen: [steigt, kerze, aus] },
  ],
  lexikon: [[/steigung|\bm\b/, 'Die <b>Steigung m</b> sagt, wie viel bei jedem Schritt dazukommt oder weggeht.'], [/startwert|achsenabschnitt|\bn\b/, 'Der <b>Startwert n</b> zeigt, wo die Gerade auf der y-Achse beginnt.'], [/faellt|negativ/, 'Ist m negativ, <b>fällt</b> die Gerade.'], [/gleichung|linear|funktion/, 'Eine <b>lineare Funktion</b> sieht so aus: y = m · x + n. Ihr Bild ist eine Gerade.']],
});
})();
