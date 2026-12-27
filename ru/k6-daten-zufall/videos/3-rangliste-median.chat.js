/* Fragen für den Chat zum Video 3 „Rangliste und Median“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, tipp, karten } = VCB;
const werte = n => { let w; do w = mische([...Array(19)].map((_, i) => i + 3)).slice(0, n); while (n % 2 && w[(n - 1) / 2] === [...w].sort((a, b) => a - b)[(n - 1) / 2]); return w; }, ord = w => [...w].sort((a, b) => a - b);
const rang = () => {
  const w = werte(4), o = ord(w);
  return wahl({ video: [0, 30.3], q: `Schulwege in Minuten: ${w.join(', ')} 🚶<br><b>Welche Rangliste stimmt?</b>`, r: o.join(', '), falsch: [[[...o.slice(0, 1), o[2], o[1], o[3]].join(', '), `Vergleiche ${o[2]} und ${o[1]}.`], [[...o.slice(1), o[0]].join(', '), `Die ${o[0]} ist die kleinste Zahl. Wo gehört sie hin?`]], tipps: ['Eine <b>Rangliste</b> ist der Größe nach geordnet. Beginne mit der kleinsten Zahl.'], lob: 'Von der kleinsten zur größten Zahl.', loesung: `<b>${o.join(', ')}</b>, von klein nach groß.` });
};
const spann = () => {
  const w = werte(5), o = ord(w);
  return zahl({ video: [30.3, 50.3], q: '<b>Wie groß ist die Spannweite?</b>', bild: karten(w), r: o[4] - o[0], nah: [[o[4], 'Das ist das Maximum. Was musst du noch <b>abziehen</b>?'], [o[4] + o[0], 'Nicht plus. Wie groß ist der <b>Unterschied</b>?'], [Math.abs(w[4] - w[0]), 'Nimm die <b>größte</b> und die <b>kleinste</b> Zahl, nicht die am Rand.']].filter(x => x[0] !== o[4] - o[0]), tipps: ['Suche die größte und die kleinste Zahl.', `Maximum ${o[4]} minus Minimum ${o[0]}.`], lob: `${o[4]} − ${o[0]} = ${o[4] - o[0]}.`, loesung: `Maximum minus Minimum: ${o[4]} − ${o[0]} = <b>${o[4] - o[0]}</b>.` });
};
const mitte = () => {
  const o = ord(werte(einer([5, 7])));
  return tipp({ video: [30.3, 50.3], q: 'Diese Zahlen sind schon geordnet.<br><b>Tippe den Median an.</b>', bild: karten(o, { tippen: true }), r: (o.length - 1) / 2, nah: i => `Links davon stehen ${i}, rechts ${o.length - 1 - i}. Es müssen <b>gleich viele</b> sein.`, tipps: ['Der <b>Median</b> steht genau in der Mitte.', 'Streiche links und rechts immer eine Zahl weg.'], lob: `Links und rechts stehen je ${(o.length - 1) / 2} Zahlen.`, loesung: `Es ist die <b>${o[(o.length - 1) / 2]}</b>:` + karten(o, { markiert: [(o.length - 1) / 2] }) });
};
const ungeordnet = () => {
  const w = werte(5), o = ord(w);
  return zahl({ video: [15.9, 50.3], q: '<b>Welche Zahl ist der Median?</b> Achtung!', bild: karten(w), r: o[2], nah: [[w[2], 'Sie steht nur zufällig in der Mitte. <b>Ordne</b> zuerst!'], [o[4] - o[0], 'Das ist die Spannweite.']].filter(x => x[0] !== o[2]), tipps: ['Was musst du <b>zuerst</b> machen?', `Geordnet: ${o.join(', ')}`], lob: `Geordnet: ${o.join(', ')}. In der Mitte steht die ${o[2]}.`, loesung: `Geordnet: ${o.join(', ')}. Der Median ist <b>${o[2]}</b>.` });
};
const zweiMitte = () => {
  let o; do o = ord(mische([...Array(20)].map((_, i) => i + 3)).slice(0, 6)); while ((o[2] + o[3]) % 2 || o[3] - o[2] < 2);
  const r = (o[2] + o[3]) / 2;
  return zahl({ video: [50.3, 71.3], q: 'Jetzt sind es <b>sechs</b> Zahlen.<br><b>Wie groß ist der Median?</b>', bild: karten(o), r, nah: [[o[2], `Links stehen 2, rechts 3 Zahlen. Es stehen <b>zwei</b> in der Mitte.`], [o[3], `Links stehen 3, rechts 2 Zahlen. Es stehen <b>zwei</b> in der Mitte.`], [o[2] + o[3], 'Addiert hast du schon. Und jetzt <b>durch 2</b>.'], [o[3] - o[2], 'Das ist der Unterschied. Gesucht ist die Mitte davon.']].filter(x => x[0] !== r), tipps: ['Streiche außen weg, bis zwei Zahlen bleiben:' + karten(o, { weg: [0, 1, 4, 5], markiert: [2, 3] }), `Addiere sie und teile durch 2: (${o[2]} + ${o[3]}) : 2`], lob: `${o[2]} + ${o[3]} = ${o[2] + o[3]} und ${o[2] + o[3]} : 2 = ${r}.`, loesung: `${o[2]} + ${o[3]} = ${o[2] + o[3]} und ${o[2] + o[3]} : 2 = <b>${r}</b>.` });
};
const wort = () => {
  const o = ord(werte(5)), B = { Minimum: o[0], Maximum: o[4], Median: o[2], Spannweite: o[4] - o[0] }, M = { Minimum: 'Das <b>Minimum</b> ist der kleinste Wert.', Maximum: 'Das <b>Maximum</b> ist der größte Wert.', Median: 'Der <b>Median</b> ist der Wert in der Mitte.', Spannweite: 'Die <b>Spannweite</b> ist Maximum minus Minimum.' };
  if (o.includes(B.Spannweite)) return wort();
  const r = einer(Object.keys(B));
  return wahl({ video: [30.3, 83.4], q: `Bei diesen Zahlen: <b>Was ist ${B[r]}?</b>`, bild: karten(o), r, fest: Object.keys(B), falsch: Object.keys(B).filter(x => x !== r).map(x => [x, M[x]]), tipps: [r === 'Spannweite' ? `Die ${B[r]} steht nicht in der Reihe. Welcher Wert wird <b>ausgerechnet</b>?` : 'Steht die Zahl am Anfang, in der Mitte oder am Ende?'], lob: M[r], loesung: `<b>${r}.</b> ${M[r]}` });
};
VCB.chat('3-rangliste-median', {
  teile: [
    { t: 'Rangliste und Spannweite', video: [0, 50.3], weiter: ['6-klein-gross-unterschied.html', 'Der Kleinste und der Größte'], fragen: [rang, spann, wort] },
    { t: 'Der Median', video: [30.3, 83.4], weiter: ['5-wer-steht-in-der-mitte.html', 'Wer steht in der Mitte?'], fragen: [mitte, ungeordnet, zweiMitte] },
  ],
  lexikon: [[/median|zentralwert|mitte/, 'Der <b>Median</b> steht in der Mitte der Rangliste. Links und rechts stehen gleich viele Werte.'], [/spannweite/, '<b>Spannweite</b> = Maximum minus Minimum.'], [/minimum/, 'Das <b>Minimum</b> ist der kleinste Wert.'], [/maximum/, 'Das <b>Maximum</b> ist der größte Wert.'], [/rangliste|ordne/, 'In der <b>Rangliste</b> stehen die Zahlen der Größe nach.']],
});
})();
