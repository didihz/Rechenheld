/* Fragen für den Chat zum Video 1 „Dezimalzahlen verstehen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, bruch, zahl, wahl, bruchf, hundert, tafel } = VCB;
const zwei = () => zuf(1, 9) * 10 + einer([1, 2, 3, 4, 6, 7, 8, 9]), drei = () => mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), S = { 0: 'Einer', 2: 'Zehntel', 3: 'Hundertstel' };
const kaestchen = () => {
  const v = zwei(), z = Math.floor(v / 10), h = v % 10;
  return zahl({ video: [0, 35.9], q: '<b>Wie viele Kästchen sind gefärbt?</b> Zähle geschickt!', bild: hundert(v), r: v, nah: [[z + h, `Ein ganzer Streifen hat <b>10</b> Kästchen.`], [100 - v, 'Das sind die weißen Kästchen.'], [v / 100, 'Das ist schon die Dezimalzahl. Gesucht ist die Anzahl.']], tipps: ['Zähle zuerst die <b>ganzen Streifen</b>.', `${z} ${z > 1 ? 'Streifen' : 'Streifen'} und ${h} ${h > 1 ? 'einzelne Kästchen' : 'einzelnes Kästchen'}.`], lob: `${z} Streifen und ${h} einzelne: ${v} von 100.`, loesung: `${z} Streifen und ${h} einzelne: <b>${v}</b>.` });
};
const feld = () => {
  const v = einer([zwei(), zwei(), zuf(2, 9)]), z = Math.floor(v / 10);
  return zahl({ video: [16.9, 52.9], q: 'Das ganze Feld ist 1.<br><b>Welche Dezimalzahl ist gefärbt?</b>', bild: hundert(v), r: v / 100, nah: [[v, 'So viele Kästchen sind es. Das ganze Feld ist aber <b>1</b>.'], [v / 10, v < 10 ? 'Ein ganzer Streifen ist 0,1. Hier ist es <b>weniger</b>.' : 'Kein ganzes Feld ist voll. Was steht also vorne?']], tipps: ['Kein ganzes Feld ist voll. Vorne steht eine <b>0</b>.', `${z} Zehntel und ${v % 10} Hundertstel.`], lob: `${z} Zehntel, ${v % 10} Hundertstel: ${komma(v / 100)}.`, loesung: `${z} Zehntel, ${v % 10} Hundertstel: <b>${komma(v / 100)}</b>.` });
};
const alsBruch = () => {
  const v = zwei();
  return bruchf({ video: [35.9, 52.9], q: `<b>Schreibe ${komma(v / 100)} als Bruch.</b>`, z: v, n: 100, nah: [[v, 10, 'Es sind <b>Hundertstel</b>. Zähle die Stellen nach dem Komma.'], [100 - v, 100, 'Das wäre der weiße Teil.']], tipps: ['Zwei Stellen nach dem Komma: <b>Hundertstel</b>.', `Unten steht 100. Und oben?`], lob: `${v} von 100 Kästchen.`, loesung: `${v} von 100 Kästchen: ${bruch(v, 100)}.` });
};
const prozent = () => {
  const v = einer([zwei(), zuf(1, 9) * 10, zuf(2, 9)]);
  return zahl({ video: [35.9, 52.9], q: `${komma(v / 100)} = ? %<br><b>Welche Zahl fehlt?</b> 🔋`, r: v, nah: [[v / 10, 'Prozent heißt: von <b>hundert</b>. Wie viele Kästchen sind es?'], [v / 100, 'Diese Zahl ist zu klein. Wie viele von <b>100</b> Kästchen sind es?'], [v * 10, 'Das ist zu viel. Das ganze Feld sind 100 %.']], tipps: ['Prozent heißt: von <b>hundert</b>.', 'Zähle die Kästchen:' + hundert(v)], lob: `${v} von 100 sind ${v} %.`, loesung: `${v} von 100 Kästchen sind <b>${v} %</b>.` });
};
const stelle = () => {
  const [e, z, h] = drei(), k = einer([2, 3, 2, 3, 0]), s = `${e},${z}${h}`;
  return { art: 'ziffer', zahl: s, video: [52.9, 69.9], q: `${s} – <b>Tippe die ${S[k]} an.</b>`, pruefe: i => i === k || `Das sind die ${S[i]}. Zähle ab dem <b>Komma</b>.`, tipps: ['Vor dem Komma stehen die <b>Einer</b>. Was kommt danach?', 'Einer , Zehntel Hundertstel'], lob: `${s} hat ${e} Einer, ${z} Zehntel und ${h} Hundertstel.`, loesung: `Es ist die <b>${s[k]}</b>: Einer, Komma, Zehntel, Hundertstel.` };
};
const sprechen = () => {
  const [e, z, h] = drei(), W = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
  return wahl({ video: [52.9, 69.9], q: `<b>Wie liest du ${e},${z}${h}?</b>`, r: `${W[e]} Komma ${W[z]} ${W[h]}`, falsch: [[`${W[e]} Komma ${h === 1 ? 'ein' : W[h]}und${['', 'zehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'][z]}`.replace(/Komma (\S+)undzehn/, (m, a) => 'Komma ' + ({ zwei: 'zwölf', drei: 'dreizehn', sechs: 'sechzehn', sieben: 'siebzehn' }[a] || a + 'zehn')), 'So klingt es wie eine große Zahl. Lies die <b>Ziffern einzeln</b>.'], [`${W[e]} Komma ${W[h]} ${W[z]}`, 'Lies von <b>links nach rechts</b>.']], tipps: ['Lies nach dem Komma jede Ziffer <b>einzeln</b>.'], lob: 'Nach dem Komma liest du jede Ziffer einzeln.', loesung: `<b>${W[e]} Komma ${W[z]} ${W[h]}</b>. Jede Ziffer einzeln.` });
};
VCB.chat('1-dezimalzahlen-verstehen', {
  teile: [
    { t: 'Das Hunderterfeld', video: [0, 35.9], weiter: ['1-hunderterfeld.html', 'Das Hunderterfeld'], fragen: [kaestchen, feld] },
    { t: 'Drei Namen für eine Zahl', video: [35.9, 52.9], weiter: ['2-drei-schreibweisen.html', 'Gleich viel, anders geschrieben'], fragen: [alsBruch, prozent] },
    { t: 'Die Stellen lesen', video: [52.9, 81.3], weiter: ['3-zahlen-zeigen.html', 'Zeig die Zahl'], fragen: [stelle, sprechen] },
  ],
  lexikon: [[/prozent|%/, '<b>Prozent</b> heißt: von hundert. 64 % sind 64 von 100.'], [/zehntel|hundertstel|stelle|komma/, 'Nach dem Komma kommen zuerst die <b>Zehntel</b>, dann die <b>Hundertstel</b>.'], [/dezimal/, 'Eine <b>Dezimalzahl</b> ist eine Zahl mit Komma, zum Beispiel 0,64.'], [/bruch/, 'Zwei Stellen nach dem Komma sind Hundertstel: 0,64 = ' + bruch(64, 100) + '.']],
});
})();
