import { test } from "node:test";
import assert from "node:assert";
import { greet } from "../public/script.js";

test("greet returns the correct greeting message", () => {
  assert.strictEqual(greet("Uzair"), "Hello, Uzair!");
});
