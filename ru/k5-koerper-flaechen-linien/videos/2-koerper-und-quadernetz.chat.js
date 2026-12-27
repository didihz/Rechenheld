/* Fragen für den Chat zum Video 2 „Körper, Kantenmodell, Quadernetz“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, quader, netz, auswahl, einzeln, svg, vieleck, text, ziel, farbe } = VCB;
const K = Object.keys(VCB.KOERPER);
const RAETSEL = { 'Kegel': 'Ich habe eine Spitze. Unten bin ich rund.', 'Pyramide': 'Ich habe eine Spitze. Unten habe ich Ecken.', 'Zylinder': 'Oben und unten habe ich einen Kreis.', 'Kugel': 'Ich habe keine Ecke und keine Kante.', 'Würfel': 'Ich habe sechs gleich große Quadrate.', 'Quader': 'Ich sehe aus wie ein Schuhkarton.' };
const raetsel = () => {
  const r = einer(K), n = mische(K);
  return tipp({ video: [9.5, 30.3], q: `Rätsel: „${RAETSEL[r]}“<br><b>Wer bin ich?</b> Tippe mich an.`, bild: auswahl(n), r,
    nah: w => `Das ist <b>${w}</b>. Lies das Rätsel noch einmal genau.`, tipps: [/Spitze/.test(RAETSEL[r]) ? 'Zwei Körper haben eine Spitze. Schau auf den <b>Boden</b>.' : /Kreis|keine/.test(RAETSEL[r]) ? 'Such einen Körper, der <b>rollen</b> kann.' : 'Such einen Körper mit <b>sechs Flächen</b>.'],
    lob: `Das ist: <b>${r}</b>.`, loesung: `Es ist: <b>${r}</b>. Er ist jetzt grün.`.replace('Er ist', r === 'Kugel' || r === 'Pyramide' ? 'Sie ist' : 'Er ist') });
};
const alltag = () => {
  const [ding, r, f, g] = einer([['Eine Dose 🥫', 'Zylinder', 'Kegel', 'Quader'], ['Eine Eistüte 🍦', 'Kegel', 'Pyramide', 'Zylinder'], ['Ein Ball ⚽', 'Kugel', 'Zylinder', 'Kegel'], ['Ein Paket 📦', 'Quader', 'Pyramide', 'Zylinder'], ['Eine Kerze 🕯️', 'Zylinder', 'Kegel', 'Quader']]);
  return wahl({ video: [9.5, 15.5], q: `${ding}: <b>Welche Form ist das?</b>`, r, falsch: [f, g].map(x => [x, 'So sieht das aus:' + einzeln(x)]), tipps: ['Hat das Ding eine <b>Spitze</b>? Kann es <b>rollen</b>?'], lob: 'So sieht die Form aus:' + einzeln(r), loesung: `Das ist: <b>${r}</b>.` + einzeln(r) });
};
const staebe = () => {
  const k = einer([3, 4, 6, 7, 8, 10]);
  return zahl({ video: [35.1, 61.1], q: `Du baust einen Würfel aus Stäben und Knete. Jeder Stab ist ${k} cm lang.<br><b>Wie viele cm sind alle Stäbe zusammen?</b>`, bild: quader(76, 76, 46), r: 12 * k,
    nah: [[8 * k, 'Du hast mit 8 gerechnet. Das sind die Ecken. Stäbe sind <b>Kanten</b>.'], [6 * k, 'Du hast mit 6 gerechnet. Das sind die Flächen. Stäbe sind <b>Kanten</b>.'], [4 * k, 'Das ist nur ein Quadrat. Der Würfel hat mehr Stäbe.'], [9 * k, 'Du hast 9 Stäbe gezählt. Hinten sind noch welche.'], [12, '12 Stäbe stimmt. Wie lang sind sie <b>zusammen</b>?'], [k, 'Das ist ein Stab. Wie viele brauchst du?']],
    tipps: ['Wie viele <b>Kanten</b> hat ein Würfel?', `12 Kanten, jede ${k} cm.`], lob: `12 · ${k} cm = <b>${12 * k} cm</b>.`, loesung: `12 Stäbe: 12 · ${k} cm = <b>${12 * k} cm</b>.` });
};
const knete = () => zahl({ video: [35.1, 44], q: '<b>Wie viele Kugeln aus Knete brauchst du für einen Quader?</b>', bild: quader(110, 66, 46), r: 8, nah: [[12, 'So viele <b>Stäbe</b> brauchst du. Und Kugeln?'], [6, 'So viele Flächen hat er. Wo sitzen die <b>Kugeln</b>?'], [7, 'Eine ist hinten versteckt.'], [4, 'Das reicht für eine Seite. Und gegenüber?']],
  tipps: ['Die Kugeln halten die Stäbe zusammen. Wo sitzen sie?', 'Zähle mit:' + quader(110, 66, 46, { alle: 'Ecken' })], lob: 'Eine Kugel für jede Ecke.', loesung: 'Es sind <b>8</b>, eine für jede Ecke:' + quader(110, 66, 46, { alle: 'Ecken' }) });
const quaderStaebe = () => {
  const [c, b, a] = mische([2, 3, 4, 5, 6, 7]).slice(0, 3).sort((x, y) => x - y), s = a + b + c, m = [110, 66, 46], n = [a + ' cm', b + ' cm', c + ' cm'];
  return zahl({ video: [62.4, 66.5], q: '<b>Wie viele cm Stab brauchst du für das ganze Kantenmodell?</b>', bild: quader(...m, { namen: n }), r: 4 * s,
    nah: [[s, 'Das sind drei Stäbe. Wie oft gibt es <b>jede</b> Länge?'], [2 * s, 'Jede Länge gibt es öfter als zweimal.'], [a * b * c, 'Hier geht es um die Länge der Stäbe. Rechne <b>plus</b>.']],
    tipps: ['Drei verschiedene Längen. Wie oft kommt jede vor?', 'Gleiche Farbe heißt gleiche Länge:' + quader(...m, { alle: 'Kanten', namen: n }), `Rechne zuerst ${a} + ${b} + ${c}. Dann mal 4.`], lob: `4 · (${a} + ${b} + ${c}) = <b>${4 * s} cm</b>.`, loesung: `Jede Länge viermal: 4 · ${s} cm = <b>${4 * s} cm</b>.` });
};
const FORM = { quadrat: d => vieleck([[45, 45 - d], [45 + d, 45], [45, 45 + d], [45 - d, 45]]), rechteck: () => vieleck([[8, 28], [82, 28], [82, 64], [8, 64]]), schief: () => vieleck([[28, 26], [86, 26], [64, 66], [6, 66]]) };
const keinRechteck = () => {
  const z = mische([['Quadrat', FORM.quadrat(36)], ['Rechteck', FORM.rechteck()], ['schief', FORM.schief()]]);
  return tipp({ video: [71.6, 97.7], q: '<b>Welche Figur ist kein Rechteck?</b> Tippe sie an.', bild: VCB.abc(z), r: 'schief', nah: [['Quadrat', 'Dreh sie in Gedanken gerade. Hat sie vier <b>rechte Winkel</b>?'], ['Rechteck', 'Prüfe die Ecken. Sind sie rechte Winkel?']],
    tipps: ['Prüfe jede Ecke mit einem Blatt Papier.', 'Ein Rechteck braucht <b>vier rechte Winkel</b>. Mehr nicht.'], lob: 'Ihre Ecken sind keine rechten Winkel.', loesung: `Bild <b>${'ABC'[z.findIndex(x => x[0] === 'schief')]}</b>. Die Ecken sind keine rechten Winkel.` });
};
const besonders = () => wahl({ video: [76.6, 86.3], q: `${einer(['Ben', 'Mia', 'Can', 'Lea'])} sagt: „Ein Quadrat ist kein Rechteck.“<br><b>Was antwortest du?</b>`, bild: einzeln('Quadrat'), r: 'Doch, es hat vier rechte Winkel',
  falsch: [['Stimmt, es heißt ja anders', 'Ein Dackel heißt auch anders und ist trotzdem ein Hund. 🐶'], ['Stimmt, alle Seiten sind gleich lang', 'Das darf auch bei einem Rechteck so sein. Schau auf die <b>Winkel</b>.']], tipps: ['Was braucht ein <b>Rechteck</b>?', 'Prüfe die vier <b>Ecken</b> vom Quadrat.'],
  lob: 'Ein Quadrat ist ein besonderes Rechteck.', loesung: '<b>Doch!</b> Es hat vier rechte Winkel. Ein Quadrat ist ein besonderes Rechteck.' });
const L = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], M = { breiten: [36, 72, 36, 72], hoehen: [36, 54, 36] }, PAAR = [2, 3, 0, 1, 5, 4];
const partner = () => {
  const z = mische([1, 2, 3, 4, 5, 6]), k = zuf(0, 5), p = PAAR[k];
  return tipp({ video: [106.3, 124.1], q: `Eine Schachtel ist aufgeklappt. <b>Welche Fläche liegt der ${z[k]} gegenüber?</b>`, bild: netz(L.map((c, i) => [...c, z[i], i === k ? farbe.O : null]), { tippen: true, ...M }), r: z[p],
    nah: () => 'Partner sind <b>gleich groß</b> und liegen nicht direkt nebeneinander.', tipps: ['Der Partner ist genau <b>gleich groß</b>.', k < 4 ? 'Überspringe in der Reihe <b>eine</b> Fläche.' : 'Eine klappt nach oben, eine nach unten.'], lob: 'Partner sind gleich groß und liegen gegenüber.', loesung: `Es ist die <b>${z[p]}</b>. Sie ist gleich groß.` });
};
const bemalen = () => {
  const [c, b, a] = mische([2, 3, 4, 5, 6, 7, 8]).slice(0, 3).sort((x, y) => x - y), m = [110, 66, 46];
  return wahl({ video: [99, 115.5], q: '<b>Welche Fläche kommt bei dieser Schachtel zweimal vor?</b>', bild: quader(...m, { namen: [a + ' cm', b + ' cm', c + ' cm'] }), r: `${a} cm mal ${b} cm`, falsch: [[`${a} cm mal ${a} cm`, 'Dann wäre die Vorderseite ein Quadrat.'], [`${c} cm mal ${c} cm`, 'Dann wäre die Seite ein Quadrat.']],
    tipps: ['Schau auf die <b>Vorderseite</b>. Was liegt hinten?'], lob: 'Vorne und hinten sind gleich groß. So gibt es drei Paare.', loesung: `<b>${a} cm mal ${b} cm</b>: vorne und hinten.` });
};
VCB.chat('2-koerper-und-quadernetz', {
  teile: [
    { t: 'Körper erkennen', video: [6.2, 30.3], weiter: ['2-wer-bin-ich.html', 'Wer bin ich?'], fragen: [raetsel, alltag] },
    { t: 'Das Kantenmodell', video: [31.7, 66.5], weiter: ['4-kantenmodell.html', 'Kantenmodell'], fragen: [knete, staebe, quaderStaebe] },
    { t: 'Rechteck und Quadrat', video: [68.2, 97.7], weiter: ['6-rechteck-quadrat.html', 'Rechteck und Quadrat'], fragen: [keinRechteck, besonders] },
    { t: 'Das Quadernetz', video: [99, 124.1], weiter: ['9-quadernetz.html', 'Quadernetz'], fragen: [partner, bemalen] },
  ],
  lexikon: [
    [/kantenmodell/, 'Beim <b>Kantenmodell</b> sind Stäbe die Kanten und Kugeln die Ecken.'],
    [/netz/, 'Ein <b>Netz</b> ist ein aufgeklappter Körper.'],
    [/kegel/, 'Ein <b>Kegel</b> hat eine Spitze und unten einen Kreis.' + einzeln('Kegel')], [/pyramide/, 'Eine <b>Pyramide</b> hat eine Spitze und unten Ecken.' + einzeln('Pyramide')], [/zylinder/, 'Ein <b>Zylinder</b> hat oben und unten einen Kreis.' + einzeln('Zylinder')], [/kugel/, 'Eine <b>Kugel</b> ist rund wie ein Ball.'],
    [/quadrat/, 'Ein <b>Quadrat</b> hat vier rechte Winkel und vier gleich lange Seiten.'], [/rechteck/, 'Ein <b>Rechteck</b> hat vier rechte Winkel.'],
    [/quader|wuerfel/, 'Ein <b>Quader</b> sieht aus wie eine Schachtel. Beim <b>Würfel</b> sind alle Flächen gleich große Quadrate.'],
    [/kante/, 'An einer <b>Kante</b> stoßen zwei Flächen zusammen.'], [/ecke/, 'In einer <b>Ecke</b> treffen sich Kanten.'],
  ],
});
})();
