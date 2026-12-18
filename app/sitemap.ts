import type { MetadataRoute } from "next"
import { PAGINAS, SITE } from "@/lib/site/dados"
import { ARTIGOS } from "@/lib/site/artigos"

export const dynamic = "force-static"

/** The public website only (the funnel on join. is kept out of search). */
export default function sitemap(): MetadataRoute.Sitemap {
  const hoje = new Date("2026-12-18")
  return [
    ...PAGINAS.map((p) => ({ url: `${SITE}${p.caminho === "/" ? "" : p.caminho}`, lastModified: hoje, priority: p.prioridade })),
    ...ARTIGOS.map((a) => ({ url: `${SITE}/blog/${a.slug}`, lastModified: hoje, priority: 0.6 })),
  ]
}
