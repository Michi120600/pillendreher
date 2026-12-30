"use strict";
const app = document.getElementById("app");
const RUNDE = 10;

function h(tag, attrs = {}, ...kinder) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (typeof v === "boolean" && !k.startsWith("aria")) el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kinder.filter(k => k != null));
  return el;
}
function mischen(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const norm = s => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^\p{L}\p{N}]/gu, "");

// Lernstand: nur auf diesem Gerät. fertig = { lektion: beste Trefferzahl }, fehler = Fragetexte, prof = gewählter Bereich, offen = aufgeklappte Lernziele
// tutorial = schon gesehen, patzer = { Fragetext: wie oft falsch }, lauf = angefangene Runde (Fragen als Text)
let stand = { prof: "K", offen: [], fertig: {}, fehler: [], patzer: {}, lauf: null, tutorial: false };
try { stand = { ...stand, ...JSON.parse(localStorage.getItem("pillendreher")) }; } catch { /* kein oder defekter Stand: neu beginnen */ }
function speichern() {
  try { localStorage.setItem("pillendreher", JSON.stringify(stand)); } catch { /* privater Modus: Lernen geht trotzdem */ }
}

const FARBEN = ["#5b4bc4", "#0b7a75", "#b8336a", "#2f66b5", "#9a5410", "#7a3f9d", "#3d7333"];
const THEMEN = ["K", "S"].flatMap(p => LERNZIELE.filter(z => z.prof === p).map((z, i) => ({
  ...z, farbe: FARBEN[i % FARBEN.length],
  lektionen: z.teile.map(([id, name, seiten]) => ({ id, name, seiten,
    fragen: (FRAGEN[id] ?? []).map(f => ({ ...f, quelle: `${z.info}, Seite ${f.s}` })) })),
})));
const themen = () => THEMEN.filter(t => t.prof === stand.prof);
navigator.storage?.persist?.().catch(() => {}); // bittet den Browser, den Lernstand nicht von selbst zu löschen

// Sicherung als Text, z. B. für ein neues Handy. Holen führt zusammen und nimmt nie etwas weg.
async function sichern() {
  const code = btoa(JSON.stringify(stand.fertig) + "\n" + encodeURIComponent(JSON.stringify([stand.fehler, stand.patzer])));
  try { await navigator.clipboard.writeText(code); alert("Dein Lernstand ist kopiert. Schick ihn dir selbst, zum Beispiel per WhatsApp."); }
  catch { prompt("Kopier diesen Text und heb ihn gut auf:", code); }
}
function holen() {
  const code = prompt("Füg hier deinen gesicherten Lernstand ein:");
  if (!code) return;
  try {
    const [fertig, rest] = atob(code.trim()).split("\n"), [fehler, patzer] = JSON.parse(decodeURIComponent(rest));
    if (!Array.isArray(fehler)) throw 0;
    for (const [id, n] of Object.entries(JSON.parse(fertig))) if (Number.isInteger(n)) stand.fertig[id] = Math.max(stand.fertig[id] ?? 0, n);
    stand.fehler = [...new Set([...stand.fehler, ...fehler.map(String)])];
    for (const [q, n] of Object.entries(patzer)) if (Number.isInteger(n)) stand.patzer[q] = Math.max(stand.patzer[q] ?? 0, n);
  } catch { return alert("Das ist kein gültiger Lernstand. Es wurde nichts geändert."); }
  speichern();
  start();
}
const alleFragen = () => themen().flatMap(t => t.lektionen.flatMap(l => l.fragen));
const offeneFehler = () => alleFragen().filter(f => stand.fehler.includes(f.q));

