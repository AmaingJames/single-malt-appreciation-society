import type { Metadata } from "next"
import { Check } from "lucide-react"
import { Abertura, Botao, Fecho, JsonLd, Perguntas, Rotulo, Secao } from "@/components/site/ui"
import { FUNIL, LOGIN, NOME, SITE } from "@/lib/site/dados"
import { ENTREGA_POR_EMAIL, SEM_DEVOLUCAO } from "@/lib/site/ofertas"
import { LINK_97, LINK_127, LINK_BUSINESS, LINK_LIFETIME } from "@/lib/oferta"
import { VideoPromo } from "@/components/site/VideoPromo"

export const metadata: Metadata = {
  title: "Whisky Society Membership",
  description:
    "Join a single malt whisky society with no snobbery. Courses, Whisky Maps, new release news and members-only tastings and tours. £97 for the year, then only £47 a year if you choose to renew.",
  alternates: { canonical: "/membership" },
}

type Opcao = { nome: string; preco: string; nota: string; inclui: string[]; botao: string; href: string; destaque?: boolean; aviso?: string }

const OPCOES: Opcao[] = [
  {
    nome: "Digital membership",
    preco: "£97",
    nota: "One-off payment for a year. No commitment. Renew for only £47 a year, if you like.",
    inclui: ["Whisky courses, with more added as the Society grows", "The Whisky Maps: Scotland, Irish, Japanese and bourbon", "New release news", "Members-only tastings and distillery tours (booked separately)", "Your login arrives instantly by email"],
    botao: "Start with James's call",
    href: FUNIL,
    destaque: true,
  },
  {
    nome: "Membership + printed pack",
    preco: "£127",
    nota: "One-off payment for a year, posted anywhere in the world. Renew for only £47 a year, if you like.",
    inclui: ["Everything in the digital membership", "A printed certificate of membership", "A membership card", "A Society lapel pin", "Something to frame, or to wrap as a present"],
    botao: "Join with the printed pack",
    href: LINK_127,
  },
  {
    nome: "Lifetime membership",
    preco: "£299",
    nota: "One-off payment. For serious single malt fans.",
    inclui: ["Everything in the membership, for life", "10% off a whisky tour", "10% off future merchandise", "Your name on our Founding Members page"],
    botao: "Join for life",
    href: LINK_LIFETIME,
  },
  {
    nome: "Business membership",
    preco: "£199",
    nota: "One-off payment for a year. For whisky and luxury businesses.",
    inclui: ["Everything in the membership", "A listing on our recommended suppliers list", "Share your events and offers in the members' area", "Use of our verified partner branding", "Training on marketing your business"],
    botao: "Join as a business",
    href: LINK_BUSINESS,
  },
]

const PERGUNTAS = [
  { p: "Does it renew automatically?", r: "No. Every membership is a one-off payment, so there's no commitment and you won't be charged again." },
  { p: "What happens at the end of my year?", r: "It's up to you. If you'd like to stay, you can renew your digital or printed pack membership for only £47 a year. If not, it simply comes to an end and there's nothing to cancel." },
  { p: "I'm new to whisky. Is it for me?", r: "Yes. The Society was set up for people who want to understand whisky without the snobbery, and no question is too basic." },
  { p: "I already know a fair bit. Will I get anything from it?", r: "Along with the courses you get new release news, the Whisky Maps, a society of people who love the same thing, and the only way onto the members-only tastings and distillery tours." },
  { p: "Do I need to live in Scotland?", r: "No. The Society is online, so members join from anywhere. The printed pack ships worldwide." },
  { p: "Are the tastings and distillery tours included?", r: "Membership is the only way to book them. Each tasting or tour is booked and paid for separately." },
  { p: "Do I have to buy whisky through you?", r: "No. There's nothing to sell. The Society is for learning about whisky and enjoying it." },
  { p: "Can I get a refund?", r: "No. Your access starts as soon as the email arrives, so memberships aren't refundable." },
  { p: "Where do I log in?", r: <>At the <a href={LOGIN} className="text-oak-light underline underline-offset-4">members&apos; login page</a>, with the details in your access email.</> },
]

