import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer, ENDPOINT } from "../src/servidor.ts";

test("health, demo and POST endpoint", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1925");
    assert.equal(health.porta, 19250);
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.ok(Array.isArray(demo.items) && demo.items.length > 0);
    assert.equal(demo.kpis.length, 3);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="pt"'));
    const posted = await (await fetch(base + ENDPOINT, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({"dish": "grilled sausage", "maxIbu": 45, "maxAbv": 6.5}),
    })).json();
    assert.ok(Array.isArray(posted.items) && posted.items.length > 0);
    const bad = await fetch(base + ENDPOINT, { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
