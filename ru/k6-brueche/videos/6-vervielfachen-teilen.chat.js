/* Fragen für den Chat zum Video 6 „Vervielfachen und Teilen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, ggt, bruch, NENNER, zahl, wahl, bruchf, streifen, farbe } = VCB;
const { VOLL: V, O } = farbe;
const M = () => { const n = einer([7, 9, 11, 13]), z = einer([2, 3]), k = zuf(2, Math.floor((n - 1) / z)); return [z, n, k]; };
const mal = () => {
  const [z, n, k] = M();
  return bruchf({ video: [0, 34.9], q: `${k} Kinder bekommen je ${bruch(z, n)} vom Riegel. 🍫<br><b>Wie viel ist das zusammen?</b>`, z: z * k, n, nah: [[z * k, n * k, `Oben stimmt. Bleiben die Stücke gleich groß?`], [z + k, n, `${k}-mal ${z} Stücke. Was rechnest du?`], [z, n * k, 'Die Stücke werden nicht kleiner. Es werden <b>mehr</b>.']], tipps: ['Male es auf:' + streifen(n, [...Array(k)].map((_, i) => [z, i % 2 ? O : V])), `Oben ${z} · ${k}. Der Nenner bleibt ${n}.`], lob: `${z} · ${k} = ${z * k} Stücke. Der Nenner bleibt ${n}.`, loesung: `${z} · ${k} = ${z * k}. Also ${bruch(z * k, n)}:` + streifen(n, [...Array(k)].map((_, i) => [z, i % 2 ? O : V])) });
};
const reicht = () => {
  const n = einer([7, 8, 9, 10, 11]), z = einer([2, 3]), k = zuf(3, 5), s = z * k, ja = s <= n;
  return wahl({ video: [0, 34.9], q: `${k} Kinder wollen je ${bruch(z, n)} vom Riegel.<br><b>Reicht ein Riegel?</b>`, r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ja ? 'Nein' : 'Ja', `Zähle: ${k}-mal ${z} Stücke. Ein Riegel hat ${n} Stücke.`]], tipps: ['Wie viele Stücke brauchst du <b>zusammen</b>?'], lob: `Ihr braucht ${s} von ${n} Stücken.`, loesung: `<b>${ja ? 'Ja' : 'Nein'}.</b> Ihr braucht ${s} Stücke, ein Riegel hat ${n}.` });
};
const teilen = () => {
  const n = einer([11, 13, 7, 9]), k = einer([2, 3]), e = zuf(2, Math.floor((n - 1) / k)), z = e * k;
  return bruchf({ video: [34.9, 51.9], q: `${bruch(z, n)} vom Riegel sind für ${k} Kinder.<br><b>Wie viel bekommt jedes Kind?</b>`, bild: streifen(n, [[z, V]]), z: e, n, nah: [[z * k, n, 'Es wird verteilt. Jedes Kind bekommt <b>weniger</b>.'], [z, n, 'Das ist alles zusammen.']], tipps: [`Verteile ${z} Stücke auf ${k} Kinder.`, `Oben ${z} : ${k}. Der Nenner bleibt ${n}.`], lob: `${z} : ${k} = ${e} Stücke. Der Nenner bleibt ${n}.`, loesung: `${z} : ${k} = ${e}. Also ${bruch(e, n)}.` });
};
const P = () => { const n = einer([4, 5, 7]), k = einer([2, 3]), z = einer([1, 2, 3, 5].filter(z => z < n && z % k)); return [z, n, k]; };
const schneiden = () => {
  const [z, n, k] = P();
  return zahl({ video: [51.9, 77], q: `${bruch(z, n)} : ${k}<br>${z === 1 ? '1 Stück lässt' : z + ' Stücke lassen'} sich nicht gut auf ${k} Kinder verteilen. Also schneidest du <b>jedes</b> Stück in ${k} Teile.<br><b>Wie viele Teile hat dann der ganze Riegel?</b>`, bild: streifen(n, [[z, V]], { lang: true }), r: n * k, nah: [[z * k, 'Das sind nur die <b>gefärbten</b> Teile. Schneide auch die weißen.'], [n + k, `Aus <b>jedem</b> Stück werden ${k}.`], [n, 'So viele waren es vorher.']].filter(x => x[0] !== n * k), tipps: [`Aus jedem der ${n} Stücke werden ${k}.`, `${n} · ${k}`], lob: `${n} · ${k} = ${n * k}. Der neue Nenner ist ${n * k}.`, loesung: `${n} · ${k} = <b>${n * k}</b>:` + streifen(n * k, [[z * k, V]], { lang: true }) });
};
const passtNicht = () => {
  const [z, n, k] = P();
  return bruchf({ video: [51.9, 86.6], q: `<b>${bruch(z, n)} : ${k} = ?</b>`, z, n: n * k, nah: [[z * k, n, 'Du hast mal gerechnet. Es soll <b>weniger</b> werden.'], [z * k, n * k, 'Das ist gleich viel wie am Anfang. Der Zähler bleibt gleich.']], tipps: [`Oben geht ${z} : ${k} nicht auf. Nimm den <b>Nenner</b> mal ${k}.`, `Unten ${n} · ${k}. Oben bleibt ${z}.`], lob: `${n} · ${k} = ${n * k}. Der Zähler bleibt ${z}.`, loesung: `Der Nenner mal ${k}: ${bruch(z, n * k)}. Der Zähler bleibt gleich.` });
};
const weg = () => {
  const passt = Math.random() < .5, k = einer([2, 3]), n = einer([11, 13]), z = passt ? k * zuf(2, 3) : einer([5, 7]);
  return wahl({ video: [77, 86.6], q: `${bruch(z, n)} : ${k}<br><b>Welcher Weg ist hier einfach?</b>`, r: passt ? 'Zähler teilen' : 'Nenner malnehmen', fest: ['Zähler teilen', 'Nenner malnehmen', 'Nenner teilen'], falsch: [[passt ? 'Nenner malnehmen' : 'Zähler teilen', passt ? `Das geht auch. Aber ${z} : ${k} geht doch ohne Rest!` : `${z} : ${k} geht nicht ohne Rest.`], ['Nenner teilen', 'Dann werden die Stücke <b>größer</b>. Jedes Kind bekäme mehr.']], tipps: [`Passt die ${k} ohne Rest in die ${z}?`], lob: passt ? `${z} : ${k} = ${z / k}. Also ${bruch(z / k, n)}.` : `Also ${bruch(z, n * k)}.`, loesung: passt ? `<b>Zähler teilen</b>: ${bruch(z / k, n)}.` : `<b>Nenner malnehmen</b>: ${bruch(z, n * k)}.` });
};
VCB.chat('6-vervielfachen-teilen', {
  teile: [
    { t: 'Bruch mal Zahl', video: [0, 34.9], weiter: ['9-bruch-mal-zahl.html', 'Bruch mal Zahl'], fragen: [reicht, mal] },
    { t: 'Bruch geteilt durch Zahl', video: [34.9, 86.6], weiter: ['10-bruch-geteilt.html', 'Bruch geteilt durch Zahl'], fragen: [teilen, schneiden, passtNicht, weg] },
  ],
  lexikon: [[/nenner/, 'Der <b>Nenner</b> steht unten. Er sagt, wie groß die Stücke sind.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Er zählt die Stücke.'], [/geteilt|teil/, 'Passt der Zähler, dann teile ihn. Passt er nicht, nimm den <b>Nenner mal</b> die Zahl.'], [/\bmal\b|vervielfach/, 'Bruch mal Zahl: <b>Zähler mal Zahl</b>. Der Nenner bleibt gleich.']],
});
})();
