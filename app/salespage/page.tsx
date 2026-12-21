"use client"

import { useState } from "react"
import { Award, BookOpen, ChevronDown, Map as MapIcon, Newspaper, Ticket, Users } from "lucide-react"
import JogoDaBussola from "@/components/JogoDaBussola"
import Image from "next/image"
import { Midia } from "@/components/kit"
import { useComParametros } from "@/components/parametros"
import { arquivo } from "@/lib/arquivos"
import { AVALIACOES } from "@/lib/avaliacoes"
import { RUMOS, rumoDe, useCartao } from "@/lib/cartao"
import { PREMIOS, linkDeCompra, type Premio } from "@/lib/oferta"

const INCLUI = [
  { icone: BookOpen, titulo: "Whisky courses, in order.", texto: "Start from your bearing and go one step at a time, so the next dram makes sense before you buy it. More courses are added through the year." },
  { icone: MapIcon, titulo: "The Whisky Maps.", texto: "Scotland region by region, plus Irish, Japanese and bourbon. The page you've seen is one of them." },
  { icone: Newspaper, titulo: "New release news worth your money.", texto: "What's coming out, and what's worth trying, before you spend on a bottle you don't like." },
  { icone: Ticket, titulo: "The right to book members-only tutored tastings and distillery tours.", texto: "Around the world, and trips to the whisky regions of Scotland with James. Booked and paid separately, and only open to members." },
  { icone: Users, titulo: "A friendly community.", texto: "Folk who enjoy whisky and ask the questions they'd never ask in a snobby bar." },
  { icone: Award, titulo: "Optional printed certificate of membership, membership card and lapel pin,", texto: "posted to your door anywhere in the world (+£30)." },
]

const FAQ: [string, string][] = [
  ["Can't I learn this free on YouTube?", "Some of it. Free gives you other people's notes in scraps. The Society gives you your own starting point, courses in order, and a guide who's in the distilleries all year."],
  ["I'm a complete beginner. Is that all right?", "That's who it's for. If you enjoy it, it's a good whisky. You start from there."],
  ["I live in the US (or nowhere near Scotland).", "It's online, so it works wherever you are. The tastings and tours run around the world, and members can book the trips to Scotland."],
  ["Is it a buying club? Will you sell me bottles?", "No. There's nothing to buy inside except the trips and tastings you choose to book."],
  ["I'm buying it as a gift. How does it arrive?", "The access email comes to you instantly, ready to forward or print, so it's never late. They log in and change the email to their own."],
  ["Does it renew?", "Only if you want it to. It's a one-off payment of £97 and nothing is taken automatically. At the end of your year you can stay on for just £47 a year, or simply let it finish. No commitment."],
  ["Are the tours and tastings included?", "Membership gives you the right to book them. They're paid separately."],
  ["Can I get a refund?", "No. Access starts the moment you pay, which is why the price is one-off."],
  ["What does the printed pack include?", "A printed certificate of membership, a membership card and a Society lapel pin, posted anywhere in the world, for £30 more."],
]

function BotaoComprar({ premio, className = "" }: { premio: Premio | null; className?: string }) {
  const href = useComParametros(linkDeCompra(premio))
  return (
    <a
      href={href}
      className={`inline-flex min-h-[58px] w-full items-center justify-center botao-latao rounded-full px-7 text-center text-[18px] font-semibold leading-tight transition-transform active:scale-[0.98] sm:w-auto ${className}`}
    >
      {premio ? PREMIOS[premio].botao : "Join for £97"}
    </a>
  )
}

/** PayPal does not pass the prize on, so the winner claims it by email. */
function LinhaDoPremio({ premio, className = "" }: { premio: Premio | null; className?: string }) {
  if (!premio) return null
  return <p className={`max-w-[52ch] text-[15px] leading-snug text-oak-light [overflow-wrap:anywhere] ${className}`}>{PREMIOS[premio].reclamar}</p>
}

function Etapa({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-oak/60 font-display text-[17px] text-oak-light">{n}</span>
      <div className="min-w-0 flex-1 pt-1.5 text-[17px] leading-snug text-parchment/90">{children}</div>
    </li>
  )
}

