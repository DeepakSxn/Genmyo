import { describe, expect, it } from "vitest";
import { isAdultDob, latestAdultBirthDate, youngestBirthYear } from "./ageFloor";

const on = (y: number, m: number, d: number) => new Date(y, m - 1, d);

describe("age floor", () => {
  const today = on(2026, 12, 17);

  it("sets the youngest year to the current year minus 18", () => {
    expect(youngestBirthYear(today)).toBe(2008);
    expect(latestAdultBirthDate(today)).toEqual(on(2008, 12, 17));
  });

  it("allows a birthday that is exactly 18 today and rejects the day after", () => {
    expect(isAdultDob(on(2008, 12, 17), today)).toBe(true);
    expect(isAdultDob(on(2008, 12, 18), today)).toBe(false);
    expect(isAdultDob(on(2009, 1, 1), today)).toBe(false);
  });

  it("treats 29 February as under 18 until 1 March in a non-leap year", () => {
    expect(isAdultDob(on(2008, 2, 29), on(2026, 2, 28))).toBe(false);
    expect(isAdultDob(on(2008, 2, 29), on(2026, 3, 1))).toBe(true);
  });
});
