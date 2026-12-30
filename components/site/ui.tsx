// Building blocks of the public website, in the funnel's look (oak desk, sea chart, parchment, brass).
// Server components only: the pages ship as plain HTML, with no client JavaScript of their own.

import type { ReactNode } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { EMAIL, FACEBOOK, FUNIL, INSTAGRAM, LOGIN, MENU, NOME } from "@/lib/site/dados"

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-40 border-b border-oak/25 bg-[#100a06]/92 backdrop-blur supports-[backdrop-filter]:bg-[#100a06]/80">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* a plain link: the main host serves "/" from /home, which client navigation would not know */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="flex min-w-0 items-center gap-3" aria-label={`${NOME}, home`}>
          <img src="/img/logo.webp" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full" />
          <span className="flex flex-col font-display text-[15px] leading-[1.1] sm:block sm:text-[18px] sm:leading-tight">
            <span>The Single Malt </span><span className="text-oak-light">Appreciation Society</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} className="text-[15px] text-parchment/85 transition-colors hover:text-oak-light">
              {m.rotulo}
            </Link>
          ))}
          <a href={FUNIL} className="botao-latao inline-flex min-h-[42px] items-center rounded-full px-5 text-[15px] font-semibold">
            Join
          </a>
        </nav>
        <details className="group relative lg:hidden">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-oak/40 [&::-webkit-details-marker]:hidden" aria-label="Menu">
            <Menu size={22} className="group-open:hidden" aria-hidden />
            <X size={22} className="hidden group-open:block" aria-hidden />
          </summary>
          <nav aria-label="Main" className="absolute right-0 top-14 w-[min(86vw,320px)] rounded-2xl border border-oak/35 bg-[#120c07] p-3 shadow-2xl">
            {MENU.map((m) => (
              <Link key={m.href} href={m.href} className="block rounded-xl px-4 py-3 text-[17px] hover:bg-oak/10">
                {m.rotulo}
              </Link>
            ))}
            <a href={FUNIL} className="botao-latao mt-2 flex min-h-[50px] items-center justify-center rounded-full text-[17px] font-semibold">
              Join the Society
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export function Rodape() {
  const ano = 2026
  return (
    <footer className="border-t border-parchment/10 bg-[#0e0905] px-5 py-12 text-[15px] text-parchment/70 sm:px-8">
      <div className="mx-auto grid max-w-[1160px] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-[20px] text-parchment">{NOME}</p>
          <p className="mt-2 max-w-[38ch] leading-relaxed">A whisky society with no snobbery. If you enjoy it, it&apos;s a good whisky.</p>
          <p className="mt-4">
            <a href={`mailto:${EMAIL}`} className="text-oak-light underline-offset-4 hover:underline">{EMAIL}</a>
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6">
            <a href={FACEBOOK} className="inline-flex min-h-[44px] items-center gap-2 hover:text-oak-light">
              <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-1.6 19.87v-6.99H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.45h-1.25c-1.23 0-1.6.76-1.6 1.54V12h2.73l-.44 2.88h-2.3v6.99A10 10 0 0 0 12 2Z" /></svg>
              Facebook
            </a>
            <a href={INSTAGRAM} className="inline-flex min-h-[44px] items-center gap-2 hover:text-oak-light">
              <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" /></svg>
              Instagram
            </a>
          </div>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} className="hover:text-oak-light">{m.rotulo}</Link>
          ))}
          <Link href="/free-whisky-guide" className="hover:text-oak-light">Free whisky guide</Link>
          <Link href="/shop" className="hover:text-oak-light">Shop</Link>
          <Link href="/founding-members" className="hover:text-oak-light">Founding members</Link>
          <Link href="/contact" className="hover:text-oak-light">Contact</Link>
        </nav>
        <div className="flex flex-col gap-3">
          <a href={FUNIL} className="botao-latao inline-flex min-h-[48px] items-center justify-center rounded-full px-6 font-semibold text-on-brass">Join the Society</a>
          <a href={LOGIN} className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-oak/45 px-6 text-parchment hover:border-oak-light">Member login</a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[1160px] border-t border-parchment/10 pt-6 text-[13.5px] leading-relaxed text-parchment/55">
        For adults of legal drinking age only: 18+ in the UK, 21+ in the US. Enjoy whisky responsibly.
        <br />© {ano} {NOME}. <Link href="/privacy" className="underline-offset-4 hover:text-oak-light hover:underline">Privacy policy</Link> · <Link href="/terms" className="underline-offset-4 hover:text-oak-light hover:underline">Terms of sale</Link>
      </p>
    </footer>
  )
}

