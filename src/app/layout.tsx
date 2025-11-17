import type { Metadata } from "next"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { MonteCarlo } from "next/font/google"

const monteCarlo = MonteCarlo({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montecarlo"
})

export const metadata: Metadata = {
  title: "Mataly",
  description: "Next.js + Tailwind + shadcn + Woo API",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body className={monteCarlo.variable}>
        <SiteHeader />
        {children}
      </body>
    </html>
  )
}
