// The public website (thesinglemaltappreciationsociety.com): addresses, links and the menu.
// The funnel lives on join.; the worker sends each host to its own pages (worker/index.ts).

import { EMAIL, LINK_97, LINK_127 } from "@/lib/oferta"

export const SITE = "https://thesinglemaltappreciationsociety.com"
export const FUNIL = "https://join.thesinglemaltappreciationsociety.com"
export const LOGIN = "https://singlemaltsociety.productdyno.com/login"
export { EMAIL }
export const NOME = "The Single Malt Appreciation Society"

/** Who runs it, for the legal pages. */
export const DONO = "James Kennedy, a sole trader trading as The Single Malt Appreciation Society"
/** UK law asks for a real postal address on the terms of sale. Confirmed by James, 19 December 2026. */
export const ENDERECO = "10 Kirkton Crescent, Coatbridge, Scotland, ML5 4TR"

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
  { caminho: "/free-whisky-guide", prioridade: 0.8 },
  { caminho: "/distilleries", prioridade: 0.8 },
  { caminho: "/blog", prioridade: 0.6 },
  { caminho: "/shop", prioridade: 0.5 },
  { caminho: "/about", prioridade: 0.6 },
  { caminho: "/founding-members", prioridade: 0.4 },
  { caminho: "/contact", prioridade: 0.4 },
  { caminho: "/privacy", prioridade: 0.2 },
  { caminho: "/terms", prioridade: 0.2 },
]

/** Kit (the newsletter service) form ID for the free guide sign-up. Filled in once the Kit account is set up. */
export const KIT_FORM = "10365907"
/** The free guide PDF. */
export const GUIA_PDF = "/guides/find-your-whisky.pdf"

/** The Society's social pages. The page names there are shortened; the Society keeps its full name. */
export const FACEBOOK = "https://www.facebook.com/profile.php?id=61598204999712"
export const INSTAGRAM = "https://www.instagram.com/thesinglemaltsociety/"
