/* Fragen für den Chat zum Video 4 „kgV und ggT“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, ggt, zahl, wahl, tipp, karten } = VCB;
const kgv = (a, b) => a * b / ggt(a, b), teiler = n => [...Array(n)].map((_, i) => i + 1).filter(t => n % t === 0), reihe = (a, k) => [...Array(k)].map((_, i) => a * (i + 1));
const K = [[4, 6], [6, 9], [6, 8], [10, 15], [8, 12], [4, 10], [9, 12], [3, 5], [4, 5], [5, 8]], T = [[12, 18], [16, 24], [18, 27], [20, 30], [16, 40], [28, 42], [24, 36], [15, 25], [12, 20]];
const busse = () => {
  const [a, b] = einer(K), r = kgv(a, b);
  return zahl({ video: [0, 37.9], q: `🚌 Bus A fährt alle ${a} Minuten, Bus B alle ${b}. Jetzt fahren beide los.<br><b>Nach wie vielen Minuten fahren sie wieder zusammen?</b>`, r, nah: [[a + b, `Nach ${a + b} Minuten fährt höchstens ein Bus. Schreib beide Reihen auf.`], [a * b, 'Da treffen sie sich auch. Aber geht es <b>früher</b>?'], [ggt(a, b), 'Das ist zu früh. Es fährt noch kein Bus.'], [a, 'Da fährt nur Bus A.'], [b, 'Da fährt nur Bus B.']].filter(x => x[0] !== r), tipps: ['Schreibe auf, wann Bus A fährt. Dann Bus B.', `A: ${reihe(a, 4).join(', ')} …<br>B: ${reihe(b, 4).join(', ')} …`], lob: `${r} steht als erste Zahl in beiden Reihen.`, loesung: `Nach <b>${r}</b> Minuten:<br>A: ${reihe(a, r / a).join(', ')}<br>B: ${reihe(b, r / b).join(', ')}` });
};
const reiheTipp = () => {
  const [a, b] = einer(K.filter(([a, b]) => kgv(a, b) / a <= 5)), r = kgv(a, b), w = reihe(a, 5);
  return tipp({ video: [18.9, 37.9], q: `Das ist die ${a}er-Reihe.<br><b>Welche Zahl steht auch in der ${b}er-Reihe?</b> Tippe sie an.`, bild: karten(w, { tippen: true }), r: w.indexOf(r), nah: i => w[i] % b ? `${w[i]} : ${b} geht nicht auf.` : 'Die passt auch. Aber es gibt eine <b>kleinere</b>.', tipps: [`${b}er-Reihe: ${reihe(b, 3).join(', ')} …`], lob: `Also ist das <b>kgV</b> von ${a} und ${b} die ${r}.`, loesung: `Es ist die <b>${r}</b>: ${r} = ${r / a} · ${a} = ${r / b} · ${b}.` });
};
const mal = () => {
  const [a, b] = einer([[4, 6], [6, 8], [6, 9], [10, 15], [8, 12]]), r = kgv(a, b), name = einer(['Tom', 'Mia', 'Can', 'Lea']);
  return wahl({ video: [28, 37.9], q: `${name} sagt: „Das kgV von ${a} und ${b} ist ${a} · ${b} = ${a * b}.“<br><b>Stimmt das?</b>`, r: 'Nein, es geht kleiner', falsch: [['Ja', 'Das <b>k</b> in kgV heißt: das <b>kleinste</b>.'], [`Nein, ${a * b} ist gar kein Vielfaches`, `Doch, ${a * b} steht in beiden Reihen. Aber auch an <b>erster</b> Stelle?`]], tipps: ['Wofür steht das <b>k</b> in kgV?', `Schau in der ${b}er-Reihe: ${reihe(b, 4).join(', ')} …`], lob: `Schon ${r} steht in beiden Reihen.`, loesung: `<b>Nein.</b> Schon ${r} steht in beiden Reihen.` });
};
const gemeinsam = () => {
  const [a, b] = einer(T), A = teiler(a), r = ggt(a, b);
  return tipp({ video: [37.9, 59.9], q: `Das sind alle Teiler von ${a}.<br><b>Welcher ist der größte, der auch in ${b} passt?</b> Tippe ihn an.`, bild: karten(A, { tippen: true }), r: A.indexOf(r), nah: i => b % A[i] ? `${b} : ${A[i]} geht nicht auf.` : `${A[i]} passt in beide. Gibt es einen <b>größeren</b>?`, tipps: ['Fang <b>rechts</b> bei den großen Zahlen an.', `Teiler von ${b}: ${teiler(b).join(', ')}`], lob: `Also ist der <b>ggT</b> von ${a} und ${b} die ${r}.`, loesung: `Es ist die <b>${r}</b>. Größere Teiler von ${a} passen nicht in ${b}.` });
};
const tueten = () => {
  const [a, b] = einer(T.filter(([, b]) => b < 41)), r = ggt(a, b);
  return zahl({ video: [37.9, 59.9], q: `${a} 🍬 und ${b} 🍪 kommen in Tüten. Alle Tüten sollen <b>gleich</b> sein, nichts bleibt übrig.<br><b>Wie viele Tüten kannst du höchstens füllen?</b>`, r, nah: [...teiler(r).slice(0, -1).map(t => [t, 'Das geht. Aber es gehen noch <b>mehr</b> Tüten.']), [a, `Dann passen die ${b} 🍪 nicht gleich hinein.`], [kgv(a, b), 'So viele Bonbons hast du gar nicht.']], tipps: ['Die Zahl muss in <b>beide</b> Mengen passen.', `Teiler von ${a}: ${teiler(a).join(', ')}<br>Teiler von ${b}: ${teiler(b).join(', ')}`], lob: `In jede Tüte kommen ${a / r} 🍬 und ${b / r} 🍪.`, loesung: `Es sind <b>${r}</b> Tüten, jede mit ${a / r} 🍬 und ${b / r} 🍪.` });
};
const welches = () => {
  const [t, kg, m] = einer([['Zwei Lampen blinken alle 6 und alle 8 Sekunden. Wann blinken beide zusammen?', true, 'Sekunden zählen weiter: Du suchst in den <b>Malreihen</b>.'], ['24 Rosen und 18 Tulpen: möglichst viele gleiche Sträuße.', false, 'Du <b>verteilst</b>. Die Zahl muss in beide hineinpassen.'], ['Zwei Bänder, 12 cm und 20 cm: gleich lange, möglichst große Stücke.', false, 'Du <b>zerschneidest</b>. Die Länge muss in beide passen.'], ['Tim schwimmt alle 4 Tage, Ina alle 6 Tage. Wann treffen sie sich wieder?', true, 'Die Tage zählen weiter: Du suchst in den <b>Malreihen</b>.']]);
  return wahl({ video: [59.9, 71.8], q: `${t}<br><b>Was suchst du?</b>`, r: kg ? 'kgV' : 'ggT', fest: ['kgV', 'ggT'], falsch: [[kg ? 'ggT' : 'kgV', m]], tipps: ['<b>kgV</b>: Malreihen, Zahl wird größer.<br><b>ggT</b>: Teiler, Zahl passt hinein.'], lob: kg ? 'Du suchst in den Malreihen.' : 'Du suchst bei den Teilern.', loesung: `<b>${kg ? 'kgV' : 'ggT'}.</b> ${m}` });
};
VCB.chat('4-kgv-ggt', {
  teile: [
    { t: 'kgV: Wann wieder zusammen?', video: [0, 37.9], weiter: ['6-lampen.html', 'Zwei Lampen'], fragen: [reiheTipp, busse, mal] },
    { t: 'ggT: gerecht aufteilen', video: [37.9, 71.8], weiter: ['7-gleiche-tueten.html', 'Gleiche Tüten'], fragen: [gemeinsam, tueten, welches] },
  ],
  lexikon: [[/kgv|vielfach/, '<b>kgV</b>: das <b>k</b>leinste <b>g</b>emeinsame <b>V</b>ielfache. Schreib beide Malreihen auf. Die erste gleiche Zahl ist es.'], [/ggt|teiler/, '<b>ggT</b>: der <b>g</b>rößte <b>g</b>emeinsame <b>T</b>eiler. Schreib alle Teiler auf. Die größte gleiche Zahl ist es.'], [/gemeinsam/, '<b>Gemeinsam</b> heißt: Die Zahl steht in beiden Reihen.']],
});
})();
