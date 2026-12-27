/* Fragen für den Chat zum Video 1 „Länge, Gewicht, Zeit“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, fmt, komma, zahl, zeit, wahl, spruenge } = VCB;
const LAENGE = [['m', 'cm', 100], ['cm', 'mm', 10], ['m', 'dm', 10], ['km', 'm', 1000]];
const mehr = () => {
  const [g, k, f] = einer(LAENGE), n = zuf(2, 9);
  return wahl({ video: [12.3, 21.2], q: `Du misst dieselbe Strecke. Erst in <b>${g}</b>, dann in <b>${k}</b>.<br><b>Was passiert mit der Zahl?</b>`, r: 'Sie wird größer', fest: ['Sie wird größer', 'Sie wird kleiner', 'Sie bleibt gleich'],
    falsch: [['Sie wird kleiner', `${k} sind <b>kleine</b> Stücke. Brauchst du davon mehr oder weniger?`], ['Sie bleibt gleich', `1 ${g} sind ${fmt(f)} ${k}. Ist das dieselbe Zahl?`]], tipps: [`Was ist kleiner: 1 ${g} oder 1 ${k}?`, `1 ${g} = ${fmt(f)} ${k}.`],
    lob: `Kleine Stücke, also mehr davon: ${n} ${g} = ${fmt(n * f)} ${k}.`, loesung: `<b>Sie wird größer.</b> Kleine Stücke, also mehr davon: ${n} ${g} = ${fmt(n * f)} ${k}.` });
};
const runter = () => {
  const [g, k, f] = einer(LAENGE), n = zuf(2, 12);
  return zahl({ video: [9, 21.2], q: `<b>${n} ${g} = ? ${k}</b>`, r: n * f, nah: [...[10, 100, 1000].filter(x => x !== f).map(x => [n * x, `Prüfe: Wie viele ${k} hat <b>ein</b> ${g}?`]), [n, 'Die Einheit ist kleiner. Also brauchst du <b>mehr</b> davon.'], [n / f, 'Kleinere Einheit: <b>mal</b> rechnen.']],
    tipps: [`Wie viele ${k} hat ein ${g}?`, `1 ${g} = ${fmt(f)} ${k}. Mal oder geteilt?`], lob: `${n} · ${fmt(f)} = <b>${fmt(n * f)}</b>.`, loesung: `${n} · ${fmt(f)} = <b>${fmt(n * f)} ${k}</b>.` });
};
const hoch = () => {
  const [g, k, f] = einer(LAENGE), n = zuf(2, 12);
  return zahl({ video: [22.5, 27.6], q: `Andersherum: <b>${fmt(n * f)} ${k} = ? ${g}</b>`, r: n, nah: [[n * f * f, 'Größere Einheit: <b>geteilt</b> rechnen.'], [n * f, 'Die Einheit ist größer. Also brauchst du <b>weniger</b> davon.'], [n * 10, 'Zu groß. Wie viele Nullen fallen weg?'], [n / 10, 'Zu klein. Wie viele Nullen fallen weg?']],
    tipps: ['Wird die Zahl größer oder kleiner?', `1 ${g} = ${fmt(f)} ${k}. Rechne ${fmt(n * f)} : ${fmt(f)}.`], lob: `${fmt(n * f)} : ${fmt(f)} = <b>${n}</b>.`, loesung: `${fmt(n * f)} : ${fmt(f)} = <b>${n} ${g}</b>.` });
};
const paket = () => {
  const a = zuf(1, 6), b = zuf(1, 9), k = komma(a + b / 10), g = a * 1000 + b * 100, [ic, d] = einer([['📦', 'Ein Paket'], ['🎒', 'Ein Rucksack'], ['🍉', 'Eine Melone']]);
  return zahl({ video: [51.5, 81], q: `${d} wiegt ${k} kg. ${ic}<br><b>Wie viele Gramm sind das?</b>`, r: g, nah: [[a * 1000 + b, `${b} hinter dem Komma sind nicht ${b} Gramm. Füll auf <b>drei</b> Stellen auf.`], [a * 100 + b * 10, 'Hinter das Komma gehören <b>drei</b> Stellen.'], [a * 10 + b, 'Hinter das Komma gehören <b>drei</b> Stellen.'], [a * 1000 + b * 10, 'Fast! Hinter das Komma gehören <b>drei</b> Stellen.']],
    tipps: ['Wie viele Stellen gehören bei kg hinter das Komma?', `Häng Nullen an: ${k}00 kg.`], lob: `${k} kg = ${k}00 kg = <b>${fmt(g)} g</b>.`, loesung: `${k} kg = ${k}00 kg = <b>${fmt(g)} g</b>.` });
};
const mitKomma = () => {
  const a = zuf(1, 8), b = zuf(2, 9), r = `${a},0${b}0 kg`;
  return wahl({ video: [51.5, 61.9], q: `Eine Katze wiegt ${a} kg ${b}0 g. 🐱<br><b>Wie schreibst du das mit Komma?</b>`, r, falsch: [[`${a},${b}00 kg`, `Das wären ${a} kg ${b}00 g.`], [`${a},00${b} kg`, `Das wären ${a} kg ${b} g.`]], tipps: ['Hinter dem Komma stehen <b>drei</b> Stellen für die Gramm.', `${b}0 hat nur zwei Stellen. Was kommt davor?`], lob: `Drei Stellen für die Gramm: 0${b}0.`, loesung: `<b>${r}</b>. Drei Stellen für die Gramm: 0${b}0.` });
};
const schwerer = () => {
  const a = zuf(1, 4), b = zuf(4, 9), x = `${a},${b} kg`, y = `${fmt(a * 1000 + (b - zuf(1, 3)) * 100 + zuf(1, 9) * 10)} g`;
  return wahl({ video: [63.3, 81], q: '<b>Was ist schwerer?</b> ⚖️', r: x, fest: mische([x, y]), falsch: [[y, `Wandle ${x} in Gramm um. Dann vergleiche.`]], tipps: ['Mach zuerst <b>gleiche Einheiten</b>.'], lob: `${x} sind ${fmt(a * 1000 + b * 100)} g.`, loesung: `<b>${x}</b>, denn das sind ${fmt(a * 1000 + b * 100)} g.` });
};
const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const bus = () => {
  const h = zuf(7, 17), a = einer([35, 40, 45, 50, 55]), b = einer([5, 10, 15, 20, 25]), s = h * 60 + a, e = (h + 1) * 60 + b, r = e - s;
  return zeit({ video: [108.1, 125.9], q: `Der Bus fährt um ${uhr(s)} Uhr los und kommt um ${uhr(e)} Uhr an. 🚌<br><b>Wie viele Minuten fährt er?</b>`, r, nah: [[100 + b - a, 'Du hast mit 100 gerechnet. Eine Stunde hat <b>60</b> Minuten.'], [60 - a, `Das ist der Weg bis ${h + 1} Uhr. Und dann noch?`], [b, `Das ist der Weg ab ${h + 1} Uhr. Und davor?`], [r + 60, 'Eine Stunde zu viel. Prüfe am Zeitstrahl.'], [a - b, 'Nicht abziehen. <b>Spring</b> zur vollen Stunde.']],
    tipps: ['Spring zuerst zur <b>vollen Stunde</b>.', 'Zwei Sprünge:' + spruenge([uhr(s), `${h + 1}:00`, uhr(e)], ['?', '?'])], lob: `${60 - a} + ${b} = <b>${r} Minuten</b>.`, loesung: `<b>${r} Minuten</b>:` + spruenge([uhr(s), `${h + 1}:00`, uhr(e)], [`${60 - a} min`, `${b} min`]) });
};
const film = () => {
  const h = zuf(13, 18), a = einer([30, 35, 40, 45, 50]), b = einer([5, 10, 15, 20]), s = h * 60 + a, e = (h + 2) * 60 + b, r = e - s, t = `1 h ${r - 60} min`, p = [uhr(s), `${h + 1}:00`, `${h + 2}:00`, uhr(e)];
  return zeit({ video: [90, 106.7], q: `Ein Film läuft von ${uhr(s)} Uhr bis ${uhr(e)} Uhr. 🎬<br><b>Wie lange dauert er?</b>`, r, loesung: `<b>${t}</b>:` + spruenge(p, [`${60 - a} min`, '1 h', `${b} min`]), nah: [[100 + r - 60 - 0 + 0, 'Eine Stunde hat <b>60</b> Minuten, nicht 100.'], [r - 60, 'Eine ganze Stunde fehlt noch.'], [r + 60, 'Eine Stunde zu viel.'], [r - b, 'Der letzte kleine Sprung fehlt.'], [120 + b, `Der Film beginnt erst um ${uhr(s)} Uhr.`]].filter((x, i, l) => x[0] !== r && l.findIndex(y => y[0] === x[0]) === i),
    tipps: ['Drei Sprünge: volle Stunde, ganze Stunden, Rest.', 'Fülle die Sprünge aus:' + spruenge(p, ['?', '?', '?'])], lob: `${60 - a} min + 1 h + ${b} min = <b>${t}</b>.` });
};
const fehler = () => {
  const h = zuf(8, 16), a = einer([45, 50, 55]), b = einer([10, 15, 20]), f = 100 + b - a, n = einer(['Ben', 'Lea', 'Can', 'Mia']);
  return wahl({ video: [85, 106.7], q: `Von ${h}:${a} bis ${h + 1}:${b} Uhr. ${n} tippt in den Taschenrechner und sagt: „${f} Minuten.“<br><b>Was ist schiefgegangen?</b>`, r: 'Eine Stunde hat 60 Minuten, nicht 100', falsch: [['Nichts, das stimmt', `Bis ${h + 1} Uhr sind es nur ${60 - a} Minuten.`], [`${n} hat sich nur vertippt`, 'Der Taschenrechner rechnet richtig, aber nicht mit <b>Zeit</b>.']], tipps: ['Spring selbst zur vollen Stunde. Was kommt heraus?'], lob: `Richtig sind ${60 - a} + ${b} = <b>${60 - a + b} Minuten</b>.`, loesung: `<b>Eine Stunde hat 60 Minuten.</b> Richtig sind ${60 - a + b} Minuten.` });
};
VCB.chat('1-laenge-gewicht-zeit', {
  teile: [
    { t: 'Längen umrechnen', video: [6, 44.2], weiter: ['12-umwandeln.html', 'Umwandeln'], fragen: [mehr, runter, hoch] },
    { t: 'Gewicht mit Komma', video: [45.5, 81], weiter: ['7-waage.html', 'Waage'], fragen: [paket, mitKomma, schwerer] },
    { t: 'Zeit berechnen', video: [82.4, 125.9], weiter: ['10-zeitspruenge.html', 'Zeitsprünge'], fragen: [bus, fehler, film] },
  ],
  lexikon: [
    [/umrechn|umwandel|\bmal\b|geteilt/, 'Kleinere Einheit: <b>mal</b>. Größere Einheit: <b>geteilt</b>.'], [/\bkm\b|kilometer/, '1 km = 1000 m.'], [/\bdm\b|dezimeter/, '1 dm = 10 cm. 1 m = 10 dm.'], [/\bmm\b|millimeter/, '1 cm = 10 mm.'], [/\bcm\b|zentimeter|\bm\b|\bmeter/, '1 m = 100 cm.'],
    [/kilo|\bkg\b|gramm|gewicht/, '1 kg = 1000 g. Hinter dem Komma stehen drei Stellen für die Gramm.'], [/stunde|minute|zeit|uhr/, '1 Stunde = 60 Minuten. Spring zuerst zur vollen Stunde.'],
  ],
});
})();
