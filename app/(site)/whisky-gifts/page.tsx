import type { Metadata } from "next"
import { Check } from "lucide-react"
import { Abertura, Botao, JsonLd, Perguntas, Rotulo, Secao } from "@/components/site/ui"
import { EMAIL, NOME, PRESENTE_97, PRESENTE_127, SITE } from "@/lib/site/dados"
import { ENTREGA_POR_EMAIL, SEM_DEVOLUCAO } from "@/lib/site/ofertas"

export const metadata: Metadata = {
  title: "Whisky Gifts: a Whisky Society Membership",
  description:
    "The whisky gift that can't be the wrong bottle: a year in a no-snobbery single malt society. Arrives instantly by email. £97, or £127 with a printed certificate, card and lapel pin.",
  alternates: { canonical: "/whisky-gifts" },
}

const PERGUNTAS = [
  { p: "When does it arrive?", r: "Instantly, to your inbox, ready to forward or print. Buy it on Christmas Eve and it's still on time." },
  { p: "They're new to whisky. Is it right for them?", r: "Yes. The Society was set up for people who want to understand whisky without the snobbery, and no question is too basic." },
  { p: "They already know a lot about whisky. Will they get anything from it?", r: "Yes. Along with the courses, members get new release news, the Whisky Maps, a society of people who love the same thing, and the only way onto the members-only tastings and distillery tours." },
  { p: "How do they log in?", r: "You pass on the login details with the gift note. Once they're in, they can change the account email to their own, so it's all theirs." },
  { p: "Do they need to live in Scotland?", r: "No. The Society is online, so members join from anywhere. The printed pack ships worldwide." },
  { p: "Does it renew automatically?", r: "No. It's a one-off payment, so your card won't be charged again. If they'd like to stay on at the end of their year, they can renew for only £47 a year. There's no commitment for either of you." },
  { p: "Do they have to buy whisky through you?", r: "No. There's nothing to sell. The Society is for learning about whisky and enjoying it." },
  { p: "Are the tastings and distillery tours included?", r: "Membership is the only way to book them. Each tasting or tour is booked and paid for separately." },
  { p: "Can I get a refund?", r: "No. Access starts as soon as the email arrives, so memberships aren't refundable." },
]

const DADOS = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: `${NOME} gift membership`,
      description: "A year in an online single malt whisky society, given as a gift. The gift email arrives instantly.",
      brand: { "@type": "Brand", name: NOME },
      image: `${SITE}/img/cartao-membro.webp`,
      offers: [
        { "@type": "Offer", name: "Digital gift membership", price: "97.00", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${SITE}/whisky-gifts`, hasMerchantReturnPolicy: SEM_DEVOLUCAO, shippingDetails: ENTREGA_POR_EMAIL },
        { "@type": "Offer", name: "Gift membership + printed pack", price: "127.00", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${SITE}/whisky-gifts`, hasMerchantReturnPolicy: SEM_DEVOLUCAO },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: PERGUNTAS.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
    },
  ],
}

