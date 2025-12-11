/// <reference types="vitest" />

import { calculate } from "./calculate";

describe("calculate", () => {
  it("adds two positive numbers", () => {
    expect(calculate(5, 10)).toBe(15);
  });

  it("handles negative numbers", () => {
    expect(calculate(-3, 7)).toBe(4);
  });

  it("returns zero when both inputs are zero", () => {
    expect(calculate(0, 0)).toBe(0);
  });
});

