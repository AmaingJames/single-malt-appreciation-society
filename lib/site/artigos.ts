// Whisky guides (the blog), carried over from the old WordPress site.

import DADOS from "./artigos.json"
import DESTILARIAS from "./destilarias.json"

export type Bloco = { t: string; x: string }
export type Artigo = { slug: string; titulo: string; descricao: string; capa: string; data?: string; corpo: Bloco[] }

export const ARTIGOS = DADOS as Artigo[]

export function artigo(slug: string): Artigo | undefined {
  return ARTIGOS.find((a) => a.slug === slug)
}

/** Old WordPress picture file → the slimmed-down copy on this site. */
const FOTOS: Record<string, string> = Object.fromEntries(
  (DESTILARIAS as { img: string | null; slug: string }[]).filter((d) => d.img).map((d) => [d.img!, `/img/site/dist/${d.slug}.webp`]),
)
FOTOS["IMG_7084.jpg"] = "/img/site/aberlour.webp"

export function foto(arquivo: string): string | null {
  return FOTOS[arquivo] ?? null
}
