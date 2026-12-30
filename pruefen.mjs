// Prüft alle Fragendateien: node pruefen.mjs [Datei …], ohne Angabe die aus index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const lies = f => readFileSync(new URL(f, import.meta.url), "utf8");
const dateien = process.argv.length > 2 ? process.argv.slice(2) : [...lies("index.html").matchAll(/src="(fragen\/[^"]+)"/g)].map(m => m[1]);
const [ZIELE, FRAGEN] = new Function(lies("lernziele.js") + dateien.map(lies).join("\n") + ";return [LERNZIELE, FRAGEN]")();
const ids = ZIELE.flatMap(z => z.teile.map(t => t[0])), fragen = new Set();
let markiert = 0;
assert.equal(new Set(ids).size, ids.length, "Teilziel-id doppelt");
for (const [id, liste] of Object.entries(FRAGEN)) {
  assert(ids.includes(id), "Unbekanntes Teilziel: " + id);
  assert(liste.length, "Teilziel ohne Fragen: " + id);
  for (const f of liste) {
    assert(f.q && f.e, "Frage oder Erklärung fehlt: " + f.q);
    assert(Number.isInteger(f.s), "Seite fehlt: " + f.q);
    assert(f.m === undefined || f.m === true, "m darf nur true sein: " + f.q); markiert += !!f.m;
    assert(!fragen.has(f.q), "Frage doppelt: " + f.q); fragen.add(f.q);
    assert.equal(["richtig", "wahr", "text", "paare"].filter(k => k in f).length, 1, "Frageart unklar: " + f.q);
    if ("richtig" in f) {
      const falsch = Object.entries(f.falsch ?? {});
      assert(falsch.length && falsch.every(([, w]) => w), "Begründung fehlt: " + f.q);
      assert([f.richtig].flat().every(r => !(r in f.falsch)), "Antwort richtig und falsch: " + f.q);
    }
    if ("wahr" in f) assert.equal(typeof f.wahr, "boolean", f.q);
    if ("text" in f) assert(Array.isArray(f.text) && f.text.length, f.q);
    if ("paare" in f) assert.equal(new Set(Object.values(f.paare)).size, Object.keys(f.paare).length, "Paare nicht eindeutig: " + f.q);
  }
}
console.log(`OK: ${ZIELE.length} Lernziele, ${ids.length} Teilziele, ${fragen.size} Fragen (${markiert} markiert), ohne Fragen: ${ids.filter(i => !FRAGEN[i]?.length).length}`);
