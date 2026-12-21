// Every production file of the funnel, in the order it first appears.
// To add one: paste its link in `link`. Without a link, the screen shows "FILE N · PENDING PRODUCTION".

import type { ArquivoKit } from "@/components/kit"

type Arquivo = ArquivoKit & { tipo: "foto" | "video"; rota: string; oQueE: string }

export const ARQUIVOS: Arquivo[] = [
  { numero: 1, tipo: "foto", rota: "/call", oQueE: "Portrait of James (call screen, WhatsApp profile, Meet your guide)", link: "/img/james.webp" },
  { numero: 2, tipo: "video", rota: "/call", oQueE: "James's video call (AI, Personajes, full script, 60 s), vertical", link: "/videos/call.mp4" },
  { numero: 3, tipo: "foto", rota: "/whatsapp", oQueE: "A page of the Scottish Whisky Regions Map", link: "/img/mapa-escocia-pagina.webp" },
  { numero: 4, tipo: "video", rota: "/whatsapp", oQueE: "Round video: can't I learn this free? (AI, Personajes, 31 s), square", link: "/videos/round.mp4" },
  { numero: 5, tipo: "foto", rota: "/salespage", oQueE: "Screenshot of the member platform", link: "/img/plataforma-membros-2.webp" },
  { numero: 6, tipo: "foto", rota: "/salespage", oQueE: "The Ultimate Whisky Mastery Course title slide", link: "/img/curso-primeiro.webp" },
]

export function arquivo(numero: number): ArquivoKit {
  const a = ARQUIVOS.find((x) => x.numero === numero)
  return { numero, link: a?.link || undefined }
}
