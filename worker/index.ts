// The Cloudflare Worker: serves the exported pages (out/) and answers the compass spin.
//
// POST /api/jogada { acao: "ler" }    → what this person already has (nothing, a prize, or an expired prize)
// POST /api/jogada { acao: "girar" }  → draws once; a second call returns the same prize
// POST /api/jogada { acao: "voltar" } → the visitor came back: starts the 6:47 clock once (refresh never restarts it)

import { PREMIOS, PRAZO_VOLTA_S, type Premio } from "../lib/oferta"

type Env = {
  ASSETS: { fetch: (req: Request) => Promise<Response> }
  JOGADA_SEGREDO?: string
}

type Registro = { p: Premio; t: number; v?: number }

const COOKIE = "smas_bussola"
const MAX_AGE = 60 * 60 * 24 * 90

// ── Signed cookie ───────────────────────────────────────────────────────────

const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
const deB64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))

async function chave(segredo: string) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(segredo), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"])
}

async function assinar(r: Registro, segredo: string) {
  const corpo = b64url(new TextEncoder().encode(JSON.stringify(r)))
  const sig = await crypto.subtle.sign("HMAC", await chave(segredo), new TextEncoder().encode(corpo))
  return `${corpo}.${b64url(new Uint8Array(sig))}`
}

async function ler(valor: string | undefined, segredo: string): Promise<Registro | null> {
  if (!valor) return null
  const [corpo, sig] = valor.split(".")
  if (!corpo || !sig) return null
  try {
    const ok = await crypto.subtle.verify("HMAC", await chave(segredo), deB64url(sig), new TextEncoder().encode(corpo))
    if (!ok) return null
    const r = JSON.parse(new TextDecoder().decode(deB64url(corpo))) as Registro
    return r.p in PREMIOS ? r : null
  } catch {
    return null
  }
}

function cookieDe(req: Request, nome: string): string | undefined {
  for (const parte of (req.headers.get("Cookie") || "").split(";")) {
    const [k, ...v] = parte.trim().split("=")
    if (k === nome) return v.join("=")
  }
  return undefined
}

// ── The draw ────────────────────────────────────────────────────────────────

/** A whole number from 0 to n-1, without modulo bias. */
function aleatorio(n: number): number {
  const limite = Math.floor(0x100000000 / n) * n
  const buf = new Uint32Array(1)
  for (;;) {
    crypto.getRandomValues(buf)
    if (buf[0]! < limite) return buf[0]! % n
  }
}

function sortear(): Premio {
  const lista = Object.entries(PREMIOS) as [Premio, { peso: number }][]
  const total = lista.reduce((s, [, x]) => s + x.peso, 0)
  let n = aleatorio(total)
  for (const [p, x] of lista) {
    if (n < x.peso) return p
    n -= x.peso
  }
  return "chamada"
}

async function resposta(r: Registro | null, segredo: string, https: boolean) {
  const agora = Date.now()
  const prazo = r?.v ? r.v + PRAZO_VOLTA_S * 1000 : null
  const expirou = prazo !== null && agora >= prazo
  const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" })
  if (r) {
    headers.append(
      "Set-Cookie",
      `${COOKIE}=${await assinar(r, segredo)}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; SameSite=Lax${https ? "; Secure" : ""}`,
    )
  }
  return new Response(JSON.stringify({ premio: r?.p ?? null, prazo, agora, expirou }), { headers })
}

async function jogada(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } })
  const segredo = env.JOGADA_SEGREDO || "smas-bussola-local"
  const https = new URL(req.url).protocol === "https:"

  let acao = "ler"
  try {
    const corpo = (await req.json()) as { acao?: string }
    if (corpo.acao) acao = corpo.acao
  } catch {
    /* empty body: read */
  }

  const atual = await ler(cookieDe(req, COOKIE), segredo)

  if (acao === "girar") {
    if (atual) return resposta(atual, segredo, https) // one spin per person: the same result, locked
    return resposta({ p: sortear(), t: Date.now() }, segredo, https)
  }

  if (acao === "voltar") {
    if (!atual) return resposta(null, segredo, https)
    if (!atual.v) atual.v = Date.now() // starts once; refresh keeps the same deadline
    return resposta(atual, segredo, https)
  }

  return resposta(atual, segredo, https)
}

// ── Pages ───────────────────────────────────────────────────────────────────

/** "/x/__next.x.__PAGE__.txt" → "/x/__next.x/__PAGE__.txt" (the file the export wrote). */
function caminhoDoSegmento(pathname: string): string | null {
  const m = pathname.match(/^(.*\/)__next\.([^/]+)\.txt$/)
  if (!m) return null
  const partes = m[2]!.split(".")
  if (partes.length < 2) return null
  return `${m[1]}__next.${partes[0]}/${partes.slice(1).join("/")}.txt`
}

/**
 * Sound and video files answer byte ranges (206): Android stalls looping or seeking media
 * that comes back whole (200). The files are small, so the slice is cut from the asset.
 */
async function comRange(req: Request, resp: Response): Promise<Response> {
  const pedido = req.headers.get("range")
  if (!pedido || resp.status !== 200) return resp
  const m = pedido.match(/^bytes=(\d*)-(\d*)$/)
  if (!m) return resp
  const corpo = await resp.arrayBuffer()
  const total = corpo.byteLength
  let inicio = m[1] ? Number(m[1]) : NaN
  let fim = m[2] ? Number(m[2]) : total - 1
  if (Number.isNaN(inicio)) {
    inicio = Math.max(0, total - fim)
    fim = total - 1
  }
  fim = Math.min(fim, total - 1)
  const cab = new Headers(resp.headers)
  cab.set("accept-ranges", "bytes")
  if (inicio >= total || inicio > fim) {
    cab.set("content-range", `bytes */${total}`)
    return new Response(null, { status: 416, headers: cab })
  }
  cab.set("content-range", `bytes ${inicio}-${fim}/${total}`)
  cab.set("content-length", String(fim - inicio + 1))
  return new Response(corpo.slice(inicio, fim + 1), { status: 206, headers: cab })
}

const MIDIA = /\.(mp4|m4v|m4a|mp3|aac|wav|ogg|webm)$/i

const worker = {
  async fetch(req: Request, env: Env) {
    const url = new URL(req.url)
    if (url.pathname === "/api/jogada") return jogada(req, env)
    const resp = await env.ASSETS.fetch(req)
    if (MIDIA.test(url.pathname)) return comRange(req, resp)
    if (resp.status !== 404) return resp
    const certo = caminhoDoSegmento(url.pathname)
    if (!certo) return resp
    url.pathname = certo
    return env.ASSETS.fetch(new Request(url.toString(), req))
  },
}

export default worker