const KAEFER = `<svg viewBox="0 0 200 130" aria-hidden="true">
<ellipse cx="102" cy="122" rx="92" ry="6" fill="#5d5f85" opacity=".18"/>
<g stroke="#2d2a66" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M50 92 38 104l4 16M72 98l-4 12 8 10M88 80l18 4 12-10M84 64l16-8 16 2"/></g>
<ellipse cx="60" cy="76" rx="38" ry="27" fill="#5b4bc4" transform="rotate(-18 60 76)"/>
<path d="M26 82C40 62 62 54 90 60" stroke="#2d2a66" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M36 62c8-8 18-11 27-11" stroke="#a89df0" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="92" cy="58" r="18" fill="#2d2a66"/><path d="M98 42l6-12M88 40l-2-12" stroke="#2d2a66" stroke-width="5" stroke-linecap="round"/>
<circle cx="97" cy="54" r="6.5" fill="#fff"/><circle cx="99" cy="54" r="3" fill="#15162b"/>
<path d="M94 67q5 4 10 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="152" cy="82" r="38" fill="#b8336a"/><circle cx="152" cy="78" r="38" fill="#f7a3bf"/><path d="M130 88l44-20" stroke="#b8336a" stroke-width="6" stroke-linecap="round"/></svg>`;
function kaefer() { const t = document.createElement("template"); t.innerHTML = KAEFER; return t.content.firstChild; }

/* ---------- Startseite ---------- */
function gruss() {
  const st = new Date().getHours();
  return st < 5 ? "Noch wach" : st < 11 ? "Guten Morgen" : st < 18 ? "Hallo" : "Guten Abend";
}
function spruch() {
  const n = offeneFehler().length, lektionen = themen().flatMap(t => t.lektionen), geschafft = lektionen.filter(l => l.id in stand.fertig).length;
  if (n) return n === 1 ? "Eine Frage wartet noch auf dich." : `${n} Fragen warten noch auf dich.`;
  if (geschafft) return `${geschafft} von ${lektionen.length} Teilzielen hast du schon geschafft.`;
  return "Such dir ein Lernziel aus, dann rollen wir los.";
}
function start() {
  tasten = null;
  const fehler = offeneFehler(), markierte = alleFragen().filter(f => f.m), sagt = h("p", { role: "status" }, spruch());
  app.style.removeProperty("--c");
  app.replaceChildren(
    h("div", { class: "kopf" }, h("button", { class: "kitzel", "aria-label": "Käfer antippen", onclick: () => { sagt.textContent = einer(GEKITZELT.filter(x => x !== sagt.textContent)); } }, kaefer()),
      h("div", {}, h("h1", {}, `${gruss()}, Leonie!`), sagt)),
    ...(stand.lauf ? [h("button", { class: "taste voll weitermachen", onclick: weitermachen }, "Weitermachen, wo du warst", h("small", {}, `${stand.lauf.name}: ${stand.lauf.geschafft} von ${stand.lauf.gesamt} geschafft`))] : []),
    h("div", { class: "bereiche", role: "group", "aria-label": "Bereich" }, ...["K", "S"].map(p =>
      h("button", { "aria-pressed": String(p === stand.prof), onclick: () => { stand.prof = p; speichern(); startScroll = 0; start(); } }, `Prof. ${p}`))),
    h("div", { class: "schnell" },
      h("button", { class: "taste markiert", disabled: !markierte.length, onclick: () => ueben({ name: "Nur Markiertes", fragen: markierte }) },
        h("mark", {}, "Nur Markiertes"), h("small", {}, `was du bei Prof. ${stand.prof} angestrichen hast`)),
      h("button", { class: "taste", disabled: !alleFragen().length, onclick: () => ueben({ name: "Bunt gemischt", fragen: alleFragen() }) }, "Bunt gemischt", h("small", {}, `alles von Prof. ${stand.prof}`)),
      h("button", { class: "taste", disabled: !fehler.length, onclick: () => ueben({ name: "Fehler üben", fragen: offeneFehler(), fehlerRunde: true }) },
        "Fehler üben", h("small", {}, fehler.length ? `${fehler.length} ${fehler.length === 1 ? "Frage" : "Fragen"} offen` : "nichts offen"))),
    ...themen().map(lernziel),
    h("footer", {}, h("p", {}, "Dein Lernstand wird auf diesem Gerät automatisch gespeichert."),
      h("button", { class: "link", onclick: tutorial }, "So geht’s"), h("button", { class: "link", onclick: sichern }, "Lernstand sichern"), h("button", { class: "link", onclick: holen }, "Lernstand holen"),
      h("p", { class: "gruesse" }, "Michi drückt dir die Daumen. Schöne Grüße! 🤞")));
  window.scrollTo(0, startScroll);
}
function lernziel(t) {
  const alle = t.lektionen.flatMap(l => l.fragen), mix = "mix-" + t.lektionen[0].id;
  const geschafft = t.lektionen.filter(l => l.id in stand.fertig).length, n = t.lektionen.length;
  const box = h("details", { class: "thema", style: `--c:${t.farbe}`, open: stand.offen.includes(t.info),
    ontoggle: () => { stand.offen = stand.offen.filter(x => x !== t.info).concat(box.open ? t.info : []); speichern(); } },
    h("summary", {}, h("h2", {}, t.name),
      h("p", {}, `${t.info} · ` + (geschafft === n ? "Lernziel erreicht ✓" : `${geschafft} von ${n} ${n === 1 ? "Teilziel" : "Teilzielen"} geschafft`)),
      h("div", { class: "kapsel", "aria-hidden": "true" }, h("b", { style: `width:${geschafft / n * 100}%` }))),
    h("ol", { class: "pfad" },
      ...t.lektionen.map(l => pille(l.name, `Seite ${l.seiten}`, Math.min(RUNDE, l.fragen.length), stand.fertig[l.id], () => ueben({ ...l, farbe: t.farbe }))),
      n > 1 ? pille("Alles gemischt", "ganze Unterlage", Math.min(RUNDE, alle.length), stand.fertig[mix],
        () => ueben({ id: mix, name: t.name, farbe: t.farbe, fragen: alle })) : null));
  return box;
}
function pille(name, wo, anzahl, best, onclick) {
  const fertig = best != null;
  return h("li", {}, h("button", { class: "pille" + (fertig ? " fertig" : ""), disabled: !anzahl, onclick }, h("i", {}),
    h("span", {}, name, h("small", {}, `${wo} · ` + (!anzahl ? "Fragen kommen noch" : fertig ? `geschafft, ${best} von ${anzahl} auf Anhieb` : `${anzahl} Fragen`)))));
}

