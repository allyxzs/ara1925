import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, bitternessRatio, explore, demoResult } from "../src/core.ts";
import { graficoSVG } from "../src/grafico.ts";

test("catalog has 12 styles with sane ranges", () => {
  assert.equal(CATALOG.length, 12);
  for (const s of CATALOG) {
    assert.ok(s.abv > 0 && s.abv <= 12, s.name);
    assert.ok(s.ibu >= 0 && s.ibu <= 100, s.name);
    assert.ok(s.pairings.length >= 3, s.name);
  }
});

test("demo pairs grilled sausage and respects limits", () => {
  const d = demoResult();
  assert.equal(d.verdict, "pairing");
  assert.ok(d.items.length > 0);
  for (const it of d.items) assert.ok(parseInt(it.value) <= 45, it.label);
});

test("filters by family and strength", () => {
  const d = explore({ family: "dark", maxAbv: 6 });
  assert.ok(d.items.every((i: any) => i.sub.startsWith("dark")));
  assert.ok(d.items.some((i: any) => i.label === "Porter"));
  assert.ok(!d.items.some((i: any) => i.label === "Stout"));
});

test("impossible limits give honest none verdict", () => {
  const d = explore({ maxIbu: 2 });
  assert.equal(d.verdict, "none");
  assert.equal(d.items.length, 0);
});

test("bitterness ratio tempers strong sweet styles", () => {
  const ipa = CATALOG.find((s) => s.name === "IPA")!;
  const barley = CATALOG.find((s) => s.name === "Barleywine")!;
  assert.ok(bitternessRatio(ipa) > bitternessRatio(barley));
});

test("grafico is deterministic and mentions styles", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("Pilsner"));
});
