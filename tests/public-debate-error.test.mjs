import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { serializeDebateFailure } from "../backend/src/services/public-error.ts";

// Mock provider rejections only. No server, provider, or credentials are loaded.
for (const error of [new Error("synthetic private diagnostic"), "synthetic diagnostic", null]) {
  test("provider failure has a fixed public error", async () => {
    const payload = await Promise.reject(error).catch(() => serializeDebateFailure());
    assert.deepEqual(JSON.parse(payload), { type: "error", data: "Debate failed" });
  });
}

test("websocket failure path uses the safe serializer", () => {
  const source = readFileSync(new URL("../backend/src/server.ts", import.meta.url), "utf8");
  assert.ok(source.includes(".catch(() => connection.socket.send(serializeDebateFailure()));"));
  assert.equal(source.includes('data: err instanceof Error ? err.message : "Unknown error"'), false);
});
