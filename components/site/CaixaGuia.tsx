"use client"

// The floating "free guide" box on the home page. It slides in once the reader scrolls past the
// opening section, links to /free-whisky-guide, and stays closed for 14 days after the reader closes it.

import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"

const CHAVE = "smas-caixa-guia-fechada"
const DIAS = 14

export function CaixaGuia() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    try {
      const fechada = Number(localStorage.getItem(CHAVE) || 0)
      if (fechada && Date.now() - fechada < DIAS * 864e5) return
    } catch {}
    const aoRolar = () => {
      if (window.scrollY > Math.min(700, window.innerHeight * 0.8)) {
        setVisivel(true)
        window.removeEventListener("scroll", aoRolar)
      }
    }
    window.addEventListener("scroll", aoRolar, { passive: true })
    aoRolar()
    return () => window.removeEventListener("scroll", aoRolar)
  }, [])

  const fechar = () => {
    setVisivel(false)
    try {
      localStorage.setItem(CHAVE, String(Date.now()))
    } catch {}
  }

  if (!visivel) return null

  return (
    <aside
      aria-label="Free whisky guide"
      className="subir fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]"
    >
      <div className="relative flex items-center gap-4 rounded-2xl border border-oak/45 bg-[#22170f] p-3.5 pr-10 shadow-[0_24px_50px_-18px_rgb(0_0_0/0.95)] sm:p-4 sm:pr-10">
        <img
          src="/img/site/guia-capa.webp"
          alt=""
          width={800}
          height={1131}
          loading="lazy"
          className="w-[54px] shrink-0 rounded-[4px] shadow-lg sm:w-[78px]"
        />
        <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-oak-light">Free guide</p>
          <p className="font-display text-[19px] leading-tight text-parchment sm:text-[22px]">Find Your Whisky</p>
          <p className="hidden text-[14px] leading-snug text-parchment/80 sm:block">
            Taste with confidence, starting from the dram you already like.
          </p>
          <Link
            href="/free-whisky-guide"
            className="botao-latao mt-0.5 inline-flex min-h-[40px] items-center justify-center self-start rounded-full px-5 text-[15px] font-semibold"
          >
            Get the free guide
          </Link>
        </div>
        <button
          type="button"
          onClick={fechar}
          aria-label="Close"
          className="absolute right-2 top-2 inline-flex h-9 w-9 items-center justify-center rounded-full text-parchment/70 hover:bg-white/10 hover:text-parchment"
        >
          <X size={18} />
        </button>
      </div>
    </aside>
  )
}
