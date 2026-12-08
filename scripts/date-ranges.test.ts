import test from "node:test";
import assert from "node:assert/strict";
import { getDateRanges } from "../src/lib/date-ranges.ts";

test("uses Monday as the start of the week", () => {
  const now = new Date("2026-12-09T14:30:00");
  const ranges = getDateRanges(now);
  assert.equal(ranges.startToday.getHours(), 0);
  assert.equal(ranges.startWeek.getDay(), 1);
  assert.equal(ranges.startLastWeek.getDay(), 1);
  assert.ok(ranges.startWeek.getTime() < now.getTime());
});
