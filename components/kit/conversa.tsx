"use client"

// A CONVERSA de WhatsApp (cópia do projeto: só a pele do WhatsApp e as mensagens que este funil usa:
// texto, foto, vídeo redondo e data). O roteiro fica no `useRoteiro`.

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { T } from "./textos"
import {
  Avatar, Camada, formatarDuracao, Midia, Pendente, useRolarAoFim, type ArquivoKit,
  IconeSetaEsq, IconeVideo, IconeTelefone, IconePontos, IconeEmoji, IconeClipe, IconeCamera,
  IconeMicrofoneCheio, IconeEnviar, IconePlay, IconePausa, IconeDuploCheck, IconeFechar,
} from "./base"

export type Autor = "eu" | "ele"

export type Msg =
  | { tipo?: "texto"; de: Autor; texto: ReactNode; hora?: string; lido?: boolean }
  | { tipo: "foto"; de: Autor; arquivo: ArquivoKit; legenda?: ReactNode; hora?: string; lido?: boolean; aoAbrir?: () => void; sobreposicao?: ReactNode }
  | { tipo: "redondo"; de: Autor; arquivo: ArquivoKit; duracao?: string; hora?: string }
  | { tipo: "data"; texto: string }

export type Opcao = { texto: string; aoEscolher: () => void }

const P = {
  fundo: "#EFEAE2",
  padrao:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23d9d2c5' stroke-width='1.2' opacity='.55'%3E%3Ccircle cx='14' cy='16' r='5'/%3E%3Cpath d='M48 10l6 6-6 6M62 44h10M30 52c4-6 10-6 14 0M10 66l6-6 6 6'/%3E%3Crect x='56' y='60' width='10' height='8' rx='2'/%3E%3C/g%3E%3C/svg%3E\")",
  eu: "#D9FDD3",
  ele: "#FFFFFF",
  texto: "#111b21",
  raio: 8,
  destaque: "#1DAA61",
  hora: "#667781",
}

export function Conversa({
  contato,
  mensagens,
  digitando,
  respostas,
  aoVoltar,
}: {
  contato: { nome: string; foto?: string; status?: string }
  mensagens: Msg[]
  digitando?: boolean
  respostas?: Opcao[]
  aoVoltar?: () => void
}) {
  const lista = useRolarAoFim<HTMLDivElement>(`${mensagens.length}-${digitando}-${respostas?.length}`)
  const status = digitando ? T.digitando : contato.status ?? T.online
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <header className="flex h-[60px] shrink-0 items-center gap-2 bg-white px-1.5 text-[#111b21]">
        <button type="button" onClick={aoVoltar} aria-label={T.a11yVolver} className="p-1.5"><IconeSetaEsq size={22} /></button>
        <Avatar nome={contato.nome} foto={contato.foto} tamanho={38} />
        <div className="ml-1 flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate text-[16px] font-semibold">{contato.nome}</span>
          <span className="truncate text-[12.5px]" style={{ color: digitando ? P.destaque : P.hora }}>{status}</span>
        </div>
        <div className="flex items-center gap-1 pr-1.5" aria-hidden>
          <span className="p-2"><IconeVideo size={23} /></span>
          <span className="p-2"><IconeTelefone size={21} /></span>
          <span className="p-1"><IconePontos size={20} /></span>
        </div>
      </header>

      <div ref={lista} className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 pt-2" style={{ backgroundColor: P.fundo, backgroundImage: P.padrao, backgroundSize: "80px 80px" }}>
        <div className="flex flex-col gap-[3px]">
          {mensagens.map((m, i) => {
            const ant = mensagens[i - 1]
            const primeira = !ant || !("de" in ant) || !("de" in m) || ant.de !== m.de
            return <Linha key={i} m={m} primeira={primeira} />
          })}
        </div>
      </div>

      <div className="shrink-0" style={{ backgroundColor: P.fundo }}>
        {respostas && respostas.length > 0 ? <Respostas opcoes={respostas} /> : <BarraDeDigitar />}
      </div>
    </div>
  )
}

