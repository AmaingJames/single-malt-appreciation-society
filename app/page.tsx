import Image from "next/image"
import BotaoDeEntrada from "@/components/BotaoDeEntrada"
import AtalhoJaPassei from "@/components/AtalhoJaPassei"
import { TOQUE } from "@/lib/sons"

export default function Home() {
  return (
    <main className="relative flex h-dvh overflow-hidden bg-peat">
      {/* the hero: the map, the dram and the compass on the desk (photo) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[34dvh] [@media(max-height:720px)_and_(max-width:1023px)]:top-[44dvh] lg:inset-y-0 lg:left-auto lg:right-0 lg:top-0 lg:w-[58%]" aria-hidden>
        <Image
          src="/img/mesa.webp"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-[62%_38%] [@media(max-height:720px)_and_(max-width:1023px)]:object-[62%_14%] lg:object-[50%_64%]"
        />
        {/* phone: the photo rises out of the dark; computer: it fades in from the words on the left */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--peat)_0%,rgb(22_15_10/0.82)_14%,rgb(22_15_10/0.25)_42%,transparent_60%)] lg:bg-[linear-gradient(90deg,var(--peat)_0%,rgb(22_15_10/0.7)_22%,rgb(22_15_10/0.1)_55%,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col justify-start px-6 pt-[max(28px,5dvh)] sm:px-10 lg:justify-center lg:pt-0">
        <div className="flex flex-col gap-4 [text-shadow:0_1px_14px_rgb(10_6_3/0.75)] sm:gap-5 lg:max-w-[46%]">
          <p className="subir font-display text-[15px] text-parchment/80">
            The Single Malt Appreciation Society
          </p>
          <h1 className="subir font-display text-[clamp(30px,8.4vw,44px)] font-medium leading-[1.06] tracking-[-0.01em] text-parchment [animation-delay:.08s] sm:text-[clamp(40px,6.4vw,58px)] lg:text-[clamp(46px,4.4vw,66px)]">
            You read the tasting notes. You taste the glass.{" "}
            <span className="text-oak-light">It just tastes like{" "}whisky.</span>
          </h1>
          <p className="subir max-w-[34ch] text-[17px] leading-snug text-parchment/90 [animation-delay:.16s] sm:text-[19px] lg:max-w-[38ch] lg:text-[21px]">
            It&apos;s not your palate. James, a whisky guide in Scotland, wants a minute to show you why, and where you actually are.
          </p>

          <div className="subir mt-1 flex flex-col items-start gap-3 [animation-delay:.24s]">
            <p className="flex items-center gap-2 text-[13.5px] text-parchment/80">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
              Sound on. He&apos;s calling from Scotland.
            </p>
            <BotaoDeEntrada
              destino="/call"
              som={TOQUE}
              className="botao-latao inline-flex min-h-[54px] items-center gap-3 rounded-full px-7 text-[17px] font-semibold [text-shadow:none] transition-transform active:scale-[0.98] sm:text-[18px]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m16 13 5.2 3.1a.5.5 0 0 0 .8-.4V8.3a.5.5 0 0 0-.8-.4L16 11" /><rect x="2" y="6" width="14" height="12" rx="2" /></svg>
              Take James&apos;s call
            </BotaoDeEntrada>
            <p className="text-[14px] text-parchment/80">Buying for a whisky lover? This finds their dram too.</p>
            <AtalhoJaPassei className="text-[13px] text-parchment/75 underline underline-offset-4">
              Been here before? Straight to the Society
            </AtalhoJaPassei>
          </div>
        </div>
      </div>
    </main>
  )
}
