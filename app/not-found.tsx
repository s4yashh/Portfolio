import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function NotFound() {
  return (
    <main id="main-content" className="not-found section-shell">
      <p className="eyebrow">404 / Not found</p>
      <h1>That page doesn&apos;t exist.</h1>
      <p className="body-copy">The link may be outdated. You can head back to the portfolio and pick a section from the menu.</p>
      <Link className="button button-dark" href="/">Back to home <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </main>
  )
}
