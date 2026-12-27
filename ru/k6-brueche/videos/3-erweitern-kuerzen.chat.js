/* Fragen für den Chat zum Video 3 „Erweitern und Kürzen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, ggt, bruch, zahl, wahl, bruchf, streifen, farbe } = VCB;
const V = farbe.VOLL, B = [[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8], [3, 8]], doppel = (z, n, k) => streifen(n, [[z, V]], { lang: true }) + streifen(n * k, [[z * k, V]], { lang: true });
const wer = () => {
  const [z, n] = einer(B.filter(b => b[1] < 7)), k = einer([2, 3].filter(k => n * k < 16));
  return wahl({ video: [0, 19.9], q: `Zwei gleich lange Riegel. 🍫 Mia hat ${bruch(z, n)}, Ben hat ${bruch(z * k, n * k)}.<br><b>Wer hat mehr?</b>`, r: 'Beide gleich viel', falsch: [['Ben', `Ben hat mehr Stücke. Aber sie sind <b>kleiner</b>.`], ['Mia', 'Mia hat größere Stücke. Aber <b>weniger</b> davon.']], tipps: ['Lege die Riegel in Gedanken untereinander.', 'Vergleiche die Länge:' + doppel(z, n, k)], lob: 'Nur die Stücke sind anders:' + doppel(z, n, k), loesung: '<b>Beide gleich viel</b>:' + doppel(z, n, k) });
};
const erweitern = () => {
  const [z, n] = einer(B), k = zuf(2, 5);
  return bruchf({ video: [19.9, 36.9], q: `<b>Erweitere ${bruch(z, n)} mit ${k}.</b>`, z: z * k, n: n * k, form: 'nenner', nah: [[z * k, n, `Oben stimmt. Unten musst du auch mal ${k} rechnen.`], [z, n * k, `Unten stimmt. Oben musst du auch mal ${k} rechnen.`], [z + k, n + k, 'Du hast <b>plus</b> gerechnet. Erweitern heißt <b>mal</b>.']], tipps: ['Oben und unten mit <b>derselben</b> Zahl malnehmen.', `Oben ${z} · ${k}, unten ${n} · ${k}.`], lob: `Oben mal ${k}, unten mal ${k}.`, loesung: `Oben ${z} · ${k}, unten ${n} · ${k}: ${bruch(z * k, n * k)}.` });
};
const luecke = () => {
  const [z, n] = einer(B), k = zuf(2, 5);
  return zahl({ video: [19.9, 36.9], q: `${bruch(z, n)} = ${bruch('?', n * k)}<br><b>Welche Zahl gehört nach oben?</b>`, r: z * k, nah: [[z, `Unten wurde aus ${n} die ${n * k}. Oben muss sich auch etwas ändern.`], [z + n * k - n, `Unten wurde <b>malgenommen</b>, nicht addiert.`], [k, `Mit ${k} wurde erweitert. Rechne jetzt oben.`]].filter(x => x[0] !== z * k), tipps: [`Was ist unten passiert? ${n} · ? = ${n * k}`, `Unten mal ${k}. Also oben auch: ${z} · ${k}.`], lob: `Unten mal ${k}, also oben auch mal ${k}.`, loesung: `Unten mal ${k}, also oben ${z} · ${k} = <b>${z * k}</b>.` });
};
const kuerzen = () => {
  const [z, n] = einer(B), k = einer([2, 3, 5]);
  return bruchf({ video: [36.9, 56.9], q: `<b>Kürze ${bruch(z * k, n * k)} mit ${k}.</b>`, z, n, form: 'nenner', nah: [[z, n * k, `Oben stimmt. Unten musst du auch durch ${k} teilen.`], [z * k, n, `Unten stimmt. Oben musst du auch durch ${k} teilen.`], [z * k * k, n * k * k, 'Du hast erweitert. Kürzen heißt <b>teilen</b>.'], [z * k - k, n * k - k, 'Du hast <b>minus</b> gerechnet. Kürzen heißt <b>teilen</b>.']], tipps: ['Oben und unten durch <b>dieselbe</b> Zahl teilen.', `Oben ${z * k} : ${k}, unten ${n * k} : ${k}.`], lob: `Oben durch ${k}, unten durch ${k}.`, loesung: `Oben ${z * k} : ${k}, unten ${n * k} : ${k}: ${bruch(z, n)}.` });
};
const fertig = () => {
  const [z, n] = einer([[3, 5], [4, 9], [5, 8], [7, 10]]), k = einer([2, 3]), ja = Math.random() < .4, a = ja ? z : z * k, b = ja ? n : n * k;
  return wahl({ video: [56.9, 70.3], q: `<b>Kannst du ${bruch(a, b)} noch kürzen?</b>`, r: ja ? 'Nein, fertig' : 'Ja', fest: ['Ja', 'Nein, fertig'], falsch: [[ja ? 'Ja' : 'Nein, fertig', ja ? `Welche Zahl soll in ${a} und in ${b} passen? Nur die 1.` : `Probiere ${k}: Passt sie in ${a} <b>und</b> in ${b}?`]], tipps: [`Suche eine Zahl, die in <b>beide</b> passt: in ${a} und in ${b}.`], lob: ja ? `${a} und ${b} haben nur den Teiler 1 gemeinsam.` : `Durch ${k}: ${bruch(z, n)}.`, loesung: ja ? `<b>Nein.</b> ${a} und ${b} haben nur die 1 gemeinsam.` : `<b>Ja</b>, durch ${k}: ${bruch(z, n)}.` });
};
const ganzWeit = () => {
  const [z, n] = einer(B.filter(b => b[1] < 7)), k = einer([4, 6, 8]);
  return bruchf({ video: [56.9, 82.4], q: `<b>Kürze ${bruch(z * k, n * k)} so weit wie möglich.</b>`, z: z * k, n: n * k, form: 'kuerzen', tipps: ['Beide Zahlen sind gerade. Kürze zuerst mit <b>2</b>.', `Du bekommst ${bruch(z * k / 2, n * k / 2)}. Geht es noch weiter?`], lob: `${z} und ${n} haben keinen gemeinsamen Teiler mehr. Fertig!`, loesung: `Du kannst mit ${k} kürzen: ${bruch(z, n)}.` });
};
VCB.chat('3-erweitern-kuerzen', {
  teile: [
    { t: 'Erweitern', video: [0, 36.9], weiter: ['4-gleich-viel.html', 'Gleich viel?'], fragen: [wer, erweitern, luecke] },
    { t: 'Kürzen', video: [36.9, 82.4], weiter: ['5-paare-finden.html', 'Paare finden'], fragen: [kuerzen, fertig, ganzWeit] },
  ],
  lexikon: [[/erweiter/, '<b>Erweitern</b>: oben und unten mit derselben Zahl malnehmen. Der Wert bleibt gleich.'], [/kuerz/, '<b>Kürzen</b>: oben und unten durch dieselbe Zahl teilen. Der Wert bleibt gleich.'], [/wert|gleich/, 'Der <b>Wert</b> bleibt gleich, nur die Stücke sind kleiner oder größer.'], [/nenner/, 'Der <b>Nenner</b> steht unten.'], [/zaehler/, 'Der <b>Zähler</b> steht oben.']],
});
})();