type BotaoProps = { href: string; children: ReactNode; variante?: "latao" | "linha"; className?: string }

/** Brass for the main action, outline for the second one. External links stay in the same tab (payment is the only exit). */
export function Botao({ href, children, variante = "latao", className = "" }: BotaoProps) {
  const base = "inline-flex min-h-[54px] items-center justify-center rounded-full px-7 text-[17px] font-semibold text-center"
  const estilo = variante === "latao" ? "botao-latao" : "border border-oak/55 text-parchment hover:border-oak-light hover:text-oak-light"
  const interno = href.startsWith("/") && !href.startsWith("//")
  return interno ? (
    <Link href={href} className={`${base} ${estilo} ${className}`}>{children}</Link>
  ) : (
    <a href={href} className={`${base} ${estilo} ${className}`}>{children}</a>
  )
}

export function Rotulo({ children }: { children: ReactNode }) {
  return <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-oak-light">{children}</p>
}

/** A page section. fundo: "mundo" (oak desk), "carta" (sea chart), "papel" (parchment), "liso" (plain dark). */
export function Secao({ children, fundo = "liso", className = "", id }: { children: ReactNode; fundo?: "mundo" | "carta" | "papel" | "liso"; className?: string; id?: string }) {
  const f = fundo === "mundo" ? "fundo-mundo" : fundo === "carta" ? "fundo-carta" : fundo === "papel" ? "papel" : "bg-peat"
  return (
    <section id={id} className={`${f} px-5 py-16 sm:px-8 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-[1160px]">{children}</div>
    </section>
  )
}

/** Page opening: label, heading (the page's only h1), intro, and optional buttons and picture. */
export function Abertura({ rotulo, titulo, intro, children, imagem }: { rotulo: string; titulo: ReactNode; intro: ReactNode; children?: ReactNode; imagem?: ReactNode }) {
  return (
    <section className="fundo-carta px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
      <div className={`mx-auto grid max-w-[1160px] items-center gap-10 ${imagem ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div className="flex flex-col gap-5">
          <Rotulo>{rotulo}</Rotulo>
          <h1 className="font-display text-[clamp(36px,7vw,60px)] font-medium leading-[1.05]">{titulo}</h1>
          <div className="max-w-[56ch] text-[18.5px] leading-relaxed text-parchment/88">{intro}</div>
          {children}
        </div>
        {imagem}
      </div>
    </section>
  )
}

export function Perguntas({ itens }: { itens: { p: string; r: ReactNode }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {itens.map((i) => (
        <details key={i.p} className="group rounded-2xl border border-oak/30 bg-[#120c07]/70 px-5 py-4 open:border-oak/55">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17.5px] font-semibold [&::-webkit-details-marker]:hidden">
            {i.p}
            <span className="text-oak-light transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <div className="mt-3 text-[16.5px] leading-relaxed text-parchment/85">{i.r}</div>
        </details>
      ))}
    </div>
  )
}

/** Structured data for search engines. */
export function JsonLd({ dados }: { dados: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
}

/** Closing call to action, the same on every page. */
export function Fecho({ titulo, texto }: { titulo?: ReactNode; texto?: ReactNode }) {
  return (
    <section className="fundo-carta px-5 py-20 text-center sm:px-8 sm:py-28">
      <div className="mx-auto flex max-w-[680px] flex-col items-center gap-5">
        <h2 className="font-display text-[clamp(30px,6vw,48px)] font-medium leading-[1.08]">
          {titulo ?? (<>Start from the dram <span className="text-oak-light">you already enjoy.</span></>)}
        </h2>
        <p className="text-[18px] leading-relaxed text-parchment/85">
          {texto ?? "A one-minute call from James, four taps on a tasting card, and you'll know where your next dram lives."}
        </p>
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
          <Botao href={FUNIL}>Take James&apos;s call</Botao>
          <Botao href="/whisky-gifts" variante="linha">Give it as a gift</Botao>
        </div>
      </div>
    </section>
  )
}
