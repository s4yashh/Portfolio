import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import "./globals.css"

const title = "Suyash Singh | Full-Stack Developer"
const description = "Portfolio of Suyash Singh, a full-stack developer building thoughtful web products with Next.js, React, and TypeScript."

export const metadata: Metadata = {
  metadataBase: new URL("https://singhsuyash.vercel.app"),
  title,
  description,
  keywords: ["Suyash Singh", "full-stack developer", "Next.js", "React", "TypeScript", "portfolio"],
  authors: [{ name: "Suyash Singh" }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Suyash Singh",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
      </body>
    </html>
  )
}
