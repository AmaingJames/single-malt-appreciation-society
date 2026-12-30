import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CartaoKitBurns } from "@/components/site/Kits"
import { Fecho, JsonLd, Rotulo } from "@/components/site/ui"
import { ARTIGOS, artigo, foto, type Bloco } from "@/lib/site/artigos"
import { NOME, SITE } from "@/lib/site/dados"
import { GUIAS } from "@/lib/site/guias"

export const dynamicParams = false

export function generateStaticParams() {
  return ARTIGOS.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const a = artigo((await params).slug)
  if (!a) return {}
  return {
    title: a.titulo,
    description: a.descricao,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { type: "article", title: a.titulo, description: a.descricao, images: [{ url: a.capa }] },
  }
}

/** Text with [words](/internal-path) and [words](https://other-site) links. */
function Texto({ x }: { x: string }) {
  const partes = x.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)]*\))/)
  const estilo = "text-oak-light underline underline-offset-4"
  return (
    <>
      {partes.map((p, i) => {
        const m = p.match(/^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)]*)\)$/)
        if (!m) return p
        // The kit pages are static files outside the Next app, so they need a plain link.
        if (m[2] === "/whisky-night" || m[2] === "/cask-no-7") return <a key={i} href={m[2]} className={estilo}>{m[1]}</a>
        if (m[2]!.startsWith("/")) return <Link key={i} href={m[2]!} className={estilo}>{m[1]}</Link>
        return <a key={i} href={m[2]!} target="_blank" rel="noopener" className={estilo}>{m[1]}</a>
      })}
    </>
  )
}

/** Article blocks → HTML: consecutive list items become one list. */
function Corpo({ blocos }: { blocos: Bloco[] }) {
  const out: ReactNode[] = []
  let lista: string[] = []
  const fecharLista = (k: number) => {
    if (!lista.length) return
    out.push(<ul key={`ul${k}`} className="ml-5 flex list-disc flex-col gap-2 marker:text-oak-light">{lista.map((x, i) => <li key={i}><Texto x={x} /></li>)}</ul>)
    lista = []
  }
  blocos.forEach((b, k) => {
    if (b.t === "li") { lista.push(b.x); return }
    fecharLista(k)
    if (b.t === "img") {
      const src = foto(b.x)
      if (src) out.push(<img key={k} src={src} alt="" width={800} height={500} loading="lazy" className="my-2 aspect-[16/10] w-full rounded-[14px] border border-oak/25 object-cover" />)
    } else if (b.t === "kit") {
      out.push(<CartaoKitBurns key={k} />)
    } else if (b.t === "h1" || b.t === "h2") {
      out.push(<h2 key={k} className="mt-6 font-display text-[clamp(24px,3.8vw,32px)] font-medium leading-tight text-parchment">{b.x}</h2>)
    } else if (b.t[0] === "h") {
      out.push(<h3 key={k} className="mt-3 font-display text-[22px] text-parchment">{b.x}</h3>)
    } else {
      out.push(<p key={k}><Texto x={b.x} /></p>)
    }
  })
  fecharLista(blocos.length)
  return <>{out}</>
}

export default async function Guia({ params }: PageProps<"/blog/[slug]">) {
  const a = artigo((await params).slug)
  if (!a) notFound()
  const guias = GUIAS.filter((g) => g.artigo === a.slug)
  const dados = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.descricao,
    image: `${SITE}${a.capa}`,
    ...(a.data ? { datePublished: a.data } : {}),
    author: { "@type": "Organization", name: NOME, url: SITE },
    publisher: { "@type": "Organization", name: NOME, logo: { "@type": "ImageObject", url: `${SITE}/img/logo.webp` } },
    mainEntityOfPage: `${SITE}/blog/${a.slug}`,
  }
  return (
    <>
      <article>
        <header className="fundo-carta px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
          <div className="mx-auto flex max-w-[760px] flex-col gap-4">
            <Link href="/blog" className="text-[15px] text-oak-light underline-offset-4 hover:underline">All whisky guides</Link>
            <Rotulo>Whisky guide</Rotulo>
            <h1 className="font-display text-[clamp(32px,6vw,52px)] font-medium leading-[1.08]">{a.titulo}</h1>
            <p className="text-[18px] leading-relaxed text-parchment/85">{a.descricao}</p>
            <img src={a.capa} alt="" width={1000} height={600} fetchPriority="high" className="mt-4 aspect-[16/9] w-full rounded-[16px] border border-oak/30 object-cover" />
          </div>
        </header>
        <div className="bg-peat px-5 py-14 sm:px-8">
          <div className="mx-auto flex max-w-[720px] flex-col gap-4 text-[17.5px] leading-[1.75] text-parchment/86">
            <Corpo blocos={a.corpo} />
            {guias.length > 0 && (
              <aside className="mt-8 rounded-[16px] border border-oak/30 p-6">
                <h2 className="font-display text-[24px] font-medium text-parchment">{guias.length === 1 ? "Distillery visiting guide" : "Distillery visiting guides"}</h2>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {guias.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/distilleries/${g.slug}`} className="inline-block rounded-full border border-oak/40 px-4 py-1.5 text-[15.5px] text-parchment hover:border-oak-light hover:text-oak-light">{g.nome}</Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </article>
      <Fecho />
      <JsonLd dados={dados} />
    </>
  )
}
