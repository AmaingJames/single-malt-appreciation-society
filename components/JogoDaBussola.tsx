"use client"

// The compass spin on /salespage: one real draw on the server, locked once played,
// and a 6:47 clock for the visitor who comes back (it never restarts on refresh).

import { useEffect, useRef, useState } from "react"
import { Bussola } from "./objetos"
import { PONTOS, PREMIOS, type Premio } from "@/lib/oferta"
import { prepararSom, liberarSom, tocarSom, pararSom } from "./som-liberado"
import { GIRAR_PREMIO } from "@/lib/sons"

type Estado = "carregando" | "pronta" | "girando" | "resultado" | "voltou" | "expirou" | "erro"
type Local = { p: Premio; prazo?: number | null; expirou?: boolean }
type Resposta = { premio: Premio | null; prazo: number | null; agora: number; expirou: boolean }

const LOCAL = "smas_bussola"
const SESSAO = "smas_bussola_sessao"

const COR: Record<Premio, string> = { chamada: "#f1e2c0", drams: "#2b1d12", pack: "#a3321f" }
const TINTA: Record<Premio, string> = { chamada: "#2b1d12", drams: "#f1e2c0", pack: "#f7ead0" }
const SIMBOLO: Record<Premio, string> = { chamada: "", drams: "3", pack: "★" }
const MARCAS = PONTOS.map((p) => ({ cor: COR[p], simbolo: SIMBOLO[p], tinta: TINTA[p] }))

function lerLocal(): Local | null {
  try {
    const t = localStorage.getItem(LOCAL)
    const l = t ? (JSON.parse(t) as Local) : null
    return l && l.p in PREMIOS ? l : null
  } catch {
    return null
  }
}
function gravarLocal(l: Local) {
  try {
    localStorage.setItem(LOCAL, JSON.stringify(l))
  } catch {}
}
function nestaVisita(): boolean {
  try {
    return sessionStorage.getItem(SESSAO) === "1"
  } catch {
    return false
  }
}
function marcarVisita() {
  try {
    sessionStorage.setItem(SESSAO, "1")
  } catch {}
}

async function chamar(acao: "ler" | "girar" | "voltar"): Promise<Resposta> {
  const r = await fetch("/api/jogada", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ acao }), cache: "no-store" })
  if (!r.ok) throw new Error(String(r.status))
  return (await r.json()) as Resposta
}

