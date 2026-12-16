"use client"

// O SISTEMA DO CELULAR (cópia do projeto: só a notificação que desce do topo).

import type { ReactNode } from "react"
import { T } from "./textos"
import { IconeWhatsApp } from "./base"

export function Notificacao({
  titulo,
  texto,
  hora = T.agora,
  foto,
  aoTocar,
}: {
  titulo: string
  texto: ReactNode
  hora?: string
  foto?: string
  aoTocar?: () => void
}) {
  return (
    <div className="pointer-events-none fixed inset-x-2 top-2 z-[70] mx-auto max-w-[440px] lg:top-6">
      <button
        type="button"
        onClick={aoTocar}
        className="descer-kit pointer-events-auto flex w-full items-start gap-3 rounded-[22px] bg-white/92 p-3 text-left text-[#111] shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] backdrop-blur-xl"
        style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif" }}
      >
        <span className="relative mt-0.5 shrink-0">
          {foto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={foto} alt="" className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <IconeWhatsApp size={40} />
          )}
          {foto && <span className="absolute -bottom-1 -right-1"><IconeWhatsApp size={18} /></span>}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-[15px] font-semibold">{titulo}</span>
            <span className="shrink-0 text-[12.5px] text-black/45">{hora}</span>
          </span>
          <span className="line-clamp-3 block text-[14.5px] leading-snug text-black/80">{texto}</span>
        </span>
      </button>
    </div>
  )
}
