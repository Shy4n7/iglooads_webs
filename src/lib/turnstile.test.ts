// Run: npm test. Checks the enquiry form's captcha without calling Cloudflare.
import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { isHuman } from "./turnstile.ts";

const env = { TURNSTILE_SECRET: "secret" };
const good = { success: true, action: "enquiry", hostname: "iglooads.in" };
const realFetch = globalThis.fetch;
const answer = (body: object, status = 200) => {
  globalThis.fetch = async () => new Response(JSON.stringify(body), { status });
};
afterEach(() => {
  globalThis.fetch = realFetch;
});

test("a token Cloudflare accepts for this form on this site passes", async () => {
  answer(good);
  assert.equal(await isHuman("token", env), true);
});

test("a token is refused when Cloudflare says no, or it is for another form or site", async () => {
  for (const bad of [{ success: false }, { action: "login" }, { hostname: "evil.example" }]) {
    answer({ ...good, ...bad });
    assert.equal(await isHuman("token", env), false, JSON.stringify(bad));
  }
});

test("TURNSTILE_HOSTNAMES replaces the built-in site addresses", async () => {
  answer({ ...good, hostname: "preview.example" });
  assert.equal(await isHuman("token", { ...env, TURNSTILE_HOSTNAMES: "a.example, preview.example" }), true);
  answer(good);
  assert.equal(await isHuman("token", { ...env, TURNSTILE_HOSTNAMES: "preview.example" }), false);
});

test("a bad token or a missing secret is refused without asking Cloudflare", async () => {
  globalThis.fetch = async () => assert.fail("should not be called");
  for (const bad of [undefined, "", "x".repeat(2049), { a: 1 }]) assert.equal(await isHuman(bad, env), false);
  assert.equal(await isHuman("token", {}), false);
});

test("if Cloudflare cannot be reached or answers with an error, the check fails", async () => {
  globalThis.fetch = async () => {
    throw new Error("offline");
  };
  assert.equal(await isHuman("token", env), false);
  answer(good, 500);
  assert.equal(await isHuman("token", env), false);
});