/* ---------- Tutorial beim ersten Besuch ---------- */
// Am iPhone hat die Homescreen-App einen eigenen Speicher. Der Hinweis kommt deshalb vor dem ersten Lernen.
const alsApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
const handy = /Android/.test(navigator.userAgent) ? "android" : /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 ? "iphone" : null;
const HOMESCREEN = {
  iphone: "Tipp in Safari auf „Teilen“ (Quadrat mit Pfeil nach oben, manchmal hinter „…“ versteckt). Wähl „Zum Home-Bildschirm“ und dann „Hinzufügen“. Mach das am besten gleich und lern immer dort, denn die App merkt sich deinen Lernstand getrennt von Safari.",
  android: "Tipp in Chrome oben rechts auf die drei Punkte und dann auf „Zum Startbildschirm hinzufügen“ oder „App installieren“. Ab dann öffnest du sie über den Käfer.",
};
const TUTORIAL = [
  ["Servus Leonie!", "Das ist deine eigene Lern-App, gebaut aus deinen Unterlagen. Kein Zeitdruck und keine Energiepunkte: Du kannst so viel lernen, wie du willst."],
  ...(handy && !alsApp ? [["Hol dir den Käfer aufs Handy", HOMESCREEN[handy]]] : []),
  ["So ist alles aufgeteilt", "Oben wählst du Prof. K oder Prof. S. Jede Unterlage ist ein Lernziel. Tipp darauf, dann siehst du die Teilziele als Pillen. „Bunt gemischt“ fragt quer durch alles."],
  ["Achtung, mehrere Antworten!", "Manchmal ist nur eine Antwort richtig, manchmal sind es mehrere. Über der Frage steht dann „Mehrere Antworten sind richtig“. Tipp alle richtigen an und dann auf „Prüfen“."],
  ["Und die anderen Fragen", "Es gibt auch Wahr oder falsch, Eintippen und Zuordnen. Beim Zuordnen tippst du zuerst links und dann rechts auf das, was zusammengehört."],
  ["Falsch ist nicht schlimm", "Du erfährst, warum es falsch war und auf welcher Seite du nachlesen kannst. Die Frage kommt wieder, bis sie sitzt. Machst du denselben Fehler öfter, wird der Käfer frech."],
  ["Dein Lernstand bleibt", "Alles wird auf diesem Gerät gespeichert, auch eine angefangene Runde. Öffne die App deshalb immer auf demselben Weg. Für ein neues Handy gibt es ganz unten „Lernstand sichern“."],
];
function tutorial() {
  let i = 0;
  const titel = h("h2", { id: "tut-titel", tabindex: "-1" }), text = h("p"), punkte = h("p", { class: "hinweis" });
  const zurueck = h("button", { class: "taste", onclick: () => zeig(i - 1) }, "Zurück");
  const weiter = h("button", { class: "taste voll", onclick: () => i < TUTORIAL.length - 1 ? zeig(i + 1) : box.close() });
  const box = h("dialog", { class: "tutorial", "aria-labelledby": "tut-titel", onclose: () => { stand.tutorial = true; speichern(); box.remove(); } },
    kaefer(), punkte, titel, text, h("div", { class: "knoepfe" }, zurueck, weiter),
    h("button", { class: "link", onclick: () => box.close() }, "Überspringen"));
  const zeig = n => {
    i = n;
    [titel.textContent, text.textContent] = TUTORIAL[i];
    punkte.textContent = `${i + 1} von ${TUTORIAL.length}`;
    zurueck.disabled = !i;
    weiter.textContent = i < TUTORIAL.length - 1 ? "Weiter" : "Los geht’s";
    titel.focus();
  };
  document.body.append(box);
  box.showModal();
  zeig(0);
}

