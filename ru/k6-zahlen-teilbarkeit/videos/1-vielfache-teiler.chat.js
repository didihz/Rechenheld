/* Fragen für den Chat zum Video 1 „Vielfache und Teiler“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, punkte, karten, spruenge } = VCB;
const teiler = n => [...Array(n)].map((_, i) => i + 1).filter(t => n % t === 0);
const reihen = () => {
  const s = zuf(3, 8), r = zuf(3, 7), n = s * r;
  return zahl({ video: [16.9, 38.9], q: `${n} Stühle, immer <b>${s} in einer Reihe</b>. 🪑<br><b>Wie viele Reihen werden es?</b>`, r, nah: [[n - s, 'Du willst gleich große Reihen. Was rechnest du dafür?'], [n * s, 'Es gibt nur ' + n + ' Stühle. Verteile sie.']], tipps: ['Verteile die Stühle: immer ' + s + ' in eine Reihe.', `${s} mal wie viel ist ${n}?`], lob: `${n} : ${s} = ${r}, ohne Rest. Also ist ${s} ein <b>Teiler</b> von ${n}.`, loesung: `${n} : ${s} = <b>${r}</b>:` + punkte(r, s) });
};
const ohneRest = () => {
  const s = einer([4, 5, 6, 7, 8]), r = zuf(3, 5), rest = Math.random() < .5 ? 0 : zuf(1, s - 1), n = s * r + rest;
  return wahl({ video: [28, 38.9], q: `<b>Ist ${s} ein Teiler von ${n}?</b>`, bild: punkte(r, s, rest), r: rest ? 'Nein' : 'Ja', fest: ['Ja', 'Nein'], falsch: [[rest ? 'Ja' : 'Nein', rest ? 'Schau auf die roten Punkte.' : 'Alle Reihen sind voll.']], tipps: ['Bleibt im Bild etwas <b>übrig</b>?'], lob: rest ? `Es bleibt Rest ${rest}.` : 'Es bleibt nichts übrig.', loesung: rest ? `<b>Nein.</b> ${n} : ${s} = ${r} Rest ${rest}.` : `<b>Ja.</b> ${n} : ${s} = ${r}, ohne Rest.` });
};
const paar = () => {
  const n = einer([12, 18, 20, 24, 28, 30, 32, 36, 40, 42]), t = einer(teiler(n).filter(x => x > 1 && x < n && x * x !== n));
  return zahl({ video: [38.9, 56.9], q: `Teiler kommen in <b>Paaren</b>.<br>${t} ist ein Teiler von ${n}. <b>Welcher Teiler gehört dazu?</b>`, r: n / t, nah: [[n - t, 'Das Paar gehört zu einer <b>Malaufgabe</b>.'], [t, 'Dann wäre es ' + t + ' · ' + t + '.']], tipps: ['Zusammen ergeben beide eine Malaufgabe.', `${t} · ? = ${n}`], lob: `${t} · ${n / t} = ${n}.`, loesung: `${t} · <b>${n / t}</b> = ${n}.` });
};
const fehlt = () => {
  const n = einer([12, 18, 20, 28, 30, 32, 42]), T = teiler(n), i = zuf(1, T.length - 2);
  return zahl({ video: [38.9, 56.9], q: `Alle Teiler von ${n}. <b>Welcher fehlt?</b>`, bild: karten(T.map((t, k) => k === i ? '?' : t)), r: T[i], tipps: ['Bilde Paare: <b>außen mit außen</b>, dann weiter nach innen.', `${T[T.length - 1 - i]} · ? = ${n}`], lob: `${T[i]} · ${n / T[i]} = ${n}.`, loesung: `Es fehlt die <b>${T[i]}</b>, denn ${T[i]} · ${n / T[i]} = ${n}.` });
};
const naechstes = () => {
  const s = zuf(6, 9), k = zuf(3, 5);
  return zahl({ video: [56.9, 75], q: `Du springst immer ${s} weiter. <b>Wo landest du beim Fragezeichen?</b>`, bild: spruenge([0, s, 2 * s, '…', '?'], ['+ ' + s, '+ ' + s, '', k + '. Sprung']), r: s * k, nah: [[s * 3, `Das ist der 3. Sprung. Gesucht ist der ${k}.`], [s + k, 'Jeder Sprung ist ' + s + ' lang.']].filter(x => x[0] !== s * k), tipps: [`Jeder Sprung ist ${s} lang.`, `${k} Sprünge: ${k} · ${s}`], lob: `${k} · ${s} = ${s * k}. Das ist ein <b>Vielfaches</b> von ${s}.`, loesung: `${k} · ${s} = <b>${s * k}</b>.` });
};
const keins = () => {
  const s = zuf(4, 9), g = mische([2, 3, 4, 5, 6, 7, 8]).slice(0, 4).map(k => k * s), f = einer(g) + einer([-1, 1, 2]), w = mische([...g.slice(0, 4), f]);
  return tipp({ video: [56.9, 75], q: `<b>Welche Zahl ist kein Vielfaches von ${s}?</b> Tippe sie an.`, bild: karten(w, { tippen: true }), r: w.indexOf(f), nah: i => `${w[i]} = ${w[i] / s} · ${s}. Sie gehört zur ${s}er-Reihe.`, tipps: [`Sag die <b>${s}er-Reihe</b> auf.`, 'Welche Zahl kommt in der Reihe nicht vor?'], lob: `${f} kommt in der ${s}er-Reihe nicht vor.`, loesung: `Es ist die <b>${f}</b>. Sie kommt in der ${s}er-Reihe nicht vor.` });
};
const begriff = () => {
  const s = zuf(4, 9), k = zuf(3, 8), n = s * k, um = Math.random() < .5;
  return wahl({ video: [28, 75], q: `${s} · ${k} = ${n}. <b>Welches Wort passt?</b><br>${um ? s + ' ist ein … von ' + n : n + ' ist ein … von ' + s}.`, r: um ? 'Teiler' : 'Vielfaches', fest: ['Teiler', 'Vielfaches'], falsch: [[um ? 'Vielfaches' : 'Teiler', um ? `${s} ist die <b>kleinere</b> Zahl. Sie passt in ${n} hinein.` : `${n} ist die <b>größere</b> Zahl aus der ${s}er-Reihe.`]], tipps: ['Teiler <b>passen hinein</b>. Vielfache kommen aus der <b>Malreihe</b>.'], lob: um ? `${s} passt ohne Rest in ${n}.` : `${n} steht in der ${s}er-Reihe.`, loesung: um ? `<b>Teiler.</b> ${s} passt ohne Rest in ${n}.` : `<b>Vielfaches.</b> ${n} steht in der ${s}er-Reihe.` });
};
VCB.chat('1-vielfache-teiler', {
  teile: [
    { t: 'Teiler', video: [0, 56.9], weiter: ['1-stuehle-stellen.html', 'Stühle stellen'], fragen: [reihen, ohneRest, paar, fehlt] },
    { t: 'Vielfache', video: [56.9, 84.6], weiter: ['2-vielfache-finden.html', 'Vielfache finden'], fragen: [naechstes, keins, begriff] },
  ],
  lexikon: [[/vielfach/, '<b>Vielfache</b> stehen in der Malreihe. Vielfache von 7: 7, 14, 21, 28 …'], [/teiler|teilbar/, 'Ein <b>Teiler</b> passt ohne Rest hinein. 7 ist ein Teiler von 28.'], [/rest/, 'Der <b>Rest</b> ist das, was beim Verteilen übrig bleibt.']],
});
})();
