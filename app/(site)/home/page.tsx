// Served at "/" on thesinglemaltappreciationsociety.com (the worker maps it; /home itself redirects to /).

import type { Metadata } from "next"
import Link from "next/link"
import { BookOpen, Compass, Gift, Map as MapIcon, Newspaper, Ticket, Users } from "lucide-react"
import { Botao, Fecho, Rotulo, Secao } from "@/components/site/ui"
import { FUNIL } from "@/lib/site/dados"
import { AVALIACOES } from "@/lib/avaliacoes"
import { VideoPromo } from "@/components/site/VideoPromo"
import { FaixaKits } from "@/components/site/Kits"
import { CaixaGuia } from "@/components/site/CaixaGuia"
import { ARTIGOS } from "@/lib/site/artigos"

// The newest weekly whisky news teaser (newest first in artigos.json)
const NOTICIAS = ARTIGOS.find((a) => a.slug.startsWith("whisky-news-"))
const dataBonita = (d?: string) =>
  d ? new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : ""

export const metadata: Metadata = {
  title: { absolute: "The Single Malt Appreciation Society | Whisky Society & Whisky Gifts" },
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "The Single Malt Appreciation Society", description: "A whisky society with no snobbery, run by a Scottish whisky tour guide." },
}

const INCLUI = [
  { icone: BookOpen, titulo: "Whisky courses", texto: "Single malt explained in a sensible order by a working guide, with more courses added as the Society grows." },
  { icone: MapIcon, titulo: "The Whisky Maps", texto: "Scotland's regions, distilleries, and places to stay and eat, plus maps for Irish, Japanese and bourbon whiskey." },
  { icone: Newspaper, titulo: "New release news", texto: "Hear what's worth trying before you spend money on it." },
  { icone: Ticket, titulo: "Members-only tastings and tours", texto: "Tutored tastings and tours of Scotland's whisky regions that only members can book." },
  { icone: Users, titulo: "Like-minded company", texto: "A society of people who love single malt and are happy to talk about it." },
  { icone: Compass, titulo: "Nothing to sell you", texto: "It's about learning, not shifting bottles, so every recommendation is an honest one." },
]

