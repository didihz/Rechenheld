/* Fragen für den Chat zum Video 3 „Primzahlen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, punkte, karten } = VCB;
const P = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], prim = n => n > 1 && ![2, 3, 5, 7].some(t => n > t && n % t === 0), kleinster = n => [2, 3, 5, 7].find(t => n % t === 0);
const legen = () => {
  const s = zuf(4, 7), r = zuf(2, 4), n = einer([s * r, s * r, einer([11, 13, 17, 19])]), ok = !prim(n);
  return wahl({ video: [0, 37.9], q: `Du hast ${n} Plättchen.<br><b>Kannst du 2 oder mehr gleiche Reihen legen?</b> Jede Reihe hat mehr als ein Plättchen.`, bild: punkte(1, n), r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', ok ? 'Doch, probiere 2, 3 und 5 Reihen.' : 'Probiere 2, 3 und 5 Reihen. Bleibt etwas übrig?']], tipps: ['Nimm Plättchen oder zeichne Punkte. Teile in <b>2</b> Reihen, dann in <b>3</b>.'], lob: ok ? `${n} = ${kleinster(n)} · ${n / kleinster(n)}.` : `${n} passt nur in eine Reihe. Das ist eine <b>Primzahl</b>.`, loesung: ok ? `<b>Ja</b>, zum Beispiel so:` + punkte(kleinster(n), n / kleinster(n)) : `<b>Nein.</b> ${n} ist eine Primzahl.` });
};
const anzahl = () => {
  const p = einer(P);
  return zahl({ video: [37.9, 50.9], q: `${p} ist eine Primzahl. <b>Wie viele Teiler hat sie?</b>`, r: 2, nah: [[1, `Die 1 passt immer. Und die ${p} selbst?`], [0, 'Die 1 passt in jede Zahl.'], [p, `${p} ist selbst ein Teiler. Aber wie <b>viele</b> gibt es?`]], tipps: ['Jede Zahl kannst du durch <b>1</b> teilen. Wodurch noch?', `${p} = 1 · ${p}`], lob: `Nämlich 1 und ${p}.`, loesung: `Es sind <b>2</b>: die 1 und die ${p}.` });
};
const eins = () => wahl({ video: [37.9, 50.9], q: '<b>Ist 1 eine Primzahl?</b>', r: 'Nein, sie hat nur einen Teiler', falsch: [['Ja, sie hat zwei Teiler', 'Schreibe die Teiler von 1 auf. Wie viele sind es?'], ['Ja, sie ist sehr klein', 'Die Größe ist egal. Es geht um die <b>Teiler</b>.']], tipps: ['Eine Primzahl hat <b>genau zwei</b> Teiler.'], lob: 'Eine Primzahl braucht genau zwei Teiler.', loesung: '<b>Nein.</b> Die 1 hat nur einen Teiler: sich selbst.' });
const finde = () => {
  const p = einer(P), f = mische([21, 27, 33, 35, 39, 45, 49, 51, 57, 25, 55]).slice(0, 3), w = mische([p, ...f]);
  return tipp({ video: [50.9, 81], q: '<b>Welche Zahl ist eine Primzahl?</b> Tippe sie an.', bild: karten(w, { tippen: true }), r: w.indexOf(p), nah: i => `Teste ${w[i]} : ${kleinster(w[i])}.`, tipps: ['Teste nacheinander <b>2, 3, 5 und 7</b>.', 'Bei der 3 hilft die Quersumme.'], lob: `Weder 2, 3, 5 noch 7 passt in ${p}.`, loesung: `Es ist die <b>${p}</b>. Sie hat nur die Teiler 1 und ${p}.` });
};
const zeuge = () => {
  const n = einer([33, 35, 39, 49, 51, 57, 77, 91, 55, 65]), t = kleinster(n), T = [2, 3, 5, 7];
  return wahl({ video: [50.9, 69.3], q: `${n} ist <b>keine</b> Primzahl. <b>Welche Zahl verrät es?</b>`, r: 'Die ' + t, fest: T.map(x => 'Die ' + x), falsch: T.filter(x => x !== t && n % x).map(x => ['Die ' + x, `${n} : ${x} = ${Math.floor(n / x)} Rest ${n % x}.`]).concat(T.filter(x => x !== t && n % x === 0).map(x => ['Die ' + x, `${x} passt auch. Aber suche den <b>kleinsten</b> Teiler.`])), tipps: ['Welche Zahl passt <b>ohne Rest</b> hinein?', 'Bei der 3 hilft die Quersumme, bei der 5 die letzte Ziffer.'], lob: `${n} = ${t} · ${n / t}.`, loesung: `Die <b>${t}</b>, denn ${n} = ${t} · ${n / t}.` });
};
const irrtum = () => {
  const n = einer([21, 27, 33, 39, 49, 51]), name = einer(['Tom', 'Mia', 'Can', 'Lea']), t = kleinster(n);
  return wahl({ video: [50.9, 81], q: `${name} sagt: „${n} ist ungerade. Also ist ${n} eine Primzahl.“<br><b>Was sagst du?</b>`, r: `Nein, denn ${t} ist auch ein Teiler`, falsch: [['Ja, das stimmt', `Ungerade reicht nicht. Teste auch die 3 und die 7.`], ['Nein, Primzahlen sind gerade', 'Denk an 23. Sie ist ungerade und eine Primzahl.']], tipps: ['Hat die Zahl <b>mehr</b> als zwei Teiler?'], lob: `${n} = ${t} · ${n / t}.`, loesung: `<b>Nein.</b> ${n} = ${t} · ${n / t}. Das sind mehr als zwei Teiler.` });
};
VCB.chat('3-primzahlen', {
  teile: [
    { t: 'Was ist eine Primzahl?', video: [0, 50.9], weiter: ['4-primzahl-sieb.html', 'Das Primzahl-Sieb'], fragen: [legen, anzahl, eins] },
    { t: 'Primzahlen erkennen', video: [50.9, 81], weiter: ['5-primzahl-oder-nicht.html', 'Primzahl oder nicht?'], fragen: [zeuge, finde, irrtum] },
  ],
  lexikon: [[/prim/, 'Eine <b>Primzahl</b> hat genau zwei Teiler: die 1 und sich selbst.'], [/quersumme/, 'Rechne alle Ziffern zusammen. Geht das durch 3, dann geht auch die Zahl durch 3.'], [/teiler|teilbar/, 'Ein <b>Teiler</b> passt ohne Rest hinein.'], [/teste|erkenn/, 'Teste nacheinander <b>2, 3, 5 und 7</b>.']],
});
})();
