import type { Metadata } from "next"
import { L, PaginaLegal, type SecaoLegal } from "@/components/site/legal"
import { DONO, EMAIL, ENDERECO } from "@/lib/site/dados"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Single Malt Appreciation Society collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
}

const email = <L href={`mailto:${EMAIL}`}>{EMAIL}</L>

const SECOES: SecaoLegal[] = [
  {
    titulo: "Who we are",
    blocos: [
      <>
        The Single Malt Appreciation Society is run by {DONO}. We&apos;re the &quot;controller&quot; of your personal information, which means we decide how it&apos;s used and we&apos;re responsible
        for looking after it.
      </>,
      <>
        You can contact us by email at {email}, or by post at {ENDERECO}.
      </>,
    ],
  },
  {
    titulo: "The short version",
    blocos: [
      [
        "We collect as little as we can.",
        "We count visits with Cloudflare Web Analytics, which doesn't use cookies. We don't use advertising trackers.",
        "Your tasting card answers stay on your own device.",
        "When you buy a membership, our membership platform and PayPal handle your details. We never see your card or bank details.",
        "We never sell your information.",
      ],
    ],
  },
  {
    titulo: "What we collect, and why",
    blocos: [
      <>
        <strong className="text-parchment">When you visit the website.</strong> Our website is hosted by Cloudflare. Like any web host, it processes technical information such as your IP address, your
        browser and the pages you ask for, so it can show you the site and protect it from attacks and misuse. We have a legitimate interest in running a secure website.
      </>,
      <>
        <strong className="text-parchment">Counting visits.</strong> We use Cloudflare Web Analytics to see how many people visit, which pages they read, which sites sent them, and general details such as
        their country, browser and type of device. It doesn&apos;t use cookies, and we only see totals, not who you are. We have a legitimate interest in knowing which pages are useful.
      </>,
      <>
        <strong className="text-parchment">Your tasting card.</strong> If you fill in the tasting card on our join page, your answers are saved in your own browser (in what&apos;s called local
        storage) so the next pages can use them. They aren&apos;t sent to us. You can remove them at any time by clearing your browser&apos;s data for our site.
      </>,
      <>
        <strong className="text-parchment">The compass game.</strong> If you spin the compass, we set one cookie in your browser called smas_bussola. It records the prize you landed on and when, so
        each person gets one spin and keeps the same result. It lasts up to 90 days and holds nothing that identifies you. Because it&apos;s needed for a feature you&apos;ve chosen to use, it
        doesn&apos;t need your consent.
      </>,
      <>
        <strong className="text-parchment">Links from adverts.</strong> If you reach us from an advert, the link may carry campaign codes (such as utm_source or fbclid). We keep these in your browser
        for that visit and pass them on to the checkout, so we can tell which adverts lead to members joining. We have a legitimate interest in knowing which of our adverts work.
      </>,
      <>
        <strong className="text-parchment">When you buy a membership.</strong> Your membership is sold and delivered through ProductDyno, our membership platform, and paid for with PayPal. To create
        your account and send your access, ProductDyno collects your name and email address, and PayPal handles your payment. If you choose the printed pack, we also need the postal address to send it
        to. We use this information to provide your membership, under our contract with you, and keep records of sales because the law requires it.
      </>,
      <>
        <strong className="text-parchment">When you email us.</strong> If you email us, for example to ask a question, book a tasting, order from the shop or claim a compass prize, we use your email
        address and anything you tell us to reply and to deal with your request.
      </>,
      <>
        <strong className="text-parchment">Email newsletters and the free guide.</strong> If you ask for our free guide, we collect your first name and email address to send
        it to you and to send you our whisky newsletter, which you asked for when you signed up. Some newsletters tell you about Society membership. Every email has an unsubscribe link,
        and you can unsubscribe at any time. Our newsletter is sent through Kit, which may record whether an email was opened and which links were clicked, so we can see what readers find useful.
      </>,
    ],
  },
  {
    titulo: "Who we share it with",
    blocos: [
      "We only share your information with the companies that help us run the Society, and only what they need:",
      [
        "Cloudflare, which hosts our website and counts visits to it",
        "ProductDyno, our membership platform, which holds your account and sends your access",
        "PayPal, which processes payments",
        "Hostinger, which hosts our email",
        "Kit, which sends our newsletter and holds the newsletter list",
        "Postal and delivery services, if we're sending you something",
      ],
      "We may also share information if the law requires it. We never sell your information or let anyone else use it for their own marketing.",
    ],
  },
  {
    titulo: "Information sent outside the UK",
    blocos: [
      "Some of these companies, such as Cloudflare, ProductDyno, PayPal and Kit, may store or process information outside the UK, including in the United States. Where that happens, they protect it with the safeguards UK data protection law requires.",
    ],
  },
  {
    titulo: "How long we keep it",
    blocos: [
      [
        "Membership and sales records: for as long as your membership lasts, then for as long as the law requires us to keep business and tax records, usually around six years.",
        "Emails: for as long as we need them to deal with what you asked, and then for a reasonable time in case you get back in touch.",
        "Cookies and browser storage: as described above, and you can clear them yourself at any time.",
      ],
    ],
  },
  {
    titulo: "Your rights",
    blocos: [
      "Under UK data protection law, you have the right to:",
      [
        "ask for a copy of the personal information we hold about you",
        "ask us to correct anything that's wrong",
        "ask us to delete your information",
        "ask us to limit how we use it, or object to us using it",
        "ask for your information in a form you can take elsewhere",
        "withdraw your consent, where we rely on it",
      ],
      <>
        To use any of these rights, email us at {email}. We&apos;ll reply within one month. Some rights have limits, for example we can&apos;t delete sales records the law says we must keep, but
        we&apos;ll always explain.
      </>,
    ],
  },
  {
    titulo: "Complaints",
    blocos: [
      <>
        If you&apos;re unhappy with how we&apos;ve handled your information, please tell us first and we&apos;ll do our best to put it right. You also have the right to complain to the Information
        Commissioner&apos;s Office (ICO), the UK&apos;s data protection regulator, at <L href="https://ico.org.uk/make-a-complaint/">ico.org.uk</L> or on 0303 123 1113.
      </>,
    ],
  },
  {
    titulo: "Age",
    blocos: ["The Society is for adults of legal drinking age: 18 or over in the UK, and 21 or over in the US. We don't knowingly collect information from anyone younger."],
  },
  {
    titulo: "Changes to this policy",
    blocos: ["If we change how we use your information, we'll update this page and the date at the top. If the change is significant, we'll tell members by email."],
  },
]

export default function Privacidade() {
  return (
    <PaginaLegal
      rotulo="Privacy"
      titulo="Privacy Policy"
      atualizado="30 December 2026"
      intro={
        <p>
          This policy explains what personal information we collect when you use our website or join the Society, why we collect it, and your rights over it. We&apos;ve kept it as plain as we can.
        </p>
      }
      secoes={SECOES}
    />
  )
}
