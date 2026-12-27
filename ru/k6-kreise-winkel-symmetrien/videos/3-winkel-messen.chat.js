/* Fragen für den Chat zum Video 3 „Winkel messen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, gradmesser, winkelbild } = VCB;
const w10 = () => { let w; do w = 10 * zuf(2, 16); while (w === 90 || w === 80 || w === 100); return w; }, spitz = w => w < 90 ? 'spitz, also unter 90°' : 'stumpf, also über 90°';
const wer = () => {
  const w = w10();
  return wahl({ video: [0, 28.9], q: `Lea sagt ${Math.min(w, 180 - w)}°, Can sagt ${Math.max(w, 180 - w)}°.<br><b>Wer hat recht?</b> Schätze zuerst!`, bild: winkelbild(w), r: w < 90 ? 'Lea' : 'Can', fest: ['Lea', 'Can'], falsch: [[w < 90 ? 'Can' : 'Lea', 'Vergleiche mit einer <b>Blattecke</b>. Ist der Winkel kleiner oder größer?']], tipps: ['Eine Blattecke hat 90°.'], lob: `Der Winkel ist ${spitz(w)}.`, loesung: `<b>${w < 90 ? 'Lea' : 'Can'}</b>. Der Winkel ist ${spitz(w)}.` });
};
const lesen = () => {
  const w = w10();
  return zahl({ video: [28.9, 53.9], q: '<b>Wie groß ist der Winkel?</b> Beginne bei der 0 am schwarzen Schenkel.', bild: gradmesser(w), r: w, nah: [[180 - w, 'Das ist die <b>falsche Skala</b>. Wo steht die 0 am schwarzen Schenkel?'], [w + 10, 'Fast! Zähle die langen Striche noch einmal.'], [w - 10, 'Fast! Zähle die langen Striche noch einmal.']], tipps: [`Schätze: Der Winkel ist ${spitz(w)}.`, 'Starte rechts bei der <b>0</b>. Nimm die blauen Zahlen. Ein langer Strich ist 10°.'], lob: `${w}°. Das passt zum Schätzen: ${w < 90 ? 'spitz' : 'stumpf'}.`, loesung: `Bei 0 starten, blaue Skala: <b>${w}°</b>.` });
};
const anlegen = () => wahl({ video: [28.9, 53.9], q: '📐 Du legst das Geodreieck an.<br><b>Was kommt auf den Scheitelpunkt?</b>', r: 'Die Null in der Mitte der langen Kante', falsch: [['Die Spitze vom Geodreieck', 'Von dort aus kannst du keine Grad ablesen.'], ['Die Zahl 90', 'Die 90 zeigt nach <b>oben</b>. Was ist unten in der Mitte?']], tipps: ['Nimm dein Geodreieck und suche die Null.'], lob: 'Und die lange Kante liegt auf einem Schenkel.', loesung: '<b>Die Null in der Mitte der langen Kante.</b> Die Kante liegt auf einem Schenkel.' });
const gross = () => {
  const i = 5 * zuf(8, 32), r = 360 - i;
  return zahl({ video: [53.9, 76.9], q: `Der Winkel ist größer als 180°. Du hast den Rest gemessen: <b>${i}°</b>.<br><b>Wie groß ist der blaue Winkel?</b>`, bild: winkelbild(r), r, nah: [[180 - i, 'Einmal ganz herum sind <b>360°</b>.'], [i, 'Das ist der kleine Winkel. Gesucht ist der <b>große</b>.'], [180 + i, 'Zieh den Rest von einmal <b>ganz herum</b> ab.']].filter(x => x[0] !== r), tipps: ['Einmal ganz herum sind <b>360°</b>.', `360 − ${i}`], lob: `360° − ${i}° = ${r}°.`, loesung: `360° − ${i}° = <b>${r}°</b>.` });
};
const pruefen = () => {
  const w = w10(), ok = Math.random() < .4, m = ok ? w : 180 - w;
  return wahl({ video: [16.9, 53.9], q: `Tom hat <b>${m}°</b> gemessen. <b>Kann das stimmen?</b>`, bild: winkelbild(w), r: ok ? 'Ja' : 'Nein, falsche Skala', fest: ['Ja', 'Nein, falsche Skala'], falsch: [[ok ? 'Nein, falsche Skala' : 'Ja', `${m}° ist ${m < 90 ? 'spitz' : 'stumpf'}. Und der Winkel im Bild?`]], tipps: ['Ist der Winkel spitz oder stumpf? Passt die Zahl dazu?'], lob: ok ? 'Schätzen und Messen passen zusammen.' : `Richtig sind ${w}°.`, loesung: ok ? '<b>Ja.</b> Es passt zusammen.' : `<b>Nein.</b> Der Winkel ist ${w < 90 ? 'spitz' : 'stumpf'}. Richtig sind ${w}°.` });
};
VCB.chat('3-winkel-messen', {
  teile: [
    { t: 'Erst schätzen, dann messen', video: [0, 53.9], weiter: ['7-geodreieck-anlegen.html', 'Das Geodreieck anlegen'], fragen: [wer, anlegen, lesen, pruefen] },
    { t: 'Winkel über 180°', video: [53.9, 87.5], weiter: ['6-wer-hat-recht.html', '50 Grad oder 130 Grad?'], fragen: [gross] },
  ],
  lexikon: [[/geodreieck|anleg/, 'Die <b>Null</b> liegt auf dem Scheitelpunkt, die lange Kante auf einem Schenkel.'], [/skala/, 'Es gibt zwei <b>Skalen</b>. Nimm die, die am Schenkel mit 0 beginnt.'], [/scheitel/, 'Im <b>Scheitelpunkt</b> treffen sich die beiden Linien.'], [/schenkel/, 'Die beiden Linien am Winkel heißen <b>Schenkel</b>.'], [/spitz/, '<b>Spitz</b>: kleiner als 90°.'], [/stumpf/, '<b>Stumpf</b>: zwischen 90° und 180°.'], [/180|360|ueber/, 'Miss den kleinen Winkel. Rechne dann <b>360° minus</b> dieses Ergebnis.']],
});
})();