export default function Presentes() {
  return (
    <>
      <Abertura
        rotulo="Whisky gifts"
        titulo={<>Don&apos;t guess the bottle. <span className="text-oak-light">Give them the Society.</span></>}
        intro={<p>A year in the Single Malt Appreciation Society, the no-snobbery whisky society run by Scottish whisky tour guide James Kennedy. The gift email arrives instantly, ready to forward or print.</p>}
        imagem={<img src="/img/cartao-membro.webp" alt="The printed membership card and certificate" width={1200} height={800} fetchPriority="high" className="w-full rounded-[18px] border border-oak/30 shadow-2xl" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Botao href={PRESENTE_97}>Gift a membership, £97</Botao>
          <Botao href="#choose" variante="linha">See both gifts</Botao>
        </div>
        <p className="text-[14.5px] text-parchment/70">Run by a qualified Scottish Whisky Ambassador · Members in any country · Limited intake</p>
      </Abertura>

      <Secao fundo="mundo">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.12]">Buying whisky for a whisky lover is a gamble</h2>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">They know their Speyside from their Islay. You might not. And whisky is personal: the bottle one person loves, another can&apos;t stand, whatever it cost.</p>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">So give them something that can&apos;t be the wrong bottle.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.12]">A year inside a whisky society with no snobbery</h2>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">It&apos;s built on one rule: <strong className="text-parchment">if you enjoy it, it&apos;s a good whisky.</strong> No one here is trying to prove they can taste more than you. And there&apos;s nothing to sell, so every recommendation is an honest one.</p>
          </div>
        </div>
      </Secao>

      <Secao fundo="liso">
        <Rotulo>What their membership includes</Rotulo>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Whisky courses from a working guide", "Single malt explained clearly, with more courses added as the Society grows."],
            ["New release news", "They'll hear what's worth trying before they spend money on it."],
            ["The Whisky Maps", "Distilleries, places to stay and places to eat across Scotland, plus maps for Irish, Japanese and bourbon whiskey."],
            ["Members-only tastings and tours", "Tutored tastings and tours of Scotland's whisky regions that only members can book (each booked and paid for separately)."],
          ].map(([t, x]) => (
            <li key={t} className="flex gap-3 rounded-2xl border border-oak/25 bg-peat-2 p-6">
              <Check size={22} className="mt-1 shrink-0 text-oak-light" aria-hidden />
              <div><h3 className="font-display text-[20px]">{t}</h3><p className="mt-1 text-[16.5px] leading-relaxed text-parchment/80">{x}</p></div>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao fundo="mundo">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-4">
            <Rotulo>How the gift works</Rotulo>
            <ol className="flex flex-col gap-3 text-[17.5px] leading-relaxed text-parchment/88">
              <li><strong className="text-parchment">1. Choose the gift.</strong> Digital membership, or digital plus the printed certificate, card and lapel pin.</li>
              <li><strong className="text-parchment">2. Check out.</strong></li>
              <li><strong className="text-parchment">3. The gift email arrives in your inbox instantly.</strong> Forward it to them, or print it and put it in a card.</li>
            </ol>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">Left it late? It doesn&apos;t matter. The email arrives the moment you buy, so it&apos;s never late.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[320px]">
            <img src="/img/site/certificado.webp" alt="A certificate of membership, part of the printed pack" width={900} height={1200} loading="lazy" className="w-full rounded-[18px] border border-oak/30 shadow-2xl" />
            <img src="/img/site/pin-close.webp" alt="The Single Malt Appreciation Society lapel pin, part of the printed pack" width={400} height={400} loading="lazy" className="absolute -bottom-5 -right-4 sm:-right-8 aspect-square w-[34%] rounded-full border-2 border-oak-light/70 object-cover shadow-2xl" />
          </div>
        </div>
      </Secao>

      <Secao fundo="carta" id="choose">
        <h2 className="text-center font-display text-[clamp(30px,5vw,44px)] font-medium">Choose their gift</h2>
        <div className="mx-auto mt-10 grid max-w-[900px] gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-oak-light/60 bg-[#1d130b] p-7">
            <h3 className="font-display text-[24px]">Digital membership</h3>
            <p className="mt-2 font-display text-[42px] leading-none text-oak-light">£97</p>
            <p className="mt-3 flex-1 text-[16.5px] leading-relaxed text-parchment/85">A full year in the Society. Access arrives instantly by email. No commitment afterwards, and only £47 a year if they&apos;d like to stay on.</p>
            <Botao href={PRESENTE_97} className="mt-6 w-full">Gift the digital membership</Botao>
          </div>
          <div className="flex flex-col rounded-2xl border border-oak/30 bg-peat-2 p-7">
            <h3 className="font-display text-[24px]">Membership + printed pack</h3>
            <p className="mt-2 font-display text-[42px] leading-none text-oak-light">£127</p>
            <p className="mt-3 flex-1 text-[16.5px] leading-relaxed text-parchment/85">Everything in the digital membership, plus a printed certificate of membership, a membership card and a Society lapel pin, posted anywhere in the world. Ideal if you want something to wrap.</p>
            <Botao href={PRESENTE_127} variante="linha" className="mt-6 w-full">Gift it with the printed pack</Botao>
          </div>
        </div>
        <p className="mt-6 text-center text-[15px] text-parchment/70">After you pay, email <a href={`mailto:${EMAIL}`} className="text-oak-light underline underline-offset-4 [overflow-wrap:anywhere]">{EMAIL}</a> with the postal address for the printed pack.</p>
      </Secao>

      <Secao fundo="mundo">
        <div className="mx-auto max-w-[780px]">
          <h2 className="mb-6 text-center font-display text-[clamp(28px,4.6vw,40px)] font-medium">Questions givers ask</h2>
          <Perguntas itens={PERGUNTAS} />
        </div>
      </Secao>

      <section className="fundo-carta px-5 py-20 text-center sm:px-8">
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-5">
          <h2 className="font-display text-[clamp(30px,6vw,46px)] font-medium leading-[1.08]">Give them a year of whisky <span className="text-oak-light">they&apos;ll understand.</span></h2>
          <p className="text-[18px] leading-relaxed text-parchment/85">No snobbery, a guide who knows Scotland&apos;s distilleries, and a place in a society with a limited intake.</p>
          <Botao href={PRESENTE_97}>Gift a membership, £97</Botao>
        </div>
      </section>
      <JsonLd dados={DADOS} />
    </>
  )
}
