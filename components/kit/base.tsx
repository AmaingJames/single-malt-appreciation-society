"use client"

// A base do kit: moldura do celular, o lugar de um arquivo de produção, avatar e ícones.
// (Cópia do projeto: só as peças que este funil usa.)

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { T } from "./textos"

// ── Arquivo de produção ──────────────────────────────────────────────────────

export type ArquivoKit = { numero: number; link?: string }

export function Pendente({ numero, className = "", estilo }: { numero: number; className?: string; estilo?: CSSProperties }) {
  return (
    <div
      role="img"
      aria-label={T.arquivoAria(numero)}
      className={`flex items-center justify-center p-4 text-center ${className}`}
      style={{ background: "var(--kit-pendente-fundo, #1b1714)", color: "var(--kit-destaque, #f2b140)", ...estilo }}
    >
      <span className="max-w-[16em] text-[13px] font-bold uppercase leading-snug tracking-[0.08em]">{T.arquivo(numero)}</span>
    </div>
  )
}

export function Midia({
  arquivo,
  tipo,
  className = "",
  autoPlay = false,
  muted = false,
  loop = false,
  controles = false,
  ajuste = "cover",
  aoTerminar,
  aoTempo,
  aoDuracao,
  refVideo,
  style,
}: {
  style?: CSSProperties
  arquivo: ArquivoKit
  tipo: "video" | "foto"
  className?: string
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  controles?: boolean
  ajuste?: "cover" | "contain"
  aoTerminar?: () => void
  aoTempo?: (segundos: number) => void
  aoDuracao?: (segundos: number) => void
  refVideo?: (v: HTMLVideoElement | null) => void
}) {
  if (!arquivo.link) return <Pendente numero={arquivo.numero} className={className} estilo={style} />
  if (tipo === "foto") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={arquivo.link} alt="" className={className} style={{ objectFit: ajuste, ...style }} />
  }
  return (
    <video
      ref={refVideo}
      src={arquivo.link}
      className={className}
      style={{ objectFit: ajuste, ...style }}
      playsInline
      preload="metadata"
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      controls={controles}
      onEnded={aoTerminar}
      onTimeUpdate={aoTempo ? (e) => aoTempo(e.currentTarget.currentTime) : undefined}
      onLoadedMetadata={aoDuracao ? (e) => { const d = e.currentTarget.duration; if (Number.isFinite(d) && d > 0) aoDuracao(d) } : undefined}
    />
  )
}

