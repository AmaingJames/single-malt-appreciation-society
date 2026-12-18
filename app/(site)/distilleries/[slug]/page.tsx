import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Fecho, JsonLd, Rotulo } from "@/components/site/ui"
import { artigo } from "@/lib/site/artigos"
import { NOME, SITE } from "@/lib/site/dados"
import { GUIAS, guia, nomeRegiao } from "@/lib/site/guias"

export const dynamicParams = false

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }))
}

const titulo = (nome: string) => `${nome} Distillery: Visiting Guide, History and Whisky`

export async function generateMetadata({ params }: PageProps<"/distilleries/[slug]">): Promise<Metadata> {
  const g = guia((await params).slug)
  if (!g) return {}
  const img = g.foto === false ? "/img/site/og.jpg" : `/img/site/dist/${g.slug}.webp`
  return {
    title: { absolute: titulo(g.nome) },
    description: g.descricao,
    alternates: { canonical: `/distilleries/${g.slug}` },
    openGraph: { type: "article", title: titulo(g.nome), description: g.descricao, images: [{ url: img }] },
  }
}

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-[clamp(24px,3.8vw,32px)] font-medium leading-tight text-parchment">{titulo}</h2>
      {children}
    </section>
  )
}

export default async function Destilaria({ params }: PageProps<"/distilleries/[slug]">) {
  const g = guia((await params).slug)
  if (!g) notFound()
  const url = `${SITE}/distilleries/${g.slug}`
  const img = g.foto === false ? "/img/site/og.jpg" : `/img/site/dist/${g.slug}.webp`
  const vizinhas = GUIAS.filter((x) => x.regiao === g.regiao && x.slug !== g.slug)
  const leitura = g.artigo ? artigo(g.artigo) : undefined
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${g.nome} Distillery, ${g.local}`)}`

  const fatos: [string, string][] = [
    ["Region", nomeRegiao(g.regiao)],
    ["Location", g.local],
    ["Founded", g.fundada],
    ...(g.dono ? ([["Owner", g.dono]] as [string, string][]) : []),
    ["Style", g.estilo],
  ]

  const dados = [
    {
      "@context": "https://schema.org",
      "@type": "Distillery",
      name: `${g.nome} Distillery`,
      description: g.intro,
      image: `${SITE}${img}`,
      url: g.site,
      address: { "@type": "PostalAddress", addressLocality: g.local, addressCountry: "GB" },
      ...(/^\d{4}$/.test(g.fundada.slice(0, 4)) ? { foundingDate: g.fundada.slice(0, 4) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Distilleries", item: `${SITE}/distilleries` },
        { "@type": "ListItem", position: 3, name: `${g.nome} Distillery`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: titulo(g.nome),
      description: g.descricao,
      image: `${SITE}${img}`,
      dateModified: "2026-12-18",
      author: { "@type": "Organization", name: NOME, url: SITE },
      publisher: { "@type": "Organization", name: NOME, logo: { "@type": "ImageObject", url: `${SITE}/img/logo.webp` } },
      mainEntityOfPage: url,
    },
  ]

  return (
    <>
      <article>
        <header className="fundo-carta px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
          <div className="mx-auto flex max-w-[760px] flex-col gap-4">
            <nav aria-label="Breadcrumb" className="text-[15px] text-oak-light">
              <Link href="/distilleries" className="underline-offset-4 hover:underline">Distilleries A to Z</Link>
              <span aria-hidden> / </span>
              <span>{nomeRegiao(g.regiao)}</span>
            </nav>
            <Rotulo>Distillery visiting guide</Rotulo>
            <h1 className="font-display text-[clamp(32px,6vw,52px)] font-medium leading-[1.08]">{g.nome} Distillery</h1>
            <p className="text-[18px] leading-relaxed text-parchment/85">{g.intro}</p>
            {g.foto === false ? (
              <div className="mt-4 flex aspect-[16/7] w-full flex-col items-center justify-center gap-2 rounded-[16px] border border-oak/30 bg-peat/70 px-4 text-center">
                <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-oak-light">{nomeRegiao(g.regiao)}</span>
                <span className="font-display text-[clamp(26px,4.6vw,40px)] text-parchment">{g.local}</span>
              </div>
            ) : (
              <img src={img} alt={`${g.nome} Distillery`} width={1000} height={600} fetchPriority="high" className="mt-4 aspect-[16/9] w-full rounded-[16px] border border-oak/30 object-cover" />
            )}
          </div>
        </header>

        <div className="bg-peat px-5 py-14 sm:px-8">
          <div className="mx-auto flex max-w-[720px] flex-col gap-12 text-[17.5px] leading-[1.75] text-parchment/86">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-3 rounded-[16px] border border-oak/30 p-6 sm:grid-cols-[auto_1fr]">
              {fatos.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-oak-light sm:pt-1">{k}</dt>
                  <dd className="text-parchment">{v}</dd>
                </div>
              ))}
            </dl>

            <Bloco titulo={`The story of ${g.nome}`}>
              {g.historia.map((p, i) => <p key={i}>{p}</p>)}
            </Bloco>

            <Bloco titulo="The whisky">
              {g.whisky.map((p, i) => <p key={i}>{p}</p>)}
              <div>
                <p className="font-semibold text-parchment">Good bottles to start with:</p>
                <ul className="ml-5 mt-2 flex list-disc flex-col gap-1.5 marker:text-oak-light">
                  {g.provar.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            </Bloco>

            <Bloco titulo={`Visiting ${g.nome}`}>
              {g.visita.map((p, i) => <p key={i}>{p}</p>)}
              <p>
                Opening times, tours and prices change, so check the{" "}
                <a href={g.site} target="_blank" rel="noopener" className="text-oak-light underline underline-offset-4">distillery&apos;s own website</a>{" "}
                before you travel. <a href={mapa} target="_blank" rel="noopener" className="text-oak-light underline underline-offset-4">See it on the map</a>.
              </p>
            </Bloco>

            {vizinhas.length > 0 && (
              <Bloco titulo={`More ${g.regiao} distilleries`}>
                <ul className="flex flex-wrap gap-2.5">
                  {vizinhas.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/distilleries/${v.slug}`} className="inline-block rounded-full border border-oak/40 px-4 py-1.5 text-[15.5px] text-parchment hover:border-oak-light hover:text-oak-light">
                        {v.nome}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Bloco>
            )}

            {leitura && (
              <p className="rounded-[14px] border border-oak/30 p-5">
                Further reading:{" "}
                <Link href={`/blog/${leitura.slug}`} className="text-oak-light underline underline-offset-4">{leitura.titulo}</Link>
              </p>
            )}
          </div>
        </div>
      </article>
      <Fecho
        titulo={<>Visiting {g.nome}? <span className="text-oak-light">Go with the Society.</span></>}
        texto="Members get the Whisky Maps, with distilleries, places to stay and places to eat across Scotland, and the only way onto the Society's members-only distillery tours."
      />
      <JsonLd dados={dados} />
    </>
  )
}
