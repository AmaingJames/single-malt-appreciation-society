import BotaoDeEntrada from "@/components/BotaoDeEntrada"
import AtalhoJaPassei from "@/components/AtalhoJaPassei"
import { CopoNoCartao } from "@/components/objetos"
import { TOQUE } from "@/lib/sons"

export default function Home() {
  return (
    <main className="fundo-mundo relative flex h-dvh items-center overflow-hidden">
      {/* the hero object: the glass on the tasting card */}
      <div className="pointer-events-none absolute -bottom-[6%] -right-[16%] w-[74%] max-w-[520px] opacity-30 sm:opacity-45 lg:hidden" aria-hidden>
        <CopoNoCartao prefixo="m" className="h-auto w-full" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-6 sm:gap-5 sm:px-10 lg:flex-row lg:items-center lg:gap-10">
        <div className="flex flex-col gap-4 sm:gap-5 lg:flex-1">
          <p className="subir font-display text-[15px] text-parchment/75">
            The Single Malt Appreciation Society
          </p>
          <h1 className="subir font-display text-[clamp(30px,8.4vw,44px)] font-medium leading-[1.06] tracking-[-0.01em] text-parchment [animation-delay:.08s] sm:text-[clamp(40px,6.4vw,58px)] lg:max-w-[15ch] lg:text-[clamp(48px,4.6vw,68px)]">
            You read the tasting notes. You taste the glass.{" "}
            <span className="text-oak-light">It just tastes like{" "}whisky.</span>
          </h1>
          <p className="subir max-w-[34ch] text-[17px] leading-snug text-parchment/85 [animation-delay:.16s] sm:text-[19px] lg:max-w-[38ch] lg:text-[21px]">
            It&apos;s not your palate. James, a whisky guide in Scotland, wants a minute to show you why, and where you actually are.
          </p>

          <div className="subir mt-1 flex flex-col items-start gap-3 [animation-delay:.24s]">
            <p className="flex items-center gap-2 text-[13.5px] text-parchment/70">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
              Sound on. He&apos;s calling from Scotland.
            </p>
            <BotaoDeEntrada
              destino="/call"
              som={TOQUE}
              className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-verdigris px-7 text-[17px] font-semibold text-on-verdigris shadow-[0_8px_20px_-10px_rgb(0_0_0/0.7)] transition-transform active:scale-[0.98] sm:text-[18px]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m16 13 5.2 3.1a.5.5 0 0 0 .8-.4V8.3a.5.5 0 0 0-.8-.4L16 11" /><rect x="2" y="6" width="14" height="12" rx="2" /></svg>
              Take James&apos;s call
            </BotaoDeEntrada>
            <p className="text-[14px] text-parchment/70">Buying for a whisky lover? This finds their dram too.</p>
            <AtalhoJaPassei className="text-[13px] text-parchment/65 underline underline-offset-4">
              Been here before? Straight to the Society
            </AtalhoJaPassei>
          </div>
        </div>
        <div className="pointer-events-none hidden lg:flex lg:flex-1 lg:justify-center" aria-hidden>
          <CopoNoCartao prefixo="d" className="h-[min(74dvh,620px)] w-auto" />
        </div>
      </div>
    </main>
  )
}
