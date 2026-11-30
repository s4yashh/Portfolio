"use client"

import { useEffect, useRef, useState } from "react"
import { Github, Linkedin, Menu, X } from "lucide-react"

const navItems = [
  ["Home", "home"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Work", "projects"],
  ["Skills", "skills"],
  ["Contact", "contact"],
]

const resumeHref = "/Suyash-Singh-Resume.pdf"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", onResize)
    }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)

  return (
    <>
      <aside className="site-sidebar">
        <a href="#home" className="sidebar-brand" aria-label="Suyash Singh, back to top">
          <span>SUYASH</span>
          <span>SINGH<span className="brand-dot">.</span></span>
        </a>

        <nav className="sidebar-nav" aria-label="Primary">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <div className="sidebar-bottom">
          <a className="sidebar-resume" href={resumeHref} target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          <div className="sidebar-socials">
            <a href="https://github.com/s4yashh" target="_blank" rel="noreferrer" aria-label="Suyash Singh on GitHub"><Github size={15} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/s4yashh/" target="_blank" rel="noreferrer" aria-label="Suyash Singh on LinkedIn"><Linkedin size={15} aria-hidden="true" /></a>
          </div>
          <p>Software Developer<br />Full Stack Development</p>
        </div>
      </aside>

      <header className="mobile-header">
        <a href="#home" className="mobile-brand" onClick={closeMenu}>SUYASH SINGH<span className="brand-dot">.</span></a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-controls={mobileOpen ? "mobile-navigation" : undefined}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </header>

      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a href={resumeHref} target="_blank" rel="noreferrer" onClick={closeMenu}>Resume ↗<span className="sr-only"> (opens in a new tab)</span></a>
          <div className="mobile-socials">
            <a href="https://github.com/s4yashh" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/s4yashh/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </nav>
      )}
    </>
  )
}
