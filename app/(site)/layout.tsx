import type { Metadata } from "next"
import { Cabecalho, JsonLd, Rodape } from "@/components/site/ui"
import { EMAIL, NOME, SITE } from "@/lib/site/dados"

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${NOME} | Whisky Society & Whisky Gifts`, template: `%s | ${NOME}` },
  description:
    "A no-snobbery single malt whisky society run by a Scottish whisky tour guide. Whisky courses, Whisky Maps and members-only tastings. A whisky gift that arrives instantly.",
  openGraph: { type: "website", locale: "en_GB", siteName: NOME, images: [{ url: "/img/site/og.jpg", width: 1200, height: 630, alt: NOME }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/img/logo.webp" },
}

const ORGANIZACAO = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: NOME,
      url: SITE,
      logo: `${SITE}/img/logo.webp`,
      email: EMAIL,
      founder: { "@type": "Person", name: "James Kennedy" },
      description: "An online members' society that teaches people to understand and enjoy single malt whisky without the snobbery.",
    },
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: NOME, publisher: { "@id": `${SITE}/#org` }, inLanguage: "en-GB" },
  ],
}

export default function LayoutDoSite({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* every page opens on the sea chart: fetch it straight away (React moves these into <head>) */}
      <link rel="preload" href="/img/carta-movel.webp" as="image" media="(max-width: 1023px)" />
      <link rel="preload" href="/img/carta.webp" as="image" media="(min-width: 1024px)" />
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-parchment focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Cabecalho />
      <main id="conteudo" className="text-parchment">{children}</main>
      <Rodape />
      <JsonLd dados={ORGANIZACAO} />
    </>
  )
}
