import type { Metadata } from "next"
import { Abertura, Fecho, Rotulo, Secao } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "About Us: a Whisky Society Run by a Scottish Tour Guide",
  description:
    "The Single Malt Appreciation Society was started by James Kennedy, a Scottish whisky tour guide and qualified Scottish Whisky Ambassador, to make single malt welcoming for everyone.",
  alternates: { canonical: "/about" },
}

const EQUIPA = [
  {
    nome: "James Kennedy",
    papel: "Founder and Director of Education",
    img: "/img/site/james-retrato.webp",
    w: 800,
    h: 830,
    texto:
      "James loves everything about whisky: the process, the history, and especially the tasting. He's a qualified Scottish Whisky Ambassador, trained with the Spirit of Speyside Whisky School, and has been a whisky enthusiast for over 20 years. He runs Tour Guide Scotland, and guides whisky tours around Scotland all year.",
  },
  {
    nome: "Lesley Kennedy",
    papel: "Director of Membership",
    img: "/img/site/lesley.webp",
    w: 500,
    h: 564,
    texto: "Lesley looks after the Society's members, and she's our resident cocktail aficionado.",
  },
]

export default function Sobre() {
  return (
    <>
      <Abertura
        rotulo="About the Society"
        titulo={<>Whisky is to be enjoyed first. <span className="text-oak-light">The learning comes second.</span></>}
        intro={<p>We&apos;re a group of whisky lovers who want to share our knowledge and love of single malt with like-minded people around the world. When you taste whisky, there&apos;s no right or wrong way. Enjoy it the way you like it best.</p>}
      />

      <Secao fundo="mundo">
        <div className="mx-auto flex max-w-[760px] flex-col gap-5 text-[18px] leading-relaxed text-parchment/88">
          <Rotulo>How it started</Rotulo>
          <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.12] text-parchment">The guide who kept meeting the same guest</h2>
          <p>
            The Single Malt Appreciation Society was the brainchild of James Kennedy. James has been fascinated by single malt for most of his adult life, and running a tourism business in Scotland, whisky became one of the passions he shares on his tours.
          </p>
          <p>
            He noticed that lots of people enjoyed whisky, but many felt overwhelmed by all the regions and flavour profiles. So they stuck with one brand or one region and never went further.
          </p>
          <p>
            The Society is there to celebrate everyone who enjoys a dram of single malt, and to welcome those who are new to the wonderful world of whisky. It&apos;s built on one simple rule: if you enjoy it, it&apos;s a good whisky. Appreciation, not superiority.
          </p>
          <p>
            And because it&apos;s an education society, not a buying club, there are no bottles to push. Every recommendation is an honest one.
          </p>
        </div>
      </Secao>

      <Secao fundo="liso">
        <div className="text-center">
          <Rotulo>The people behind it</Rotulo>
          <h2 className="mt-3 font-display text-[clamp(28px,4.6vw,40px)] font-medium">Meet the team</h2>
        </div>
        <ul className="mx-auto mt-10 grid max-w-[920px] gap-6 md:grid-cols-2">
          {EQUIPA.map((p) => (
            <li key={p.nome} className="overflow-hidden rounded-2xl border border-oak/25 bg-peat-2">
              <img src={p.img} alt={`${p.nome}, ${p.papel}`} width={p.w} height={p.h} loading="lazy" className="aspect-[4/4] w-full object-cover object-top" />
              <div className="p-6">
                <h3 className="font-display text-[24px]">{p.nome}</h3>
                <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-oak-light">{p.papel}</p>
                <p className="mt-3 text-[16.5px] leading-relaxed text-parchment/82">{p.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </Secao>

      <Fecho />
    </>
  )
}
