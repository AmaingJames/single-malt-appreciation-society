import type { Metadata } from "next"
import { Abertura, Botao, Rotulo, Secao } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "Founding Members",
  description: "The founding lifetime members and founding sponsors of the Single Malt Appreciation Society.",
  alternates: { canonical: "/founding-members" },
}

const MEMBROS = [
  "James Kennedy Snr", "Kenny Durnion", "TJ Stewart", "Steve Dorsey", "Carla Dorsey", "Graeme Clive", "John Irvin", "Denise Canavan",
  "John McGale", "Alexander of Drum", "Lee McGonigle", "Wilf Archer", "Andrew Murray", "Micky Plummer", "Mike Kean", "Paul Kerr",
]

export default function Fundadores() {
  return (
    <>
      <Abertura
        rotulo="Founding members"
        titulo={<>Our founding <span className="text-oak-light">lifetime members.</span></>}
        intro={<p>The people who backed the Society from the start. Their names stay on this page for life, and beyond.</p>}
      />
      <Secao fundo="papel">
        <ul className="mx-auto grid max-w-[860px] gap-x-8 gap-y-3 text-center font-display text-[22px] sm:grid-cols-2">
          {MEMBROS.map((m) => <li key={m}>{m}</li>)}
        </ul>
        <div className="mx-auto mt-14 max-w-[860px] border-t border-ink/20 pt-10 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-sepia">Founding sponsors</p>
          <ul className="mt-4 flex flex-col gap-2 font-display text-[22px]">
            <li>The Ultimate Whisky Experience</li>
            <li>Tour Guide Scotland (tourguidescotland.com)</li>
          </ul>
        </div>
      </Secao>
      <Secao fundo="carta">
        <div className="flex flex-col items-center gap-4 text-center">
          <Rotulo>Want your name here?</Rotulo>
          <h2 className="font-display text-[clamp(28px,4.6vw,40px)] font-medium">Lifetime members join this page</h2>
          <Botao href="/membership#options">See lifetime membership</Botao>
        </div>
      </Secao>
    </>
  )
}
