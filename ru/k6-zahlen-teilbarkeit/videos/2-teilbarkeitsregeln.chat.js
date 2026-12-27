/* Fragen für den Chat zum Video 2 „Teilbarkeitsregeln“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, karten } = VCB;
const quer = n => [...String(n)].reduce((a, b) => a + +b, 0);
// dreistellige Zahl, für die ok(n) gilt
const such = ok => { let n; do n = zuf(112, 989); while (!ok(n)); return n; };
const ja = (stimmt, f, rueck) => wahl({ r: stimmt ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[stimmt ? 'Nein' : 'Ja', rueck]], ...f });
const ziffern = (n, m = []) => karten([...String(n)], { markiert: m });
const letzte = () => {
  const d = einer([5, 10]), ok = n => d === 10 ? n % 10 === 0 : n % 5 === 0 && n % 10 > 0, w = mische([such(ok), such(n => n % 10 && n % 5), such(n => n % 10 && n % 5)]);
  if (d === 10) w[w.findIndex(n => n % 10)] = such(n => n % 10 === 5);
  return tipp({ video: [17.6, 35.6], q: `<b>Welche Zahl kannst du ohne Rest durch ${d} teilen?</b> Tippe sie an.`, bild: karten(w, { tippen: true }), r: w.findIndex(n => n % d === 0), nah: i => `${w[i]} endet auf ${w[i] % 10}.`, tipps: ['Schau nur auf die <b>letzte Ziffer</b>.', d === 10 ? 'Am Ende muss eine <b>0</b> stehen.' : 'Am Ende muss eine <b>0</b> oder eine <b>5</b> stehen.'], lob: 'Die letzte Ziffer hat es verraten.', loesung: `Es ist die <b>${w.find(n => n % d === 0)}</b>. Schau auf die letzte Ziffer.` });
};
const gerade = () => {
  const st = Math.random() < .5, n = such(x => (x % 2 === 0) === st);
  return ja(st, { video: [17.6, 35.6], q: `<b>Ist ${n} durch 2 teilbar?</b>`, bild: ziffern(n, [2]), tipps: ['Endet die Zahl auf 0, 2, 4, 6 oder 8?'], lob: `Am Ende steht eine ${n % 10}.`, loesung: `<b>${st ? 'Ja' : 'Nein'}.</b> Am Ende steht eine ${n % 10}.` }, 'Schau auf die letzte Ziffer. Ist sie <b>gerade</b>?');
};
const vier = () => {
  const st = Math.random() < .5, n = such(x => x % 2 === 0 && x % 100 > 11 && (x % 4 === 0) === st), z = n % 100;
  return ja(st, { video: [35.6, 46.1], q: `<b>Ist ${n} durch 4 teilbar?</b>`, bild: ziffern(n, [1, 2]), tipps: ['Hier brauchst du die letzten <b>zwei</b> Ziffern.', `Rechne ${z} : 4.`], lob: st ? `${z} : 4 = ${z / 4}. Also geht auch ${n}.` : `${z} : 4 geht nicht auf. Also geht auch ${n} nicht.`, loesung: st ? `<b>Ja.</b> ${z} : 4 = ${z / 4}.` : `<b>Nein.</b> ${z} : 4 = ${Math.floor(z / 4)} Rest ${z % 4}.` }, `Gerade reicht nicht. Teile die letzten zwei Ziffern: ${z} : 4.`);
};
const summe = () => {
  const n = such(x => quer(x) > 8), z = [...String(n)];
  return zahl({ video: [46.1, 68.6], q: `<b>Wie groß ist die Quersumme von ${n}?</b>`, bild: ziffern(n, [0, 1, 2]), r: quer(n), nah: [[z.reduce((a, b) => a * b, 1), 'Nicht malnehmen. Wie heißt das Ergebnis von <b>plus</b>?'], [n % 100, 'Rechne mit <b>allen</b> Ziffern.']].filter(x => x[0] !== quer(n)), tipps: ['Quersumme: Rechne alle Ziffern <b>zusammen</b>.', z.join(' + ')], lob: `${z.join(' + ')} = ${quer(n)}.`, loesung: `${z.join(' + ')} = <b>${quer(n)}</b>.` });
};
const drei = () => {
  const d = einer([3, 9]), st = Math.random() < .5, n = such(x => (x % d === 0) === st && (d === 3 || st || x % 3 === 0)), q = quer(n);
  return ja(st, { video: [46.1, 68.6], q: `<b>Ist ${n} durch ${d} teilbar?</b>`, tipps: ['Hier hilft die <b>Quersumme</b>.', `Quersumme ${q}. Passt die ${d} in ${q}?`], lob: `Die Quersumme ist ${q}. ${st ? `Sie geht durch ${d}.` : `Sie geht nicht durch ${d}.`}`, loesung: `<b>${st ? 'Ja' : 'Nein'}.</b> Die Quersumme ist ${q}. ${st ? `${q} : ${d} = ${q / d}.` : `Die ${d} passt nicht ohne Rest hinein.`}` }, `Rechne die Quersumme aus. Teile sie durch ${d}.`);
};
const ergaenze = () => {
  const a = zuf(1, 9), b = zuf(1, 9), s = a + b, r = (9 - s % 9) % 9;
  if (!r) return ergaenze();
  return zahl({ video: [46.1, 68.6], q: `Zahlenschloss 🔒: Die Zahl ist durch <b>9</b> teilbar.<br><b>Welche Ziffer fehlt?</b>`, bild: karten([a, b, '?']), r, nah: [[s, 'Das ist die Quersumme bis jetzt.'], [9 * Math.ceil(s / 9), 'Das soll die Quersumme werden. Wie viel <b>fehlt</b> bis dahin?']], tipps: [`Die Quersumme ist bis jetzt ${a} + ${b} = ${s}.`, `Bis zu welcher Zahl aus der 9er-Reihe fehlt noch etwas? ${s} + ? = ${9 * Math.ceil(s / 9)}`], lob: `Die Quersumme ist jetzt ${s + r}. Schloss offen! 🔓`, loesung: `Es ist die <b>${r}</b>: ${a} + ${b} + ${r} = ${s + r}.` });
};
const regel = () => {
  const [d, r] = einer([['2', 'Letzte Ziffer'], ['5', 'Letzte Ziffer'], ['4', 'Letzte zwei Ziffern'], ['3', 'Quersumme'], ['9', 'Quersumme']]), R = ['Letzte Ziffer', 'Letzte zwei Ziffern', 'Quersumme'], m = { 'Letzte Ziffer': 'Das hilft bei 2, 5 und 10.', 'Letzte zwei Ziffern': 'Das hilft bei der 4.', Quersumme: 'Das hilft bei 3 und 9.' };
  return wahl({ video: [68.6, 77], q: `Teilbar durch <b>${d}</b>?<br><b>Worauf schaust du?</b>`, r, fest: R, falsch: R.filter(x => x !== r).map(x => [x, m[x]]), tipps: ['Probiere es mit einer Zahl aus der ' + d + 'er-Reihe aus, zum Beispiel ' + d * 12 + '.'], lob: m[r], loesung: `<b>${r}.</b> ${m[r]}` });
};
VCB.chat('2-teilbarkeitsregeln', {
  teile: [
    { t: 'Auf das Ende schauen', video: [0, 46.1], weiter: ['3-teilbar-oder-nicht.html', 'Teilbar oder nicht?'], fragen: [letzte, gerade, vier] },
    { t: 'Die Quersumme', video: [46.1, 77], weiter: ['3-teilbar-oder-nicht.html', 'Teilbar oder nicht?'], fragen: [summe, drei, ergaenze, regel] },
  ],
  lexikon: [[/quersumme/, 'Die <b>Quersumme</b> ist die Summe aller Ziffern. Bei 738: 7 + 3 + 8 = 18.'], [/durch (3|9|drei|neun)/, 'Durch 3 und 9: Prüfe die <b>Quersumme</b>.'], [/durch (4|vier)/, 'Durch 4: Prüfe die <b>letzten zwei Ziffern</b>.'], [/durch (2|5|10|zwei|fuenf|zehn)/, 'Durch 2, 5 und 10: Prüfe die <b>letzte Ziffer</b>.'], [/teilbar|regel/, '<b>Teilbar</b> heißt: Es bleibt kein Rest.'], [/ziffer/, '<b>Ziffern</b> sind die Zeichen 0 bis 9. Die Zahl 738 hat drei Ziffern.']],
});
})();
