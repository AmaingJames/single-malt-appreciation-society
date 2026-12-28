import type { Metadata } from "next"
import Link from "next/link"
import { Abertura, Fecho, Secao } from "@/components/site/ui"
import { ARTIGOS } from "@/lib/site/artigos"

export const metadata: Metadata = {
  title: "Whisky Guides: Distilleries, Regions and Festivals",
  description: "Free single malt whisky guides from the Single Malt Appreciation Society: the Scotch whisky regions, Islay and Lowland whisky, Aberlour Distillery and the Spirit of Speyside Whisky Festival.",
  alternates: { canonical: "/blog" },
}

export default function Guias() {
  return (
    <>
      <Abertura
        rotulo="Whisky guides"
        titulo={<>Free guides to <span className="text-oak-light">Scotch whisky.</span></>}
        intro={<p>The regions, the distilleries and the festivals, explained without the snobbery.</p>}
      />
      <Secao fundo="liso">
        <ul className="grid gap-6 md:grid-cols-2">
          {ARTIGOS.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-oak/25 bg-peat-2">
                <img src={a.capa} alt="" width={800} height={500} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-[24px] leading-tight">{a.titulo}</h2>
                  <p className="mt-2 flex-1 text-[16px] leading-relaxed text-parchment/78">{a.descricao}</p>
                  <span className="mt-4 font-semibold text-oak-light">Read the guide</span>
                </div>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/distilleries" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-oak/25 bg-peat-2">
              <img src="/img/site/barris.webp?v=2" alt="" width={1280} height={574} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-[24px] leading-tight">Scotch whisky distilleries to visit, A to Z</h2>
                <p className="mt-2 flex-1 text-[16px] leading-relaxed text-parchment/78">Distilleries across Speyside, Islay, Campbeltown and the Lowlands that welcome visitors.</p>
                <span className="mt-4 font-semibold text-oak-light">Read the guide</span>
              </div>
            </Link>
          </li>
        </ul>
      </Secao>
      <Fecho />
    </>
  )
}
