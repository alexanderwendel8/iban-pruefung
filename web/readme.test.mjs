// node --test web/readme.test.mjs
// Regel: README.md (Deutsch) und README.en.md (Englisch) werden immer gemeinsam gepflegt.
// Der Test kann die Übersetzung nicht prüfen, aber den Aufbau: gleiche Zeilenarten in
// gleicher Reihenfolge, gleiche Linkziele und gleiche Code-Stellen.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const lies = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const de = lies("README.md");
const en = lies("README.en.md");

const zeilenart = (zeile) => {
  if (zeile.trim() === "") return "leer";
  return zeile.match(/^(#+ |\s*[-*] |\s*\d+\. |\||```|> )/)?.[1].trim() ?? "text";
};
const aufbau = (text) => text.split("\n").map(zeilenart);
// Die Sprachumschaltung verweist jeweils auf die andere Datei und ist ausgenommen
const linkziele = (text) =>
  [...text.matchAll(/\]\(([^)]+)\)|<(https?:[^>]+)>/g)]
    .map((m) => m[1] ?? m[2])
    .filter((ziel) => !/^README(\.en)?\.md$/.test(ziel));
const code = (text) => [...text.matchAll(/`[^`\n]+`/g)].map((m) => m[0]);

test("beide READMEs haben denselben Aufbau", () => {
  assert.deepEqual(aufbau(en), aufbau(de));
});

test("beide READMEs haben dieselben Linkziele und Code-Stellen", () => {
  assert.deepEqual(linkziele(en), linkziele(de));
  assert.deepEqual(code(en), code(de));
});

test("beide READMEs verweisen aufeinander", () => {
  assert.match(de, /\[English\]\(README\.en\.md\)/);
  assert.match(en, /\[Deutsch\]\(README\.md\)/);
});
