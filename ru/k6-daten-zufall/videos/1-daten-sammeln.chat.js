/* Fragen für den Chat zum Video 1 „Daten sammeln“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, striche, svg, text, ziel, tabelle } = VCB;
const T = [['Hund', 'Hunde', '🐶'], ['Katze', 'Katzen', '🐱'], ['Hase', 'Hasen', '🐰'], ['Vogel', 'Vögel', '🐦']], TIERE = () => mische(T).slice(0, 3);
// Urliste aus Tierbildern, 5 je Reihe
const liste = l => svg(250, Math.ceil(l.length / 5) * 40, l.map((t, i) => text(25 + i % 5 * 50, 30 + Math.floor(i / 5) * 40, t[2], 'style="font-size:27px"')).join(''), 'Urliste: ' + l.map(t => t[0]).join(', '));
const anzahlen = () => { let a; do a = [zuf(4, 8), zuf(2, 7), zuf(1, 5)]; while (new Set(a).size < 3 || a[0] + a[1] + a[2] > 15); return mische(a); };
const urliste = () => {
  const t = TIERE(), a = anzahlen(), k = zuf(0, 2), l = mische(t.flatMap((x, i) => Array(a[i]).fill(x)));
  return zahl({ video: [0, 43.9], q: `Das sind alle Antworten einer Umfrage.<br><b>Wie viele Striche bekommt „${t[k][0]}“?</b>`, bild: liste(l), r: a[k], nah: [[a[k] - 1, 'Du hast eins übersehen. Decke fertige Tiere mit dem Finger ab.'], [a[k] + 1, 'Du hast eins doppelt gezählt.'], [l.length, 'Das sind <b>alle</b> Antworten.']], tipps: ['Gehe Reihe für Reihe durch. Mach im Heft für jedes Tier einen Strich.'], lob: `So sieht es in der Strichliste aus:` + striche(a[k]), loesung: `Es sind <b>${a[k]}</b>:` + striche(a[k]) });
};
const quer = () => wahl({ video: [30, 72.5], q: '<b>Was machst du beim fünften Strich?</b>', r: 'Quer über die vier anderen', falsch: [['Einfach daneben', 'Dann musst du am Ende jeden Strich einzeln zählen.'], ['Eine neue Reihe anfangen', 'Fünf Striche gehören <b>zusammen</b>.']], tipps: ['So sehen 4 Striche aus. Was fehlt für ein Bündel?' + striche(4)], lob: 'So zählst du später schnell in Fünfern:' + striche(5), loesung: '<b>Quer über die vier anderen</b>:' + striche(5) });
const zaehlen = () => {
  const f = zuf(2, 4), e = zuf(1, 4), n = f * 5 + e;
  return zahl({ video: [43.9, 86.3], q: '<b>Wie viele Striche sind das?</b>', bild: striche(n), r: n, nah: [[f * 4 + e, 'Der <b>Querstrich</b> zählt auch mit.'], [f + e, 'Jedes Bündel sind <b>fünf</b> Striche.'], [f * 5, `Rechts stehen noch ${e} einzelne.`]], tipps: ['Zähle zuerst in Fünfern.', `${f} · 5 + ${e}`], lob: `${f} · 5 + ${e} = ${n}.`, loesung: `${f} · 5 + ${e} = <b>${n}</b>.` });
};
const welche = () => {
  const n = zuf(7, 13), w = mische([n, n + einer([1, 2]), n - einer([1, 2])]);
  return tipp({ video: [43.9, 86.3], q: `<b>Welche Strichliste zeigt ${n}?</b> Tippe sie an.`, bild: svg(200, 150, w.map((v, i) => ziel(v, 'Liste ' + 'ABC'[i], 2, 2 + i * 49, 196, 46, text(16, 32 + i * 49, 'ABC'[i]) + `<g transform="translate(36,${4 + i * 49})">${striche(v).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`)).join(''), 'Drei Strichlisten', 300), r: n, nah: x => `Das sind ${x} Striche.`, tipps: ['Ein Bündel sind <b>fünf</b>.', `${n} = ${Math.floor(n / 5)} · 5 + ${n % 5}`], lob: `${Math.floor(n / 5)} · 5 + ${n % 5} = ${n}.`, loesung: `${n} = ${Math.floor(n / 5)} · 5 + ${n % 5}:` + striche(n) });
};
const pruefen = () => {
  const t = TIERE(), a = anzahlen(), n = a[0] + a[1] + a[2], k = zuf(0, 2);
  return zahl({ video: [43.9, 72.5], q: `${n} Kinder haben geantwortet. <b>Welche Zahl fehlt?</b>`, bild: tabelle([['Tier', 'Anzahl'], ...t.map((x, i) => [x[0], i === k ? '?' : a[i]])], 100), r: a[k], nah: [[n - a[k], 'So viele stehen schon da. Wie viele <b>fehlen</b> noch?'], [n, 'Das sind alle Kinder zusammen.']], tipps: [`Alle Zahlen zusammen müssen ${n} ergeben.`, `${a.filter((_, i) => i !== k).join(' + ')} + ? = ${n}`], lob: `${a.join(' + ')} = ${n}. Die Liste stimmt.`, loesung: `Es fehlt die <b>${a[k]}</b>, denn ${a.join(' + ')} = ${n}.` });
};
VCB.chat('1-daten-sammeln', {
  teile: [
    { t: 'Eine Strichliste machen', video: [0, 43.9], weiter: ['1-zettel-zaehlen.html', 'Welches Tier gewinnt?'], fragen: [urliste, quer, welche] },
    { t: 'Zählen und prüfen', video: [43.9, 72.5], weiter: ['2-tabelle-lesen.html', 'Was steht in der Tabelle?'], fragen: [zaehlen, pruefen] },
  ],
  lexikon: [[/urliste/, 'In der <b>Urliste</b> stehen alle Antworten so, wie sie gegeben wurden.'], [/strich/, 'Für jede Antwort ein <b>Strich</b>. Der fünfte Strich geht quer.'], [/pruef|stimm/, 'Rechne alle Zahlen zusammen. Es müssen so viele sein wie Antworten.']],
});
})();