export default function PaginaDeVendas() {
  const { cartao } = useCartao()
  const [premio, setPremio] = useState<Premio | null>(null)
  const nomeRumo = cartao ? RUMOS[rumoDe(cartao.dram)].nome : null
  const link127 = useComParametros(linkDeCompra(premio, true))

  return (
    <main className="fundo-mundo text-parchment">
      {/* 1. Bridge from the funnel */}
      <div className="border-b border-oak/30 bg-[#100a06]/90 px-5 py-3 text-center text-[15px] text-parchment/85">
        {nomeRumo ? (
          <>Your bearing: <strong className="font-semibold text-oak-light">{nomeRumo}</strong>. You&apos;ve got one page. Here&apos;s the rest of the map.</>
        ) : (
          <>Start from the dram you already enjoy.</>
        )}
      </div>

      {/* 2. First fold */}
      <section className="fundo-carta px-5 pb-16 pt-10 sm:px-8 sm:pt-20 lg:pb-24">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-5">
            <p className="flex items-center gap-3 font-display text-[16px] text-parchment/80">
              <Image src="/img/logo.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
              The Single Malt Appreciation Society
            </p>
            <h1 className="font-display text-[clamp(36px,9vw,64px)] font-medium leading-[1.04] tracking-[-0.01em]">
              You&apos;ve found your bearing. <span className="text-oak-light">Here&apos;s the rest of the map.</span>
            </h1>
            <p className="max-w-[46ch] text-[18px] leading-relaxed text-parchment/85 sm:text-[19px]">
              A year of single malt with a guide, not a snob. Start from what you already enjoy, go in order, and stop guessing from other people&apos;s tasting notes. Free videos give you scraps. This gives you a compass.
            </p>
            <div className="flex flex-col items-start gap-2.5">
              <BotaoComprar premio={premio} />
              <LinhaDoPremio premio={premio} />
              <p className="text-[14px] text-parchment/65">One-off payment. No commitment. Stay on after your year for only £47, if you like.</p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[420px] [container-type:inline-size]">
            <Image
              src="/img/cartao-membro.webp"
              alt="The Single Malt Appreciation Society membership card"
              width={1200}
              height={800}
              preload
              className="w-full -rotate-[4deg] rounded-[14px] border border-oak/30 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]"
            />
          </div>
        </div>
      </section>

      {/* 3. What you get */}
      <section className="px-4 py-14 sm:px-8 sm:py-20">
        <div className="papel mx-auto max-w-[940px] rounded-[6px] px-6 py-10 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.9)] sm:px-12 sm:py-14">
          <h2 className="font-display text-[clamp(30px,6vw,44px)] font-medium leading-tight text-ink">Inside the Society</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {INCLUI.map(({ icone: Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sepia/40 text-sepia"><Icone size={21} strokeWidth={1.8} /></span>
                <p className="text-[17px] leading-snug text-ink/85">
                  <strong className="font-semibold text-ink">{titulo}</strong> {texto}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3b. A look inside: the real course, workbook, map and card */}
      <section className="px-5 pb-4 pt-4 sm:px-8">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="font-display text-[clamp(28px,5.5vw,40px)] font-medium leading-tight">Take a look inside</h2>

          <figure className="mt-8">
            <Image src="/img/curso-12-semanas.webp" alt="The Ultimate Whisky Mastery Course" width={1200} height={390} className="w-full rounded-2xl border border-oak/30 object-cover shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]" />
            <figcaption className="mt-4 max-w-[62ch] text-[17px] leading-snug text-parchment/85">
              <strong className="font-semibold text-parchment">The Ultimate Whisky Mastery Course.</strong> Twelve weekly sessions, in order: what whisky is and how it&apos;s made, casks and oak, how to taste, the regions, blending, collecting, and what&apos;s next. In week 12 you put it all together on one dram of your choice.
            </figcaption>
          </figure>

          <div className="mt-12 grid gap-12 sm:grid-cols-2">
            <figure>
              <div className="relative mx-auto aspect-[5/4] w-full max-w-[440px]">
                <Image src="/img/caderno-licao.webp" alt="" width={600} height={880} className="absolute left-[44%] top-[8%] w-[46%] rotate-[8deg] rounded-[4px] shadow-[0_16px_30px_-12px_rgb(0_0_0/0.8)]" />
                <Image src="/img/caderno-roda.webp" alt="The flavour wheel page of the workbook" width={600} height={880} className="absolute left-[26%] top-[3%] w-[46%] rotate-[2deg] rounded-[4px] shadow-[0_16px_30px_-12px_rgb(0_0_0/0.8)]" />
                <Image src="/img/caderno-capa.webp" alt="The Whisky for Beginners course workbook" width={600} height={854} className="absolute left-[6%] top-0 w-[46%] -rotate-[5deg] rounded-[4px] border border-oak/40 shadow-[0_20px_36px_-12px_rgb(0_0_0/0.9)]" />
              </div>
              <figcaption className="mt-5 text-[17px] leading-snug text-parchment/85">
                <strong className="font-semibold text-parchment">The Whisky for Beginners workbook.</strong> A flavour wheel, a colour guide, journal pages to fill in as you learn, logs for your bottles and distillery visits, and 100 tasting note templates.
              </figcaption>
            </figure>

            <figure>
              <Image src="/img/mapa-escocia.webp" alt="The Scottish Whisky Regions Map" width={1400} height={1054} className="w-full rounded-2xl border border-oak/30 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]" />
              <figcaption className="mt-5 text-[17px] leading-snug text-parchment/85">
                <strong className="font-semibold text-parchment">The Scottish Whisky Regions Map.</strong> 264 places on one map: distilleries, places to stay, restaurants and whisky stops, searchable by region, for planning your own trip.
              </figcaption>
            </figure>
          </div>

          <figure className="mt-12 grid items-center gap-6 sm:grid-cols-[minmax(0,340px)_1fr]">
            <div className="relative w-full max-w-[320px]">
              <Image src="/img/cartao-membro.webp" alt="" width={1200} height={800} className="w-full rounded-[12px] border border-oak/30 shadow-[0_20px_40px_-18px_rgb(0_0_0/0.9)]" />
              <img src="/img/site/pin-close.webp" alt="The Single Malt Appreciation Society lapel pin, part of the printed pack" width={400} height={400} loading="lazy" className="absolute -bottom-4 -right-3 aspect-square w-[30%] rounded-full border-2 border-oak-light/70 object-cover shadow-2xl" />
            </div>
            <figcaption className="text-[17px] leading-snug text-parchment/85">
              <strong className="font-semibold text-parchment">Your membership card.</strong> Add the printed certificate, card and lapel pin for £30 more, and it&apos;s posted to your door anywhere in the world.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. How it's delivered */}
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[900px]">
          <h2 className="font-display text-[clamp(28px,5.5vw,40px)] font-medium leading-tight">How it arrives</h2>
          <ol className="mt-8 flex flex-col gap-6">
            <Etapa n={1}>You pay once. Your access email arrives straight away.</Etapa>
            <Etapa n={2}>
              Log in to the member area.
              <Midia arquivo={arquivo(5)} tipo="foto" className="mt-3 aspect-[16/10] w-full max-w-[520px] rounded-xl object-cover" />
            </Etapa>
            <Etapa n={3}>
              Open your first course.
              <Midia arquivo={arquivo(6)} tipo="foto" className="mt-3 aspect-[16/10] w-full max-w-[520px] rounded-xl object-cover" />
            </Etapa>
            <Etapa n={4}>
              Open the Whisky Maps.
              <Midia arquivo={arquivo(3)} tipo="foto" className="mt-3 aspect-[4/5] w-full max-w-[260px] rounded-xl object-cover" />
            </Etapa>
            <Etapa n={5}>Book a tasting or a tour when they open to members.</Etapa>
          </ol>
          <p className="mt-8 rounded-2xl border border-oak/30 p-5 text-[17px] leading-snug text-parchment/85">
            Buying as a gift? The access email comes to you instantly, ready to forward or print. They can change the login email to their own.
          </p>
        </div>
      </section>

      {/* 5. Meet your guide */}
      <section className="px-4 py-14 sm:px-8 sm:py-20">
        <div className="papel mx-auto grid max-w-[940px] items-center gap-8 rounded-[6px] px-6 py-10 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.9)] sm:grid-cols-[240px_1fr] sm:px-12 sm:py-12">
          <Midia arquivo={arquivo(1)} tipo="foto" className="aspect-[4/5] w-full max-w-[240px] rounded-2xl object-cover" />
          <div>
            <h2 className="font-display text-[clamp(28px,5.5vw,40px)] font-medium leading-tight text-ink">Meet your guide</h2>
            <ul className="mt-5 flex flex-col gap-2.5 text-[17px] leading-snug text-ink/85">
              <li>James Kennedy. Whisky enthusiast for over 20 years.</li>
              <li>Qualified Scottish Whisky Ambassador, trained at the Spirit of Speyside Whisky School.</li>
              <li>A tour guide all year round, running Tour Guide Scotland with his wife Lesley since 2017.</li>
            </ul>
            <p className="mt-5 font-display text-[22px] italic text-sepia">&ldquo;If you enjoy it, it&apos;s a good whisky.&rdquo;</p>
          </div>
        </div>
      </section>

      {/* 5b. Google reviews of James's tours (never presented as reviews of the Society) */}
      <section className="px-5 pb-6 sm:px-8">
        <div className="mx-auto max-w-[940px]">
          <h2 className="font-display text-[clamp(28px,5.5vw,40px)] font-medium leading-tight">What guests say after a tour with James</h2>
          <p className="mt-3 text-[17px] leading-snug text-parchment/80">Google reviews of his Tour Guide Scotland tours.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {AVALIACOES.map((a) => (
              <figure key={a.nome} className="flex flex-col justify-between gap-5 rounded-2xl border border-oak/35 bg-[#120c07]/55 p-5">
                <blockquote className="font-display text-[19px] italic leading-snug text-parchment">&ldquo;{a.texto}&rdquo;</blockquote>
                <figcaption className="text-[15px] leading-snug text-parchment/75">
                  <span className="block font-semibold text-parchment">{a.nome}</span>
                  {a.passeio}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The offer */}
      <section id="oferta" className="scroll-mt-4 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <h2 className="font-display text-[clamp(30px,6vw,44px)] font-medium leading-tight">One year in the Society</h2>
          <ul className="mt-6 flex flex-wrap gap-2 text-[14.5px]">
            {["Courses in order", "Four Whisky Maps", "New release news", "Members-only tour and tasting bookings", "The community"].map((x) => (
              <li key={x} className="rounded-full border border-oak/45 bg-[#120c07]/50 px-3.5 py-1.5 text-parchment/90">{x}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-display text-[64px] font-semibold leading-none">£97</p>
            <p className="text-[18px] text-parchment/75">for the year. About 27p a day.</p>
          </div>
          <p className="mt-3 text-[16.5px] text-parchment/75">Payment: one-off. No commitment, and your card won&apos;t be charged again.</p>
          <p className="mt-2 text-[16.5px] text-parchment/90"><strong className="text-oak-light">Enjoyed your year?</strong> Renew if you&apos;d like to, for only £47 a year afterwards.</p>
          <p className="mt-2 text-[16.5px] text-parchment/75">We keep the intake limited, so the community stays small enough to know each other&apos;s names.</p>

          <div className="mt-8">
            <JogoDaBussola aoMudarPremio={setPremio} />
          </div>

          <div className="mt-8 flex flex-col items-start gap-3">
            <BotaoComprar premio={premio} />
            <LinhaDoPremio premio={premio} />
            <a href={link127} className="text-[16px] text-parchment/80 underline decoration-oak/60 underline-offset-4">
              Or <strong>£127</strong> with the printed certificate, membership card and lapel pin, posted anywhere in the world
            </a>
          </div>

          <div className="mt-10 rounded-2xl border border-parchment/15 bg-[#120c07]/55 p-5">
            <p className="text-[15px] font-semibold uppercase tracking-[0.16em] text-smoke">Not for you if</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-[16.5px] text-parchment/80">
              <li>you want to be told which £500 bottle to collect;</li>
              <li>you enjoy the snobbery;</li>
              <li>you want a club that posts bottles to your door.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Refunds */}
      <section className="px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <h2 className="font-display text-[26px] font-medium">Refunds</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-parchment/80">
            No refunds, and here&apos;s the honest reason: your access starts the moment you pay, and you can see the whole Society straight away. That&apos;s why the price is one-off and nothing renews unless you choose to.
          </p>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="border-t border-oak/25 bg-[#100a06]/55 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <h2 className="font-display text-[clamp(28px,5.5vw,40px)] font-medium leading-tight">Questions</h2>
          <div className="mt-6 divide-y divide-parchment/10 border-y border-parchment/10">
            {FAQ.map(([p, r]) => (
              <details key={p} className="group py-1">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17.5px] font-semibold text-parchment [&::-webkit-details-marker]:hidden">
                  {p}
                  <ChevronDown size={20} className="shrink-0 text-oak-light transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-[17px] leading-relaxed text-parchment/80">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA and footer */}
      <section className="fundo-carta px-5 py-20 text-center sm:px-8 sm:py-28">
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-5">
          <h2 className="font-display text-[clamp(32px,7vw,52px)] font-medium leading-[1.08]">
            Stop reading other people&apos;s maps. <span className="text-oak-light">Start from your own dram.</span>
          </h2>
          <BotaoComprar premio={premio} />
          <LinhaDoPremio premio={premio} />
          <p className="text-[15px] text-parchment/70">Buying for someone? Same button. The gift email&apos;s ready to forward.</p>
        </div>
      </section>
      <footer className="border-t border-parchment/10 bg-[#0e0905] px-5 py-8 text-center text-[13.5px] leading-relaxed text-parchment/65">
        For adults of legal drinking age only: 18+ in the UK, 21+ in the US. Enjoy whisky responsibly.
        <br />© The Single Malt Appreciation Society.
      </footer>
    </main>
  )
}
