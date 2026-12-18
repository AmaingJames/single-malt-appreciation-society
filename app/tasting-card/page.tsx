"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Notificacao } from "@/components/kit"
import { Bussola } from "@/components/objetos"
import { comParametros } from "@/components/parametros"
import { prepararSom, liberarSom, tocarSom, pararSom } from "@/components/som-liberado"
import { CARTA, MARCA, GIRAR_CARTAO, LEITURA, ESCRITA, REVELAR, DIGITAR, CHEGOU, ENVIOU } from "@/lib/sons"
import { DRAMS, RUMOS, rumoDe, salvarCartao, type Rumo } from "@/lib/cartao"

type Pergunta = { id: "para" | "dram" | "como" | "escocia"; eu: string; ele: string; opcoes: { t: string; eu: string; ele: string }[] }

const PERGUNTAS: Pergunta[] = [
  {
    id: "para",
    eu: "Who's this card for?",
    ele: "Who's this card for?",
    opcoes: [
      { t: "Me", eu: "Grand. Let's find yours.", ele: "Grand. Let's find yours." },
      {
        t: "Someone I'm buying for",
        eu: "Lovely. Answer for them. Don't worry about the bottle, we'll find their direction instead.",
        ele: "Lovely. Answer for them. Don't worry about the bottle, we'll find their direction instead.",
      },
    ],
  },
  {
    id: "dram",
    eu: "Which dram do you already enjoy? Go with your gut.",
    ele: "Which dram do they already enjoy? Go with your gut.",
    opcoes: [
      { t: DRAMS[0]!, eu: "Ah, the peat lovers. You're braver than you think.", ele: "Ah, the peat lovers. They're braver than they think." },
      { t: DRAMS[1]!, eu: "Smooth and sweet. Plenty of folk never admit that's what they love.", ele: "Smooth and sweet. Plenty of folk never admit that's what they love." },
      { t: DRAMS[2]!, eu: "Christmas cake in a glass. You've got good taste.", ele: "Christmas cake in a glass. They've got good taste." },
      { t: DRAMS[3]!, eu: "That's not a cop-out. That's the best place to start.", ele: "That's not a cop-out. That's the best place to start." },
    ],
  },
  {
    id: "como",
    eu: "How do you take it?",
    ele: "How do they take it?",
    opcoes: [
      { t: "Neat", eu: "Neat. Good. A drop of water might surprise you one day.", ele: "Neat. Good. A drop of water might surprise them one day." },
      { t: "With a drop of water", eu: "A drop of water opens it up. You already do what the guides do.", ele: "A drop of water opens it up. They already do what the guides do." },
      { t: "With ice, or in a cocktail", eu: "Ice is fine. Anyone who says otherwise isn't buying your next round.", ele: "Ice is fine. Anyone who says otherwise isn't buying their next round." },
    ],
  },
  {
    id: "escocia",
    eu: "Have you been to Scotland's distilleries?",
    ele: "Have they been to Scotland's distilleries?",
    opcoes: [
      { t: "Yes", eu: "Then you've smelt the warehouse. You'll know it again.", ele: "Then they've smelt the warehouse. They'll know it again." },
      { t: "Not yet", eu: "Not yet is a good answer. They're not going anywhere.", ele: "Not yet is a good answer. They're not going anywhere." },
      { t: "No plans", eu: "No need. The whisky travels fine.", ele: "No need. The whisky travels fine." },
    ],
  },
]

const POR_QUE: Record<Rumo, { eu: string; ele: string }> = {
  smoke: { eu: "You like whisky that tastes of where it was made. Peat smoke, salt air, a bit of fire.", ele: "They like whisky that tastes of where it was made. Peat smoke, salt air, a bit of fire." },
  honey: { eu: "You like whisky that's easy to love. Fruit, honey, a soft finish. Nothing to prove.", ele: "They like whisky that's easy to love. Fruit, honey, a soft finish. Nothing to prove." },
  sherry: { eu: "You like a whisky with weight to it. Dried fruit, spice, the warmth of the cask.", ele: "They like a whisky with weight to it. Dried fruit, spice, the warmth of the cask." },
  open: { eu: "You haven't picked a side yet. That's the best seat in the house, every direction's open.", ele: "They haven't picked a side yet. That's the best seat in the house, every direction's open." },
}

