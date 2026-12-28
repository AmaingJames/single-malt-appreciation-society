import type { Metadata } from "next"
import { Check } from "lucide-react"
import { Perguntas, Rotulo, Secao } from "@/components/site/ui"
import { FormularioGuia } from "@/components/site/FormularioGuia"

export const metadata: Metadata = {
  title: "Free Whisky Tasting Guide: Find Your Whisky",
  description:
    "A free guide from Scottish Whisky Ambassador James Kennedy: four simple tasting steps, how to find your own words, the Whisky Compass, and printable tasting cards. No snobbery.",
  alternates: { canonical: "/free-whisky-guide" },
}

const DENTRO = [
  ["Four simple steps", "Look, nose, sip, wait. The easy way to taste any whisky, and why you should never take a big sniff."],
  ["Finding your own words", "Why \"it just tastes like whisky\" is a normal place to start, and four words that get you past it."],
  ["The Whisky Compass", "Find your bearing: Smoke and Sea, Honey and Orchard, Sherry and Spice, or the Open Road. Then read any label in seconds."],
  ["Printable tasting cards", "Fill one in every time you try a new dram, and build your own map of what you like."],
]

const PERGUNTAS = [
  { p: "Is it really free?", r: "Yes. Pop in your name and email and the guide is yours to download straight away." },
  { p: "What else will I get?", r: "James's whisky newsletter: new releases worth knowing about, tasting tips and news from the Society. Some emails will tell you about Society membership. You can unsubscribe in one click whenever you like." },
  { p: "I'm new to whisky. Is it for me?", r: "Yes. The guide was written for people who enjoy a dram but feel they're missing something when they read the tasting notes. You only need a bottle you already like." },
  { p: "I already know my whisky. Will I get anything from it?", r: "The Whisky Compass is a quick way to place any bottle and choose your next one, and the tasting cards are handy however long you've been drinking single malt." },
  { p: "Do I need to live in Scotland?", r: "No. It's a PDF, so you can read it or print it anywhere in the world." },
]

export default function GuiaGratis() {
  return (
    <>
      <section className="fundo-carta px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5">
            <Rotulo>Free guide</Rotulo>
            <h1 className="font-display text-[clamp(36px,7vw,58px)] font-medium leading-[1.05]">
              &ldquo;It just tastes like whisky.&rdquo; <span className="text-oak-light">Not for long.</span>
            </h1>
            <div className="max-w-[54ch] text-[18.5px] leading-relaxed text-parchment/88">
              <p>
                Get <strong className="text-parchment">Find Your Whisky</strong>, a free 7-page guide from Scottish Whisky Ambassador James Kennedy. Learn to taste whisky
                simply, work out what you actually like, and choose your next dram with confidence. No snobbery.
              </p>
            </div>
            <FormularioGuia />
          </div>
          <div className="relative mx-auto w-full max-w-[250px] sm:max-w-[360px]">
            <img src="/img/site/guia-capa.webp?v=2" alt="The cover of the free guide, Find Your Whisky" width={800} height={1131} fetchPriority="high" className="w-full rotate-[2deg] rounded-[10px] border border-oak/40 shadow-2xl" />
          </div>
        </div>
      </section>

      <Secao fundo="liso">
        <Rotulo>What&apos;s inside</Rotulo>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {DENTRO.map(([t, x]) => (
            <li key={t} className="flex gap-3 rounded-2xl border border-oak/25 bg-peat-2 p-6">
              <Check size={22} className="mt-1 shrink-0 text-oak-light" aria-hidden />
              <div>
                <h2 className="font-display text-[20px]">{t}</h2>
                <p className="mt-1 text-[16.5px] leading-relaxed text-parchment/80">{x}</p>
              </div>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao fundo="mundo">
        <div className="grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <img src="/img/site/james-retrato.webp" alt="James Kennedy, founder of The Single Malt Appreciation Society" width={800} height={830} loading="lazy" className="mx-auto w-full max-w-[320px] rounded-[18px] border border-oak/30 shadow-2xl" />
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium leading-[1.12]">Whisky usually gets taught backwards</h2>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">
              You&apos;re handed someone else&apos;s tasting notes and asked to find apple and vanilla in your glass. If you can&apos;t, it feels like you&apos;ve failed a test.
              It&apos;s not your palate. This guide starts from the whisky <em>you</em> already enjoy, and goes out from there.
            </p>
            <p className="text-[17.5px] leading-relaxed text-parchment/88">
              I&apos;m James Kennedy. I&apos;m a qualified Scottish Whisky Ambassador, I trained with the Spirit of Speyside Whisky School, and I guide whisky tours around
              Scotland all year. I started the Society on one rule: <strong className="text-parchment">if you enjoy it, it&apos;s a good whisky.</strong>
            </p>
          </div>
        </div>
      </Secao>

      <Secao fundo="liso">
        <div className="mx-auto max-w-[780px]">
          <h2 className="mb-6 text-center font-display text-[clamp(28px,4.6vw,40px)] font-medium">Questions</h2>
          <Perguntas itens={PERGUNTAS} />
        </div>
      </Secao>

      <section className="fundo-carta px-5 py-20 sm:px-8">
        <div className="mx-auto flex max-w-[560px] flex-col items-center gap-5 text-center">
          <h2 className="font-display text-[clamp(30px,6vw,44px)] font-medium leading-[1.08]">
            Pour a dram. <span className="text-oak-light">Get the guide.</span>
          </h2>
          <div className="w-full text-left"><FormularioGuia id="guia-2" /></div>
        </div>
      </section>
    </>
  )
}
