"use client"

/**
 * Som que precisa tocar numa etapa ANTES de a pessoa tocar nela.
 * Ver som-e-video.md, regras 8 e 11. Neste funil: o toque da chamada, liberado no botão da home.
 */

const elementos = new Map<string, HTMLAudioElement>()
const carimbando = new Set<string>()
const tocarAoCarimbar = new Set<string>()

function elemento(nome: string, src?: string, repetir = false): HTMLAudioElement | null {
  if (typeof document === "undefined") return null
  let a = elementos.get(nome)
  if (!a && src) {
    a = document.createElement("audio")
    a.src = src
    a.preload = "auto"
    a.loop = repetir
    a.style.display = "none"
    document.body.appendChild(a)
    elementos.set(nome, a)
  }
  return a ?? null
}

export function prepararSom(nome: string, src: string, repetir = false): void {
  const a = elemento(nome, src, repetir)
  if (a && a.readyState === 0) a.load()
}

export function liberarSom(nome: string, src: string, repetir = false): void {
  const a = elemento(nome, src, repetir)
  if (!a) return
  carimbando.add(nome)
  a.muted = true
  const voltar = () => {
    carimbando.delete(nome)
    a.pause()
    a.currentTime = 0
    a.muted = false
    if (tocarAoCarimbar.delete(nome)) tocarSom(nome)
  }
  try {
    const p = a.play()
    if (p) p.then(voltar, voltar)
    else voltar()
  } catch {
    voltar()
  }
}

export function tocarSom(nome: string): void {
  const a = elemento(nome)
  if (!a) return
  if (carimbando.has(nome)) {
    tocarAoCarimbar.add(nome)
    return
  }
  a.muted = false
  a.currentTime = 0
  a.play().catch(() => {})
}

export function pararSom(nome: string): void {
  tocarAoCarimbar.delete(nome)
  const a = elemento(nome)
  if (!a) return
  a.pause()
  a.currentTime = 0
}
