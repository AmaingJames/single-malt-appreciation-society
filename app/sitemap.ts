import type { MetadataRoute } from "next"
import { PAGINAS, SITE } from "@/lib/site/dados"
import { ARTIGOS } from "@/lib/site/artigos"
import { GUIAS } from "@/lib/site/guias"

export const dynamic = "force-static"

/** The public website only (the funnel on join. is kept out of search). */
export default function sitemap(): MetadataRoute.Sitemap {
  const hoje = new Date("2026-12-18")
  return [
    ...PAGINAS.map((p) => ({ url: `${SITE}${p.caminho === "/" ? "" : p.caminho}`, lastModified: hoje, priority: p.prioridade })),
    { url: `${SITE}/whisky-night`, lastModified: new Date("2026-12-27"), priority: 0.7 }, // static page: public/whisky-night.html
    { url: `${SITE}/cask-no-7`, lastModified: new Date("2026-12-28"), priority: 0.7 }, // static page: public/cask-no-7.html
    ...GUIAS.map((g) => ({ url: `${SITE}/distilleries/${g.slug}`, lastModified: hoje, priority: 0.7 })),
    ...ARTIGOS.map((a) => ({ url: `${SITE}/blog/${a.slug}`, lastModified: hoje, priority: 0.6 })),
  ]
}