/* ---------- Schabernack ---------- */
const SPRUECHE = {
  2: ["Bist du dumm? 😄 Die hatten wir doch gerade erst.", "Bist du dir sicher, dass das das Richtige für dich ist?", "Schon wieder? Der Käfer schüttelt den Kopf.", "Zweimal dieselbe Frage, zweimal daneben. Respekt."],
  3: ["Zum dritten Mal! Der Käfer ist vor Schreck umgefallen.", "Schon mal über eine Karriere als Influencerin nachgedacht?", "Alle guten Dinge sind drei. Das hier leider nicht.", "Leonie. Bitte. Der Käfer hat auch Gefühle."],
  4: ["Ich sag’s niemandem. Aber ich zähle mit.", "Bitte versprich mir, dass du diese Frage nie einem Kunden beantwortest.", "Langsam glaube ich, du machst das mit Absicht.", "Der Käfer hat gekündigt. Du darfst seine Pille weiterrollen."],
};
const einer = liste => liste[Math.floor(Math.random() * liste.length)];
function schimpfen(q) { // q wurde gerade falsch beantwortet
  const n = (stand.patzer[q] ?? 0) + 1;
  return n < 2 ? null : h("div", { class: "schimpf" }, kaefer(), h("p", {}, einer(SPRUECHE[Math.min(n, 4)]), h("small", {}, `Diese Frage: ${n}-mal falsch`)));
}
const GEKITZELT = ["Hihi, das kitzelt!", "Lern lieber, statt mich anzutippen.", "Finger weg von meiner Pille!", "Ich rolle hier schwer. Und du?", "Noch einmal und ich sag’s deinen Profs.", "Das ist keine Prüfungsfrage, Leonie."];

