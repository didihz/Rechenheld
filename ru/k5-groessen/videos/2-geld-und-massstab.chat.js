/* Fragen für den Chat zum Video 2 „Geld, Rückgeld, Maßstab“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, euro, komma, zahl, wahl, spruenge, svg, text } = VCB;
const muenzen = m => svg(m.length * 54 + 4, 58, m.map((c, i) => { const r = { 200: 25, 100: 23, 50: 24, 20: 22, 10: 20, 5: 21 }[c], x = 29 + i * 54; return `<circle cx="${x}" cy="29" r="${r}" fill="${c === 5 ? '#d08a5e' : c < 100 ? '#f5cf4e' : '#d9dde2'}" stroke="#6b5a2e" stroke-width="1.5"/>` + (c > 50 ? `<circle cx="${x}" cy="29" r="${r - 7}" fill="${c === 200 ? '#f5cf4e' : '#eef0f3'}"/>` : '') + text(x, 34, c > 50 ? c / 100 + ' €' : c + ' ct', 'style="font-size:12px"'); }).join(''), 'Münzen: ' + m.map(c => c > 50 ? c / 100 + ' Euro' : c + ' Cent').join(', '));
const legen = () => {
  const e = einer([[200], [200, 100], [200, 200], [200, 200, 100]]), c = einer([[50, 20], [50, 20, 5], [20, 10], [50, 10, 5], [20, 20]]), E = e.reduce((a, b) => a + b, 0), C = c.reduce((a, b) => a + b, 0), r = (E + C) / 100;
  return zahl({ video: [11.5, 24.3], q: '<b>Wie viel Euro liegen hier?</b> Schreibe mit Komma.', bild: muenzen(mische([...e, ...c])), r, nah: [[E / 100, 'Das sind die Euro. Und die <b>Cent</b>?'], [E + C, 'Das ist in Cent. Gesucht sind <b>Euro</b> mit Komma.'], [E / 100 + C / 10, 'Hinter dem Komma stehen <b>zwei</b> Stellen für die Cent.']],
    tipps: ['Zähle zuerst die <b>Euro</b>, dann die Cent.', `${E / 100} Euro und ${C} Cent.`], lob: `${E / 100} € und ${C} ct: <b>${euro(r)}</b>.`, loesung: `${E / 100} € und ${C} ct sind <b>${euro(r)}</b>.` });
};
const falle = () => {
  const a = zuf(2, 9), b = zuf(1, 9), r = a + b / 100;
  return zahl({ video: [25.6, 44.9], q: `Du hast ${a} Euro und ${b} Cent.<br><b>Schreibe das mit Komma.</b>`, r, nah: [[a + b / 10, `Das wären ${a} Euro und <b>${b}0</b> Cent.`], [a * 100 + b, 'Das ist in Cent. Gesucht sind <b>Euro</b>.']], tipps: ['Hinter dem Komma stehen immer <b>zwei</b> Stellen.', `${b} Cent hat nur eine Ziffer. Was kommt davor?`], lob: `Die Null gehört vor die ${b}: <b>${euro(r)}</b>.`, loesung: `<b>${euro(r)}</b>. Die Null gehört vor die ${b}.` });
};
const cent = () => {
  const n = zuf(12, 98) * 10;
  return zahl({ video: [8, 24.3], q: `Im Sparschwein sind ${n} Cent. 🐷<br><b>Wie viel Euro sind das?</b>`, r: n / 100, nah: [[n / 10, 'Ein Euro sind <b>100</b> Cent, nicht 10.'], [n * 100, 'Es werden <b>weniger</b>: Ein Euro sind viele Cent.'], [Math.floor(n / 100), 'Es bleiben noch Cent übrig. Schreib sie hinter das Komma.'], [n / 1000, 'Hinter dem Komma stehen <b>zwei</b> Stellen.']], tipps: ['100 Cent sind ein Euro. Wie oft passt das hinein?', 'Zähle von hinten zwei Stellen ab. Dort steht das Komma.'], lob: `${n} ct = <b>${euro(n / 100)}</b>.`, loesung: `${n} ct = <b>${euro(n / 100)}</b>.` });
};
const DINGE = [['Ein Buch', '📕'], ['Ein Ball', '⚽'], ['Ein Eis', '🍦'], ['Ein Brot', '🍞']];
const voll = () => {
  const e = zuf(2, 8), c = zuf(1, 9) * 10, p = e + c / 100, [d, ic] = einer(DINGE);
  return zahl({ video: [49.1, 62.4], q: `${d} kostet ${euro(p)}. ${ic}<br><b>Wie viele Cent fehlen bis ${e + 1} €?</b>`, r: 100 - c, nah: [...(c !== 50 ? [[c, 'Das sind die Cent im Preis. Wie viele <b>fehlen</b> bis 100?']] : []), [(100 - c) / 10, 'Es sind <b>Zehner</b>: Häng eine Null an.'], [(100 - c) / 100, 'Schreib es in <b>Cent</b>.']], tipps: ['Ein voller Euro sind <b>100</b> Cent.', `Von ${c} bis 100.`], lob: `${c} + ${100 - c} = 100.`, loesung: `Es fehlen <b>${100 - c} Cent</b>, denn ${c} + ${100 - c} = 100.` });
};
const rueck = () => {
  const s = einer([5, 10, 20]), e = s === 5 ? zuf(1, 3) : s === 10 ? zuf(2, 8) : zuf(11, 18), c = zuf(1, 9) * 10, p = e + c / 100, r = s - p, [d, ic] = einer(DINGE.slice(0, 2));
  return zahl({ video: [49.1, 85.2], q: `${d} kostet ${euro(p)}. Du zahlst mit ${s} €. ${ic}<br><b>Wie viel bekommst du zurück?</b>`, r, nah: [[s - e - 1, 'Und die Cent bis zum vollen Euro?'], [r + 1, 'Ein Euro zu viel. Die Cent haben schon einen Euro <b>voll</b> gemacht.'], [s - e + c / 100, 'Ein bisschen zu viel. Spring zuerst zum <b>vollen Euro</b>.'], [(100 - c) / 100, `Das ist der Sprung bis ${e + 1} €. Und weiter?`]].filter(x => Math.abs(x[0] - r) > .001),
    tipps: ['Spring zuerst zum <b>vollen Euro</b>.', 'Zwei Sprünge:' + spruenge([euro(p), `${e + 1} €`, `${s} €`], ['?', '?'])], lob: `${100 - c} ct und ${s - e - 1} €: <b>${euro(r)}</b>.`, loesung: `<b>${euro(r)}</b>:` + spruenge([euro(p), `${e + 1} €`, `${s} €`], [`${100 - c} ct`, `${s - e - 1} €`]) });
};
const reicht = () => {
  const ja = Math.random() < .5, a = zuf(11, 32) / 10, g = ja ? 5 - zuf(0, 3) / 10 : 5 + zuf(1, 4) / 10, b = +(g - a).toFixed(1);
  return wahl({ video: [0, 3.9], q: `Du hast 5 €. Ein Saft kostet ${euro(a)}, ein Brötchen ${euro(b)}. 🧃🥐<br><b>Reicht dein Geld für beides?</b>`, r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ja ? 'Nein' : 'Ja', 'Zähle genau zusammen.']], tipps: ['Rechne zuerst die <b>Euro</b>, dann die Cent.'], lob: `Zusammen sind es ${euro(g)}.`, loesung: `<b>${ja ? 'Ja' : 'Nein'}.</b> Zusammen sind es ${euro(g)}.` });
};
const heisst = () => wahl({ video: [93.9, 100.9], q: 'Auf dem Plan steht <b>1 : 100</b>.<br><b>Was heißt das?</b>', r: '1 cm im Plan ist 100 cm in echt', falsch: [['100 cm im Plan ist 1 cm in echt', 'Dann wäre der Plan <b>größer</b> als das Zimmer.'], ['Das Zimmer ist 100 cm lang', 'Der Maßstab gilt für <b>jede</b> Strecke im Plan.']], tipps: ['Was ist größer: der Plan oder das Zimmer?'], lob: '100 cm sind 1 m.', loesung: '<b>1 cm im Plan ist 100 cm in echt</b>, also 1 m.' });
const ORTE = ['Das Zimmer', 'Der Flur', 'Die Küche', 'Der Garten'];
const plan = c => svg(c * 30 + 8, 66, `<rect x="4" y="4" width="${c * 30}" height="34" fill="#d2ebde" stroke="#1d2430" stroke-width="2.5"/>` + [...Array(c + 1)].map((_, i) => `<path d="M${4 + i * 30} 44v8" stroke="#c92a2a" stroke-width="2"/>`).join('') + `<path d="M4 48H${4 + c * 30}" stroke="#c92a2a" stroke-width="2"/>` + text(4 + c * 15, 64, c + ' cm', 'style="font-size:13px"'), 'Plan', c * 40);
const echt = () => {
  const c = zuf(3, 9), o = einer(ORTE);
  return zahl({ video: [93.9, 121.9], q: `${o} im Plan, Maßstab 1 : 100.<br><b>Wie viele Meter sind es in echt?</b>`, bild: plan(c), r: c, nah: [[c * 100, 'Das sind <b>Zentimeter</b>. Wie viele Meter sind das?'], [c / 100, 'In echt ist es <b>größer</b> als im Plan.'], [c * 10, '1 cm im Plan ist 100 cm in echt. Wie viele Meter sind 100 cm?']], tipps: [`Rechne ${c} cm mal 100.`, `${c * 100} cm. Wie viele Meter?`], lob: `${c} cm · 100 = ${c * 100} cm = <b>${c} m</b>.`, loesung: `${c} cm · 100 = ${c * 100} cm = <b>${c} m</b>.` });
};
const zeichnen = () => {
  const m = zuf(2, 8), h = Math.random() < .4 ? .5 : 0, n = komma(m + h);
  return zahl({ video: [89.2, 106.5], q: `Du zeichnest einen Plan 1 : 100. Ein Regal ist in echt ${n} m lang.<br><b>Wie viele cm zeichnest du?</b>`, r: m + h, nah: [[(m + h) * 100, 'So lang ist es in echt. Der Plan ist <b>kleiner</b>.'], [(m + h) * 10, 'Zu lang. 1 m in echt ist <b>1 cm</b> im Plan.']], tipps: ['Wie lang ist <b>1 m</b> im Plan?', '1 m in echt ist 1 cm im Plan.'], lob: `${n} m werden ${n} cm.`, loesung: `Jeder Meter wird 1 cm: <b>${n} cm</b>.` });
};
VCB.chat('2-geld-und-massstab', {
  teile: [
    { t: 'Geld mit Komma', video: [5, 44.9], weiter: ['1-geld-legen.html', 'Geld legen'], fragen: [legen, falle, cent] },
    { t: 'Rückgeld', video: [46.3, 85.2], weiter: ['2-einkaufen.html', 'Einkaufen'], fragen: [voll, rueck, reicht] },
    { t: 'Der Maßstab', video: [86.6, 121.9], weiter: ['5-zimmer-zeichnen.html', 'Zimmer zeichnen'], fragen: [heisst, echt, zeichnen] },
  ],
  lexikon: [
    [/massstab|plan/, '<b>Maßstab 1 : 100</b> heißt: 1 cm im Plan sind 100 cm in echt, also 1 m.'], [/rueckgeld|zurueck/, 'Beim <b>Rückgeld</b> springst du zuerst zum vollen Euro, dann weiter.'], [/euro|cent|geld|komma/, '1 Euro sind 100 Cent. Hinter dem Komma stehen immer zwei Stellen.'],
  ],
});
})();
