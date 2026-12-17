"use client"

/**
 * O botão da home (`/`): o primeiro toque do funil.
 * Este funil não tem vídeo de entrada: o toque libera o som da etapa seguinte (o toque da chamada)
 * e leva à próxima etapa, com prefetch da URL exata (com os parâmetros do anúncio) e reset no bfcache.
 */

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useComParametros } from "./parametros"
import { prepararSom, liberarSom } from "./som-liberado"

type Props = {
  destino: string
  aoTocar?: () => void
  /** Sound for the next step, unlocked inside this tap (it can only start inside a tap). */
  som?: { nome: string; src: string; repetir?: boolean }
  className?: string
  children: ReactNode
}

export default function BotaoDeEntrada({ destino, aoTocar, som, className, children }: Props) {
  const router = useRouter()
  const foiRef = useRef(false)
  const href = useComParametros(destino)

  useEffect(() => {
    router.prefetch(href)
  }, [href, router])

  useEffect(() => {
    if (som) prepararSom(som.nome, som.src, som.repetir)
  }, [som])

  useEffect(() => {
    const aoVoltar = (e: PageTransitionEvent) => {
      if (e.persisted) foiRef.current = false
    }
    window.addEventListener("pageshow", aoVoltar)
    return () => window.removeEventListener("pageshow", aoVoltar)
  }, [])

  const aoClicar = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (foiRef.current) return
    foiRef.current = true
    if (som) liberarSom(som.nome, som.src, som.repetir)
    aoTocar?.()
    router.push(href)
  }

  return (
    <a href={href} onClick={aoClicar} className={className}>
      {children}
    </a>
  )
}
