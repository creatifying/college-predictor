import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { requestPrediction, API_BASE_URL } from "../src/lib/api-client";
import { getAESKey } from "../src/lib/auth";

if (!globalThis.crypto) Object.defineProperty(globalThis, "crypto", { value: webcrypto });
const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

test("uses the account-qualified Worker URL and signs the request", async () => {
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), `${API_BASE_URL}/api/predict/josaa`);
    assert.equal(API_BASE_URL, (process.env.NEXT_PUBLIC_API_URL || "https://college-predictor-api.creatifying.workers.dev").replace(/\/+$/, ""));
    assert.match((init?.headers as Record<string,string>).Authorization, /^Bearer \d+\.[a-f0-9]{64}$/);
    assert.equal(init?.method, "POST");
    return Response.json({ results: [] });
  };
  assert.deepEqual(await requestPrediction("josaa", { crlRank: 123 }), []);
});
test("decrypts the Worker response", async () => {
  const window = String(Math.floor(Date.now() / 300000));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await getAESKey(window), new TextEncoder().encode(JSON.stringify({ results: [{ instituteCode: 201 }] })));
  globalThis.fetch = async () => Response.json({ window, iv: Buffer.from(iv).toString("base64"), encrypted: Buffer.from(encrypted).toString("base64") });
  assert.deepEqual(await requestPrediction("csab", {}), [{ instituteCode: 201 }]);
});
test("shows actionable rate-limit and service failures", async () => {
  for (const [status, message] of [[429, /five minutes/], [503, /temporarily unavailable/], [401, /verify this request/]] as const) {
    globalThis.fetch = async () => new Response("error", { status });
    await assert.rejects(requestPrediction("josaa", {}), message);
  }
});
test("rejects malformed or undecryptable successful responses", async () => {
  globalThis.fetch = async () => Response.json({ error: "unexpected" });
  await assert.rejects(requestPrediction("josaa", {}), /unexpected response/);
  globalThis.fetch = async () => Response.json({ encrypted: "invalid", iv: "invalid", window: "1" });
  await assert.rejects(requestPrediction("josaa", {}), /couldn’t read/);
});
test("handles network failures and aborts", async () => {
  globalThis.fetch = async () => { throw new TypeError("Failed to fetch"); };
  await assert.rejects(requestPrediction("josaa", {}), /Check your connection/);
  globalThis.fetch = async () => { throw new DOMException("Aborted", "AbortError"); };
  await assert.rejects(requestPrediction("josaa", {}), /took too long/);
});