function Linha({ m, primeira }: { m: Msg; primeira: boolean }) {
  if (m.tipo === "data") {
    return (
      <div className="my-2 flex justify-center">
        <span className="rounded-lg bg-white/95 px-3 py-1 text-[12.5px] text-[#54656f] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]">{m.texto}</span>
      </div>
    )
  }
  const meu = m.de === "eu"
  if (m.tipo === "redondo") {
    return (
      <div className={`my-1.5 flex ${meu ? "justify-end pr-1" : "justify-start pl-1"} ${primeira ? "mt-2.5" : ""} entrar-kit`}>
        <VideoRedondo arquivo={m.arquivo} duracao={m.duracao} hora={m.hora} />
      </div>
    )
  }
  const cor = meu ? P.eu : P.ele
  const r = P.raio
  const raios = meu ? `${r}px ${primeira ? 0 : r}px ${r}px ${r}px` : `${primeira ? 0 : r}px ${r}px ${r}px ${r}px`
  const ehTexto = m.tipo === "texto" || !m.tipo
  return (
    <div className={`flex ${meu ? "justify-end" : "justify-start"} ${primeira ? "mt-2" : ehTexto ? "" : "mt-1.5"} entrar-kit`}>
      <div
        className={`relative max-w-[80%] ${ehTexto ? "px-2.5 py-1.5" : "p-1"} shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]`}
        style={{ background: cor, color: P.texto, borderRadius: raios }}
      >
        {primeira && (
          <span aria-hidden className="absolute top-0 h-3 w-2" style={{ [meu ? "right" : "left"]: -7, background: cor, clipPath: meu ? "polygon(0 0, 100% 0, 0 100%)" : "polygon(0 0, 100% 0, 100% 100%)" }} />
        )}
        {m.tipo === "foto" ? (
          <div className="w-[248px]">
            <button type="button" onClick={m.aoAbrir} className="relative block w-full overflow-hidden rounded-[6px]" aria-label="Open photo">
              <Midia arquivo={m.arquivo} tipo="foto" className="aspect-[4/5] w-full object-cover" />
              {m.sobreposicao}
            </button>
            {m.legenda && <p className="px-1.5 pb-1 pt-1.5 text-[14.2px] leading-[19px]">{m.legenda}</p>}
          </div>
        ) : (
          <div className="whitespace-pre-wrap text-[15px] leading-[20px] [overflow-wrap:anywhere]">{m.texto}</div>
        )}
        {m.hora && (
          <span className={`flex items-center justify-end gap-1 text-[11px] leading-none ${ehTexto ? "float-right ml-2.5 mt-[7px] translate-y-[3px]" : "px-1.5 pb-0.5 pt-1"}`} style={{ color: P.hora }}>
            {m.hora}
            {meu && <IconeDuploCheck lido={m.lido ?? true} />}
          </span>
        )}
      </div>
    </div>
  )
}

// ── Vídeo redondo: toca dentro da conversa, no círculo ──────────────────────

function VideoRedondo({ arquivo, duracao, hora }: { arquivo: ArquivoKit; duracao?: string; hora?: string }) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const [tocando, setTocando] = useState(false)
  const [prog, setProg] = useState(0)
  const [duracaoReal, setDuracaoReal] = useState<number | null>(null)
  const alternar = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) { v.muted = false; v.play().then(() => setTocando(true)).catch(() => {}) }
    else { v.pause(); setTocando(false) }
  }
  const D = 232
  const r = D / 2 - 3
  const C = 2 * Math.PI * r
  return (
    <div className="relative" style={{ width: D, height: D }}>
      {!arquivo.link ? (
        <Pendente numero={arquivo.numero} className="h-full w-full rounded-full px-8" />
      ) : (
        <button type="button" onClick={alternar} className="relative block h-full w-full overflow-hidden rounded-full bg-black" aria-label={tocando ? T.a11yPausa : T.a11yReproducir}>
          <Midia
            arquivo={arquivo}
            tipo="video"
            className="h-full w-full"
            muted
            refVideo={(v) => { ref.current = v }}
            aoTempo={(t) => ref.current?.duration && setProg(t / ref.current.duration)}
            aoTerminar={() => { setTocando(false); setProg(0) }}
            aoDuracao={setDuracaoReal}
          />
          {!tocando && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-white"><IconePlay size={24} /></span>
            </span>
          )}
          {tocando && <span className="sr-only"><IconePausa /></span>}
        </button>
      )}
      <svg className="pointer-events-none absolute inset-0 -rotate-90" width={D} height={D} aria-hidden>
        <circle cx={D / 2} cy={D / 2} r={r} fill="none" stroke="#ffffff55" strokeWidth="3" />
        <circle cx={D / 2} cy={D / 2} r={r} fill="none" stroke="#25D366" strokeWidth="3" strokeDasharray={C} strokeDashoffset={C * (1 - prog)} />
      </svg>
      {(duracaoReal || duracao || hora) && (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-2 py-0.5 text-[11px] text-white">{duracaoReal ? formatarDuracao(duracaoReal) : duracao ?? hora}</span>
      )}
    </div>
  )
}

/** A foto aberta em tela cheia, dentro do celular (nunca uma aba nova). */
export function FotoAberta({ children, aoFechar }: { children: ReactNode; aoFechar: () => void }) {
  return (
    <Camada>
      <div className="absolute inset-0 flex flex-col bg-black entrar-kit">
        <div className="flex h-14 shrink-0 items-center px-2 text-white lg:mt-9">
          <button type="button" onClick={aoFechar} aria-label={T.a11yCerrar} className="rounded-full p-2"><IconeFechar size={22} /></button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center p-3">{children}</div>
      </div>
    </Camada>
  )
}

