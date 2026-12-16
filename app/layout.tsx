import type { Metadata, Viewport } from "next"
import { Fraunces, Source_Sans_3 } from "next/font/google"
import "./globals.css"

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap", axes: ["SOFT", "opsz"] })
const source = Source_Sans_3({ variable: "--font-source", subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "The Single Malt Appreciation Society",
  description: "It's not your palate. Start from the dram you already enjoy.",
}

export const viewport: Viewport = {
  themeColor: "#17130f",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${source.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  )
}
