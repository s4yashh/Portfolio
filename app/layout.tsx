import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import "./globals.css"

export const metadata: Metadata = {
  title: "Suyash Singh | Full-Stack Developer",
  description:
    "Portfolio of Suyash Singh, a full-stack developer building thoughtful web products with Next.js, React, and TypeScript.",
  keywords: ["Suyash Singh", "full-stack developer", "Next.js", "React", "TypeScript", "portfolio"],
  authors: [{ name: "Suyash Singh" }],
  openGraph: {
    title: "Suyash Singh | Full-Stack Developer",
    description: "Thoughtful web products with reliable foundations and clear interfaces.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/LOGO.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={GeistSans.className}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
      </body>
    </html>
  )
}
