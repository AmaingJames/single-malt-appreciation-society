// The objects of the funnel's world, drawn in code: the glass, the compass, the membership card.

import type { CSSProperties, ReactNode } from "react"

/** A nosing glass with a dram of amber in it, standing on a tasting note card. */
export function CopoNoCartao({ className = "", prefixo = "c" }: { className?: string; prefixo?: string }) {
  const id = (n: string) => `${prefixo}-${n}`
  const ref = (n: string) => `url(#${prefixo}-${n})`
  return (
    <svg viewBox="0 0 420 520" className={className} role="img" aria-label="A glass of whisky on a tasting note card">
      <defs>
        <linearGradient id={id("vidro")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".05" />
          <stop offset=".7" stopColor="#fff" stopOpacity=".03" />
          <stop offset=".92" stopColor="#fff" stopOpacity=".18" />
          <stop offset="1" stopColor="#fff" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id={id("whisky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2b35a" />
          <stop offset=".45" stopColor="#c27a27" />
          <stop offset="1" stopColor="#7a3f12" />
        </linearGradient>
        <radialGradient id={id("brilho")} cx=".35" cy=".3" r=".7">
          <stop offset="0" stopColor="#ffd998" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffd998" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("sombra")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("caustica")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f0a646" stopOpacity=".55" />
          <stop offset="1" stopColor="#f0a646" stopOpacity="0" />
        </radialGradient>
        <filter id={id("fibra")}>
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" />
          <feColorMatrix values="0 0 0 0 .42 0 0 0 0 .33 0 0 0 0 .22 0 0 0 .12 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* the tasting note card, a little skewed on the table */}
      <g transform="rotate(-6 210 400)">
        <rect x="40" y="300" width="330" height="190" rx="6" fill="#000" opacity=".35" transform="translate(6 10)" />
        <rect x="40" y="300" width="330" height="190" rx="6" fill="#efe4cf" />
        <rect x="40" y="300" width="330" height="190" rx="6" filter={ref("fibra")} />
        {[352, 384, 416, 448].map((y) => (
          <line key={y} x1="62" x2="348" y1={y} y2={y} stroke="#b9a988" strokeWidth="1" />
        ))}
        <text x="62" y="334" fill="#8a7550" fontSize="13" letterSpacing="3" fontFamily="var(--font-source)">TASTING NOTES</text>
        <g fill="#8a8f94" fontSize="20" fontStyle="italic" fontFamily="var(--font-fraunces)">
          <text x="64" y="377">apple, banana,</text>
          <text x="64" y="409">white pepper,</text>
          <text x="64" y="441">rose petals…</text>
        </g>
        <path d="M60 372c40-6 90 4 140-2M60 404c45-4 85 5 120 0M60 436c40-5 90 4 125-1" stroke="#8a8f94" strokeWidth="2" fill="none" opacity=".55" />
      </g>

      {/* shadow and the warm light the dram throws on the card */}
      <ellipse cx="236" cy="404" rx="92" ry="18" fill={ref("sombra")} />
      <ellipse cx="250" cy="398" rx="80" ry="22" fill={ref("caustica")} />

      {/* the glass */}
      <g>
        {/* base */}
        <ellipse cx="236" cy="396" rx="62" ry="12" fill="#e9e3d8" opacity=".25" />
        <path d="M180 392c10-12 32-16 56-16s46 4 56 16c-8 6-30 10-56 10s-48-4-56-10Z" fill={ref("vidro")} stroke="#fff" strokeOpacity=".35" />
        {/* stem */}
        <path d="M224 352h24c-2 10-2 18 0 26h-24c2-8 2-16 0-26Z" fill={ref("vidro")} stroke="#fff" strokeOpacity=".25" />
        {/* the dram inside the bowl */}
        <path d="M170 262c0 46 26 90 66 90s66-44 66-90c-20 8-42 12-66 12s-46-4-66-12Z" fill={ref("whisky")} />
        <path d="M170 262c20 8 42 12 66 12s46-4 66-12c-20-7-42-10-66-10s-46 3-66 10Z" fill="#f6c477" opacity=".9" />
        <path d="M186 284c6 26 22 50 44 58" stroke={ref("brilho")} strokeWidth="14" strokeLinecap="round" fill="none" opacity=".6" />
        {/* bowl and chimney of the glass */}
        <path
          d="M196 120c-2 30-34 62-38 120-4 64 30 114 78 114s82-50 78-114c-4-58-36-90-38-120"
          fill={ref("vidro")}
          stroke="#fff"
          strokeOpacity=".45"
          strokeWidth="2"
        />
        <ellipse cx="236" cy="120" rx="40" ry="8" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
        <path d="M184 170c-10 30-16 60-12 96" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M288 180c6 20 8 40 6 60" stroke="#fff" strokeOpacity=".22" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  )
}

/**
 * The brass pocket compass: the photo of the dial (public/img/bussola.webp), with the needle drawn on top.
 * `angulo` turns the needle (degrees, 0 = north). `marcas` sets the 20 prize studs on the brass rim (one every 18 degrees).
 */
export function Bussola({
  angulo,
  rotulo,
  marcas,
  duracao = 1.6,
  className = "",
  estilo,
  filho,
}: {
  angulo: number
  rotulo?: string
  marcas?: { cor: string; simbolo: string; tinta?: string }[]
  duracao?: number
  className?: string
  estilo?: CSSProperties
  filho?: ReactNode
}) {
  return (
    <svg viewBox="0 0 300 300" className={className} style={estilo} role="img" aria-label={rotulo ?? "A brass compass"}>
      <defs>
        <clipPath id="bussolaCorte">
          <circle cx="150" cy="150" r="132" />
        </clipPath>
        <linearGradient id="agulha" x1="0" x2="1">
          <stop offset="0" stopColor="#6e1a0f" />
          <stop offset=".5" stopColor="#b3321c" />
          <stop offset="1" stopColor="#5e160c" />
        </linearGradient>
        <linearGradient id="agulha2" x1="0" x2="1">
          <stop offset="0" stopColor="#1d1611" />
          <stop offset=".5" stopColor="#3d3127" />
          <stop offset="1" stopColor="#18120d" />
        </linearGradient>
        <radialGradient id="tampa" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#f6d79a" />
          <stop offset=".5" stopColor="#c08a3c" />
          <stop offset="1" stopColor="#6b4316" />
        </radialGradient>
        <radialGradient id="vidroB" cx=".3" cy=".25" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".03" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="157" r="133" fill="#000" opacity=".45" />
      <image href="/img/bussola.webp" x="0" y="0" width="300" height="300" clipPath="url(#bussolaCorte)" preserveAspectRatio="xMidYMid slice" />
      {/* prize studs on the brass rim */}
      {marcas?.map((p, i) => {
        const a = (i * 18 * Math.PI) / 180
        const x = 150 + Math.sin(a) * 117
        const y = 150 - Math.cos(a) * 117
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={p.simbolo ? 8.5 : 5} fill={p.cor} stroke="#3a2410" strokeWidth="1.2" />
            {p.simbolo && (
              <text x={x} y={y + 3.6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={p.tinta ?? "#f4e8d2"} fontFamily="var(--font-source)">
                {p.simbolo}
              </text>
            )}
          </g>
        )
      })}
      {/* the needle */}
      <g style={{ transform: `rotate(${angulo}deg)`, transformOrigin: "150px 150px", transition: `transform ${duracao}s cubic-bezier(.15,.75,.2,1)` }}>
        <path d="M150 154 L150 157" stroke="#000" strokeOpacity=".25" />
        <path d="M150 58 158.5 150h-17Z" fill="url(#agulha)" stroke="#3a0d06" strokeWidth=".8" style={{ filter: "drop-shadow(0 3px 2px rgb(0 0 0 / .35))" }} />
        <path d="M141.5 150h17L150 240Z" fill="url(#agulha2)" stroke="#0e0a07" strokeWidth=".8" style={{ filter: "drop-shadow(0 3px 2px rgb(0 0 0 / .35))" }} />
      </g>
      <circle cx="150" cy="150" r="9.5" fill="url(#tampa)" stroke="#4a2e10" strokeWidth="1" />
      <circle cx="150" cy="150" r="103" fill="url(#vidroB)" />
      {filho}
    </svg>
  )
}

/** The printed membership card. */
export function CartaoDeMembro({ className = "", nome = "Your name here" }: { className?: string; nome?: string }) {
  return (
    <div
      className={`relative aspect-[1.586] overflow-hidden rounded-[18px] text-[#f3dcae] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ${className}`}
      style={{
        background:
          "radial-gradient(120% 90% at 20% 0%, #3a2a1c 0%, #1e1611 55%, #120d0a 100%)",
        boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 60px -20px rgb(0 0 0 / 0.8)",
      }}
    >
      <div className="absolute inset-0 opacity-30" style={{ background: "repeating-linear-gradient(115deg, transparent 0 7px, rgb(192 132 58 / 0.12) 7px 8px)" }} />
      <div className="absolute inset-[7%] flex flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-[clamp(15px,5.2cqw,24px)] leading-tight text-[#e7b866]">
              The Single Malt
              <br />
              Appreciation Society
            </p>
          </div>
          <span className="flex aspect-square w-[16%] items-center justify-center rounded-full border border-[#c0843a]/70 font-display text-[clamp(12px,4cqw,18px)] text-[#e0ad62]">S</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#c0843a]">Member</p>
            <p className="font-display text-[clamp(16px,5cqw,24px)] italic tracking-wide text-[#f3eadb]">{nome}</p>
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#c0843a]">One year</p>
        </div>
      </div>
    </div>
  )
}
