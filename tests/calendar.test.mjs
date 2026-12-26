import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const C = createRequire(import.meta.url)("../calendar.js");

test("weekends are Friday and Saturday", () => {
  assert.equal(C.statusOn("2027-01-01").status, "weekend"); // Friday
  assert.equal(C.statusOn("2027-01-02").status, "weekend"); // Saturday
  assert.equal(C.statusOn("2027-01-03").status, "open");    // Sunday
});

test("every long break: day before / first / last / reopening", () => {
  const cases = [
    ["2027-02-23", "2027-02-24", "2027-03-13", "2027-03-14"],
    ["2027-05-13", "2027-05-15", "2027-05-27", "2027-05-30"], // 14 May Fri? no: 13 Thu open, 14 Fri weekend
    ["2027-10-06", "2027-10-07", "2027-10-11", "2027-10-12"],
    ["2027-12-13", "2027-12-14", "2027-12-28", "2027-12-29"]
  ];
  for (const [before, first, last, reopen] of cases) {
    assert.equal(C.statusOn(before).status, "open", before);
    assert.equal(C.statusOn(first).status, "break", first);
    assert.equal(C.statusOn(last).status, "break", last);
    assert.equal(C.nextSchoolDay(last), reopen, "reopen after " + last);
  }
});

test("one-day holiday touching a weekend (Sun 24 Jan Shab-e-Barat)", () => {
  assert.equal(C.statusOn("2027-01-24").status, "holiday");
  assert.equal(C.statusOn("2027-01-24").entry.moon, true);
  assert.equal(C.nextSchoolDay("2027-01-21"), "2027-01-25"); // Fri, Sat, holiday Sun
});

test("18 one-day holidays, moon ones marked", () => {
  assert.equal(C.CALENDAR.oneDay.length, 18);
  const moon = C.CALENDAR.oneDay.filter(h => h.moon).map(h => h.en);
  assert.deepEqual(moon, ["Shab-e-Meraj", "Shab-e-Barat", "Ashura", "Eid-e-Miladunnabi"]);
});

test("countdown to next long break", () => {
  assert.deepEqual(
    (({ entry, daysUntil }) => [entry.id, daysUntil])(C.nextBreak("2027-02-20")),
    ["ramadan-eid-fitr", 4]);
  assert.equal(C.nextBreak("2027-02-24").daysUntil, 0); // first day of break
  assert.equal(C.nextBreak("2027-12-29"), null);        // no break left
});

test("before and after the 2027 list, never guessed", () => {
  assert.equal(C.statusOn("2026-12-26").status, "before");
  assert.equal(C.statusOn("2028-01-01").status, "after");
  assert.equal(C.nextSchoolDay("2027-12-31"), null);
});

test("Dhaka date, not device date", () => {
  // 2027-01-03T20:00Z is already 4 Jan in Dhaka (UTC+6).
  assert.equal(C.dhakaToday(new Date("2027-01-03T20:00:00Z")), "2027-01-04");
  assert.equal(C.dhakaToday(new Date("2027-01-03T10:00:00Z")), "2027-01-03");
});
