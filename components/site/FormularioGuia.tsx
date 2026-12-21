// The free guide sign-up form. A plain HTML form that posts straight to Kit (the newsletter service),
// so it needs no JavaScript. Kit then sends the reader to /free-whisky-guide/thanks.

import Link from "next/link"
import { KIT_FORM } from "@/lib/site/dados"

export function FormularioGuia({ id = "guia" }: { id?: string }) {
  const campo = "min-h-[54px] w-full rounded-full border border-oak/45 bg-[#120c07] px-5 text-[17px] text-parchment placeholder:text-parchment/45 focus:border-oak-light focus:outline-none"
  return (
    <form action={`https://app.kit.com/forms/${KIT_FORM}/subscriptions`} method="post" className="flex w-full max-w-[520px] flex-col gap-3">
      <label htmlFor={`${id}-nome`} className="sr-only">First name</label>
      <input id={`${id}-nome`} name="fields[first_name]" type="text" autoComplete="given-name" placeholder="Your first name" required className={campo} />
      <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
      <input id={`${id}-email`} name="email_address" type="email" autoComplete="email" placeholder="Your email address" required className={campo} />
      <button type="submit" className="botao-latao inline-flex min-h-[54px] items-center justify-center rounded-full px-7 text-[17px] font-semibold">
        Send me the free guide
      </button>
      <p className="text-[13.5px] leading-relaxed text-parchment/65">
        You&apos;ll also get James&apos;s whisky newsletter, with new releases, tasting tips and Society news. Unsubscribe in one click, any time. For adults of legal drinking
        age only (18+, 21+ in the US). <Link href="/privacy" className="underline underline-offset-4 hover:text-oak-light">Privacy policy</Link>
      </p>
    </form>
  )
}