/** Where the needle settles for each bearing (degrees from north), with a few full turns first. */
const ANGULO: Record<Rumo, number> = { smoke: 720 + 286, honey: 720 + 24, sherry: 720 + 62, open: 1080 }

const REACAO_MS = 1900
const LINHA_MS = 1700

export default function CartaoDeProva() {
  const router = useRouter()
  const [respostas, setRespostas] = useState<number[]>([])
  const [reacao, setReacao] = useState<string | null>(null)
  const [tocada, setTocada] = useState<number | null>(null)
  const fimRef = useRef<HTMLDivElement>(null)
  const [virado, setVirado] = useState(false)
  const [linha, setLinha] = useState(0)
  const [aviso, setAviso] = useState(false)
  const travado = useRef(false)
  const destino = "/whatsapp"

  const atual = respostas.length
  const presente = respostas[0] === 1
  const dram = respostas[1] ?? 3
  const rumo = rumoDe(dram)
  const nomeRumo = RUMOS[rumo].nome

  useEffect(() => {
    router.prefetch(comParametros(destino))
  }, [router])

  // sounds: the card slides in (unlocked by the tap on the call), the rest loads now
  useEffect(() => {
    tocarSom(CARTA.nome)
    prepararSom(CARTA.nome, CARTA.src)
    prepararSom(MARCA.nome, MARCA.src)
    prepararSom(GIRAR_CARTAO.nome, GIRAR_CARTAO.src)
    for (const som of [LEITURA, ESCRITA, REVELAR, CHEGOU]) prepararSom(som.nome, som.src)
    const parar = () => pararSom(LEITURA.nome)
    window.addEventListener("pagehide", parar)
    return () => window.removeEventListener("pagehide", parar)
  }, [])

  // bfcache: coming back starts a clean card
  useEffect(() => {
    const aoVoltar = (e: PageTransitionEvent) => {
      if (!e.persisted) return
      travado.current = false
      setRespostas([]); setReacao(null); setVirado(false); setLinha(0); setAviso(false)
    }
    window.addEventListener("pageshow", aoVoltar)
    return () => window.removeEventListener("pageshow", aoVoltar)
  }, [])

  const responder = (n: number) => {
    if (travado.current) return
    travado.current = true
    tocarSom(MARCA.nome)
    // the last answer unlocks the card turning over and the compass spin that follow it
    if (atual === PERGUNTAS.length - 1) {
      liberarSom(GIRAR_CARTAO.nome, GIRAR_CARTAO.src)
      liberarSom(CARTA.nome, CARTA.src)
      for (const som of [LEITURA, ESCRITA, REVELAR, CHEGOU]) liberarSom(som.nome, som.src)
    }
    const p = PERGUNTAS[atual]!
    const ehPresente = atual === 0 ? n === 1 : presente
    setReacao(ehPresente ? p.opcoes[n]!.ele : p.opcoes[n]!.eu)
    setTocada(n)
    const novas = [...respostas, n]
    setTimeout(() => {
      setRespostas(novas)
      setReacao(null)
      setTocada(null)
      travado.current = false
      if (novas.length === PERGUNTAS.length) {
        salvarCartao({ presente: novas[0] === 1, dram: novas[1]!, como: novas[2]!, escocia: novas[3]! })
        setVirado(true)
      }
    }, REACAO_MS)
  }

  // the reading: one line at a time, then the WhatsApp notification
  const LINHAS_LEITURA = 10
  useEffect(() => {
    if (!virado) return
    if (linha >= LINHAS_LEITURA) {
      const t = setTimeout(() => setAviso(true), 1400)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setLinha((x) => x + 1), linha === 0 ? 700 : linha === 4 ? 2600 : LINHA_MS)
    return () => clearTimeout(t)
  }, [virado, linha])

  // the card turns over (and the music starts under the reading), a quill stroke as each line is
  // written, the needle spins as the bearing is read and a chime as its name lands
  useEffect(() => {
    if (!virado) return
    if (linha === 0) {
      tocarSom(CARTA.nome)
      tocarSom(LEITURA.nome)
    } else if (linha === 4) {
      tocarSom(GIRAR_CARTAO.nome)
      const t = setTimeout(() => tocarSom(REVELAR.nome), 2000)
      return () => clearTimeout(t)
    } else tocarSom(ESCRITA.nome)
  }, [virado, linha])

  // the WhatsApp notification pings as it drops in
  useEffect(() => {
    if (aviso) tocarSom(CHEGOU.nome)
  }, [aviso])

  useEffect(() => {
    if (virado && linha > 0) fimRef.current?.scrollIntoView({ block: "end", behavior: "smooth" })
  }, [virado, linha, aviso])

  const ir = () => {
    pararSom(LEITURA.nome)
    for (const som of [DIGITAR, CHEGOU, ENVIOU]) liberarSom(som.nome, som.src, "repetir" in som && som.repetir)
    router.push(comParametros(destino))
  }
  const v = (eu: string, ele: string) => (presente ? ele : eu)

  return (
    <main className="mesa relative min-h-dvh overflow-x-hidden px-4 py-8 sm:py-12">
      <style>{`
.mesa {
  background-color: #140d08;
  background-image:
    radial-gradient(80% 55% at 50% 28%, rgb(255 190 110 / 0.16), transparent 70%),
    linear-gradient(180deg, rgb(14 9 5 / 0.45), rgb(14 9 5 / 0.7)),
    url("/img/carvalho.webp");
  background-size: auto, auto, cover;
  background-position: center;
}
`}</style>

      <div className="mx-auto w-full max-w-[460px]">
        {!virado ? (
          <section className="papel subir relative rounded-[6px] px-6 pb-8 pt-7 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85),0_2px_0_rgb(255_255_255/0.4)_inset] sm:px-8">
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#8a6a3a] font-display text-[18px] text-[#8a6a3a]" aria-hidden>S</span>
              <span className="text-right text-[11px] font-bold uppercase tracking-[0.3em] text-[#8a6a3a]/80" style={{ fontFamily: "'Courier New', ui-monospace, monospace" }}>
                Cask No. 1
              </span>
            </div>
            <h1 className="mt-4 font-display text-[34px] font-medium leading-tight text-ink">Your tasting card</h1>
            <p className="mt-1 font-display text-[18px] italic text-[#8a5a1f]">Four taps. No wrong answers. I&apos;ll read it at the end.</p>

            <div className="mt-5 flex gap-1.5" aria-hidden>
              {PERGUNTAS.map((_, i) => (
                <span key={i} className={`h-1 flex-1 rounded-full ${i < atual ? "bg-[#8a5a1f]" : i === atual ? "bg-[#8a5a1f]/50" : "bg-[#b59a6e]/50"}`} />
              ))}
            </div>

            {atual < PERGUNTAS.length && (
              <div key={atual} className="subir mt-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8a6a3a]">Question {atual + 1} of 4</p>
                <h2 className="mt-1.5 font-display text-[23px] leading-snug text-ink">{v(PERGUNTAS[atual]!.eu, PERGUNTAS[atual]!.ele)}</h2>
                <div className="mt-4 flex flex-col gap-2.5">
                  {PERGUNTAS[atual]!.opcoes.filter((_, n) => tocada === null || n === tocada).map((o) => { const n = PERGUNTAS[atual]!.opcoes.indexOf(o); return (
                    <button
                      key={o.t}
                      type="button"
                      onClick={() => responder(n)}
                      disabled={reacao !== null}
                      className={`group flex min-h-[54px] items-center gap-3 rounded-[10px] border px-4 py-3 text-left text-[17px] leading-snug text-ink transition-colors hover:border-[#9a6326] active:scale-[0.99] ${tocada === n ? "border-[#9a6326] bg-[#e9cf9f]/70" : "border-[#b59a6e] bg-[#fbf3e2]/55"}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#9a6326] text-[12px] font-bold text-sepia" aria-hidden>
                        {String.fromCharCode(65 + n)}
                      </span>
                      {o.t}
                    </button>
                  ) })}
                </div>
                <p className={`mt-4 font-display text-[20px] italic leading-snug text-[#8a5a1f] ${reacao ? "subir" : "sr-only"}`} aria-live="polite">
                  {reacao ?? " "}
                </p>
              </div>
            )}
          </section>
        ) : (
          <section className="papel virar relative rounded-[6px] px-6 pb-8 pt-7 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85)] sm:px-8" aria-live="polite">
            <Bussola
              angulo={linha >= 4 ? ANGULO[rumo] : 0}
              duracao={2.4}
              rotulo={`A brass compass pointing to ${nomeRumo}`}
              className="mx-auto h-auto w-[min(58vw,210px)]"
            />
            <div className="mt-5 flex flex-col gap-3 text-[18px] leading-snug text-ink">
              {linha >= 1 && <p className="subir">{v("Here's what your card says.", "Here's what their card says.")}</p>}
              {linha >= 2 && (
                <p className="subir">
                  {v("You started from ", "They started from ")}
                  <strong className="font-semibold text-[#8a5a1f]">{DRAMS[dram]}</strong>.
                </p>
              )}
              {linha >= 3 && (
                <p className="subir">
                  {v("That's not a gap in your palate. ", "That's not a gap in their palate. ")}
                  <strong className="font-semibold">That&apos;s a bearing.</strong>
                </p>
              )}
              {linha >= 4 && (
                <p className="subir py-1 text-center font-display text-[clamp(30px,9vw,42px)] font-semibold uppercase leading-none tracking-[0.04em] text-[#8a5a1f] [animation-delay:1.9s]">
                  {nomeRumo}
                </p>
              )}
              {linha >= 5 && <p className="subir">{v(POR_QUE[rumo].eu, POR_QUE[rumo].ele)}</p>}
              {linha >= 6 && <p className="subir text-[#5e4b36]">Now read those tasting notes again.</p>}
              {linha >= 7 && (
                <p className="subir font-display text-[22px]">
                  They weren&apos;t wrong. <em className="font-semibold text-[#8a5a1f]">They were someone else&apos;s map.</em>
                </p>
              )}
              {linha >= 8 && (
                <p className="subir">
                  {v(
                    "That's why it just tasted like whisky. You were trying to follow a route from somewhere you've never stood.",
                    "That's why it just tasted like whisky. They were trying to follow a route from somewhere they've never stood.",
                  )}
                </p>
              )}
              {linha >= 9 && (
                <p className="subir rounded-[10px] border border-[#c0843a]/50 bg-[#c0843a]/10 p-4 font-display text-[21px] leading-snug">
                  This is the <strong className="font-semibold text-[#8a5a1f]">Whisky Compass</strong>.{" "}
                  {v(
                    "You start from what you already enjoy, and every next dram is one step from there.",
                    "They start from what they already enjoy, and every next dram is one step from there.",
                  )}
                </p>
              )}
              {linha >= 10 && (
                <p className="subir font-display text-[19px] italic text-[#8a5a1f]">
                  Hang on. I&apos;m sending you something for <strong>{nomeRumo}</strong>.
                </p>
              )}
            </div>
            <div ref={fimRef} className="h-px" aria-hidden />
            {aviso && (
              <button type="button" onClick={ir} className="subir mt-6 flex min-h-[52px] w-full items-center justify-center botao-latao rounded-full text-[17px] font-semibold">
                Open
              </button>
            )}
          </section>
        )}
      </div>

      {aviso && (
        <Notificacao titulo="James Kennedy" texto={`Sent you a page for ${nomeRumo} 🗺️`} aoTocar={ir} />
      )}
    </main>
  )
}
