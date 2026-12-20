// The offer, the payment links and the compass prizes.

/**
 * ProductDyno checkouts (PayPal inside): payment creates the member account and sends the login.
 * On ProductDyno's own address, which works on every network (members. may still be cached at the old IP for a while).
 * One-off £97 digital membership, and £127 with the printed certificate, card and lapel pin posted.
 * After paying, ProductDyno sends the buyer to /welcome (and /welcome?pack=1 for £127).
 * The compass prize is not passed to the checkout, so the winner claims it by emailing EMAIL.
 * (Replies to the access email go to ProductDyno, not to James, so never ask buyers to reply to it.)
 */
export const EMAIL = "support@thesinglemaltappreciationsociety.com"

export const LINK_97: string = "https://singlemaltsociety.productdyno.com/pay/8IMTNWXF"
export const LINK_127: string = "https://singlemaltsociety.productdyno.com/pay/TSUA3SGJ"
export const LINK_LIFETIME: string = "https://singlemaltsociety.productdyno.com/pay/ZHTPXQW0" // £299 one-off, lifetime access
export const LINK_BUSINESS: string = "https://singlemaltsociety.productdyno.com/pay/KP9BZZQG" // £199 one-off, one year

export type Premio = "chamada" | "drams" | "pack"

/** Each prize must be something James already delivers (the call replaced the tour booking, whose value had no ceiling). Weights are out of 20 points on the compass. */
export const PREMIOS: Record<Premio, { peso: number; curto: string; resultado: string; botao: string; reclamar: string }> = {
  chamada: {
    peso: 15,
    curto: "a 15-minute call with James",
    resultado: "a 15-minute one-to-one call with James",
    botao: "Join for £97, with my call with James",
    reclamar: `Won the call? After you pay, email ${EMAIL} to say so, and James will book a time with you.`,
  },
  drams: {
    peso: 4,
    curto: "your next three drams, from James",
    resultado: "your next three drams, from James",
    botao: "Join for £97, with my three drams",
    reclamar: `Won your three drams? After you pay, email ${EMAIL} to say so, and James will send your note.`,
  },
  pack: {
    peso: 1,
    curto: "the printed certificate, card and lapel pin, free",
    resultado: "the printed certificate, card and lapel pin, free",
    botao: "Join for £97, printed pack included",
    reclamar: `Won the printed pack? After you pay, email ${EMAIL} with your postal address, and James will post your certificate, card and lapel pin.`,
  },
}

/** Where each prize sits on the compass rose (20 points, 18 degrees apart). */
export const PONTOS: Premio[] = [
  "chamada", "chamada", "drams", "chamada", "chamada",
  "chamada", "chamada", "drams", "chamada", "chamada",
  "chamada", "chamada", "pack", "drams", "chamada",
  "chamada", "chamada", "drams", "chamada", "chamada",
]

/** Time the prize stays open once the visitor comes back. */
export const PRAZO_VOLTA_S = 6 * 60 + 47

/** The checkout link, with the prize as a parameter. Pending link: goes to the offer on this page. */
export function linkDeCompra(premio: Premio | null, comPacote = false): string {
  const base = comPacote ? LINK_127 : LINK_97
  if (!base) return `/salespage${premio ? `?premio=${premio}` : ""}#oferta`
  const sep = base.includes("?") ? "&" : "?"
  return premio ? `${base}${sep}premio=${premio}` : base
}