const PRODUTO = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${NOME} membership`,
  description: "A year in an online single malt whisky society: courses, Whisky Maps, new release news and members-only tastings and tours.",
  brand: { "@type": "Brand", name: NOME },
  image: `${SITE}/img/cartao-membro.webp`,
  offers: [
    { "@type": "Offer", name: "Digital membership", price: "97.00", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${SITE}/membership`, hasMerchantReturnPolicy: SEM_DEVOLUCAO, shippingDetails: ENTREGA_POR_EMAIL },
    { "@type": "Offer", name: "Membership + printed pack", price: "127.00", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${SITE}/membership`, hasMerchantReturnPolicy: SEM_DEVOLUCAO },
    { "@type": "Offer", name: "Lifetime membership", price: "299.00", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${SITE}/membership`, hasMerchantReturnPolicy: SEM_DEVOLUCAO, shippingDetails: ENTREGA_POR_EMAIL },
    { "@type": "Offer", name: "Business membership", price: "199.00", priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${SITE}/membership`, hasMerchantReturnPolicy: SEM_DEVOLUCAO, shippingDetails: ENTREGA_POR_EMAIL },
  ],
}

export default function Associacao() {
  return (
    <>
      <Abertura
        rotulo="Membership"
        titulo={<>Join a whisky society <span className="text-oak-light">with no snobbery.</span></>}
        intro={<p>Learn what you like in a glass and why, from a guide who&apos;s in Scotland&apos;s distilleries every week. Each intake is limited, so the Society stays full of people who genuinely love their whisky.</p>}
        imagem={<div className="relative mx-auto w-full max-w-[380px]"><img src="/img/site/certificado.webp" alt="A Single Malt Appreciation Society certificate of membership" width={900} height={1200} fetchPriority="high" className="w-full rounded-[18px] border border-oak/30 shadow-2xl" /><img src="/img/site/pin-close.webp" alt="The Single Malt Appreciation Society lapel pin, part of the printed pack" width={400} height={400} loading="lazy" className="absolute -bottom-5 -right-3 sm:-right-8 aspect-square w-[32%] rounded-full border-2 border-oak-light/70 object-cover shadow-2xl" /></div>}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Botao href={FUNIL}>Start with James&apos;s call</Botao>
          <Botao href="#options" variante="linha">See the options</Botao>
        </div>
      </Abertura>

      <VideoPromo />

      <Secao fundo="mundo">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Rotulo>How joining works</Rotulo>
            <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.12]">Start from the dram you already enjoy</h2>
            <ol className="flex flex-col gap-4 text-[17.5px] leading-relaxed text-parchment/88">
              <li><strong className="text-parchment">1. Take James&apos;s call.</strong> A one-minute video from Scotland on why the tasting notes never matched your glass.</li>
              <li><strong className="text-parchment">2. Fill in your tasting card.</strong> Four taps, no wrong answers. It shows where you are on the whisky map.</li>
              <li><strong className="text-parchment">3. Join.</strong> Pay once, and your login arrives by email straight away.</li>
            </ol>
          </div>
          <img src="/img/plataforma-membros-2.webp" alt="The members' platform" width={1200} height={694} loading="lazy" className="w-full self-center rounded-[16px] border border-oak/30 shadow-2xl" />
        </div>
      </Secao>

      <Secao fundo="liso" id="options">
        <div className="flex flex-col gap-3 text-center">
          <Rotulo>Membership options</Rotulo>
          <h2 className="font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">Choose your membership</h2>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {OPCOES.map((o) => (
            <li key={o.nome} className={`flex flex-col rounded-2xl border p-7 ${o.destaque ? "border-oak-light/70 bg-[#1d130b]" : "border-oak/25 bg-peat-2"}`}>
              <h3 className="font-display text-[24px]">{o.nome}</h3>
              <p className="mt-2 font-display text-[40px] leading-none text-oak-light">{o.preco}</p>
              <p className="mt-2 text-[15px] text-parchment/70">{o.nota}</p>
              <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                {o.inclui.map((i) => (
                  <li key={i} className="flex gap-2.5 text-[16.5px] leading-snug text-parchment/88">
                    <Check size={18} className="mt-0.5 shrink-0 text-oak-light" aria-hidden />{i}
                  </li>
                ))}
              </ul>
              <Botao href={o.href} variante={o.destaque ? "latao" : "linha"} className="mt-6 w-full">{o.botao}</Botao>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-[15px] text-parchment/65">
          Prefer to skip the call? <a href={LINK_97} className="text-oak-light underline underline-offset-4">Go straight to the £97 checkout</a>.
        </p>
      </Secao>

      <Secao fundo="mundo">
        <div className="mx-auto max-w-[780px]">
          <h2 className="mb-6 text-center font-display text-[clamp(28px,4.6vw,40px)] font-medium">Questions about membership</h2>
          <Perguntas itens={PERGUNTAS} />
        </div>
      </Secao>

      <Fecho />
      <JsonLd dados={PRODUTO} />
    </>
  )
}
