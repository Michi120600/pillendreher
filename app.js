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

// Lernstand: nur auf diesem Gerät. fertig = { lektion: beste Trefferzahl }, fehler = Fragetexte
let stand = { fertig: {}, fehler: [] };
try { stand = { ...stand, ...JSON.parse(localStorage.getItem("pillendreher")) }; } catch { /* kein oder defekter Stand: neu beginnen */ }
function speichern() {
  try { localStorage.setItem("pillendreher", JSON.stringify(stand)); } catch { /* privater Modus: Lernen geht trotzdem */ }
}

const ALLE = THEMEN.flatMap(t => t.lektionen.flatMap(l => l.fragen));
const offeneFehler = () => ALLE.filter(f => stand.fehler.includes(f.q));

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
  const n = offeneFehler().length, geschafft = THEMEN.flatMap(t => t.lektionen).filter(l => l.id in stand.fertig).length;
  if (n) return n === 1 ? "Eine Frage wartet noch auf dich." : `${n} Fragen warten noch auf dich.`;
  if (geschafft) return `${geschafft} von ${THEMEN.flatMap(t => t.lektionen).length} Lektionen hast du schon geschafft.`;
  return "Such dir ein Thema aus, dann rollen wir los.";
}
function start() {
  tasten = null;
  const fehler = offeneFehler();
  app.style.removeProperty("--c");
  app.replaceChildren(
    h("div", { class: "kopf" }, kaefer(), h("div", {}, h("h1", {}, `${gruss()}, Leonie!`), h("p", {}, spruch()))),
    h("div", { class: "schnell" },
      h("button", { class: "taste", onclick: () => ueben({ name: "Bunt gemischt", fragen: ALLE }) }, "Bunt gemischt", h("small", {}, "aus allen Themen")),
      h("button", { class: "taste", disabled: !fehler.length, onclick: () => ueben({ name: "Fehler üben", fragen: offeneFehler(), fehlerRunde: true }) },
        "Fehler üben", h("small", {}, fehler.length ? `${fehler.length} ${fehler.length === 1 ? "Frage" : "Fragen"} offen` : "nichts offen"))),
    BEISPIEL ? h("p", { class: "hinweis" }, "Noch mit Beispielfragen. Deine Unterlagen kommen als Nächstes dazu.") : null,
    ...THEMEN.map(t => h("section", { class: "thema", style: `--c:${t.farbe}` },
      h("header", {}, h("h2", {}, t.name), h("p", {}, t.info)),
      h("ol", { class: "pfad" },
        ...t.lektionen.map(l => pille(l.name, l.fragen.length, stand.fertig[l.id],
          () => ueben({ ...l, farbe: t.farbe }))),
        pille("Alles aus dem Thema", Math.min(RUNDE, t.lektionen.flatMap(l => l.fragen).length), stand.fertig["mix-" + t.lektionen[0].id],
          () => ueben({ id: "mix-" + t.lektionen[0].id, name: t.name, farbe: t.farbe, fragen: t.lektionen.flatMap(l => l.fragen) }))))));
  window.scrollTo(0, startScroll);
}
function pille(name, anzahl, best, onclick) {
  const fertig = best != null;
  return h("li", {}, h("button", { class: "pille" + (fertig ? " fertig" : ""), onclick }, h("i", {}),
    h("span", {}, name, h("small", {}, fertig ? `geschafft, ${best} von ${anzahl} auf Anhieb` : `${anzahl} Fragen`))));
}

/* ---------- Übungsrunde ---------- */
let startScroll = 0, tasten = null;
function ueben(runde) {
  startScroll = location.hash ? startScroll : window.scrollY;
  if (!location.hash) location.hash = "ueben"; // Zurück-Taste am Handy führt zur Startseite
  const liste = mischen(runde.fragen).slice(0, RUNDE);
  const lauf = { ...runde, alle: runde.fragen, schlange: [...liste], gesamt: liste.length, geschafft: 0, aufAnhieb: 0, verpatzt: new Set() };
  app.style.setProperty("--c", runde.farbe ?? "#5b4bc4");
  zeigeFrage(lauf);
}

function zeigeFrage(lauf) {
  const f = lauf.schlange[0];
  if (!f) return ende(lauf);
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
        }
      } else {
        lauf.verpatzt.add(f);
        lauf.schlange.push(f);
        if (!stand.fehler.includes(f.q)) stand.fehler.push(f.q);
      }
      speichern();
      zeigeFrage(lauf);
    };
    const weiter = h("button", { class: "taste voll", onclick: () => werten(antwort.ok) }, "Weiter");
    seite.append(h("div", { class: "puffer" }), h("section", { class: "meldung " + (antwort.ok ? "gut" : "schlecht"), role: "status" },
      h("h2", {}, antwort.ok ? "Richtig!" : "Das stimmt nicht ganz."),
      ...(antwort.gruende ?? []).map(g => h("p", {}, g)),
      antwort.loesung ? h("p", {}, h("strong", {}, "Richtig ist: "), antwort.loesung) : null,
      h("p", {}, f.e), weiter,
      antwort.tippfehler ? h("button", { class: "link", onclick: () => werten(true) }, "War nur ein Tippfehler") : null));
    if (antwort.ok) balken.style.width = (lauf.geschafft + 1) / lauf.gesamt * 100 + "%";
    weiter.focus({ preventScroll: true });
  };

  const { text, inhalt, pruefen } = art(f, fertig);
  seite.append(h("p", { class: "art" }, hinweis + text), titel, inhalt);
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
  const links = mischen(Object.keys(f.paare)), rechts = mischen(Object.values(f.paare));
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
  return { text: "Tippe die passenden Paare an",
    inhalt: h("div", {}, h("div", { class: "optionen zwei" }, ...links.flatMap((l, i) => [knopf(l, "l"), knopf(rechts[i], "r")])), ansage) };
}

function ende(lauf) {
  tasten = null;
  if (lauf.id) { stand.fertig[lauf.id] = Math.max(stand.fertig[lauf.id] ?? 0, lauf.aufAnhieb); speichern(); }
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
addEventListener("hashchange", () => { if (!location.hash) start(); });
if (location.hash) history.replaceState(null, "", location.pathname);
start();
