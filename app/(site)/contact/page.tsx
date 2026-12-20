import type { Metadata } from "next"
import Link from "next/link"
import { Abertura, Botao, Secao } from "@/components/site/ui"
import { EMAIL, LOGIN } from "@/lib/site/dados"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Single Malt Appreciation Society about membership, gifts, whisky tastings at home or the shop.",
  alternates: { canonical: "/contact" },
}

export default function Contacto() {
  return (
    <>
      <Abertura
        rotulo="Contact"
        titulo={<>Get in <span className="text-oak-light">touch.</span></>}
        intro={<p>Questions about membership, a gift, a tasting at home or the shop? Drop us an email and we&apos;ll come back to you.</p>}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Botao href={`mailto:${EMAIL}`}>Email us</Botao>
          <Botao href={LOGIN} variante="linha">Member login</Botao>
        </div>
        <p className="text-[17px]"><a href={`mailto:${EMAIL}`} className="text-oak-light underline-offset-4 hover:underline [overflow-wrap:anywhere]">{EMAIL}</a></p>
      </Abertura>
      <Secao fundo="mundo">
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            ["Already a member?", "Email us at the address above, or log in to the members' area.", LOGIN, "Member login"],
            ["Buying a gift?", "Everything about gift memberships, and how the gift email works.", "/whisky-gifts", "Whisky gifts"],
            ["Booking a tasting?", "The three tastings we bring to your home or venue, with prices.", "/whisky-tastings", "Whisky tastings"],
          ].map(([t, x, h, r]) => (
            <li key={t} className="rounded-2xl border border-oak/25 bg-peat-2 p-6">
              <h2 className="font-display text-[22px]">{t}</h2>
              <p className="mt-2 text-[16.5px] leading-relaxed text-parchment/80">{x}</p>
              {h.startsWith("/") ? (
                <Link href={h} className="mt-3 inline-block font-semibold text-oak-light underline-offset-4 hover:underline">{r}</Link>
              ) : (
                <a href={h} className="mt-3 inline-block font-semibold text-oak-light underline-offset-4 hover:underline">{r}</a>
              )}
            </li>
          ))}
        </ul>
      </Secao>
    </>
  )
}
