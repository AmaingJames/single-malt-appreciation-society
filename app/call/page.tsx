"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Moldura, Avatar, Pendente, useCronometro, IconeCadeado, IconeTelefoneCheio, IconeVideo, IconeMicrofone, IconeAltoFalante, IconeSetaEsq, T } from "@/components/kit"
import { arquivo } from "@/lib/arquivos"
import { comParametros } from "@/components/parametros"
import { tocarSom, pararSom, prepararSom, liberarSom } from "@/components/som-liberado"
import { TOQUE, CARTA } from "@/lib/sons"

const NOME = "James Kennedy"
const FOTO = arquivo(1).link
const VIDEO = arquivo(2)

/** The lines on screen during the call (they enter one at a time, so the call reads without sound). */
const LINHAS: { t: string; destaque?: string }[] = [
  { t: "It just tastes like whisky." },
  { t: "It's not your palate." },
  { t: "Whisky gets taught ", destaque: "backwards." },
  { t: "Start from the dram you already enjoy." },
]
/** When each line enters, in seconds of the call (matched to the speech). */
const ENTRADA = [13, 22, 24, 44]

/** The subtitles of the speech, word for word, shown only when the real video exists.
 *  Timed to the AI call video (Personajes, full script). */
const LEGENDAS: [number, number, string][] = [
  [0, 5.2, "Hello! It's James. Yes, really me, from Scotland. Thanks for picking up."],
  [5.2, 11.1, "You read the notes on the bottle. Apple. Vanilla. A wee bit of sea spray."],
  [11.1, 14.6, "You taste it, and it just tastes like whisky."],
  [14.6, 20.1, "And you start thinking, maybe it's me. Maybe I haven't got the palate for this."],
  [20.1, 23.6, "I've been a whisky guide for years. It's not your palate."],
  [23.6, 25.9, "Whisky gets taught backwards."],
  [25.9, 30.2, "You're handed someone else's tasting notes and told to find them in your glass."],
  [30.2, 32.1, "And the snobs like it that way."],
  [32.1, 36.3, "If the notes are the test, they always pass and you always fail."],
  [36.3, 41.3, "My rule's simple. If you enjoy it, it's a good whisky."],
  [41.3, 43.4, "So we don't start from their notes."],
  [43.4, 49.3, "We start from the dram you already enjoy, and we go out from there, one step at a time."],
  [49.3, 53.3, "So let's find where you are. I'm sending you a tasting card."],
  [53.3, 55.2, "Four quick taps, no wrong answers."],
  [55.2, 61, "And if you're buying for someone, answer for them. It works just the same."],
]

type Estado = "tocando" | "recusou" | "em-curso" | "encerrada"

