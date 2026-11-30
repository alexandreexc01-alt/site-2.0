import { describe, expect, it } from "vitest";
import { PRODUCT_OFFER, productSavings } from "@/lib/product-offer";

describe("ULTRA PRO offer", () => {
  it("has an annual price of R$ 150", () => {
    expect(PRODUCT_OFFER.annualPrice).toBe(150);
    expect(PRODUCT_OFFER.billingPeriod).toBe("year");
  });
  it("has a previous price of R$ 450", () => {
    expect(PRODUCT_OFFER.previousPrice).toBe(450);
  });
  it("has no monthly fee", () => {
    expect(PRODUCT_OFFER.monthlyFee).toBe(0);
  });
  it("saves R$ 300", () => {
    expect(productSavings).toBe(300);
  });
});