// Prüft fragen.js: node pruefen.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const T = new Function(readFileSync(new URL("fragen.js", import.meta.url), "utf8") + ";return THEMEN")();
const ids = new Set(), fragen = new Set();
for (const t of T) for (const l of t.lektionen) {
  assert(!ids.has(l.id), "Lektions-id doppelt: " + l.id); ids.add(l.id);
  assert(l.fragen.length, "Lektion leer: " + l.id);
  for (const f of l.fragen) {
    assert(f.q && f.e, "Frage oder Erklärung fehlt: " + f.q);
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
console.log(`OK: ${T.length} Themen, ${ids.size} Lektionen, ${fragen.size} Fragen`);
