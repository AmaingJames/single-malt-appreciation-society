// What Google asks of every offer on a product page: returns and delivery.
// Kept in step with the "Can I get a refund?" answers on the membership and gift pages.

/** Members can join from anywhere, but Google wants countries named (up to 50), so these are the main ones. */
const PAISES = ["GB", "IE", "US", "CA", "AU", "NZ", "DE", "FR", "NL", "BE", "ES", "IT", "SE", "NO", "DK", "FI", "CH", "AT", "JP", "SG"]

/** Memberships aren't refundable: access starts as soon as the email arrives. */
export const SEM_DEVOLUCAO = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: PAISES,
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
}

const JA = { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" }

/** Digital memberships arrive by email the moment you pay, at no extra cost. Not for the printed pack. */
export const ENTREGA_POR_EMAIL = PAISES.map((p) => ({
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "GBP" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: p },
  deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: JA, transitTime: JA },
}))
