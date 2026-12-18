import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { isoDate } from "../lib/dates.mjs";

describe("isoDate", () => {
  test("formats a real calendar day", () => {
    assert.equal(isoDate("20050104"), "2005-01-04");
    assert.equal(isoDate("20240229"), "2024-02-29");
  });

  test("accepts only years 1976-2099", () => {
    assert.equal(isoDate("19751231"), null);
    assert.equal(isoDate("19760101"), "1976-01-01");
    assert.equal(isoDate("20991231"), "2099-12-31");
    assert.equal(isoDate("21000101"), null);
    // Typos in US3936597 and US4030324.
    assert.equal(isoDate("91760203"), null);
    assert.equal(isoDate("91770621"), null);
  });

  test("rejects anything else", () => {
    assert.equal(isoDate("20230229"), null);
    assert.equal(isoDate("20011301"), null);
    assert.equal(isoDate("2005-01-04"), null);
    assert.equal(isoDate("2005010"), null);
    assert.equal(isoDate(""), null);
  });
});
