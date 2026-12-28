// The two printable kits (static sales pages: public/whisky-night.html and public/cask-no-7.html).
// Plain links, because those pages are outside the Next app.

import { Rotulo } from "@/components/site/ui"

const KITS = [
  {
    href: "/cask-no-7",
    rotulo: "Murder mystery",
    nome: "Cask No. 7",
    preco: "£24",
    texto: "A murder mystery in four drams. Your friends play the suspects, you pour four small whiskies, and every dram helps to solve it.",
    nota: "For six to eight guests and a host. Five PDFs to print at home.",
    botao: "See the murder mystery",
    frente: "/cask-no-7/cover.jpg",
    verso: "/cask-no-7/g5.jpg",
    alt: "The cover of the Cask No. 7 host guide",
  },
  {
    href: "/whisky-night",
    rotulo: "Whisky tasting",
    nome: "Host Your Own Whisky Night",
    preco: "£19",
    texto: "A proper tasting without being an expert. Pick a theme, pour four small drams and read from James's script. There's a Burns Night supper guide too.",
    nota: "For you and three to seven friends. Two PDFs to print at home.",
    botao: "See the whisky night kit",
    frente: "/whisky-night/g1.jpg",
    verso: "/whisky-night/g5.jpg",
    alt: "The cover of the Host Your Own Whisky Night guide",
  },
]

function Paginas({ frente, verso, alt, className = "" }: { frente: string; verso: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#0e0905] ${className}`}>
      <img src="/img/carta.webp" alt="" width={1920} height={1072} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70" />
      <img src={verso} alt="" width={909} height={1287} loading="lazy" className="absolute left-[53%] top-[17%] w-[31%] rotate-[8deg] rounded-[4px] shadow-2xl ring-1 ring-oak/40" />
      <img src={frente} alt={alt} width={909} height={1287} loading="lazy" className="absolute left-[21%] top-[9%] w-[37%] -rotate-3 rounded-[4px] shadow-2xl ring-1 ring-oak/60 transition-transform duration-500 group-hover:-translate-y-2" />
    </div>
  )
}

/** Both kits side by side (Tastings page). */
export function CartoesKits() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {KITS.map((k) => (
        <a key={k.href} href={k.href} className="group flex flex-col overflow-hidden rounded-2xl border border-oak/30 bg-peat-2 transition-colors hover:border-oak-light/60">
          <Paginas frente={k.frente} verso={k.verso} alt={k.alt} className="aspect-[16/11]" />
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <Rotulo>{k.rotulo}</Rotulo>
            <h3 className="mt-2 font-display text-[clamp(26px,3.4vw,32px)] font-medium leading-tight">{k.nome}</h3>
            <p className="mt-2 font-display text-[26px] text-oak-light">{k.preco}</p>
            <p className="mt-3 text-[17px] leading-relaxed text-parchment/88">{k.texto}</p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-parchment/70">{k.nota}</p>
            <span className="mt-auto pt-6">
              <span className="inline-flex min-h-[54px] w-full items-center justify-center rounded-full border border-oak/55 px-7 text-center text-[17px] font-semibold group-hover:border-oak-light group-hover:text-oak-light">{k.botao}</span>
            </span>
          </div>
        </a>
      ))}
    </div>
  )
}

/** One banner for the pair, led by the murder mystery (home page). */
export function FaixaKits() {
  const [caso, noite] = KITS
  return (
    <div className="group mt-5 grid overflow-hidden rounded-2xl border border-oak/25 bg-peat-2 md:grid-cols-[1.1fr_0.9fr]">
      <div className="order-2 flex flex-col justify-center p-6 sm:p-10 md:order-1">
        <Rotulo>Host it yourself</Rotulo>
        <h3 className="mt-2 font-display text-[clamp(30px,4.4vw,42px)] font-medium leading-[1.08]">
          The murderer&apos;s at your table. <span className="block text-oak-light">The proof&apos;s in your glass.</span>
        </h3>
        <p className="mt-3 text-[17px] leading-relaxed text-parchment/88">
          Cask No. 7 is a printable murder mystery with a whisky tasting built in, for six to eight guests and a host.
        </p>
        <div className="mt-6">
          <a href={caso.href} className="botao-latao inline-flex min-h-[54px] items-center justify-center rounded-full px-7 text-center text-[17px] font-semibold">See the murder mystery, {caso.preco}</a>
        </div>
        <p className="mt-5 text-[16px] leading-relaxed text-parchment/80">
          Rather just taste? <a href={noite.href} className="font-semibold text-oak-light underline underline-offset-4">{noite.nome}, {noite.preco}</a>
        </p>
      </div>
      <Paginas frente={caso.frente} verso={noite.frente} alt={caso.alt} className="order-1 aspect-[16/11] md:order-2 md:aspect-auto md:min-h-[380px]" />
    </div>
  )
}
