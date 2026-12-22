import type { Metadata } from "next"
import { Abertura, Botao, Rotulo, Secao } from "@/components/site/ui"
import { emailPara } from "@/lib/site/dados"

export const metadata: Metadata = {
  title: "Shop: Whisky Society T-shirts and Hoodies",
  description: "Single Malt Appreciation Society T-shirts and hoodies: a whisky gift for the single malt fan in your life. Order by email.",
  alternates: { canonical: "/shop" },
}

const ITENS = [
  { nome: "Logo T-shirt", preco: "$34.99", texto: "Say it loud and say it proud. Sizes Small to XXL.", img: "/img/site/tshirt-preta.webp", w: 800, h: 534 },
  { nome: "Distressed tee", preco: "$34.99", texto: "A little more discreet, worn in and comfortable. Great with jeans or dressed up with an overshirt.", img: "/img/site/tshirt-cinza.webp", w: 800, h: 552 },
  { nome: "The hoodie", preco: "$49.99", texto: "An anytime hoodie that keeps you warm. Sizes Small to XXXL.", img: "/img/site/hoodie.webp", w: 700, h: 1050 },
]

export default function Loja() {
  return (
    <>
      <Abertura
        rotulo="Shop"
        titulo={<>Society T-shirts <span className="text-oak-light">and hoodies.</span></>}
        intro={<p>Wear the Society&apos;s still. To order, email us with the item, your size and your postal address, and we&apos;ll come back to you.</p>}
      />
      <Secao fundo="liso">
        <ul className="grid gap-5 md:grid-cols-3">
          {ITENS.map((i) => (
            <li key={i.nome} className="flex flex-col overflow-hidden rounded-2xl border border-oak/25 bg-peat-2">
              <img src={i.img} alt={`Single Malt Appreciation Society ${i.nome.toLowerCase()}`} width={i.w} height={i.h} loading="lazy" className="aspect-square w-full bg-[#1a120c] object-contain" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-[22px]">{i.nome}</h2>
                <p className="mt-1 font-display text-[24px] text-oak-light">{i.preco}</p>
                <p className="mt-2 flex-1 text-[16px] leading-relaxed text-parchment/80">{i.texto}</p>
                <Botao href={emailPara(`Order: ${i.nome}`)} variante="linha" className="mt-5 w-full">Order by email</Botao>
              </div>
            </li>
          ))}
        </ul>
      </Secao>
      <Secao fundo="carta">
        <div className="flex flex-col items-center gap-4 text-center">
          <Rotulo>Looking for a whisky gift?</Rotulo>
          <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium">Give a year in the Society</h2>
          <p className="max-w-[52ch] text-[17.5px] text-parchment/85">The gift email arrives instantly, ready to forward or print. £97, or £127 with a printed certificate, card and lapel pin. No commitment afterwards, and only £47 a year if they&apos;d like to renew.</p>
          <Botao href="/whisky-gifts">See whisky gifts</Botao>
        </div>
      </Secao>
    </>
  )
}
