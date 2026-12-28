import type { Metadata } from "next"
import { Abertura, Botao, Fecho, JsonLd, Perguntas, Rotulo, Secao } from "@/components/site/ui"
import { CartoesKits } from "@/components/site/Kits"
import { NOME, SITE, emailPara } from "@/lib/site/dados"

export const metadata: Metadata = {
  title: "Whisky Tasting at Home: Private Whisky Tastings",
  description:
    "Book a private whisky tasting at home or a venue of your choice: a 5 region single malt tasting, a whisky cocktail masterclass, or old and rare drams. £99 per person.",
  alternates: { canonical: "/whisky-tastings" },
}

const PROVAS = [
  {
    id: "five-region",
    nome: "5 region whisky tasting",
    preco: "£99 per person",
    nota: "Minimum 6 guests. Book 10 or more and the booker goes free.",
    texto: [
      "The best introduction to single malt for newcomers or the merely curious. You and your friends taste a dram from each of Scotland's five whisky regions: the Lowlands, Campbeltown, Islay, the Highlands and Speyside.",
      "It finishes with a blind tasting quiz, and every guest gets a year's membership of the Society, presented with their certificate and members' pin badge.",
    ],
  },
  {
    id: "cocktail-masterclass",
    nome: "Whisky cocktail masterclass",
    preco: "£99 per person, or £50 added to the 5 region tasting",
    nota: "Includes a year's membership for every guest.",
    texto: [
      "Plenty of people have a love-hate relationship with whisky because of the strength of drinking it neat. Whisky makes a brilliant base for cocktails, because it complements the other ingredients so well.",
      "Some say good whisky is wasted in a cocktail. We think of it like a good restaurant: great chefs use great ingredients. We make five cocktails at your event, then you get to make your own.",
    ],
  },
  {
    id: "old-and-rare",
    nome: "Old and rare tasting",
    preco: "Price on request",
    nota: "Built around your preferences and budget per guest.",
    texto: [
      "For serious enthusiasts, or for impressing friends or colleagues. A curated selection of five old or rare expressions to enjoy and savour together.",
      "Because these bottles are available in small quantities, the selection changes. Tell us what you like and your budget, and we'll put it together.",
    ],
  },
]

const PERGUNTAS = [
  { p: "Where do the tastings take place?", r: "At your home or a venue of your choice. Tell us where you are and your date when you get in touch." },
  { p: "How many people do we need?", r: "The 5 region tasting is for 6 guests or more. Book 10 or more and the booker goes free." },
  { p: "Is membership really included?", r: "Yes. Every guest at the 5 region tasting gets a year's membership with a certificate and pin badge, and the cocktail masterclass includes a year's membership too." },
  { p: "Can we run a night ourselves?", r: <>Yes. We have two <a href="#host-it-yourself" className="text-oak-light underline underline-offset-4">printable kits</a> with a script to read from: Host Your Own Whisky Night, £19, and Cask No. 7, a whisky murder mystery, £24. You buy the whisky yourself.</> },
  { p: "How do we book?", r: "Email us with the tasting you'd like, your date, your location and the number of guests, and we'll come back to you." },
]

const DADOS = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Whisky tasting at home",
  provider: { "@type": "Organization", name: NOME, url: SITE },
  serviceType: "Private whisky tasting",
  offers: [
    { "@type": "Offer", name: "5 region whisky tasting", price: "99.00", priceCurrency: "GBP", url: `${SITE}/whisky-tastings#five-region` },
    { "@type": "Offer", name: "Whisky cocktail masterclass", price: "99.00", priceCurrency: "GBP", url: `${SITE}/whisky-tastings#cocktail-masterclass` },
  ],
}

export default function Provas() {
  return (
    <>
      <Abertura
        rotulo="Whisky tasting at home"
        titulo={<>A whisky tasting night <span className="text-oak-light">with friends, at your place.</span></>}
        intro={<p>Learn a little, laugh a lot, and sip some of Scotland&apos;s finest at home or a venue of your choice. Every guest goes home a member of the Society.</p>}
        imagem={<img src="/img/site/sala.webp" alt="A whisky tasting set up in a cosy lounge" width={1200} height={900} fetchPriority="high" className="w-full rounded-[18px] border border-oak/30 shadow-2xl" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Botao href={emailPara("Whisky tasting booking")}>Ask about a date</Botao>
          <Botao href="#five-region" variante="linha">See the tastings</Botao>
        </div>
        <p className="text-[16.5px] text-parchment/85">Rather run it yourself? <a href="#host-it-yourself" className="font-semibold text-oak-light underline underline-offset-4">See our printable kits, from £19</a></p>
      </Abertura>

      {PROVAS.map((p, i) => (
        <Secao key={p.id} id={p.id} fundo={i % 2 ? "liso" : "mundo"}>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Rotulo>Tasting {i + 1} of 3</Rotulo>
              <h2 className="mt-3 font-display text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.1]">{p.nome}</h2>
              <p className="mt-3 font-display text-[26px] text-oak-light">{p.preco}</p>
              <p className="mt-2 text-[15.5px] text-parchment/70">{p.nota}</p>
            </div>
            <div className="flex flex-col gap-4">
              {p.texto.map((t) => <p key={t} className="text-[17.5px] leading-relaxed text-parchment/88">{t}</p>)}
              <div><Botao href={emailPara(`Booking: ${p.nome}`)} variante="linha">Book this tasting</Botao></div>
            </div>
          </div>
        </Secao>
      ))}

      <Secao id="host-it-yourself" fundo="liso">
        <div className="mx-auto mb-10 max-w-[720px] text-center">
          <Rotulo>Printable kits</Rotulo>
          <h2 className="mt-3 font-display text-[clamp(30px,5vw,44px)] font-medium leading-[1.1]">Or host it <span className="text-oak-light">yourself.</span></h2>
          <p className="mt-4 text-[17.5px] leading-relaxed text-parchment/88">Print a kit, pour four small drams and read from the script. You pay once for the whole group, and you choose the bottles. Whisky isn&apos;t included.</p>
        </div>
        <CartoesKits />
      </Secao>

      <Secao fundo="carta">
        <div className="mx-auto max-w-[780px]">
          <h2 className="mb-6 text-center font-display text-[clamp(28px,4.6vw,40px)] font-medium">Tasting questions</h2>
          <Perguntas itens={PERGUNTAS} />
        </div>
      </Secao>

      <Fecho titulo={<>Can&apos;t get everyone together? <span className="text-oak-light">Start on your own.</span></>} />
      <JsonLd dados={DADOS} />
    </>
  )
}
