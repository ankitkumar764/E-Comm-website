import test from "node:test";
import assert from "node:assert/strict";
import { ALLOWED_TRANSITIONS, canTransition } from "../src/lib/order-status.ts";

test("allows defined order transitions", () => {
  assert.equal(canTransition("PENDING", "CONFIRMED"), true);
  assert.equal(canTransition("CONFIRMED", "SHIPPED"), true);
  assert.equal(canTransition("SHIPPED", "DELIVERED"), true);
  assert.equal(canTransition("DELIVERED", "RETURN_REQUESTED"), true);
  assert.equal(canTransition("RETURN_REQUESTED", "RETURNED"), true);
});

test("blocks skipped and terminal transitions", () => {
  assert.equal(canTransition("PENDING", "DELIVERED"), false);
  assert.equal(canTransition("SHIPPED", "CANCELLED"), false);
  assert.equal(canTransition("DELIVERED", "CANCELLED"), false);
  assert.equal(canTransition("CANCELLED", "PENDING"), false);
  assert.equal(ALLOWED_TRANSITIONS.CANCELLED.length, 0);
});