export default function Inicio() {
  return (
    <>
      {/* 1. Opening */}
      <section className="fundo-carta px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-[1160px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-5">
            <Rotulo>A whisky society with no snobbery</Rotulo>
            <h1 className="font-display text-[clamp(38px,7.4vw,64px)] font-medium leading-[1.04]">
              The Single Malt Appreciation Society. <span className="text-oak-light">If you enjoy it, it&apos;s a good whisky.</span>
            </h1>
            <p className="max-w-[54ch] text-[18.5px] leading-relaxed text-parchment/90">
              Understand single malt and enjoy it with confidence, starting from the dram you already like. Run by James Kennedy, a Scottish whisky tour guide and qualified Scottish Whisky Ambassador.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Botao href={FUNIL}>Join the Society</Botao>
              <Botao href="/whisky-gifts" variante="linha">Give it as a whisky gift</Botao>
            </div>
            <p className="text-[14.5px] text-parchment/70">Members in any country · Limited intake · 18+ only</p>
          </div>
          <figure className="relative mx-auto w-full max-w-[420px]">
            <img
              src="/img/james.webp"
              alt="James Kennedy, founder of the Single Malt Appreciation Society, with a dram"
              width={640}
              height={800}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[22px] border border-oak/35 object-cover shadow-[0_30px_60px_-24px_rgb(0_0_0/0.9)]"
            />
            <figcaption className="papel absolute -bottom-5 left-4 right-4 rounded-xl px-4 py-3 text-center font-display text-[16px] italic shadow-xl sm:left-8 sm:right-8">
              Appreciation, not superiority.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 1b. The promo film */}
      <VideoPromo />

      {/* 2. The rule */}
      <Secao fundo="mundo">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Rotulo>Why we started</Rotulo>
            <h2 className="font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">
              Plenty of people enjoy whisky. <span className="text-oak-light">Far fewer feel sure of it.</span>
            </h2>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">
              James has loved single malt for over 20 years and guides whisky tours around Scotland all year. On the bus he kept meeting the same guest: someone who enjoyed a dram but felt lost among the regions and the tasting notes, so they stuck with one bottle and hoped for the best.
            </p>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">
              The Society is the answer he wanted to give them. If you enjoy it, it&apos;s a good whisky. If you don&apos;t, however much it cost, it isn&apos;t a good whisky for you. Everything else is learning what you like, and why.
            </p>
            <Link href="/about" className="text-[17px] font-semibold text-oak-light underline-offset-4 hover:underline">Read the full story</Link>
          </div>
          <img src="/img/mapa-escocia.webp" alt="Map of Scotland's whisky regions from the members' Whisky Maps" width={1400} height={1054} loading="lazy" className="w-full rounded-[18px] border border-oak/30 shadow-2xl" />
        </div>
      </Secao>

      {/* 3. What members get */}
      <Secao fundo="liso">
        <div className="flex flex-col gap-4 text-center">
          <Rotulo>Inside the Society</Rotulo>
          <h2 className="mx-auto max-w-[24ch] font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">What members get</h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUI.map(({ icone: Icone, titulo, texto }) => (
            <li key={titulo} className="rounded-2xl border border-oak/25 bg-peat-2 p-6">
              <Icone className="text-oak-light" size={26} aria-hidden />
              <h3 className="mt-3 font-display text-[21px]">{titulo}</h3>
              <p className="mt-2 text-[16.5px] leading-relaxed text-parchment/80">{texto}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-center gap-3">
          <img src="/img/plataforma-membros-2.webp" alt="The members' platform with courses and Whisky Maps" width={1200} height={694} loading="lazy" className="w-full max-w-[860px] rounded-[16px] border border-oak/30 shadow-2xl" />
          <Botao href="/membership" variante="linha" className="mt-6">See membership options</Botao>
        </div>
      </Secao>

      {/* 4. Gift */}
      <Secao fundo="carta">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative">
            <img src="/img/cartao-membro.webp" alt="The printed membership card and certificate, ready to wrap" width={1200} height={800} loading="lazy" className="w-full rounded-[18px] border border-oak/30 shadow-2xl" />
            <img src="/img/site/pin-close.webp" alt="The Single Malt Appreciation Society lapel pin, part of the printed pack" width={400} height={400} loading="lazy" className="absolute -bottom-5 right-4 sm:-right-5 aspect-square w-[24%] rounded-full border-2 border-oak-light/70 object-cover shadow-2xl" />
          </div>
          <div className="flex flex-col gap-4">
            <Rotulo><Gift size={14} className="mr-1 inline" aria-hidden />Whisky gifts</Rotulo>
            <h2 className="font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">
              Don&apos;t guess the bottle. <span className="text-oak-light">Give them the Society.</span>
            </h2>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">
              Whisky is personal, and the bottle one person loves, another can&apos;t stand. A year in the Society can&apos;t be the wrong bottle. The gift email arrives the moment you buy, ready to forward or print, so it&apos;s never late.
            </p>
            <p className="text-[17.5px] text-parchment/88">
              <strong className="text-parchment">£97</strong> digital membership, or <strong className="text-parchment">£127</strong> with a printed certificate, membership card and lapel pin posted anywhere in the world. No commitment afterwards, and only £47 a year to renew.
            </p>
            <div><Botao href="/whisky-gifts">Choose a whisky gift</Botao></div>
          </div>
        </div>
      </Secao>

      {/* 5. Tastings and the guide */}
      <Secao fundo="liso">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/whisky-tastings" className="group overflow-hidden rounded-2xl border border-oak/25 bg-peat-2">
            <img src="/img/site/sala.webp" alt="A whisky tasting set up in a cosy lounge" width={1200} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="p-6">
              <Rotulo>Whisky tasting at home</Rotulo>
              <h3 className="mt-2 font-display text-[26px] leading-tight">A tasting night with friends, at your place</h3>
              <p className="mt-2 text-[16.5px] leading-relaxed text-parchment/80">Five regions in five drams, a whisky cocktail masterclass, or old and rare bottles. Everyone goes home a member.</p>
            </div>
          </Link>
          <Link href="/distilleries" className="group overflow-hidden rounded-2xl border border-oak/25 bg-peat-2">
            <img src="/img/site/barris.webp?v=2" alt="Oak whisky casks in an old stone warehouse" width={1280} height={573} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="p-6">
              <Rotulo>Free guide</Rotulo>
              <h3 className="mt-2 font-display text-[26px] leading-tight">Scotch whisky distilleries to visit, A to Z</h3>
              <p className="mt-2 text-[16.5px] leading-relaxed text-parchment/80">Tours and tastings at distilleries across Islay, Speyside, Campbeltown and the Lowlands.</p>
            </div>
          </Link>
        </div>
        <FaixaKits />
        {NOTICIAS && (
          <Link href={`/blog/${NOTICIAS.slug}`} className="group mt-5 grid overflow-hidden rounded-2xl border border-oak/25 bg-peat-2 md:grid-cols-[0.9fr_1.1fr]">
            <img src="/img/site/copo.webp?v=2" alt="A glass of single malt whisky" width={1200} height={800} loading="lazy" className="aspect-[16/9] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] md:aspect-auto" />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <Rotulo><Newspaper size={14} className="mr-1 inline" aria-hidden />This week&apos;s whisky news</Rotulo>
              <h3 className="mt-2 font-display text-[26px] leading-tight">{NOTICIAS.titulo}</h3>
              <p className="mt-2 text-[16.5px] leading-relaxed text-parchment/80">{NOTICIAS.descricao}</p>
              <p className="mt-4 text-[15px] font-medium text-oak-light">Read the headlines <span aria-hidden>→</span></p>
              {NOTICIAS.data && <p className="mt-1 text-[13.5px] text-parchment/55">Updated {dataBonita(NOTICIAS.data)}. Members get the full roundup every week.</p>}
            </div>
          </Link>
        )}
      </Secao>

      {/* 6. Meet James */}
      <Secao fundo="mundo">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <img src="/img/site/james-retrato.webp" alt="James Kennedy, Director of Education" width={800} height={831} loading="lazy" className="mx-auto w-full max-w-[380px] rounded-[20px] border border-oak/30 object-cover shadow-2xl" />
          <div className="flex flex-col gap-4">
            <Rotulo>Your guide</Rotulo>
            <h2 className="font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">Meet James Kennedy</h2>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">
              James is a qualified Scottish Whisky Ambassador who trained with the Spirit of Speyside Whisky School. He runs Tour Guide Scotland, a family business that has hosted guests from all over the world since 2017, and he&apos;s in the distilleries and the regions every week.
            </p>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">So what members learn comes from Scotland itself, not from a studio.</p>
            <blockquote className="papel mt-2 rounded-xl px-5 py-4 font-display text-[18px] italic">
              &ldquo;He makes the trip so much fun and personable.&rdquo;
              <span className="mt-1 block font-sans text-[14px] not-italic text-ink/70">Marley R., Google review of a Tour Guide Scotland tour with James</span>
            </blockquote>
          </div>
        </div>
      </Secao>

      {/* 7. Guest reviews of James's tours (Google, read 20 Dec 2026) */}
      <Secao>
        <div className="max-w-[720px]">
          <Rotulo>What his guests say</Rotulo>
          <h2 className="mt-2 font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">On tour with James</h2>
          <p className="mt-4 text-[17.5px] leading-relaxed text-parchment/88">These are Google reviews of James&apos;s tours with Tour Guide Scotland. It&apos;s the same guide you&apos;ll learn from in the Society.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {AVALIACOES.map((a) => (
            <figure key={a.nome} className="papel flex flex-col justify-between gap-5 rounded-xl px-5 py-5">
              <blockquote className="font-display text-[19px] italic leading-snug">&ldquo;{a.texto}&rdquo;</blockquote>
              <figcaption className="text-[14.5px] leading-snug text-ink/75">
                <span className="block font-semibold text-ink">{a.nome}</span>
                {a.passeio}
              </figcaption>
            </figure>
          ))}
        </div>
      </Secao>

      <Fecho />
      <CaixaGuia />
    </>
  )
}
