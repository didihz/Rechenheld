/* Fragen für den Chat zum Video „Gleichungen lösen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, waage } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const G = () => { const a = zuf(2, 4), x = zuf(2, 5); let b; do b = zuf(2, 6); while (b === a || b === x); return [a, b, x, a * x + b]; };
const zuerst = () => {
  const [a, b, x, c] = G();
  return wahl({ video: [0, 25.3], q: 'Die Waage ist im Gleichgewicht. In jeder Kiste ist gleich viel.<br><b>Was machst du zuerst?</b>', bild: waage(a, b, c), r: `Auf beiden Seiten ${b} Kugeln wegnehmen`, falsch: [[`Nur links ${b} Kugeln wegnehmen`, 'Dann kippt die Waage. Mach auf <b>beiden</b> Seiten das Gleiche.'], [`Links ${b} wegnehmen, rechts ${b} dazulegen`, 'Dann kippt die Waage. Mach auf <b>beiden</b> Seiten das Gleiche.']], tipps: ['Die Kisten sollen links allein stehen. Und die Waage soll gerade bleiben.'], lob: `Dann bleiben ${a} Kisten und ${c - b} Kugeln.`, loesung: `Nimm auf <b>beiden</b> Seiten ${b} Kugeln weg.` });
};
const kiste = () => {
  const [a, b, x, c] = G();
  return zahl({ video: [0, 25.3], q: 'In jeder Kiste ist gleich viel.<br><b>Wie viele Kugeln sind in einer Kiste?</b>', bild: waage(a, b, c), r: x, nah: nicht(x, [[c - b, `So viele sind in <b>allen ${a}</b> Kisten zusammen.`], [c, 'Das sind alle Kugeln rechts. Nimm erst links und rechts gleich viele weg.'], [a, 'So viele <b>Kisten</b> sind es.']]), tipps: [`Nimm auf beiden Seiten ${b} Kugeln weg.`, `${a} Kisten sind ${c - b} Kugeln. Und eine?`], lob: `${c - b} : ${a} = ${x}.`, loesung: `${c} − ${b} = ${c - b}. ${c - b} : ${a} = <b>${x}</b>.` });
};
const E = () => { const a = zuf(2, 7), x = zuf(2, 9), p = einer([1, -1]); let b; do b = zuf(2, 9); while (b === a || a * x + p * b <= 0); return { a, x, b, p, c: a * x + p * b, t: `${a}x ${p > 0 ? '+' : '−'} ${b} = ${a * x + p * b}` }; };
const schritt = () => {
  const { a, b, p, c, t } = E(), g = p > 0 ? 'minus' : 'plus', f = p > 0 ? 'plus' : 'minus';
  return wahl({ video: [25.3, 55.1], q: `<b>${t}</b><br><b>Was rechnest du zuerst auf beiden Seiten?</b>`, r: `${g} ${b}`, falsch: [[`${f} ${b}`, `Da steht schon ${f} ${b}. Du brauchst das <b>Gegenteil</b>.`], [`${g} ${a}`, `Die ${a} gehört zum x. Welche Zahl steht <b>allein</b>?`]], tipps: ['Erst die einzelne Zahl weg, dann teilen.'], lob: `Dann steht da: ${a}x = ${c - p * b}.`, loesung: `<b>${g} ${b}</b>. Dann steht da: ${a}x = ${c - p * b}.` });
};
const loese = () => {
  const { a, x, b, p, c, t } = E(), z = c - p * b;
  return zahl({ video: [25.3, 55.1], q: `Rechne im Heft: <b>${t}</b> ✏️<br><b>Wie groß ist x?</b>`, r: x, nah: nicht(x, [[z, `Das ist <b>${a}x</b>. Teile noch durch ${a}.`], [z - a, `${a}x heißt ${a} <b>mal</b> x. Also teilst du.`], [(c + p * b) / a, `Bei ${p > 0 ? 'plus' : 'minus'} ${b} rechnest du auf beiden Seiten <b>${p > 0 ? 'minus' : 'plus'}</b> ${b}.`]].filter(y => y[0] > 0)), tipps: [`Rechne auf beiden Seiten ${p > 0 ? 'minus' : 'plus'} ${b}.`, `${a}x = ${z}. Teile durch ${a}.`], lob: `Probe: ${a} · ${x} ${p > 0 ? '+' : '−'} ${b} = ${c}.`, loesung: `${a}x = ${z}, also <b>x = ${x}</b>.` });
};
const probe = () => {
  const { a, x, b, p, c, t } = E(), ok = einer([0, 1]), y = ok ? x : x + 1, e = a * y + p * b;
  return wahl({ video: [25.3, 55.1], q: `<b>${t}</b><br>Tim sagt: x = ${y}. 🕵️<br><b>Mach die Probe. Stimmt das?</b>`, r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', `Setze ${y} für x ein. Kommt ${c} heraus?`]], tipps: [`Rechne ${a} · ${y} ${p > 0 ? '+' : '−'} ${b}.`], lob: `${a} · ${y} ${p > 0 ? '+' : '−'} ${b} = ${e}.`, loesung: `<b>${ok ? 'Ja' : 'Nein'}.</b> ${a} · ${y} ${p > 0 ? '+' : '−'} ${b} = ${e}.` });
};
const klammer = () => {
  const a = zuf(2, 6); let b; do b = zuf(2, 9); while (b === a);
  return wahl({ video: [55.1, 78], q: `<b>${a} · (x + ${b})</b><br><b>Was ist gleich viel?</b>`, r: `${a}x + ${a * b}`, falsch: [[`${a}x + ${b}`, `Auch die <b>${b}</b> wird mit ${a} malgenommen.`], [`x + ${a * b}`, `Auch das <b>x</b> wird mit ${a} malgenommen.`]], tipps: [`Stell dir ${a} Päckchen vor. In jedem sind eine Kiste und ${b} Kugeln.`], lob: `${a}-mal x und ${a}-mal ${b}.`, loesung: `${a} · x und ${a} · ${b}: <b>${a}x + ${a * b}</b>.` });
};
const klammerLoesen = () => {
  const a = zuf(2, 5), x = zuf(2, 8), b = zuf(2, 6), c = a * (x + b);
  return zahl({ video: [55.1, 78], q: `Rechne im Heft: <b>${a} · (x + ${b}) = ${c}</b> ✏️<br><b>Wie groß ist x?</b>`, r: x, nah: nicht(x, [[x + b, `Das ist <b>x + ${b}</b>. Zieh noch ${b} ab.`], [(c - b) / a, `Auch die ${b} wird mit ${a} malgenommen.`], [a * x, `Das ist <b>${a}x</b>. Teile noch durch ${a}.`]]), tipps: [`Löse erst die Klammer auf: ${a}x + ${a * b} = ${c}.`, `${a}x = ${a * x}`], lob: `Probe: ${a} · (${x} + ${b}) = ${c}.`, loesung: `${a}x + ${a * b} = ${c}, ${a}x = ${a * x}, <b>x = ${x}</b>.` });
};
VCB.chat('1-terme-gleichungen', {
  teile: [
    { t: 'Die Waage', video: [0, 25.3], weiter: ['4-waage-entdecken.html', 'Waage entdecken'], fragen: [zuerst, kiste] },
    { t: 'So schreibst du es auf', video: [25.3, 55.1], weiter: ['5-animation-gleichungswaage.html', 'Gleichungswaage'], fragen: [schritt, loese, probe] },
    { t: 'Mit Klammer', video: [55.1, 78], weiter: ['3-escape-term-labor.html', 'Escape: Term-Labor'], fragen: [klammer, klammerLoesen] },
  ],
  lexikon: [[/probe/, 'Bei der <b>Probe</b> setzt du deine Zahl für x ein. Sind beide Seiten gleich?'], [/klammer/, 'Die Zahl vor der <b>Klammer</b> wird mit jedem Teil in der Klammer malgenommen.'], [/term/, 'Ein <b>Term</b> ist ein Rechenausdruck, zum Beispiel 2x + 6.'], [/gleichung|waage|loes|\bx\b/, 'Mach auf beiden Seiten immer das Gleiche. Erst die einzelne Zahl weg, dann teilen.']],
});
})();
