import { Rotulo, Secao } from "@/components/site/ui"
import { SITE } from "@/lib/site/dados"

/** The one-minute promo film (made 20 Dec 2026, £47 renewal line added 22 Dec 2026): what the Society is and what members get. */
export function VideoPromo({ fundo = "liso" }: { fundo?: "mundo" | "carta" | "papel" | "liso" }) {
  const dados = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "The Single Malt Appreciation Society in under a minute",
    description: "James Kennedy, a whisky guide in Scotland, on what the Society is and what members get: short video courses, a tasting workbook, whisky maps, news of new releases and members-only tastings and tours.",
    thumbnailUrl: `${SITE}/img/site/promo-poster.webp?v=2`,
    contentUrl: `${SITE}/videos/promo.mp4?v=2`,
    uploadDate: "2026-12-20",
    duration: "PT60S",
  }
  return (
    <Secao fundo={fundo}>
      <div className="mx-auto max-w-[960px] text-center">
        <Rotulo>In under a minute</Rotulo>
        <h2 className="mt-3 font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">
          What the Society is, <span className="text-oak-light">from James.</span>
        </h2>
        <video
          className="mt-8 aspect-video w-full rounded-[18px] border border-oak/30 bg-black shadow-2xl"
          src="/videos/promo.mp4?v=2"
          poster="/img/site/promo-poster.webp?v=2"
          controls
          playsInline
          preload="none"
          aria-label="The Single Malt Appreciation Society in under a minute, a 60-second video"
        >
          <track kind="captions" src="/videos/promo.vtt" srcLang="en" label="English" />
        </video>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
    </Secao>
  )
}
