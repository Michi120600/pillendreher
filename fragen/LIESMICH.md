# Fragen für Leonies Pillendreher

Eine Datei je Unterlage (= Lernziel). Welche Teilziele sie hat, steht in `../lernziele.js`. Jede Datei füllt ihre Teilziele und wird in `index.html` nach `lernziele.js` eingebunden.

```js
FRAGEN["k1-diffusion"] = [
  // Auswahl (genau 1 richtig, 2 bis 3 falsche MIT Begründung)
  { q: "Frage?", richtig: "Antwort", falsch: { "Falsche Antwort": "Warum das falsch ist." }, e: "Kurze Erklärung.", s: 8 },
  // Mehrfachauswahl (mindestens 2 richtige, mindestens 1 falsche)
  { q: "Welche …?", richtig: ["A", "B"], falsch: { "C": "Warum falsch." }, e: "…", s: 8 },
  // Wahr/Falsch
  { q: "Aussage.", wahr: false, e: "Was stimmt stattdessen und warum.", s: 9 },
  // Eintippen (ein Wort, eindeutig; alle gängigen Schreibweisen angeben, die erste wird angezeigt)
  { q: "Wie heißt …?", text: ["Zytoplasma", "Cytoplasma"], e: "…", s: 10 },
  // Paare zuordnen (3 bis 5 Paare, rechts und links kurz und eindeutig)
  { q: "Ordne … zu.", paare: { "links": "rechts" }, e: "…", s: 11 },
  // Reihenfolge: Paare mit den Schlüsseln 1, 2, 3 …
  { q: "Bringe … in die richtige Reihenfolge.", paare: { 1: "zuerst", 2: "dann", 3: "zuletzt" }, e: "…", s: 12 },
];
```

`s` ist die Seite im PDF. `m: true` heißt: Leonie hat genau dieses Wissen mit Textmarker markiert. Solche Fragen tragen ein Zeichen, kommen öfter dran und bilden „Nur Markiertes“. Danach immer `node pruefen.mjs` laufen lassen.

## Regeln für gute Fragen

- Jedes Teilziel hat mindestens 7 Fragen zu genau seinen Seiten. Zusammen decken sie alles Prüfungsrelevante der Unterlage ab.
- Nur fragen, was in der Unterlage steht (Text, Abbildungen, Notizen). Selbst formulieren, keine Sätze abschreiben.
- Leonies handschriftliche Notizen und farbige Markierungen zeigen, was wichtig ist. Was sie mit „nicht so genau“ markiert hat, weglassen. Organisatorisches (Termine, Namen der Vortragenden) weglassen.
- Den Wortlaut von `q` und die ids nie ändern, wenn die Frage schon online war: Leonies Lernstand hängt daran.
- Gern hinterlistig, aber fair (Leonies Wunsch): knapp daneben, vertauscht, „Welche Aussage ist falsch?“. Die Begründung löst die Falle auf.
- Arten mischen: vor allem Auswahl, dazu je Teilziel etwa 1 bis 2 Zuordnungen, 1 Eintippen, 1 Mehrfachauswahl, höchstens 2 Wahr/Falsch.
- Falsche Antworten müssen plausibel sein und dürfen nicht teilweise stimmen. Die richtige Antwort darf nicht durch ihre Länge auffallen.
- Die Begründung sagt konkret, was an DIESER Antwort falsch ist, z. B. was der Begriff wirklich bedeutet. Nicht bloß „Das stimmt nicht“.
- `e` erklärt in 1 bis 2 kurzen Sätzen das Warum oder gibt eine Merkhilfe.
- Zeigt die Unterlage etwas fachlich Fragwürdiges, dazu keine Frage stellen und den Punkt melden.
- Deutsch mit österreichischer Uni-Fachsprache, Leonie wird geduzt. Hochgestellte Zeichen als Unicode: Na⁺, Ca²⁺, CO₂. Anführungszeichen „…“. Keine Gedankenstriche.
- Jede Frage steht für sich allein, ohne Verweis auf Folie, Skript, Abbildung oder andere Fragen. Kein HTML.
- Der Text einer Frage darf in der ganzen App nur einmal vorkommen.
