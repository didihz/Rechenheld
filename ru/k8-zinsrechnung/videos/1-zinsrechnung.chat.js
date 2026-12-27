/* Fragen für den Chat zum Video „Zinsrechnung“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, fmt, zahl, wahl } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const K = () => zuf(2, 12) * 100;
const woerter = () => {
  const k = K(), p = einer([2, 3, 4]), z = k * p / 100, [w, r] = einer([[`${fmt(k)} €`, 'Kapital'], [`${p} %`, 'Zinssatz'], [`${z} €`, 'Zinsen']]), M = { Kapital: 'Das <b>Kapital</b> ist das Geld, das auf dem Konto liegt.', Zinssatz: 'Der <b>Zinssatz</b> steht in Prozent.', Zinsen: 'Die <b>Zinsen</b> kommen am Ende dazu.' };
  return wahl({ video: [0, 20.8], q: `🏦 ${fmt(k)} € liegen ein Jahr auf der Bank. Es gibt ${p} %. Das sind ${z} € dazu.<br><b>Wie heißen die ${w}?</b>`, r, fest: ['Kapital', 'Zinssatz', 'Zinsen'], falsch: Object.keys(M).filter(x => x !== r).map(x => [x, M[x]]), tipps: ['Was hast du am Anfang? Was kommt dazu?'], lob: M[r], loesung: M[r] });
};
const ganzes = () => wahl({ video: [0, 20.8], q: 'Zinsen sind wie Prozente.<br><b>Was ist hier das Ganze, also 100 %?</b>', r: 'Das Kapital', falsch: [['Die Zinsen', 'Die Zinsen sind nur ein kleiner <b>Teil</b>.'], ['Der Zinssatz', 'Der Zinssatz sagt, <b>wie viel Prozent</b> du bekommst.']], tipps: ['Wovon rechnest du die Prozente aus?'], lob: 'Die Zinsen sind ein Teil davon.', loesung: '<b>Das Kapital</b> sind 100 %.' });
const eins = () => {
  const k = zuf(2, 19) * 50, r = k / 100;
  return zahl({ video: [20.8, 43.7], q: `Das Kapital ist <b>${fmt(k)} €</b>.<br><b>Wie viel Euro sind 1 %?</b>`, r, nah: nicht(r, [[k / 10, 'Das sind <b>10 %</b>.'], [1, '1 % ist nicht 1 €. Teile das Kapital durch 100.']]), tipps: ['Teile das Ganze in 100 gleiche Teile.', `${k} : 100`], lob: 'Jetzt kannst du jeden Zinssatz ausrechnen.', loesung: `${fmt(k)} : 100 = <b>${komma(r)}</b>. Das sind ${r % 1 ? komma(r, 2) : r} €.` });
};
const jahr = () => {
  const k = K(); let p; do p = einer([2, 3, 4, 5]); while (p === k / 100); const r = k * p / 100;
  return zahl({ video: [20.8, 43.7], q: `<b>${fmt(k)} €</b> zu <b>${p} %</b>.<br><b>Wie viel Euro Zinsen gibt es im Jahr?</b>`, r, nah: nicht(r, [[k / 100, `Das ist <b>1 %</b>. Du brauchst ${p} %.`], [k + r, 'So viel ist dann auf dem Konto. Gesucht sind nur die <b>Zinsen</b>.'], [p, `${p} % sind nicht ${p} €.`], [k * p / 10, 'Teile das Kapital durch <b>100</b>.']]), tipps: ['Rechne zuerst 1 % aus.', `1 % sind ${k / 100} €. Nimm das mal ${p}.`], lob: `${k / 100} · ${p} = ${r}.`, loesung: `1 % sind ${k / 100} €. ${k / 100} · ${p} = <b>${r} €</b>.` });
};
const konto = () => {
  const k = K(), p = einer([2, 3, 4]), z = k * p / 100;
  return zahl({ video: [20.8, 43.7], q: `Du bringst ${fmt(k)} € zur Bank. Es gibt ${p} % Zinsen im Jahr.<br><b>Wie viel Euro hast du nach einem Jahr?</b>`, r: k + z, nah: nicht(k + z, [[z, 'Das sind nur die Zinsen. Dein Geld ist auch noch da.'], [k + p, `${p} % sind nicht ${p} €. Rechne erst 1 % aus.`]]), tipps: ['Rechne zuerst die Zinsen aus.', `${fmt(k)} € und ${z} € Zinsen`], lob: `${fmt(k)} + ${z} = ${fmt(k + z)}.`, loesung: `Zinsen: ${z} €. Zusammen <b>${fmt(k + z)} €</b>.` });
};
const monate = () => {
  const j = zuf(1, 6) * 12, n = einer([2, 3, 4, 5, 6, 8, 9]), r = j / 12 * n;
  return zahl({ video: [43.7, 72], q: `📅 In einem Jahr gibt es ${j} € Zinsen.<br><b>Wie viel Euro gibt es für ${n} Monate?</b>`, r, nah: nicht(r, [[j / 12, 'Das ist <b>ein</b> Monat.'], [j * n, 'Das wären Zinsen für ' + n + ' <b>Jahre</b>.'], [j / n, 'Teile zuerst durch 12. Ein Jahr hat <b>12</b> Monate.']]), tipps: ['Wie viel ist es für einen Monat?', `${j} : 12 = ${j / 12}. Dann mal ${n}.`], lob: `${j} : 12 · ${n} = ${r}.`, loesung: `Ein Monat: ${j / 12} €. ${n} Monate: <b>${r} €</b>.` });
};
const teilJahr = () => {
  const [n, t, x] = einer([[6, 'die Hälfte', 2], [3, 'ein Viertel', 4], [4, 'ein Drittel', 3]]), alle = ['die Hälfte', 'ein Drittel', 'ein Viertel'];
  return wahl({ video: [43.7, 72], q: `<b>Welcher Teil vom Jahr sind ${n} Monate?</b>`, r: t, fest: alle, falsch: alle.filter(a => a !== t).map(a => [a, `Wie oft passt ${n} in 12?`]), tipps: [`Wie oft passen ${n} Monate in ein Jahr?`], lob: `${n} passt ${x}-mal in 12.`, loesung: `${n} passt ${x}-mal in 12. Das ist <b>${t}</b>.` });
};
const tage = () => {
  const [t, x] = einer([[180, 2], [90, 4], [120, 3], [60, 6], [30, 12]]), j = 12 * zuf(2, 8), r = j / x;
  return zahl({ video: [43.7, 72], q: `Die Bank rechnet mit <b>360 Tagen</b> im Jahr. Im Jahr gibt es ${j} € Zinsen.<br><b>Wie viel Euro gibt es für ${t} Tage?</b>`, r, nah: nicht(r, [[j, 'So viel gibt es für das <b>ganze</b> Jahr.'], [j / 12, 'So viel gibt es für <b>einen</b> Monat, also 30 Tage.']]), tipps: [`Wie oft passt ${t} in 360?`, `${t} Tage passen ${x}-mal in das Jahr. Also ${j} : ${x}.`], lob: `${j} : ${x} = ${r}.`, loesung: `${t} passt ${x}-mal in 360. ${j} : ${x} = <b>${r} €</b>.` });
};
VCB.chat('1-zinsrechnung', {
  teile: [
    { t: 'Drei Wörter', video: [0, 20.8], weiter: ['1-zinsrechnung-ueben.html', 'Zinsrechnung üben'], fragen: [woerter, ganzes] },
    { t: 'Zinsen für ein Jahr', video: [20.8, 43.7], weiter: ['1-zinsrechnung-ueben.html', 'Zinsrechnung üben'], fragen: [eins, jahr, konto] },
    { t: 'Nur ein paar Monate', video: [43.7, 72], weiter: ['1-zinsrechnung-ueben.html', 'Zinsrechnung üben'], fragen: [teilJahr, monate, tage] },
  ],
  lexikon: [[/kapital/, 'Das <b>Kapital</b> ist das Geld auf dem Konto. Es ist 100 %.'], [/zinssatz/, 'Der <b>Zinssatz</b> sagt, wie viel Prozent du im Jahr bekommst.'], [/monat|tag/, 'Monate: durch 12, mal die Anzahl. Bei <b>Tagen</b> rechnet die Bank mit 360 im Jahr.'], [/zins/, '<b>Zinsen</b>: erst 1 % ausrechnen, dann mal den Zinssatz.']],
});
})();
