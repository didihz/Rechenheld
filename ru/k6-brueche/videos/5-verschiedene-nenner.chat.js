/* Fragen für den Chat zum Video 5 „Verschiedene Nenner“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, ggt, bruch, NENNER, zahl, wahl, bruchf, streifen, farbe } = VCB;
const { VOLL: V, O } = farbe, A = [[1, 2, 1, 3], [1, 2, 2, 5], [1, 3, 1, 4], [2, 3, 1, 4], [3, 5, 1, 3], [1, 2, 2, 7], [1, 4, 2, 5], [1, 3, 2, 5], [1, 2, 1, 5], [1, 4, 2, 3]];
const reihe = (n, k) => [...Array(k)].map((_, i) => n * (i + 1)).join(', ');
const direkt = () => {
  const [a, n, b, m] = einer(A);
  return wahl({ video: [0, 33], q: `${bruch(a, n)} + ${bruch(b, m)}`, bild: streifen(n, [[a, V]], { lang: true }) + streifen(m, [[b, O]], { lang: true }), r: 'Erst gleich große Stücke machen', falsch: [[`Sofort zusammenzählen: ${a + b} Stücke`, 'Schau ins Bild. Sind die Stücke <b>gleich groß</b>?'], [`Oben plus oben, unten plus unten`, `Das wären ${bruch(a + b, n + m)}. Das kann nicht stimmen, die Stücke sind verschieden groß.`]], tipps: ['Vergleiche ein blaues mit einem gelben Stück.'], lob: `${NENNER[n]} und ${NENNER[m]} sind verschieden groß.`, loesung: '<b>Erst gleich große Stücke machen.</b> Sonst zählst du große und kleine Stücke zusammen.' });
};
const nenner = () => {
  const [a, n, b, m] = einer(A), r = n * m;
  return zahl({ video: [33, 47.5], q: `${bruch(a, n)} + ${bruch(b, m)}<br><b>Welcher gemeinsame Nenner passt?</b> Nimm den kleinsten.`, r, nah: [[n + m, `Passt ${n + m} in die ${n}er- <b>und</b> in die ${m}er-Reihe?`], [n, `Die ${n} steht nicht in der ${m}er-Reihe.`], [m, `Die ${m} steht nicht in der ${n}er-Reihe.`], [2 * r, 'Das geht auch. Aber es gibt einen <b>kleineren</b>.']], tipps: ['Schreibe beide Malreihen auf.', `${n}er-Reihe: ${reihe(n, 3)} …<br>${m}er-Reihe: ${reihe(m, 3)} …`], lob: `${r} steht in beiden Reihen.`, loesung: `Es ist die <b>${r}</b>. Sie steht in der ${n}er- und in der ${m}er-Reihe.` });
};
const erweitern = () => {
  const [a, n, b, m] = einer(A), r = n * m;
  return zahl({ video: [47.5, 67.5], q: `Der gemeinsame Nenner ist ${r}.<br>${bruch(a, n)} = ${bruch('?', r)} <b>Welche Zahl fehlt?</b>`, r: a * m, nah: [[a, `Unten wurde aus ${n} die ${r}. Oben ändert sich auch etwas.`], [m, `Mit ${m} erweiterst du. Rechne jetzt oben: ${a} · ${m}.`]].filter(x => x[0] !== a * m), tipps: [`${n} mal wie viel ist ${r}?`, `Unten mal ${m}. Also oben auch mal ${m}.`], lob: `Oben und unten mal ${m}.`, loesung: `Oben und unten mal ${m}: <b>${a * m}</b>.` });
};
const addieren = () => {
  const [a, n, b, m] = einer(A), r = n * m, x = a * m, y = b * n;
  return bruchf({ video: [67.5, 85], q: `${bruch(a, n)} + ${bruch(b, m)} = ${bruch(x, r)} + ${bruch(y, r)}<br><b>Wie viel ist das zusammen?</b>`, bild: streifen(r, [[x, V], [y, O]]), z: x + y, n: r, nah: [[x + y, 2 * r, 'Der Nenner bleibt gleich.'], [a + b, n + m, 'Nimm die beiden Brüche mit dem <b>gleichen</b> Nenner.']], tipps: ['Jetzt sind alle Stücke gleich groß. Zähle sie.', `Oben ${x} + ${y}. Der Nenner bleibt ${r}.`], lob: `${x} + ${y} = ${x + y}. Der Nenner bleibt ${r}.`, loesung: `${x} + ${y} = ${x + y}. Also ${bruch(x + y, r)}.` });
};
const allein = () => {
  const [a, n, b, m] = einer(A), r = n * m, x = a * m, y = b * n;
  return bruchf({ video: [33, 105.2], q: `Jetzt allein: <b>${bruch(a, n)} + ${bruch(b, m)} = ?</b>`, z: x + y, n: r, nah: [[a + b, n + m, 'Nicht oben plus oben und unten plus unten. Mach zuerst <b>gleich große</b> Stücke.'], [a + b, r, 'Der Nenner stimmt. Hast du auch die <b>Zähler</b> erweitert?'], [x + y, 2 * r, 'Der Nenner bleibt beim Addieren gleich.']], tipps: [`Der gemeinsame Nenner ist ${r}.`, `${bruch(a, n)} = ${bruch(x, r)} und ${bruch(b, m)} = ${bruch(y, r)}`], lob: `${bruch(x, r)} + ${bruch(y, r)} = ${bruch(x + y, r)}.`, loesung: `${bruch(x, r)} + ${bruch(y, r)} = ${bruch(x + y, r)}.` });
};
const ganzes = () => {
  const [a, n, b, m] = einer([...A.filter(x => x[0] * x[3] + x[2] * x[1] < x[1] * x[3]), [2, 3, 3, 4], [3, 4, 3, 5], [2, 3, 3, 5], [4, 5, 1, 2], [3, 4, 2, 3]]), s = a * m + b * n, r = n * m, mehr = s > r;
  return wahl({ video: [0, 95.5], q: `<b>Erst schätzen:</b> Ist ${bruch(a, n)} + ${bruch(b, m)} mehr als 1 Ganzes?`, r: mehr ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[mehr ? 'Nein' : 'Ja', `Rechne nach: ${bruch(a * m, r)} + ${bruch(b * n, r)}.`]], tipps: [`Ein Ganzes sind ${bruch(r, r)}.`, `Vergleiche mit der Hälfte. Ist ein Bruch größer oder kleiner als ein halber Riegel?`], lob: `Es sind ${bruch(s, r)}.`, loesung: `<b>${mehr ? 'Ja' : 'Nein'}.</b> Es sind ${bruch(s, r)}.` });
};
VCB.chat('5-verschiedene-nenner', {
  teile: [
    { t: 'Gleich große Stücke machen', video: [0, 67.5], weiter: ['8-gleiche-stuecke.html', 'Erst gleiche Stücke'], fragen: [() => { const f = direkt(); return { ...f, q: f.q + '<br><b>Was machst du zuerst?</b>' }; }, nenner, erweitern] },
    { t: 'Addieren', video: [67.5, 105.2], weiter: ['8-gleiche-stuecke.html', 'Erst gleiche Stücke'], fragen: [addieren, ganzes, allein] },
  ],
  lexikon: [[/gemeinsam|hauptnenner/, 'Der <b>gemeinsame Nenner</b> steht in beiden Malreihen. Bei 5 und 3 ist es die 15.'], [/erweiter/, '<b>Erweitern</b>: oben und unten mit derselben Zahl malnehmen.'], [/kuerz/, '<b>Kürzen</b>: oben und unten durch dieselbe Zahl teilen.'], [/nenner/, 'Der <b>Nenner</b> steht unten. Er sagt, wie groß die Stücke sind.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Er zählt die Stücke.'], [/plus|addier|rechne/, 'Erst gleiche Nenner machen, dann die Zähler addieren.']],
});
})();
