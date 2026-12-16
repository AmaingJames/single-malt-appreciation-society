"use client"

// The tasting card: the answers the person tapped, and the bearing they lead to.
// Kept in localStorage so the WhatsApp chat and the sales page can use them.

import { useSyncExternalStore } from "react"

export type Rumo = "smoke" | "honey" | "sherry" | "open"

export type Cartao = {
  presente: boolean // Q1: someone I'm buying for
  dram: number // Q2: 0..3
  como: number // Q3: 0..2
  escocia: number // Q4: 0..2
}

const CHAVE = "smas_cartao"

export const RUMOS: Record<Rumo, { nome: string; regiao: string }> = {
  smoke: { nome: "Smoke and Sea", regiao: "Islay" },
  honey: { nome: "Honey and Orchard", regiao: "Speyside" },
  sherry: { nome: "Sherry and Spice", regiao: "Speyside and the Highlands" },
  open: { nome: "Open Road", regiao: "the whole map" },
}

export const DRAMS = [
  "Smoky, a bit like a bonfire by the sea",
  "Smooth, honey, fruit, easy to sip",
  "Rich and dark, like Christmas cake",
  "Honestly? Whatever's on offer. I just like it",
]

export function rumoDe(dram: number): Rumo {
  return (["smoke", "honey", "sherry", "open"] as const)[dram] ?? "open"
}

export function salvarCartao(c: Cartao) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(c))
  } catch {
    /* private mode: the funnel still goes on */
  }
}

export function lerCartao(): Cartao | null {
  try {
    const t = localStorage.getItem(CHAVE)
    return t ? (JSON.parse(t) as Cartao) : null
  } catch {
    return null
  }
}

const nada = () => () => {}
function bruto(): string | null {
  try {
    return localStorage.getItem(CHAVE)
  } catch {
    return null
  }
}

/**
 * The card saved on this device, read without a hydration mismatch.
 * `pronto` is false on the server and in the first paint.
 */
export function useCartao(): { pronto: boolean; cartao: Cartao | null } {
  const texto = useSyncExternalStore(nada, () => bruto() ?? "", () => null)
  if (texto === null) return { pronto: false, cartao: null }
  if (!texto) return { pronto: true, cartao: null }
  try {
    return { pronto: true, cartao: JSON.parse(texto) as Cartao }
  } catch {
    return { pronto: true, cartao: null }
  }
}
