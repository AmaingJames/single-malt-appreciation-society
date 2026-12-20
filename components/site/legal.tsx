// The legal pages (privacy policy, terms of sale): one plain, readable layout.

import type { ReactNode } from "react"
import { Abertura, Secao } from "@/components/site/ui"

/** A section: a heading, then paragraphs (strings or JSX) and bullet lists (arrays). */
export type SecaoLegal = { titulo: string; blocos: (ReactNode | ReactNode[])[] }

export function PaginaLegal({ rotulo, titulo, atualizado, intro, secoes }: { rotulo: string; titulo: string; atualizado: string; intro: ReactNode; secoes: SecaoLegal[] }) {
  return (
    <>
      <Abertura
        rotulo={rotulo}
        titulo={titulo}
        intro={
          <>
            {intro}
            <p className="mt-4 text-[15.5px] text-parchment/65">Last updated: {atualizado}</p>
          </>
        }
      />
      <Secao>
        <div className="mx-auto flex max-w-[720px] flex-col gap-4 text-[17px] leading-[1.75] text-parchment/86">
          {secoes.map((s) => (
            <section key={s.titulo} className="flex flex-col gap-4">
              <h2 className="mt-6 font-display text-[clamp(24px,3.6vw,30px)] font-medium leading-tight text-parchment">{s.titulo}</h2>
              {s.blocos.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i} className="ml-5 flex list-disc flex-col gap-2 marker:text-oak-light">
                    {b.map((x, j) => (
                      <li key={j}>{x}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{b}</p>
                ),
              )}
            </section>
          ))}
        </div>
      </Secao>
    </>
  )
}

/** A link in the text of a legal page. */
export function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-oak-light underline underline-offset-4 [overflow-wrap:anywhere]">
      {children}
    </a>
  )
}
