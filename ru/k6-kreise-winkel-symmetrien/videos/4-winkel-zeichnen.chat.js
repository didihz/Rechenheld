/* Fragen für den Chat zum Video 4 „Winkel zeichnen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, wahl, tipp, gradmesser, winkelbild, svg, linie, punkt, text, ziel, farbe } = VCB;
const P = (a, q) => [150 + q * Math.cos(a * Math.PI / 180), 140 - q * Math.sin(a * Math.PI / 180)];
const w10 = () => { let w; do w = 10 * zuf(2, 16); while (w > 70 && w < 110); return w; };
const welcher = () => {
  const w = w10(), andere = [180 - w, 90, w < 90 ? w + (w > 45 ? -30 : 25) : w - (w > 135 ? 25 : -25)], L = mische([w, ...andere]).sort((a, b) => a - b), N = 'ABCD';
  const bild = svg(300, 164, linie(150, 140, 285, 140) + punkt(150, 140, farbe.T, 5) + text(138, 158, 'S') + L.map((a, i) => { const [x, y] = P(a, 105), [X, Y] = P(a, 124); return ziel(a, 'Punkt ' + N[i], x - 19, y - 19, 38, 38, punkt(x, y, farbe.B, 6)) + text(X, Y + 5, N[i]); }).join(''), 'Schenkel mit vier Punkten', 400);
  return tipp({ video: [0, 16.9], q: `Du willst <b>${w}°</b> zeichnen.<br><b>Durch welchen Punkt geht der zweite Schenkel?</b> Tippe ihn an.`, bild, r: w, nah: a => +a === 180 - w ? `Dieser Winkel wäre ${+a < 90 ? 'spitz' : 'stumpf'}. Ist ${w}° spitz oder stumpf?` : +a === 90 ? 'Das wäre ein <b>rechter</b> Winkel: 90°.' : 'Nah dran. Vergleiche mit 90° (gerade nach oben).', tipps: [`${w}° ist ${w < 90 ? 'kleiner' : 'größer'} als 90°. Wo ist 90°?`, `90° geht gerade nach <b>oben</b>. Der Punkt liegt also ${w < 90 ? 'rechts' : 'links'} davon.`], lob: `${w}° ist ${w < 90 ? 'spitz' : 'stumpf'}.`, loesung: `So liegt der zweite Schenkel:` + gradmesser(w) });
};
const SCHRITTE = ['Schenkel zeichnen, S markieren', 'Null auf S, Kante anlegen', 'Punkt bei der Gradzahl setzen', 'S und Punkt verbinden'];
const reihenfolge = () => {
  const k = zuf(1, 3);
  return wahl({ video: [16.9, 80.1], q: `Fertig ist: <b>${SCHRITTE[k - 1]}</b>.<br><b>Was kommt als Nächstes?</b>`, r: SCHRITTE[k], falsch: SCHRITTE.map((s, i) => [s, i < k ? 'Das hast du schon gemacht.' : `Dafür fehlt dir noch ein Schritt.`]).filter((_, i) => i !== k && i !== k - 1), tipps: ['Zeichne im Heft mit. Was brauchst du jetzt?'], lob: `Das ist Schritt ${k + 1} von 4.`, loesung: `<b>${SCHRITTE[k]}.</b> Das ist Schritt ${k + 1} von 4.` });
};
const lage = () => {
  const w = einer([20, 35, 50, 65, 75, 105, 120, 135, 150, 165]);
  return wahl({ video: [46.8, 68.5], q: `Der erste Schenkel geht von S nach <b>rechts</b>. Du zeichnest <b>${w}°</b>.<br><b>Wo liegt der neue Punkt?</b>`, r: w < 90 ? 'Rechts von S' : 'Links von S', fest: ['Links von S', 'Genau über S', 'Rechts von S'], falsch: [[w < 90 ? 'Links von S' : 'Rechts von S', `Dann wäre der Winkel ${w < 90 ? 'größer' : 'kleiner'} als 90°.`], ['Genau über S', 'Dann wären es genau 90°.']], tipps: ['Genau über S sind es 90°. Ist dein Winkel kleiner oder größer?'], lob: `${w}° ist ${w < 90 ? 'kleiner' : 'größer'} als 90°.`, loesung: `<b>${w < 90 ? 'Rechts' : 'Links'} von S</b>:` + gradmesser(w) });
};
const skala = () => {
  const w = w10(), name = einer(['Tom', 'Mia', 'Can', 'Lea']);
  return wahl({ video: [46.8, 80.1], q: `${name} wollte <b>${w}°</b> zeichnen. <b>Was ist passiert?</b>`, bild: winkelbild(180 - w), r: 'Die falsche Skala benutzt', falsch: [['Alles richtig', `${w}° ist ${w < 90 ? 'spitz' : 'stumpf'}. Und der Winkel im Bild?`], ['Die Schenkel sind zu kurz', 'Die Länge der Schenkel ist egal.']], tipps: [`Ist ${w}° spitz oder stumpf? Vergleiche mit dem Bild.`], lob: `Der gezeichnete Winkel hat ${180 - w}°. Beginne am Schenkel immer bei <b>0</b>.`, loesung: `<b>Die falsche Skala.</b> Der Winkel hat ${180 - w}° statt ${w}°. Beginne am Schenkel immer bei 0.` });
};
const heft = () => {
  const w = 5 * zuf(5, 32), r = w === 90 ? 85 : w;
  return wahl({ video: [80.1, 92.5], q: `Zeichne jetzt im Heft einen Winkel mit <b>${r}°</b>. ✏️📐<br><b>Prüfe ihn: Welche Art muss es sein?</b>`, r: r < 90 ? 'spitz' : 'stumpf', fest: ['spitz', 'recht', 'stumpf'], falsch: [[r < 90 ? 'stumpf' : 'spitz', r < 90 ? 'Stumpf heißt: größer als 90°.' : 'Spitz heißt: kleiner als 90°.'], ['recht', 'Recht heißt: genau 90°.']], tipps: ['Vergleiche mit 90°, der Blattecke.'], lob: 'Vergleiche deine Zeichnung:' + winkelbild(r), loesung: `<b>${r < 90 ? 'spitz' : 'stumpf'}</b>. So sieht er aus:` + winkelbild(r) });
};
VCB.chat('4-winkel-zeichnen', {
  teile: [
    { t: 'Den Punkt finden', video: [0, 46.8], weiter: ['8-winkel-zeichnen.html', 'Winkel zeichnen'], fragen: [welcher, reihenfolge] },
    { t: 'Zeichnen und prüfen', video: [46.8, 80.1], weiter: ['8-winkel-zeichnen.html', 'Winkel zeichnen'], fragen: [lage, skala, heft] },
  ],
  lexikon: [[/geodreieck|anleg|kante/, 'Die <b>Null</b> liegt auf S, die lange Kante auf dem Schenkel.'], [/skala/, 'Beginne am Schenkel immer bei <b>0</b> und zähle hoch.'], [/scheitel|\bs\b/, 'S ist der <b>Scheitelpunkt</b>. Dort treffen sich die Schenkel.'], [/schenkel/, 'Die beiden Linien am Winkel heißen <b>Schenkel</b>.'], [/spitz/, '<b>Spitz</b>: kleiner als 90°.'], [/stumpf/, '<b>Stumpf</b>: zwischen 90° und 180°.'], [/zeichne|schritt/, '1. Schenkel und S. 2. Null auf S. 3. Punkt bei der Gradzahl. 4. Verbinden.']],
});
})();
