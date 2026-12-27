/* Fragen für den Chat zum Video 6 „Dividieren“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, zahl, wahl, rechnung } = VCB;
const f = v => +v.toFixed(4);
// Aufgaben, die mit einer oder zwei Stellen aufgehen; n ist nicht teilbar
const A = [[5, 2], [7, 2], [9, 2], [6, 4], [10, 4], [14, 4], [6, 5], [8, 5], [12, 5], [9, 6], [15, 6], [12, 8], [13, 2], [17, 5]], Z = [[5, 4], [7, 4], [9, 4], [11, 4], [13, 4], [15, 4], [17, 4]];
const geld = () => {
  const [n, k] = einer(A.filter(a => a[0] < 15)), g = Math.floor(n / k), R = n - g * k;
  return zahl({ video: [0, 37.3], q: `💶 ${k} Kinder teilen sich ${n} €. Jedes bekommt zuerst ${g} €. Es bleiben ${R} €.<br><b>In wie viele 10-Cent-Stücke tauschst du den Rest?</b>`, r: R * 10, nah: [[R * 100, 'So viele <b>1-Cent</b>-Stücke wären es.'], [10, `So viele sind es für <b>1 €</b>.`], [R * 10 / k, 'So viele bekommt dann jedes Kind.']].filter(x => x[0] !== R * 10), tipps: ['Wie viele 10-Cent-Stücke sind 1 €?', `${R} · 10`], lob: `Jetzt kannst du ${R * 10} : ${k} teilen. Jedes Kind bekommt ${komma(n / k, 2)} €.`, loesung: `1 € sind 10 Stücke. ${R} € sind <b>${R * 10}</b> Stücke.` });
};
const rest = () => {
  const [n, k] = einer(A), g = Math.floor(n / k), R = n - g * k;
  return wahl({ video: [15.9, 75.4], q: `${n} : ${k} = ${g} Rest ${R}<br><b>Du willst den Rest auch verteilen. Was machst du?</b>`, r: 'Komma setzen, 0 anhängen, weiter teilen', falsch: [[`${g},${R} schreiben`, `Der Rest ist noch nicht <b>geteilt</b>. ${R} von ${k} ist etwas anderes als ${R} Zehntel.`], ['Den Rest weglassen', 'Dann bekommt niemand den Rest. Das ist nicht genau.']], tipps: ['Tausche den Rest in <b>Zehntel</b>. Wie beim Geld.'], lob: `${R * 10} Zehntel : ${k} geht: ${n} : ${k} = ${komma(n / k)}.`, loesung: `<b>Komma setzen, 0 anhängen, weiter teilen.</b> ${n} : ${k} = ${komma(n / k)}.` });
};
const eineStelle = () => {
  const [n, k] = einer(A), g = Math.floor(n / k), R = n - g * k, r = f(n / k);
  return zahl({ video: [37.3, 75.4], q: `<b>${n} : ${k} = ?</b> Rechne ohne Rest, mit Komma.`, r, nah: [[g, `Es bleibt noch Rest ${R}. Verteile ihn weiter.`], [f(g + R / 10), `Der Rest ${R} kommt nicht einfach hinter das Komma. Teile <b>${R * 10} Zehntel</b> durch ${k}.`], [r * 10, 'Fast! Wo steht das <b>Komma</b>?']], tipps: [`Erst die Ganzen: ${n} : ${k} = ${g} Rest ${R}.`, `Komma setzen. Dann ${R}0 : ${k}.`], lob: `${R}0 : ${k} = ${R * 10 / k}. Also ${komma(r)}.`, loesung: `Erst ${g} Rest ${R}. Dann ${R}0 : ${k} = ${R * 10 / k}: <b>${komma(r)}</b>.` });
};
const zweiStellen = () => {
  const [n, k] = einer(Z), g = Math.floor(n / k), R = n - g * k, d = Math.floor(R * 10 / k), Q = R * 10 - d * k, r = f(n / k);
  return zahl({ video: [37.3, 107.3], q: `Rechne im Heft, bis kein Rest bleibt: <b>${n} : ${k} = ?</b> ✏️`, r, nah: [[f(g + d / 10), `Es bleibt noch Rest ${Q}. Hänge <b>noch eine 0</b> an.`], [g, `Es bleibt Rest ${R}. Setze ein Komma und teile weiter.`], [f(g + R / 10), `Der Rest ist noch nicht geteilt. Rechne ${R}0 : ${k}.`]], tipps: [`${n} : ${k} = ${g} Rest ${R}. Komma! Dann ${R}0 : ${k}.`, `${R}0 : ${k} = ${d} Rest ${Q}. Dann ${Q}0 : ${k}.`], lob: `Probe: ${komma(r)} · ${k} = ${n}.`, loesung: `${g} Ganze, ${d} Zehntel, ${Q * 10 / k} Hundertstel: <b>${komma(r)}</b>.` });
};
const K = () => { let k, e, h; do { k = zuf(3, 6); e = zuf(1, 3); h = zuf(2, 9); } while ((e * 10 + h) * k % 10 === 0 || (e * 10 + h) * k > 99 || h * k < 10); const r = e * 10 + h; return [r * k / 10, k, r / 10]; };
const wann = () => {
  const [n, k, r] = K(), g = Math.floor(n), s = komma(n);
  return wahl({ video: [75.4, 96.4], q: `${s} : ${k}<br><b>Wann setzt du das Komma im Ergebnis?</b>`, r: 'Wenn ich über das Komma gehe', falsch: [['Ganz am Schluss, egal wo', 'Dann musst du raten. Das Komma hat einen festen Platz.'], ['Gar nicht', `${s} ist weniger als ${g + 1}. Geteilt durch ${k} kann keine große Zahl herauskommen.`]], tipps: [`Erst teilst du die ${g} Ganzen. Und dann?`], lob: `Erst ${g} : ${k}, dann Komma, dann weiter: ${komma(r)}.`, loesung: `<b>Wenn du über das Komma gehst.</b> Erst ${g} : ${k}, dann Komma setzen.` });
};
const mitKomma = () => {
  const [n, k, r] = K(), g = Math.floor(n), e = Math.floor(g / k), R = g - e * k, z = Math.round(n * 10) % 10;
  return zahl({ video: [75.4, 107.3], q: `🎀 Ein Band ist ${komma(n)} m lang. Du schneidest ${k} gleiche Stücke.<br><b>Wie viele Meter hat ein Stück?</b>`, r: f(r), nah: [[f(r * 10), 'Ein Stück kann nicht länger sein als das ganze Band. Setze das <b>Komma</b>.'], [e, `Es bleiben noch ${R} Ganze und ${z} Zehntel.`], [f(n - k), 'Du schneidest gleiche Stücke. Rechne <b>geteilt</b>.']], tipps: [`Erst die Ganzen: ${g} : ${k} = ${e} Rest ${R}.`, `Komma setzen. Dann ${R}${z} : ${k}.`.replace(/Dann 0/, 'Dann ')], lob: `Probe: ${komma(r)} · ${k} = ${komma(n)}.`, loesung: `${komma(n)} : ${k} = <b>${komma(r)}</b>.` });
};
VCB.chat('6-dividieren', {
  teile: [
    { t: 'Den Rest tauschen', video: [0, 75.4], weiter: ['9-gerecht-teilen.html', 'Gerecht teilen'], fragen: [geld, rest, eineStelle, zweiStellen] },
    { t: 'Vorne steht schon ein Komma', video: [75.4, 107.3], weiter: ['9-gerecht-teilen.html', 'Gerecht teilen'], fragen: [wann, mitKomma] },
  ],
  lexikon: [[/rest/, 'Tausche den <b>Rest</b> in Zehntel: Setze ein Komma und hänge eine 0 an. Dann teile weiter.'], [/probe/, 'Bei der <b>Probe</b> rechnest du Ergebnis mal Teiler.'], [/zehntel|hundertstel/, '1 Ganzes = 10 <b>Zehntel</b>. 1 Zehntel = 10 <b>Hundertstel</b>.'], [/komma|geteilt|dividier|teil/, 'Teile erst die Ganzen. Gehst du über das Komma, setzt du es auch im Ergebnis.']],
});
})();
