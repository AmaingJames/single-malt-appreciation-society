import type { Metadata } from "next"
import { L, PaginaLegal, type SecaoLegal } from "@/components/site/legal"
import { DONO, EMAIL, ENDERECO, LOGIN } from "@/lib/site/dados"

export const metadata: Metadata = {
  title: "Terms of Sale",
  description: "The terms that apply when you buy a membership of the Single Malt Appreciation Society, for yourself or as a gift, or one of our whisky kits.",
  alternates: { canonical: "/terms" },
}

const email = <L href={`mailto:${EMAIL}`}>{EMAIL}</L>

const SECOES: SecaoLegal[] = [
  {
    titulo: "Who we are",
    blocos: [
      <>
        The Single Malt Appreciation Society is run by {DONO}. You can contact us by email at {email}, or by post at {ENDERECO}.
      </>,
      <>
        These terms apply when you buy a membership of the Society, for yourself or as a gift, or one of our whisky kits. Please read them before you buy. If anything isn&apos;t clear, just email us. You can also read how we
        look after your information in our <L href="/privacy">privacy policy</L>.
      </>,
    ],
  },
  {
    titulo: "Age",
    blocos: [
      "The Society is for adults of legal drinking age: 18 or over in the UK, and 21 or over in the US. By buying a membership, you confirm that the person who will use it, whether that's you or the person you're giving it to, is of legal drinking age where they live. The same applies if you buy one of our kits: you, and any guests who drink whisky at your night, must be of legal drinking age.",
    ],
  },
  {
    titulo: "What you get",
    blocos: [
      "A membership gives one person a year's access to the Society's online members' area, which includes:",
      ["whisky courses, with more added as the Society grows", "the Whisky Maps", "new release news", "the members' community", "the right to book members-only tastings and distillery tours"],
      "Members-only tastings and tours are booked and paid for separately, have their own details and conditions, and depend on dates and places being available. Membership gives you the right to book them, not a place on any particular one.",
      "We keep adding to and improving the members' area, so the courses and other content will change over time. We won't take away the main features listed above during your year.",
    ],
  },
  {
    titulo: "Prices and payment",
    blocos: [
      ["Digital membership: £97 for a year", "Membership with the printed pack (a printed certificate of membership, a membership card and a lapel pin, posted to you): £127 for a year", "Optional renewal for existing members: £47 for a further year (see Renewing your membership, below)", "Lifetime membership: £299, once, for access for life", "Business membership, for whisky and luxury businesses: £199 for a year"],
      "Prices are in pounds sterling. You pay once, through PayPal, at our secure checkout on ProductDyno, our membership platform. Your membership does not renew automatically, and you won't be charged again unless you choose to renew for another year.",
      "If we ever show a price by mistake, we'll contact you before going ahead.",
    ],
  },
  {
    titulo: "Renewing your membership",
    blocos: [
      "There's no commitment to renew. Your membership lasts for one year, and nothing is taken automatically when it ends.",
      "If you'd like to stay on, you can renew your digital or printed pack membership for £47 a year. This gives you a further year of digital membership. It doesn't include another printed pack.",
      "If you'd rather not renew, you don't need to do anything. Your access simply ends when your year is up.",
      "The £47 price is only for existing members who are renewing. Business memberships renew at the business price, and lifetime memberships never need renewing.",
    ],
  },
  {
    titulo: "Your access",
    blocos: [
      <>
        As soon as your payment goes through, your access email is sent to the email address you gave at checkout, with the details to log in at the <L href={LOGIN}>members&apos; login page</L>. If it
        hasn&apos;t arrived within a few minutes, check your junk folder, then email us.
      </>,
      "Your login is for one person. Please don't share it. If we find a login being shared or the members' area being misused, we may suspend that account.",
    ],
  },
  {
    titulo: "Buying as a gift",
    blocos: [
      "If you're buying for someone else, the access email comes to you, so you can forward it or print it and give it whenever you like. Once the person you're giving it to has logged in, they can change the account email to their own, so the membership is fully theirs.",
    ],
  },
  {
    titulo: "The printed pack",
    blocos: [
      "If you choose the printed pack, we post the certificate, card and lapel pin to the address you give us, anywhere in the world. Delivery times depend on the destination and the postal service, so we can't promise a delivery date.",
      "Some countries charge import duties or taxes on parcels from the UK. If they do, these are paid by the person receiving the parcel.",
      "If your pack is lost in the post or arrives damaged, let us know and we'll send a replacement.",
    ],
  },
  {
    titulo: "Our whisky kits",
    blocos: [
      "Our kits are digital downloads, in PDF files for you to print at home. We have two:",
      ["Host Your Own Whisky Night: £19. Two files, a Host Guide and a set of sheets to print for the table", "Cask No. 7: A Murder Mystery in Four Drams: £24. Five files: a Host Guide, characters, clues, a set of sheets to print for the table, and the solution"],
      "You pay once for each kit, through PayPal at our ProductDyno checkout. Kits are sold separately from each other and from membership, so buying one doesn't include the others.",
      "Nothing is posted to you, and the kits don't include whisky, glasses, food or printing. The bottles in the guides are suggestions. Prices and availability vary, and you buy them yourself from whichever shop you choose.",
      "As soon as your payment goes through, we email you the details to get your files. If the email hasn't arrived within a few minutes, check your junk folder, then email us.",
      "The kits are for your own use at home. You can print as many copies as you need for your own nights, but please don't sell the files, share them online or pass them on to other people. With Cask No. 7, you can send your guests their own character pages, and ask someone to print files for you, so the ending stays a surprise.",
      "Cask No. 7 is a work of fiction. It's written for six to eight guests and a host, and it includes a murder, though nothing graphic.",
    ],
  },
  {
    titulo: "Cancelling, and why we don't offer refunds",
    blocos: [
      "Usually, when you buy online in the UK you have 14 days to change your mind. For digital content like your membership, that right ends once you have access. When you buy, you ask us to give you access straight away and agree that you'll lose your right to cancel once your access has been sent. Because access is sent the moment you pay, we don't offer refunds on memberships, including gift memberships.",
      "The same goes for our whisky kits. When you buy one, you ask us to give you access straight away and agree that you'll lose your right to cancel once your access has been sent, so we don't offer refunds on kits.",
      "The certificate in the printed pack is printed with the member's name, so it's made especially for you. Personalised items like this can't be cancelled or returned once they've been printed. If anything arrives damaged or with a mistake, let us know and we'll put it right.",
    ],
  },
  {
    titulo: "If something goes wrong",
    blocos: [
      "Your membership must be as described, and it must work. If something isn't right, for example you can't get into the members' area, email us and we'll fix it. If we can't fix it within a reasonable time, you may be entitled to some or all of your money back.",
      "The same applies to our whisky kits. If a file won't open, is missing something or isn't as described, email us and we'll put it right. If we can't, you may be entitled to some or all of your money back.",
      "Nothing in these terms takes away your legal rights as a consumer. For advice on your rights, you can contact Citizens Advice.",
    ],
  },
  {
    titulo: "Compass prizes",
    blocos: [
      <>If you spin the compass on our join page, you may win a prize to go with a £97 or £127 membership. Each person gets one spin. To claim, buy your membership, then email us at {email} to say what you won and we&apos;ll arrange it. Prizes are only available with a membership bought while the offer is shown, have no cash value and can&apos;t be swapped for money.</>,
    ],
  },
  {
    titulo: "Enjoy whisky responsibly",
    blocos: [
      "The Society is here to help you understand and enjoy whisky. Our courses and content are for learning and enjoyment, not medical or professional advice. Please always drink responsibly and never drink and drive.",
    ],
  },
  {
    titulo: "Our responsibility to you",
    blocos: [
      "If we break these terms, we're responsible for loss or damage you suffer that was a foreseeable result. We're not responsible for loss that wasn't foreseeable, or for any business losses, because memberships and kits are for personal use.",
      "Nothing in these terms limits our responsibility where it would be unlawful to do so, including for death or personal injury caused by our negligence, or for fraud.",
    ],
  },
  {
    titulo: "Changes to these terms",
    blocos: ["We may update these terms from time to time. The terms that apply to your purchase are the ones shown on this page when you bought."],
  },
  {
    titulo: "Complaints and the law",
    blocos: [
      <>If you&apos;re unhappy with anything, please email us at {email} and we&apos;ll do our best to put it right.</>,
      "These terms are governed by the law of Scotland. You can bring a claim in the Scottish courts, or, if you live in England, Wales or Northern Ireland, in the courts where you live.",
    ],
  },
]

export default function Termos() {
  return (
    <PaginaLegal
      rotulo="Terms"
      titulo="Terms of Sale"
      atualizado="28 December 2026"
      intro={<p>The terms that apply when you buy a membership of the Single Malt Appreciation Society, for yourself or as a gift, or one of our whisky kits. We&apos;ve written them in plain English.</p>}
      secoes={SECOES}
    />
  )
}