/* ---------- Übungsrunde ---------- */
function laufMerken(l) {
  const q = f => f.q;
  stand.lauf = l && { id: l.id, name: l.name, farbe: l.farbe, fehlerRunde: l.fehlerRunde, gesamt: l.gesamt, geschafft: l.geschafft, aufAnhieb: l.aufAnhieb,
    alle: l.alle.map(q), schlange: l.schlange.map(q), verpatzt: [...l.verpatzt].map(q) };
  speichern();
}
function weitermachen() {
  const alle = new Map(THEMEN.flatMap(t => t.lektionen.flatMap(l => l.fragen)).map(f => [f.q, f])), l = stand.lauf;
  const holeFragen = liste => liste.map(q => alle.get(q)).filter(Boolean);
  const schlange = holeFragen(l.schlange);
  if (!schlange.length) { laufMerken(null); return start(); } // Fragen wurden inzwischen geändert
  zeigen({ ...l, alle: holeFragen(l.alle), schlange, gesamt: l.geschafft + schlange.length, verpatzt: new Set(holeFragen(l.verpatzt)) });
}
function zeigen(lauf) {
  startScroll = location.hash ? startScroll : window.scrollY;
  if (!location.hash) history.pushState(null, "", "#ueben"); // Zurück-Taste am Handy führt zur Startseite
  app.style.setProperty("--c", lauf.farbe ?? "#5b4bc4");
  zeigeFrage(lauf);
}
let startScroll = 0, tasten = null;
function ueben(runde) {
  // Markiertes (f.m) kommt etwa dreimal so leicht dran wie der Rest
  const liste = mischen(runde.fragen.map(f => [Math.random() ** (f.m ? 1 / 3 : 1), f]).sort((a, b) => b[0] - a[0]).slice(0, RUNDE).map(x => x[1]));
  zeigen({ ...runde, alle: runde.fragen, schlange: [...liste], gesamt: liste.length, geschafft: 0, aufAnhieb: 0, verpatzt: new Set() });
}

function zeigeFrage(lauf) {
  const f = lauf.schlange[0];
  if (!f) return ende(lauf);
  laufMerken(lauf);
  const art = "paare" in f ? paare : "text" in f ? eintippen : auswahl;
  const balken = h("b", { style: `width:${lauf.geschafft / lauf.gesamt * 100}%` });
  const seite = h("div", { class: "ueben" },
    h("div", { class: "oben" },
      h("button", { class: "zu", "aria-label": "Runde beenden", onclick: () => history.back() }, "×"),
      h("div", { class: "kapsel", role: "progressbar", "aria-label": "Fortschritt", "aria-valuemin": 0, "aria-valuemax": lauf.gesamt, "aria-valuenow": lauf.geschafft }, balken)));
  const titel = h("h1", { class: "frage", tabindex: "-1" }, f.q);
  const hinweis = lauf.verpatzt.has(f) ? "Noch einmal: " : "";
  let beantwortet = false;

  // antwort = { ok, gruende: [Text], loesung: Text, tippfehler: bool }
  const fertig = antwort => {
    if (beantwortet) return;
    beantwortet = true;
    seite.querySelector(".fuss")?.remove();
    const wiederholung = lauf.verpatzt.has(f);
    const werten = ok => {
      lauf.schlange.shift();
      if (ok) {
        lauf.geschafft++;
        if (!wiederholung) {
          lauf.aufAnhieb++;
          stand.fehler = stand.fehler.filter(q => q !== f.q);
          delete stand.patzer[f.q];
        }
      } else {
        lauf.verpatzt.add(f);
        lauf.schlange.push(f);
        stand.patzer[f.q] = (stand.patzer[f.q] ?? 0) + 1;
        if (!stand.fehler.includes(f.q)) stand.fehler.push(f.q);
      }
      speichern();
      zeigeFrage(lauf);
    };
    const weiter = h("button", { class: "taste voll", onclick: () => werten(antwort.ok) }, "Weiter");
    seite.append(h("div", { class: "puffer" }), h("section", { class: "meldung " + (antwort.ok ? "gut" : "schlecht"), role: "status" },
      h("h2", {}, antwort.ok ? "Richtig!" : "Das stimmt nicht ganz."),
      antwort.ok ? null : schimpfen(f.q),
      ...(antwort.gruende ?? []).map(g => h("p", {}, g)),
      antwort.loesung ? h("p", {}, h("strong", {}, "Richtige Antwort: "), antwort.loesung) : null,
      h("p", {}, f.e), h("p", { class: "quelle" }, "Nachlesen: " + f.quelle), weiter,
      antwort.tippfehler ? h("button", { class: "link", onclick: () => werten(true) }, "War nur ein Tippfehler") : null));
    if (antwort.ok) balken.style.width = (lauf.geschafft + 1) / lauf.gesamt * 100 + "%";
    weiter.focus({ preventScroll: true });
  };

  const { text, inhalt, pruefen } = art(f, fertig);
  seite.append(h("p", { class: "art" }, f.m ? h("mark", {}, "Von dir markiert") : null, hinweis + text), titel, inhalt);
  if (pruefen) seite.append(h("div", { class: "fuss" }, pruefen));
  app.replaceChildren(seite);
  window.scrollTo(0, 0);
  (seite.querySelector(".feld") ?? titel).focus({ preventScroll: true });
}