function mmss(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

export default function JogoDaBussola({ aoMudarPremio }: { aoMudarPremio: (p: Premio | null) => void }) {
  const [estado, setEstado] = useState<Estado>("carregando")
  const [premio, setPremio] = useState<Premio | null>(null)
  const [angulo, setAngulo] = useState(0)
  const [prazo, setPrazo] = useState<number | null>(null)
  const [restante, setRestante] = useState(0)
  const desvio = useRef(0) // server clock minus this device's clock
  const avisar = useRef(aoMudarPremio)
  useEffect(() => { avisar.current = aoMudarPremio }, [aoMudarPremio])
  useEffect(() => { prepararSom(GIRAR_PREMIO.nome, GIRAR_PREMIO.src) }, [])

  // on arrival: nothing yet, a prize from this visit, or a returning visitor
  useEffect(() => {
    let vivo = true
    const mostrar = (p: Premio, e: Estado) => {
      const idx = PONTOS.map((x, i) => (x === p ? i : -1)).filter((i) => i >= 0)
      const alvo = idx[Math.floor(Math.random() * idx.length)] ?? 0
      setPremio(p)
      setAngulo(alvo * 18)
      setEstado(e)
      avisar.current(e === "resultado" || e === "voltou" ? p : null)
    }
    const local = lerLocal()
    const abrir = async () => {
      try {
        const r = await chamar("ler")
        if (!vivo) return
        desvio.current = r.agora - Date.now()
        const p = r.premio ?? local?.p ?? null
        if (!p) return setEstado("pronta")
        if (r.expirou || local?.expirou) {
          gravarLocal({ p, expirou: true })
          setPremio(p)
          avisar.current(null)
          return setEstado("expirou")
        }
        if (nestaVisita()) return mostrar(p, "resultado")
        // came back: the 6:47 starts now, once
        const v = r.premio ? await chamar("voltar") : null
        if (!vivo) return
        const fim = v?.prazo ?? local?.prazo ?? Date.now() + desvio.current + 407_000
        if (v) desvio.current = v.agora - Date.now()
        gravarLocal({ p, prazo: fim })
        setPrazo(fim)
        if (v?.expirou || fim <= Date.now() + desvio.current) {
          gravarLocal({ p, expirou: true })
          setPremio(p)
          avisar.current(null)
          return setEstado("expirou")
        }
        mostrar(p, "voltou")
      } catch {
        if (!vivo) return
        if (local?.p && !local.expirou) return mostrar(local.p, "resultado")
        setEstado("pronta")
      }
    }
    abrir()
    return () => { vivo = false }
  }, [])

  // the countdown for the returning visitor
  useEffect(() => {
    if (estado !== "voltou" || !prazo) return
    const tick = () => {
      const ms = prazo - (Date.now() + desvio.current)
      setRestante(ms)
      if (ms <= 0) {
        if (premio) gravarLocal({ p: premio, expirou: true })
        avisar.current(null)
        setEstado("expirou")
      }
    }
    tick()
    const id = setInterval(tick, 250)
    return () => clearInterval(id)
  }, [estado, prazo, premio])

  const girar = async () => {
    if (estado !== "pronta") return
    setEstado("girando")
    // unlock the spin sound in the tap; it plays when the real spin starts, so the settle lands with the needle
    liberarSom(GIRAR_PREMIO.nome, GIRAR_PREMIO.src)
    setAngulo((a) => a + 200) // the needle starts moving at the tap
    try {
      const r = await chamar("girar")
      if (!r.premio) throw new Error("no prize")
      marcarVisita()
      gravarLocal({ p: r.premio })
      const idx = PONTOS.map((x, i) => (x === r.premio ? i : -1)).filter((i) => i >= 0)
      const alvo = idx[Math.floor(Math.random() * idx.length)] ?? 0
      setPremio(r.premio)
      setAngulo(360 * 6 + alvo * 18)
      tocarSom(GIRAR_PREMIO.nome)
      setTimeout(() => {
        setEstado("resultado")
        avisar.current(r.premio)
      }, 3300)
    } catch {
      pararSom(GIRAR_PREMIO.nome)
      setEstado("erro")
    }
  }

  const nome = premio ? PREMIOS[premio].resultado : ""

  return (
    <div className="rounded-[22px] border border-oak/35 bg-[#120c07]/75 p-5 shadow-[0_20px_50px_-24px_rgb(0_0_0/0.9)] backdrop-blur-[2px] sm:p-7">
      <p className="font-display text-[22px] leading-snug text-parchment sm:text-[24px]">Your compass has one more turn in it. Give it a flick.</p>

      <div className="mt-5 grid items-center gap-6 sm:grid-cols-[minmax(0,260px)_1fr]">
        <button
          type="button"
          onClick={girar}
          disabled={estado !== "pronta"}
          aria-label="Flick the needle"
          className={`mx-auto block w-[min(70vw,260px)] rounded-full ${estado === "pronta" ? "cursor-pointer" : "cursor-default"}`}
        >
          <Bussola angulo={angulo} marcas={MARCAS} duracao={estado === "girando" ? 3.2 : 1.2} rotulo="The compass with the prizes engraved round it" className="h-auto w-full" />
        </button>

        <div className="flex flex-col gap-3">
          <ul className="flex flex-col gap-2 text-[15.5px] text-parchment/85">
            <li className="flex items-start gap-2.5"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border border-[#3a2410]" style={{ background: COR.chamada }} />A 15-minute one-to-one call with James, to help you pick a bottle for something special</li>
            <li className="flex items-start gap-2.5"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border border-parchment/40" style={{ background: COR.drams }} />&ldquo;Your next three drams&rdquo;: a short personal note from James for your bearing</li>
            <li className="flex items-start gap-2.5"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: COR.pack }} />The printed certificate, membership card and lapel pin free, worth £30 (rarest)</li>
          </ul>

          <div aria-live="polite" className="min-h-[3em]">
            {estado === "pronta" && (
              <button type="button" onClick={girar} className="mt-1 inline-flex min-h-[50px] items-center rounded-full border-2 border-brass px-6 text-[16.5px] font-semibold text-oak-light active:scale-[0.98]">
                Flick the needle
              </button>
            )}
            {estado === "carregando" && <p className="text-[15px] text-parchment/50">…</p>}
            {estado === "girando" && <p className="text-[15px] text-parchment/60">The needle&apos;s turning…</p>}
            {estado === "resultado" && premio && (
              <p className="subir text-[17px] leading-snug text-parchment">
                The needle stopped on <strong className="text-oak-light">{nome}</strong>.{" "}
                {premio === "chamada" && "After you join, you'll book a time with James and he'll help you pick a bottle for something special. "}
                {premio === "drams" && "He'll send you a note for your bearing after you join. "}
                {premio === "pack" && "£127 of membership for £97. "}
                If you leave, it&apos;s saved: when you come back, you&apos;ll have 6:47 to use it.
              </p>
            )}
            {estado === "voltou" && premio && (
              <p className="subir text-[17px] leading-snug text-parchment">
                Your compass prize was saved: <strong className="text-oak-light">{PREMIOS[premio].curto}</strong>. It&apos;s yours for another{" "}
                <span className="font-semibold tabular-nums text-oak-light">{mmss(restante)}</span>.
              </p>
            )}
            {estado === "expirou" && premio && (
              <p className="subir text-[17px] leading-snug text-parchment/85">
                The time on your <strong>{PREMIOS[premio].curto}</strong> has run out. The Society&apos;s still here for £97.
              </p>
            )}
            {estado === "erro" && <p className="subir text-[16px] text-parchment/80">The compass is stuck for a moment. You can still join below.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