export function formatarDuracao(segundos: number) {
  const t = Math.max(0, Math.round(segundos))
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`
}

// ── Avatar ───────────────────────────────────────────────────────────────────

const CORES_AVATAR = ["#6B7C93", "#8E6C8A", "#5E8C6A", "#A4785B", "#5C7FA3", "#9A6A6A", "#6F8F8F", "#8A7F5C"]

function corDoNome(nome: string) {
  let h = 0
  for (const c of nome) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return CORES_AVATAR[h % CORES_AVATAR.length]
}

export function iniciais(nome: string) {
  return nome
    .split(/\s+/)
    .filter((p) => /^\p{L}/u.test(p))
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("")
}

export function Avatar({ nome, foto, tamanho = 40, className = "" }: { nome: string; foto?: string; tamanho?: number; className?: string }) {
  return (
    <span className={`inline-block shrink-0 ${className}`} style={{ width: tamanho, height: tamanho }}>
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={foto} alt="" className="h-full w-full rounded-full object-cover" />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center rounded-full font-semibold text-white"
          style={{ background: corDoNome(nome), fontSize: tamanho * 0.38 }}
          aria-hidden
        >
          {iniciais(nome)}
        </span>
      )}
    </span>
  )
}

// ── Moldura do celular ───────────────────────────────────────────────────────

export function Moldura({ hora, escuro = false, fundo, children }: { hora: string; escuro?: boolean; fundo?: string; children: ReactNode }) {
  return (
    <div className="min-h-dvh lg:flex lg:items-center lg:justify-center lg:py-6" style={{ background: fundo ?? "var(--kit-bancada, #141110)" }}>
      <div
        className={`relative mx-auto flex h-dvh w-full max-w-[440px] flex-col overflow-hidden [transform:translateZ(0)] lg:h-[min(880px,calc(100dvh-3rem))] lg:max-w-[400px] lg:rounded-[46px] lg:border-[11px] lg:border-[#0e0c0b] lg:shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] ${
          escuro ? "bg-black text-white" : "bg-white text-[#111b21]"
        }`}
        style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif" }}
      >
        <EstiloKit />
        <div
          className={`absolute inset-x-0 top-0 z-50 hidden h-9 items-center justify-between px-7 text-[13px] font-semibold lg:flex ${escuro ? "text-white" : "text-[#111]"}`}
          aria-hidden
        >
          <span style={{ fontVariantNumeric: "tabular-nums" }} suppressHydrationWarning>{hora}</span>
          <span className="flex items-center gap-1.5">
            <IconeSinal />
            <IconeWifi />
            <IconeBateria />
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col lg:[&>*:first-child]:pt-9">{children}</div>
        <div id="kit-camada" className="pointer-events-none absolute inset-0 z-[80] [&>*]:pointer-events-auto" />
      </div>
    </div>
  )
}

export function Camada({ children }: { children: ReactNode }) {
  if (typeof document === "undefined") return null
  return createPortal(children, document.getElementById("kit-camada") ?? document.body)
}

export function EstiloKit() {
  return (
    <style>{`
@keyframes kit-entrar { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
@keyframes kit-pontinho { 0%, 60%, 100% { opacity: .35; transform: translateY(0) } 30% { opacity: 1; transform: translateY(-3px) } }
@keyframes kit-descer { from { opacity: 0; transform: translateY(-120%) } to { opacity: 1; transform: none } }
@keyframes kit-pulsar { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.06) } }
@keyframes kit-onda { 0% { transform: scale(1); opacity: .5 } 100% { transform: scale(1.9); opacity: 0 } }
.entrar-kit { animation: kit-entrar .28s cubic-bezier(.2,.7,.2,1) both }
.pontinho-kit { animation: kit-pontinho 1.1s ease-in-out infinite }
.descer-kit { animation: kit-descer .42s cubic-bezier(.2,.8,.2,1) both }
.pulsar-kit { animation: kit-pulsar 1.6s ease-in-out infinite }
.onda-kit { animation: kit-onda 1.8s ease-out infinite }
.sem-barra-kit { scrollbar-width: none } .sem-barra-kit::-webkit-scrollbar { display: none }
@media (prefers-reduced-motion: reduce) { .entrar-kit, .pontinho-kit, .descer-kit, .pulsar-kit, .onda-kit { animation: none !important } }
`}</style>
  )
}

// ── Utilidades ───────────────────────────────────────────────────────────────

export function useRolarAoFim<T extends HTMLElement>(dep: unknown) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }, [dep])
  return ref
}

export function useCronometro(ativo: boolean) {
  const [s, setS] = useState(0)
  useEffect(() => {
    if (!ativo) return
    const id = setInterval(() => setS((x) => x + 1), 1000)
    return () => clearInterval(id)
  }, [ativo])
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
}

// ── Ícones (SVG, traço de app) ───────────────────────────────────────────────

type P = { className?: string; size?: number }
const s = (size = 24) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const })

export const IconeSinal = () => (
  <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
)
export const IconeWifi = () => (
  <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2.2 0 4.2.8 5.7 2.2l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.3l1.1 1.1A8 8 0 0 1 7.5 2.2Zm0 3.2c1.3 0 2.5.5 3.4 1.3l1.1-1.1a6.5 6.5 0 0 0-9 0l1.1 1.1c.9-.8 2.1-1.3 3.4-1.3Zm0 3.2c-.5 0-1 .2-1.3.5l1.3 1.4 1.3-1.4c-.3-.3-.8-.5-1.3-.5Z" /></svg>
)
export const IconeBateria = () => (
  <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" /><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" opacity=".5" /></svg>
)
export const IconeVoltar = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M15 18l-6-6 6-6" /></svg>)
export const IconeSetaEsq = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M19 12H5M12 19l-7-7 7-7" /></svg>)
export const IconeFechar = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M18 6 6 18M6 6l12 12" /></svg>)
export const IconeMais = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>)
export const IconePontos = ({ className, size }: P) => (<svg {...s(size)} className={className} fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="12" cy="19" r="1.8" /></svg>)
export const IconeTelefone = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" /></svg>)
export const IconeTelefoneCheio = ({ className, size }: P) => (<svg {...s(size)} className={className} fill="currentColor" stroke="none"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" /></svg>)
export const IconeVideo = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="m16 13 5.2 3.1a.5.5 0 0 0 .8-.4V8.3a.5.5 0 0 0-.8-.4L16 11" /><rect x="2" y="6" width="14" height="12" rx="2" /></svg>)
export const IconeMicrofone = ({ className, size }: P) => (<svg {...s(size)} className={className}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4" /></svg>)
export const IconeMicrofoneCheio = ({ className, size }: P) => (<svg {...s(size)} className={className} fill="currentColor" stroke="none"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5.3-3a.8.8 0 0 1 1.5 0A6.8 6.8 0 0 1 12.8 17.8V20h2a.8.8 0 0 1 0 1.5h-5.6a.8.8 0 0 1 0-1.5h2v-2.2A6.8 6.8 0 0 1 5.2 11a.8.8 0 0 1 1.5 0 5.3 5.3 0 0 0 10.6 0Z" /></svg>)
export const IconeMudo = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M2 2l20 20M18.9 13A7 7 0 0 0 19 12v-2M5 10v2a7 7 0 0 0 12 5M15 9.3V5a3 3 0 0 0-5.7-1.3M9 9v3a3 3 0 0 0 5.1 2.1M12 19v3" /></svg>)
export const IconeAltoFalante = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>)
export const IconeCamera = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" /><circle cx="12" cy="13" r="3.5" /></svg>)
export const IconeClipe = ({ className, size }: P) => (<svg {...s(size)} className={className}><path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" /></svg>)
export const IconeEmoji = ({ className, size }: P) => (<svg {...s(size)} className={className}><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01M15 9h.01" strokeWidth="3" /></svg>)
export const IconeEnviar = ({ className, size }: P) => (<svg {...s(size)} className={className} fill="currentColor" stroke="none"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>)
export const IconePlay = ({ className, size }: P) => (<svg {...s(size)} className={className} fill="currentColor" stroke="none"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>)
export const IconePausa = ({ className, size }: P) => (<svg {...s(size)} className={className} fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" /></svg>)
export const IconeCadeado = ({ className, size }: P) => (<svg {...s(size)} className={className}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>)
export const IconeDuploCheck = ({ className, lido }: { className?: string; lido?: boolean }) => (
  <svg width="16" height="11" viewBox="0 0 16 11" className={className} fill="none" stroke={lido ? "#53bdeb" : "#8696a0"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 6l3 3 6-7M6.5 8.5l.5.5 6-7" /></svg>
)

/** O ícone do WhatsApp, para a notificação. */
export function IconeWhatsApp({ size = 20 }: { size?: number }) {
  const glifo = size * 0.62
  return (
    <span className="inline-flex shrink-0 items-center justify-center text-white" style={{ width: size, height: size, borderRadius: size * 0.24, background: "#25D366" }}>
      <svg width={glifo * 1.15} height={glifo * 1.15} viewBox="0 0 24 24" fill="none">
        <path d="M12 2.6a9.4 9.4 0 0 0-8.1 14.2L2.6 21.4l4.7-1.2A9.4 9.4 0 1 0 12 2.6Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M9.1 7.4c.3 0 .5 0 .7.4l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.4 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5 0l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.2-.8 1.6-.6.4-1.5.5-2.6.1a8.7 8.7 0 0 1-4.8-4.8c-.4-1.1-.3-2 .1-2.6.4-.6 1-.8 1.5-.8Z" fill="currentColor" />
      </svg>
    </span>
  )
}

// ── The visitor's real time, HH:MM (empty on the server) ────────────────────

function horaAgora() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}
function assinarRelogio(aviso: () => void) {
  const id = setInterval(aviso, 15000)
  return () => clearInterval(id)
}
export function useHoraAtual(): string {
  return useSyncExternalStore(assinarRelogio, horaAgora, () => "")
}
