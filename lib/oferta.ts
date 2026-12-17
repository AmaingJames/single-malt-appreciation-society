// The offer, the payment links and the compass prizes.

/** PayPal checkout links (PayPal is not told the compass prize, so the winner claims it by replying to the access email): one-off £97 digital membership, and £127 with the printed certificate and card posted. */
export const LINK_97: string = "https://www.paypal.com/ncp/payment/L8C25HKYZZTWY"
export const LINK_127: string = "https://www.paypal.com/ncp/payment/835FUMD6JTDZJ"

export type Premio = "chamada" | "drams" | "pack"

/** Each prize must be something James already delivers (the call replaced the tour booking, whose value had no ceiling). Weights are out of 20 points on the compass. */
export const PREMIOS: Record<Premio, { peso: number; curto: string; resultado: string; botao: string; reclamar: string }> = {
  chamada: {
    peso: 15,
    curto: "a 15-minute call with James",
    resultado: "a 15-minute one-to-one call with James",
    botao: "Join for £97, with my call with James",
    reclamar: "Won the call? After you pay, reply to your access email to say so, and James will book a time with you.",
  },
  drams: {
    peso: 4,
    curto: "your next three drams, from James",
    resultado: "your next three drams, from James",
    botao: "Join for £97, with my three drams",
    reclamar: "Won your three drams? After you pay, reply to your access email to say so, and James will send your note.",
  },
  pack: {
    peso: 1,
    curto: "the printed certificate and card, free",
    resultado: "the printed certificate and card, free",
    botao: "Join for £97, printed pack included",
    reclamar: "Won the printed pack? After you pay, reply to your access email with your postal address, and James will post your certificate and card.",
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