export default function Chamada() {
  const router = useRouter()
  const [estado, setEstado] = useState<Estado>("tocando")
  const [segundo, setSegundo] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const emCurso = estado === "em-curso"
  const tempo = useCronometro(emCurso)
  const destino = "/tasting-card"

  useEffect(() => {
    router.prefetch(comParametros(destino))
    prepararSom(CARTA.nome, CARTA.src)
  }, [router])

  // bfcache: coming back restores a fresh ringing call
  useEffect(() => {
    const aoVoltar = (e: PageTransitionEvent) => {
      if (!e.persisted) return
      setEstado("tocando")
      setSegundo(0)
      const v = videoRef.current
      if (v) { v.pause(); v.currentTime = 0; v.muted = true }
    }
    window.addEventListener("pageshow", aoVoltar)
    return () => window.removeEventListener("pageshow", aoVoltar)
  }, [])

  // the ringtone (unlocked by the tap on the home button): rings while the call rings,
  // stops on Decline, rings again after James's message, stops on Accept
  useEffect(() => {
    const vibrar = (padrao: number | number[]) => { try { navigator.vibrate?.(padrao) } catch {} }
    if (estado === "tocando") {
      tocarSom(TOQUE.nome)
      vibrar([500, 300, 500])
      const id = setInterval(() => vibrar([500, 300, 500]), 3000)
      return () => { clearInterval(id); vibrar(0); pararSom(TOQUE.nome) }
    }
    if (estado === "recusou") {
      const id = setTimeout(() => tocarSom(TOQUE.nome), 1800)
      return () => { clearTimeout(id); pararSom(TOQUE.nome) }
    }
  }, [estado])

  // without the real video, the call runs on a clock long enough to read the four lines
  useEffect(() => {
    if (!emCurso) return
    if (VIDEO.link) {
      const v = videoRef.current
      const limite = setTimeout(() => setEstado("encerrada"), ((v && Number.isFinite(v.duration) ? v.duration : 62) + 8) * 1000)
      return () => clearTimeout(limite)
    }
    let s = 0
    const id = setInterval(() => {
      s += 1
      setSegundo(s)
      if (s >= 13) setEstado("encerrada")
    }, 1000)
    return () => clearInterval(id)
  }, [emCurso])

  // the clock without the video: lines at 0, 3, 6, 9 s, then the call ends at 13 s
  const SEM_VIDEO = [0, 3, 6, 9]

  const atender = () => {
    pararSom(TOQUE.nome)
    // SYNCHRONOUS in the tap: muted → play() → unmute 50 ms later
    const v = videoRef.current
    if (v) {
      v.muted = true
      const p = v.play()
      if (p) p.then(() => setTimeout(() => { if (videoRef.current) videoRef.current.muted = false }, 50)).catch(() => {})
    }
    setSegundo(0)
    setEstado("em-curso")
  }

  const quantas = VIDEO.link
    ? ENTRADA.filter((s) => segundo >= s).length
    : SEM_VIDEO.filter((s) => segundo >= s).length
  const legenda = VIDEO.link ? LEGENDAS.find(([a, b]) => segundo >= a && segundo < b)?.[2] : undefined

  return (
    <Moldura hora="21:14" escuro>
      {/* the video element exists before the tap (sound rule 2); hidden until the call is answered */}
      {VIDEO.link && (
        <video
          ref={videoRef}
          src={VIDEO.link}
          playsInline
          preload="auto"
          onTimeUpdate={(e) => setSegundo(Math.floor(e.currentTarget.currentTime))}
          onEnded={() => setEstado("encerrada")}
          onError={() => estado === "em-curso" && setEstado("encerrada")}
          className={emCurso ? "absolute inset-x-0 top-0 z-0 h-[62%] w-full object-cover" : "pointer-events-none absolute h-px w-px opacity-0"}
        />
      )}

      {(estado === "tocando" || estado === "recusou") && (
        <div className="relative flex min-h-0 flex-1 flex-col items-center overflow-hidden text-white" style={{ background: "linear-gradient(180deg, #0f2a26 0%, #0b141a 60%)" }}>
          <div className="mt-6 flex items-center gap-1.5 text-[12.5px] text-white/70"><IconeCadeado size={13} /> {T.videollamadaWhatsapp}</div>
          {estado === "recusou" && (
            <div className="entrar-kit mx-4 mt-4 rounded-2xl bg-[#1f2c34] px-4 py-3 text-[15px] leading-snug">
              <span className="block text-[12.5px] font-semibold text-[#53bdeb]">{NOME}</span>
              Go on, one minute. I&apos;ll keep it short.
            </div>
          )}
          <div className={`${estado === "recusou" ? "mt-8" : "mt-14"} flex flex-col items-center gap-3`}>
            <span className="relative">
              <span className="onda-kit absolute inset-0 rounded-full bg-white/20" aria-hidden />
              <Avatar nome={NOME} foto={FOTO} tamanho={124} />
            </span>
            <h1 className="mt-3 text-[28px]">{NOME}</h1>
            <p className="text-[15px] text-white/75">Scotland · {T.sonando}</p>
          </div>
          <div className="flex-1" />
          <div className="mb-12 flex w-full items-center justify-around px-10">
            <BotaoRedondo cor="#F15C6D" rotulo={T.rechazar} aoTocar={() => setEstado("recusou")}>
              <IconeTelefoneCheio size={30} className="rotate-[135deg]" />
            </BotaoRedondo>
            <BotaoRedondo cor="#1DAA61" rotulo={T.aceptar} aoTocar={atender} pulsar>
              <IconeVideo size={30} />
            </BotaoRedondo>
          </div>
        </div>
      )}

      {emCurso && (
        <div className={`relative flex min-h-0 flex-1 flex-col overflow-hidden text-white ${VIDEO.link ? "" : "bg-[#0b141a]"}`}>
          <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-3 bg-gradient-to-b from-black/60 to-transparent px-3 pb-6 pt-3">
            <IconeSetaEsq size={22} />
            <div className="flex flex-col leading-tight">
              <span className="text-[16px] font-semibold">{NOME}</span>
              <span className="text-[12.5px] text-white/75" style={{ fontVariantNumeric: "tabular-nums" }}>{tempo}</span>
            </div>
          </div>

          {/* James's face: the video, or the pending notice */}
          <div className="relative h-[62%] shrink-0">
            {!VIDEO.link && <Pendente numero={VIDEO.numero} className="absolute inset-0" />}
            {legenda && (
              <p className="absolute inset-x-4 bottom-4 z-10 text-center text-[16px] leading-snug [text-shadow:0_1px_6px_rgb(0_0_0/0.85)]">{legenda}</p>
            )}
            <div className="absolute right-3 top-16 z-10 h-[120px] w-[84px] overflow-hidden rounded-xl border border-white/15 shadow-lg">
              <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-[#3a4750] to-[#1c252b] pb-2 text-[12px] text-white/80">{T.tu}</div>
            </div>
          </div>

          {/* the lines on screen, outside the video frame */}
          <div className="flex min-h-0 flex-1 flex-col justify-center gap-2 bg-[#0b141a] px-6 pb-24" style={{ fontFamily: "var(--font-fraunces)" }}>
            {LINHAS.slice(0, quantas).map((l, i) => (
              <p key={i} className={`entrar-kit text-[22px] leading-tight ${i === quantas - 1 ? "text-white" : "text-white/55"}`}>
                {l.t}
                {l.destaque && <span className="italic text-[#e0ad62]">{l.destaque}</span>}
              </p>
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-around bg-gradient-to-t from-black/70 to-transparent px-6 pb-7 pt-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15" aria-hidden><IconeVideo size={22} /></span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15" aria-hidden><IconeMicrofone size={22} /></span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15" aria-hidden><IconeAltoFalante size={22} /></span>
            <button type="button" onClick={() => setEstado("encerrada")} aria-label={T.colgar} className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F15C6D]">
              <IconeTelefoneCheio size={24} className="rotate-[135deg]" />
            </button>
          </div>
        </div>
      )}

      {estado === "encerrada" && (
        <div className="relative flex min-h-0 flex-1 flex-col items-center overflow-hidden text-white" style={{ background: "linear-gradient(180deg, #0f2a26 0%, #0b141a 60%)" }}>
          <div className="mt-14 flex flex-col items-center gap-3 opacity-70">
            <Avatar nome={NOME} foto={FOTO} tamanho={96} />
            <p className="mt-2 text-[22px]">{NOME}</p>
            <p className="text-[15px] text-white/75" style={{ fontVariantNumeric: "tabular-nums" }}>{T.chamadaEncerrada} · {tempo}</p>
          </div>
          <div className="flex-1" />
          <div className="papel subir mx-4 mb-8 w-[calc(100%-2rem)] rounded-3xl p-5 text-[#2a2119] shadow-[0_-10px_40px_-10px_rgb(0_0_0/0.6)]" style={{ fontFamily: "var(--font-source)" }}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8a6a3a]">From James</p>
            <p className="mt-1 text-[22px] leading-tight" style={{ fontFamily: "var(--font-fraunces)" }}>James sent you a tasting card</p>
            <button
              type="button"
              onClick={() => {
                // unlock the card sound in this tap, so it plays as the tasting card arrives
                liberarSom(CARTA.nome, CARTA.src)
                router.push(comParametros(destino))
              }}
              className="mt-4 flex min-h-[52px] w-full items-center justify-center botao-latao rounded-full text-[17px] font-semibold"
            >
              Open my tasting card
            </button>
          </div>
        </div>
      )}
    </Moldura>
  )
}

function BotaoRedondo({ cor, rotulo, aoTocar, children, pulsar }: { cor: string; rotulo: string; aoTocar?: () => void; children: React.ReactNode; pulsar?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-2">
      <button type="button" onClick={aoTocar} aria-label={rotulo} className={`flex h-[66px] w-[66px] items-center justify-center rounded-full text-white ${pulsar ? "pulsar-kit" : ""}`} style={{ background: cor }}>
        {children}
      </button>
      <span className="text-[13px] text-white/90">{rotulo}</span>
    </span>
  )
}