function auswahl(f, fertig) {
  const wf = "wahr" in f;
  const richtig = wf ? [f.wahr ? "Wahr" : "Falsch"] : [f.richtig].flat();
  const mehrere = Array.isArray(f.richtig);
  const optionen = wf ? ["Wahr", "Falsch"] : mischen([...richtig, ...Object.keys(f.falsch)]);
  const gewaehlt = new Set();
  const pruefen = h("button", { class: "taste voll", disabled: true, onclick: () => {
    tasten = null;
    const falsche = [...gewaehlt].filter(o => !richtig.includes(o)), fehlt = richtig.filter(o => !gewaehlt.has(o));
    knoepfe.forEach((k, i) => {
      k.disabled = true;
      if (richtig.includes(optionen[i])) k.classList.add("ok");
      else if (gewaehlt.has(optionen[i])) k.classList.add("nein");
    });
    const ok = !falsche.length && !fehlt.length;
    fertig({ ok,
      gruende: ok || wf ? [] : falsche.map(o => `„${o}“: ${f.falsch[o]}`),
      loesung: ok ? null : wf ? `Die Aussage ist ${f.wahr ? "wahr" : "falsch"}.` : richtig.join(", ") });
  } }, "Prüfen");
  const knoepfe = optionen.map(o => h("button", { class: "taste", "aria-pressed": "false", onclick: () => {
    if (!mehrere) gewaehlt.clear();
    gewaehlt.has(o) ? gewaehlt.delete(o) : gewaehlt.add(o);
    knoepfe.forEach((k, i) => k.setAttribute("aria-pressed", gewaehlt.has(optionen[i])));
    pruefen.disabled = !gewaehlt.size;
  } }, o));
  tasten = { knoepfe, pruefen };
  return { text: wf ? "Wahr oder falsch?" : mehrere ? "Mehrere Antworten sind richtig" : "Wähle die richtige Antwort",
    inhalt: h("div", { class: "optionen" + (wf ? " zwei" : "") }, ...knoepfe), pruefen };
}

function eintippen(f, fertig) {
  tasten = null;
  const feld = h("input", { class: "feld", type: "text", "aria-label": "Deine Antwort", placeholder: "Deine Antwort", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", enterkeyhint: "done",
    oninput: () => { pruefen.disabled = !norm(feld.value); } });
  const pruefen = h("button", { class: "taste voll", disabled: true, form: "eingabe" }, "Prüfen");
  const inhalt = h("form", { id: "eingabe", onsubmit: ev => {
    ev.preventDefault();
    if (!norm(feld.value) || feld.readOnly) return;
    feld.readOnly = true;
    const ok = f.text.some(t => norm(t) === norm(feld.value));
    fertig({ ok, gruende: ok ? [] : [`Deine Antwort: „${feld.value.trim()}“`], loesung: ok ? null : f.text[0], tippfehler: !ok });
  } }, feld);
  return { text: "Tippe die Antwort ein", inhalt, pruefen };
}

