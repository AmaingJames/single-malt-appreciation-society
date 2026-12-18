import type { Metadata } from "next"
import { Abertura, Fecho, JsonLd, Rotulo, Secao } from "@/components/site/ui"
import { SITE } from "@/lib/site/dados"
import DESTILARIAS from "@/lib/site/destilarias.json"

export const metadata: Metadata = {
  title: "Scotch Whisky Distilleries to Visit: A to Z Guide",
  description:
    "An A to Z of Scotch whisky distilleries that offer tours and tastings, from Aberlour to Springbank, across Speyside, Islay, Campbeltown and the Lowlands.",
  alternates: { canonical: "/distilleries" },
}

type Destilaria = { nome: string; slug: string; regiao: string; img: string | null; texto: string[] }
const LISTA = DESTILARIAS as Destilaria[]
const REGIOES = ["Speyside", "Islay", "Campbeltown", "Lowland"].filter((r) => LISTA.some((d) => d.regiao === r))

const DADOS = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Scotch whisky distilleries to visit, A to Z",
  itemListElement: LISTA.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `${d.nome} Distillery`, url: `${SITE}/distilleries#${d.slug}` })),
}

export default function Destilarias() {
  return (
    <>
      <Abertura
        rotulo="Free guide"
        titulo={<>Scotch whisky distilleries to visit, <span className="text-oak-light">A to Z.</span></>}
        intro={
          <p>
            {LISTA.length} Scottish distilleries that welcome visitors, with what their tours and tastings involve. Opening times and tours change, so check the distillery&apos;s own website before you travel.
          </p>
        }
      >
        <nav aria-label="Distilleries by region" className="flex flex-col gap-3">
          {REGIOES.map((r) => (
            <div key={r} className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
              <span className="w-[110px] shrink-0 text-[13px] font-semibold uppercase tracking-[0.18em] text-oak-light">{r}</span>
              {LISTA.filter((d) => d.regiao === r).map((d) => (
                <a key={d.slug} href={`#${d.slug}`} className="text-[15.5px] text-parchment/85 underline-offset-4 hover:text-oak-light hover:underline">{d.nome}</a>
              ))}
            </div>
          ))}
        </nav>
      </Abertura>

      <Secao fundo="liso">
        <div className="mx-auto flex max-w-[860px] flex-col gap-16">
          {LISTA.map((d) => (
            <article key={d.slug} id={d.slug} className="scroll-mt-24">
              <Rotulo>{d.regiao}</Rotulo>
              <h2 className="mt-2 font-display text-[clamp(28px,4.4vw,38px)] font-medium leading-tight">{d.nome} Distillery</h2>
              {d.img && (
                <img src={`/img/site/dist/${d.slug}.webp`} alt={`${d.nome} Distillery`} width={800} height={500} loading="lazy" className="mt-5 aspect-[16/10] w-full rounded-[16px] border border-oak/25 object-cover" />
              )}
              <div className="mt-5 flex flex-col gap-4 text-[17px] leading-relaxed text-parchment/85">
                {d.texto.map((t, i) => <p key={i}>{t}</p>)}
              </div>
            </article>
          ))}
        </div>
      </Secao>

      <Fecho
        titulo={<>Want to visit the regions <span className="text-oak-light">with someone who knows them?</span></>}
        texto="Members get the Whisky Maps and the only way onto the Society's members-only distillery tours of Scotland."
      />
      <JsonLd dados={DADOS} />
    </>
  )
}
