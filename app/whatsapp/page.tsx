"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Moldura, Conversa, FotoAberta, Midia, useRoteiro, useHoraAtual, type Passo } from "@/components/kit"
import { arquivo } from "@/lib/arquivos"
import { comParametros } from "@/components/parametros"
import { RUMOS, rumoDe, useCartao, type Rumo } from "@/lib/cartao"
import { prepararSom, liberarSom, tocarSom, pararSom } from "@/components/som-liberado"
import { DIGITAR, CHEGOU, ENVIOU } from "@/lib/sons"

const NOME = "James Kennedy"
const FOTO = arquivo(1).link
const MAPA = arquivo(3)
const REDONDO = arquivo(4)

/** True while James's round video is playing with sound: the chat sounds stay quiet over his voice. */
function videoComSom(): boolean {
  return [...document.querySelectorAll("video")].some((v) => !v.paused && !v.muted)
}

function agora() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}

/** The region James circles on his map, for each bearing. */
const CIRCULO: Record<Rumo, { rotulo: string; x: string; y: string; r: string }> = {
  smoke: { rotulo: "Islay", x: "28%", y: "74%", r: "12%" },
  honey: { rotulo: "Speyside", x: "71.5%", y: "36.5%", r: "12%" },
  sherry: { rotulo: "Speyside and the Highlands", x: "62%", y: "40%", r: "27%" },
  open: { rotulo: "The whole map, starting in Speyside", x: "50%", y: "47%", r: "46%" },
}

export default function ConversaComJames() {
  const router = useRouter()
  const { pronto, cartao } = useCartao()
  const [fotoAberta, setFotoAberta] = useState(false)
  const destino = "/salespage"
  const rumo: Rumo = cartao ? rumoDe(cartao.dram) : "open"
  const nomeRumo = RUMOS[rumo].nome

  useEffect(() => {
    router.prefetch(comParametros(destino))
  }, [router])

  const passos: Passo[] = useMemo(() => {
    const c = CIRCULO[rumo]
    const circulo = MAPA.link ? (
      <span className="pointer-events-none absolute inset-0" aria-hidden>
        <span
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#5c1f10] shadow-[0_0_0_2px_rgb(255_246_225/0.75)]"
          style={{ left: c.x, top: c.y, width: `calc(${c.r} * 2)`, aspectRatio: "1" }}
        />
      </span>
    ) : undefined
    const de = (texto: ReactNode): Passo => ({ msg: () => ({ de: "ele", texto, hora: agora() }) })
    return [
      { pausa: 600 },
      de("There you are 😄"),
      de(<><strong>{nomeRumo}.</strong> I had a feeling.</>),
      {
        msg: () => ({
          tipo: "foto",
          de: "ele",
          arquivo: MAPA,
          legenda: "Page from my Whisky Map. Your stop's circled.",
          hora: agora(),
          aoAbrir: () => setFotoAberta(true),
          sobreposicao: circulo,
        }),
        espera: 1800,
      },
      de("That's where your next dram lives. Not because a critic said so. Because it's one step from what you already enjoy."),
      de("Now, I know what you're thinking…"),
      { escolha: ["Can't I just learn this free on YouTube?", "Is this a whisky club that sells bottles?"], id: "duvida" },
      {
        msg: (e) => ({
          de: "ele",
          hora: agora(),
          texto:
            e.duvida === 1
              ? "Not a bit. I've nothing to sell you but the membership. Thirty seconds, and I'll answer the other one you're thinking."
              : "Fair question. Give me thirty seconds.",
        }),
      },
      { pausa: 900 },
      { msg: () => ({ tipo: "redondo", de: "ele", arquivo: REDONDO, duracao: "0:31", hora: agora() }), espera: 2400 },
      { pausa: 4000 },
      de("So that's one page."),
      de("The rest of the map's inside. The courses in order, all four Whisky Maps, new releases worth your money, and the folk on the trips."),
      de("I'll leave the door open for you 🥃"),
      { escolha: ["Open the rest of the map"], id: "fim", semPrazo: true },
      { acao: () => router.push(comParametros(destino)) },
    ]
  }, [rumo, nomeRumo, router])

  const hora = useHoraAtual()
  const { mensagens, digitando, respostas } = useRoteiro(passos, { iniciar: pronto, esperaEscolha: 30000 })

  // Chat sounds: unlocked by the tap that opened this page (tasting card), or by any reply tap here.
  useEffect(() => {
    prepararSom(DIGITAR.nome, DIGITAR.src, true)
    prepararSom(CHEGOU.nome, CHEGOU.src)
    prepararSom(ENVIOU.nome, ENVIOU.src)
    const parar = () => pararSom(DIGITAR.nome)
    window.addEventListener("pagehide", parar)
    return () => { window.removeEventListener("pagehide", parar); parar() }
  }, [])
  useEffect(() => {
    if (digitando && !videoComSom()) tocarSom(DIGITAR.nome)
    else pararSom(DIGITAR.nome)
  }, [digitando])
  const vistas = useRef(0)
  useEffect(() => {
    if (mensagens.length <= vistas.current) return
    vistas.current = mensagens.length
    const ultima = mensagens[mensagens.length - 1]
    if (ultima && "de" in ultima && !videoComSom()) tocarSom(ultima.de === "eu" ? ENVIOU.nome : CHEGOU.nome)
  }, [mensagens])
  const respostasComSom = respostas?.map((o) => ({
    ...o,
    aoEscolher: () => {
      for (const som of [DIGITAR, CHEGOU, ENVIOU]) liberarSom(som.nome, som.src, "repetir" in som && som.repetir)
      o.aoEscolher()
    },
  }))

  return (
    <Moldura hora={hora}>
      <Conversa contato={{ nome: NOME, foto: FOTO }} mensagens={mensagens} digitando={digitando} respostas={respostasComSom} />
      {fotoAberta && (
        <FotoAberta aoFechar={() => setFotoAberta(false)}>
          <div className="relative w-full">
            <Midia arquivo={MAPA} tipo="foto" ajuste="contain" className="aspect-[4/5] w-full" />
            {MAPA.link && (
              <p className="mt-3 text-center text-[15px] text-white/85">
                {CIRCULO[rumo].rotulo}
              </p>
            )}
          </div>
        </FotoAberta>
      )}
    </Moldura>
  )
}
