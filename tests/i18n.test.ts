import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHTML } from "../src/pagina.ts";

test("page has EN/PT/ES selector and saved preference", () => {
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1925-lang", '"en":{', '"pt":{', '"es":{']) {
    assert.ok(pageHTML.includes(frag), frag);
  }
});

test("every i18n key exists in all 3 languages", () => {
  const seg = pageHTML.split("const I18N=")[1].split(";\nlet lang")[0];
  const dict = JSON.parse(seg);
  const keys = Object.keys(dict.en).sort();
  assert.deepEqual(Object.keys(dict.pt).sort(), keys);
  assert.deepEqual(Object.keys(dict.es).sort(), keys);
  assert.ok(keys.length >= 15);
});

test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"]) {
      assert.ok(txt.includes(link), f + " missing " + link);
    }
  }
});
