// The public website (thesinglemaltappreciationsociety.com): addresses, links and the menu.
// The funnel lives on join.; the worker sends each host to its own pages (worker/index.ts).

import { LINK_97, LINK_127 } from "@/lib/oferta"

export const SITE = "https://thesinglemaltappreciationsociety.com"
export const FUNIL = "https://join.thesinglemaltappreciationsociety.com"
export const LOGIN = "https://singlemaltsociety.productdyno.com/login"
export const EMAIL = "support@thesinglemaltappreciationsociety.com"
export const NOME = "The Single Malt Appreciation Society"

/** Gift buyers go straight to the checkout: they don't need the tasting card. */
export const PRESENTE_97 = LINK_97
export const PRESENTE_127 = LINK_127

/** An email link with the subject filled in (orders and bookings are taken by email). */
export function emailPara(assunto: string): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}`
}

export const MENU: { href: string; rotulo: string }[] = [
  { href: "/membership", rotulo: "Membership" },
  { href: "/whisky-gifts", rotulo: "Whisky gifts" },
  { href: "/whisky-tastings", rotulo: "Tastings" },
  { href: "/distilleries", rotulo: "Distilleries" },
  { href: "/blog", rotulo: "Guides" },
  { href: "/about", rotulo: "About" },
]

/** Pages of the website, for the sitemap and for the worker's host routing. "/" is served from /home. */
export const PAGINAS: { caminho: string; prioridade: number }[] = [
  { caminho: "/", prioridade: 1 },
  { caminho: "/membership", prioridade: 0.9 },
  { caminho: "/whisky-gifts", prioridade: 0.9 },
  { caminho: "/whisky-tastings", prioridade: 0.8 },
  { caminho: "/distilleries", prioridade: 0.8 },
  { caminho: "/blog", prioridade: 0.6 },
  { caminho: "/shop", prioridade: 0.5 },
  { caminho: "/about", prioridade: 0.6 },
  { caminho: "/founding-members", prioridade: 0.4 },
  { caminho: "/contact", prioridade: 0.4 },
]
