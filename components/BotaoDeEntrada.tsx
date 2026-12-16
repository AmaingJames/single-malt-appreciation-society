"use client"

/**
 * O botão da home (`/`): o primeiro toque do funil.
 * Este funil não tem vídeo de entrada, então o toque só leva à próxima etapa,
 * com prefetch da URL exata (com os parâmetros do anúncio) e reset no bfcache.
 */

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useComParametros } from "./parametros"

type Props = {
  destino: string
  aoTocar?: () => void
  className?: string
  children: ReactNode
}

export default function BotaoDeEntrada({ destino, aoTocar, className, children }: Props) {
  const router = useRouter()
  const foiRef = useRef(false)
  const href = useComParametros(destino)

  useEffect(() => {
    router.prefetch(href)
  }, [href, router])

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
    aoTocar?.()
    router.push(href)
  }

  return (
    <a href={href} onClick={aoClicar} className={className}>
      {children}
    </a>
  )
}