function BarraDeDigitar() {
  return (
    <div className="flex shrink-0 items-end gap-1.5 px-1.5 pb-2 pt-1" aria-hidden>
      <div className="flex h-12 flex-1 items-center gap-3 rounded-full bg-white px-3.5 text-[#54656f] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]">
        <IconeEmoji size={23} />
        <span className="flex-1 text-[16.5px] text-[#8696a0]">{T.mensagem}</span>
        <IconeClipe size={22} />
        <IconeCamera size={23} />
      </div>
      <span className="flex h-12 w-12 items-center justify-center rounded-full text-white" style={{ background: P.destaque }}>
        <IconeMicrofoneCheio size={24} />
      </span>
    </div>
  )
}

function Respostas({ opcoes }: { opcoes: Opcao[] }) {
  return (
    <div className="shrink-0 px-2 pb-2.5 pt-1 entrar-kit">
      <p className="px-2 pb-1.5 text-[12px] font-medium" style={{ color: P.hora }}>{T.tocarParaEnviar}</p>
      <div className="flex flex-col gap-1.5">
        {opcoes.map((o) => (
          <button
            key={o.texto}
            type="button"
            onClick={o.aoEscolher}
            className="flex min-h-12 items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-left text-[15.5px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)] active:scale-[0.99]"
          >
            <span className="flex-1">{o.texto}</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white" style={{ background: P.destaque }}>
              <IconeEnviar size={20} />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ── O roteiro da conversa ───────────────────────────────────────────────────

export type Escolhas = Record<string, number>

export type Passo =
  | { msg: Msg | ((e: Escolhas) => Msg); espera?: number }
  | { escolha: string[]; id: string; enviar?: boolean; hora?: string; semPrazo?: boolean }
  | { pausa: number }
  | { acao: (e: Escolhas) => void }

/**
 * Anda pelo roteiro: cada mensagem do contato chega depois de "typing…", a da pessoa
 * sai na hora, e a escolha espera o toque. Nada trava: quem não toca em nada recebe a
 * primeira opção depois de `esperaEscolha`.
 */
export function useRoteiro(passos: Passo[], { iniciar = true, esperaEscolha = 25000 }: { iniciar?: boolean; esperaEscolha?: number } = {}) {
  const [i, setI] = useState(0)
  const [mensagens, setMensagens] = useState<Msg[]>([])
  const [digitando, setDigitando] = useState(false)
  const escolhasRef = useRef<Escolhas>({})
  const escolherRef = useRef<(n: number) => void>(() => {})
  const fim = i >= passos.length

  useEffect(() => {
    if (!iniciar || fim) return
    const passo = passos[i]!
    let t: ReturnType<typeof setTimeout> | undefined
    if ("msg" in passo) {
      const m = typeof passo.msg === "function" ? passo.msg(escolhasRef.current) : passo.msg
      const doContato = "de" in m && m.de !== "eu"
      const tamanho = "texto" in m && typeof m.texto === "string" ? m.texto.length : 30
      const espera = passo.espera ?? (doContato ? Math.min(2200, 650 + tamanho * 22) : 350)
      if (doContato) setDigitando(true)
      t = setTimeout(() => {
        setDigitando(false)
        setMensagens((x) => [...x, m])
        setI((n) => n + 1)
      }, espera)
    } else if ("pausa" in passo) {
      t = setTimeout(() => setI((n) => n + 1), passo.pausa)
    } else if ("acao" in passo) {
      passo.acao(escolhasRef.current)
      t = setTimeout(() => setI((n) => n + 1), 0)
    } else {
      if (!passo.semPrazo) t = setTimeout(() => escolherRef.current(0), esperaEscolha)
    }
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, iniciar])

  const escolher = useCallback(
    (n: number) => {
      const passo = passos[i]
      if (!passo || !("escolha" in passo)) return
      escolhasRef.current = { ...escolhasRef.current, [passo.id]: n }
      if (passo.enviar !== false) setMensagens((x) => [...x, { de: "eu", texto: passo.escolha[n]!, hora: passo.hora, lido: true }])
      setI((k) => k + 1)
    },
    [i, passos],
  )
  useEffect(() => { escolherRef.current = escolher }, [escolher])

  const atualPasso = iniciar ? passos[i] : undefined
  const opcoes = atualPasso && "escolha" in atualPasso ? atualPasso.escolha : null
  const respostas: Opcao[] | undefined = opcoes?.map((texto, n) => ({ texto, aoEscolher: () => escolher(n) }))
  return { mensagens, digitando, respostas, terminou: fim }
}
