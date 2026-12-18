import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site/dados"

export const dynamic = "force-static"

/** For the main website. On join. the worker answers with "Disallow: /" instead. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` }
}