function paare(f, fertig) {
  tasten = null;
  const reihe = "1" in f.paare; // Reihenfolge-Frage: Zahlen bleiben sortiert
  const links = reihe ? Object.keys(f.paare) : mischen(Object.keys(f.paare)), rechts = mischen(Object.values(f.paare));
  const fehler = new Set();
  let wahl = null, offen = links.length;
  const druck = (k, seite, wert) => {
    if (!wahl || wahl.seite === seite) {
      wahl?.k.setAttribute("aria-pressed", "false");
      wahl = wahl?.k === k ? null : { k, seite, wert };
      wahl?.k.setAttribute("aria-pressed", "true");
      return;
    }
    const erste = wahl; wahl = null;
    erste.k.setAttribute("aria-pressed", "false");
    const [l, r] = seite === "r" ? [erste.wert, wert] : [wert, erste.wert];
    const passt = f.paare[l] === r;
    for (const x of [erste.k, k]) {
      x.classList.remove("nein");
      x.classList.add(passt ? "ok" : "nein");
      if (passt) x.disabled = true;
      else setTimeout(() => x.classList.remove("nein"), 700);
    }
    ansage.textContent = passt ? `${l} und ${r} gehören zusammen.` : `${l} gehört nicht zu „${r}“. Versuch es noch einmal.`;
    if (!passt) fehler.add(l);
    else if (!--offen) {
      ansage.textContent = "";
      fertig({ ok: !fehler.size, gruende: fehler.size ? ["Hier warst du kurz falsch:", ...[...fehler].map(x => `${x} → ${f.paare[x]}`)] : [] });
    }
  };
  const knopf = (wert, seite) => { const k = h("button", { class: "taste", "aria-pressed": "false", onclick: () => druck(k, seite, wert) }, wert); return k; };
  const ansage = h("p", { class: "hinweis", role: "status" });
  return { text: reihe ? "Tippe eine Zahl und den passenden Schritt an" : "Tippe die passenden Paare an",
    inhalt: h("div", {}, h("div", { class: "optionen zwei" + (reihe ? " reihe" : "") }, ...links.flatMap((l, i) => [knopf(l, "l"), knopf(rechts[i], "r")])), ansage) };
}

function ende(lauf) {
  tasten = null;
  if (lauf.id) stand.fertig[lauf.id] = Math.max(stand.fertig[lauf.id] ?? 0, lauf.aufAnhieb);
  laufMerken(null);
  const alles = lauf.aufAnhieb === lauf.gesamt;
  const rest = lauf.fehlerRunde ? offeneFehler() : lauf.alle;
  const titel = h("h1", { tabindex: "-1" }, alles ? "Perfekt, Leonie! Alles auf Anhieb richtig." : "Geschafft, Leonie!");
  app.replaceChildren(h("div", { class: "ueben ende" }, kaefer(), titel,
    h("p", {}, `${lauf.aufAnhieb} von ${lauf.gesamt} Fragen auf Anhieb richtig.` + (alles ? "" : " Den Rest findest du unter „Fehler üben“.")),
    h("div", { class: "fuss" },
      h("button", { class: "taste voll", onclick: () => history.back() }, "Zur Übersicht"),
      rest.length ? h("button", { class: "taste", onclick: () => ueben({ ...lauf, fragen: rest }) }, "Noch eine Runde") : null)));
  window.scrollTo(0, 0);
  titel.focus({ preventScroll: true });
}

// Tastatur: 1–9 wählt, Enter prüft
addEventListener("keydown", ev => {
  if (!tasten || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const k = tasten.knoepfe[ev.key - 1];
  if (k) { k.focus(); k.click(); }
  else if (ev.key === "Enter" && !tasten.pruefen.disabled && (document.activeElement.tagName !== "BUTTON" || document.activeElement.ariaPressed === "true")) {
    ev.preventDefault();
    tasten.pruefen.click();
  }
});
const ohneHash = () => { if (location.hash) history.replaceState(null, "", location.pathname + location.search); };
addEventListener("popstate", () => { // Zurück und Vor im Browser
  if (location.hash && stand.lauf) return weitermachen();
  ohneHash();
  start();
});
// Neu geladen mitten in einer Runde: dort weitermachen, die Startseite kommt als Eintrag davor
const mittendrin = location.hash && stand.lauf;
ohneHash();
start();
if (mittendrin) weitermachen();
if (!stand.tutorial) tutorial();
