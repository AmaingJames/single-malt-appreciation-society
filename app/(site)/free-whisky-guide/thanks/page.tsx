import type { Metadata } from "next"
import { Check, Download } from "lucide-react"
import { Botao, Rotulo, Secao } from "@/components/site/ui"
import { GUIA_PDF } from "@/lib/site/dados"

export const metadata: Metadata = {
  title: "Your Free Whisky Guide",
  description: "Download Find Your Whisky, your free guide from The Single Malt Appreciation Society.",
  robots: { index: false, follow: true },
}

export default function GuiaObrigado() {
  return (
    <>
      <section className="fundo-carta px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-20">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5">
            <Rotulo>You&apos;re in</Rotulo>
            <h1 className="font-display text-[clamp(36px,7vw,58px)] font-medium leading-[1.05]">
              Your guide is <span className="text-oak-light">ready.</span>
            </h1>
            <p className="max-w-[54ch] text-[18.5px] leading-relaxed text-parchment/88">
              Download it now, pour a dram of a whisky you already enjoy, and start with the four steps on page 3. Save the PDF somewhere handy so you can come back to it.
            </p>
            <div>
              <a href={GUIA_PDF} download className="botao-latao inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-7 text-[17px] font-semibold">
                <Download size={20} aria-hidden /> Download Find Your Whisky (PDF)
              </a>
            </div>
            <p className="text-[14.5px] text-parchment/65">My newsletter will come from support@thesinglemaltappreciationsociety.com. If it lands in spam or promotions, move it to your inbox so you don&apos;t miss it.</p>
          </div>
          <div className="mx-auto w-full max-w-[300px]">
            <img src="/img/site/guia-capa.webp?v=2" alt="The cover of Find Your Whisky" width={800} height={1131} className="w-full rotate-[2deg] rounded-[10px] border border-oak/40 shadow-2xl" />
          </div>
        </div>
      </section>

      <Secao fundo="mundo">
        <div className="mx-auto flex max-w-[820px] flex-col gap-5">
          <Rotulo>When you&apos;ve found your bearing</Rotulo>
          <h2 className="font-display text-[clamp(28px,4.6vw,42px)] font-medium leading-[1.12]">The guide finds where you&apos;re standing. The Society shows you where to go next.</h2>
          <p className="text-[17.5px] leading-relaxed text-parchment/88">
            Inside The Single Malt Appreciation Society, you get the full Your Whisky Compass course, with the next steps from every bearing, and everything else members use to enjoy
            whisky more:
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Your Whisky Compass: all seven lessons",
              "The Whisky Maps: Scotland region by region, plus Irish, Japanese and bourbon",
              "Whisky News every week: the new releases worth knowing about",
              "The chance to book members-only tastings and tours (booked and paid separately)",
            ].map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl border border-oak/25 bg-peat-2/80 p-5 text-[16.5px] leading-relaxed">
                <Check size={20} className="mt-1 shrink-0 text-oak-light" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <p className="text-[17.5px] leading-relaxed text-parchment/88">A year&apos;s membership is £97, with access straight away. There&apos;s no commitment, and if you&apos;d like to renew it&apos;s only £47 a year afterwards.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Botao href="/membership">See what members get</Botao>
          </div>
        </div>
      </Secao>
    </>
  )
}
