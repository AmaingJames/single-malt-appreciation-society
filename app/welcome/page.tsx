"use client"

// Where ProductDyno sends the buyer after PayPal: what happens next, how to log in,
// and how to claim a compass prize (PayPal does not pass the prize on).

import { useSyncExternalStore } from "react"
import Image from "next/image"
import { EMAIL, PREMIOS, type Premio } from "@/lib/oferta"

const AREA_DE_MEMBROS = "https://singlemaltsociety.productdyno.com/login"

type Estado = { pacote: boolean; premio: Premio | null }
const VAZIO = "0|"

function ler(): string {
  let pacote = false
  let premio = ""
  try {
    pacote = new URLSearchParams(window.location.search).get("pack") === "1"
    const t = localStorage.getItem("smas_bussola")
    const l = t ? (JSON.parse(t) as { p?: string; expirou?: boolean }) : null
    if (l?.p && l.p in PREMIOS && !l.expirou) premio = l.p
  } catch {}
  return `${pacote ? 1 : 0}|${premio}`
}

function useEstado(): Estado {
  const s = useSyncExternalStore(() => () => {}, ler, () => VAZIO)
  const [p, premio] = s.split("|")
  return { pacote: p === "1", premio: (premio || null) as Premio | null }
}

const apoio = (
  <a href={`mailto:${EMAIL}`} className="text-oak-light underline underline-offset-4 [overflow-wrap:anywhere]">{EMAIL}</a>
)

export default function BemVindo() {
  const { pacote, premio } = useEstado()

  return (
    <main className="fundo-mundo flex min-h-dvh flex-col text-parchment">
      <section className="fundo-carta flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-[620px] flex-col items-center gap-6 text-center">
          <Image src="/img/logo.webp" alt="The Single Malt Appreciation Society" width={96} height={96} className="h-24 w-24 rounded-full" />
          <h1 className="font-display text-[clamp(34px,8vw,52px)] font-medium leading-[1.08]">
            Welcome to the Society. <span className="text-oak-light">Glad to have you.</span>
          </h1>
          <p className="max-w-[46ch] text-[18px] leading-relaxed text-parchment/90">
            Your login is on its way to your email now. If it isn&apos;t there in a few minutes, check your spam or promotions folder.
          </p>

          <a
            href={AREA_DE_MEMBROS}
            className="inline-flex min-h-[56px] w-full items-center justify-center botao-latao rounded-full px-7 text-[18px] font-semibold sm:w-auto"
          >
            Go to the members&apos; area
          </a>

          <ul className="mt-2 flex w-full flex-col gap-3 text-left text-[16.5px] leading-snug">
            {pacote && (
              <li className="rounded-2xl border border-oak/40 bg-[#120c07]/70 p-4">
                <strong className="text-oak-light">Your printed certificate, card and lapel pin:</strong> email {apoio} with the postal address you&apos;d like them sent to, and James will post them.
              </li>
            )}
            {premio && (
              <li className="rounded-2xl border border-oak/40 bg-[#120c07]/70 p-4">
                <strong className="text-oak-light">Your compass prize, {PREMIOS[premio].curto}:</strong>{" "}
                {premio === "pack"
                  ? <>email {apoio} with your postal address, and James will post your certificate, card and lapel pin.</>
                  : <>email {apoio} to claim it, and James will be in touch.</>}
              </li>
            )}
            <li className="rounded-2xl border border-parchment/15 bg-[#120c07]/55 p-4">
              <strong className="text-oak-light">Bought it as a gift?</strong> Forward the access email to them. They log in and change the email to their own.
            </li>
          </ul>
        </div>
      </section>
      <footer className="border-t border-parchment/10 bg-[#0e0905] px-5 py-8 text-center text-[13.5px] leading-relaxed text-parchment/65">
        For adults of legal drinking age only: 18+ in the UK, 21+ in the US. Enjoy whisky responsibly.
        <br />© The Single Malt Appreciation Society.
      </footer>
    </main>
  )
}
