"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Moldura, Conversa, FotoAberta, Midia, useRoteiro, useHoraAtual, type Passo } from "@/components/kit"
import { arquivo } from "@/lib/arquivos"
import { comParametros } from "@/components/parametros"
import { RUMOS, rumoDe, useCartao, type Rumo } from "@/lib/cartao"

const NOME = "James Kennedy"
const FOTO = arquivo(1).link
const MAPA = arquivo(3)
const REDONDO = arquivo(4)

function agora() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}

/** The region James circles on his map, for each bearing. */
const CIRCULO: Record<Rumo, { rotulo: string; x: string; y: string; r: string }> = {
  smoke: { rotulo: "Islay", x: "22%", y: "74%", r: "22%" },
  honey: { rotulo: "Speyside", x: "64%", y: "34%", r: "18%" },
  sherry: { rotulo: "Speyside and the Highlands", x: "56%", y: "40%", r: "32%" },
  open: { rotulo: "The whole map, starting in Speyside", x: "50%", y: "50%", r: "46%" },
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
          className="absolute rounded-full border-[3px] border-[#e0ad62] shadow-[0_0_0_2px_rgb(0_0_0/0.15)]"
          style={{ left: `calc(${c.x} - ${c.r})`, top: `calc(${c.y} - ${c.r})`, width: `calc(${c.r} * 2)`, aspectRatio: "1" }}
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

  return (
    <Moldura hora={hora}>
      <Conversa contato={{ nome: NOME, foto: FOTO }} mensagens={mensagens} digitando={digitando} respostas={respostas} />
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
