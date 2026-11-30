export const PRODUCT_OFFER = {
  previousPrice: 450,
  annualPrice: 150,
  billingPeriod: "year",
  monthlyFee: 0,
} as const;

export const productSavings = PRODUCT_OFFER.previousPrice - PRODUCT_OFFER.annualPrice;

export function formatOfferPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}