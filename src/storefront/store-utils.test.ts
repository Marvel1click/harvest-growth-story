import { describe, expect, it } from "vitest";

import { buildBoxLine, clampQuantity, computeSubtotal, getDeliveryFee, isValidUkPostcode, normalisePostcode } from "./store-utils";

describe("storefront calculations", () => {
  it("clamps basket quantities to the supported range", () => {
    expect(clampQuantity(-2)).toBe(0);
    expect(clampQuantity(3.4)).toBe(3);
    expect(clampQuantity(18)).toBe(12);
  });

  it("calculates a stable GBP subtotal", () => {
    expect(computeSubtotal([
      { id: "a", name: "Apples", description: "bag", price: 3.6, quantity: 2, image: "", kind: "product" },
      { id: "b", name: "Carrots", description: "bunch", price: 2.8, quantity: 1, image: "", kind: "product" },
    ])).toBe(10);
  });

  it("makes delivery free at the £35 threshold", () => {
    expect(getDeliveryFee(0)).toBe(0);
    expect(getDeliveryFee(34.99)).toBe(4.5);
    expect(getDeliveryFee(35)).toBe(0);
  });
});

describe("delivery postcode helpers", () => {
  it("accepts common UK postcode formats", () => {
    expect(isValidUkPostcode("SW1A 1AA")).toBe(true);
    expect(isValidUkPostcode("m1 1ae")).toBe(true);
    expect(isValidUkPostcode("12345")).toBe(false);
  });

  it("normalises spacing and capitalisation", () => {
    expect(normalisePostcode("sw1a1aa")).toBe("SW1A 1AA");
  });
});

describe("subscription configuration", () => {
  it("creates a repeatable basket line from the selected options", () => {
    const line = buildBoxLine({ size: "family", frequency: "fortnightly", preferences: ["Seasonal fruit", "No mushrooms"] });
    expect(line.kind).toBe("box");
    expect(line.name).toBe("Family harvest box");
    expect(line.price).toBe(38);
    expect(line.description).toContain("Every fortnight");
    expect(line.id).toContain("family-fortnightly");
  });
});
