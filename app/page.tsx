import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { ExperienceStack } from "@/components/experience-stack"
import { ProjectsSection } from "@/components/projects-section"

const projects = [
  {
    id: 1,
    title: "GitOrg",
    description: "A web dashboard for searching GitHub organizations and exploring their repositories through the GitHub API.",
    contribution: "Designed the dashboard experience and implemented API integration with React Query caching, infinite scroll, sorting, and graceful loading, empty, and error states.",
    highlights: [
      "Fetches and sorts repositories by stars, forks, or recent activity without redundant API calls.",
      "Handles rate limits, missing organizations, and empty results without breaking the flow.",
    ],
    image: "gitorg.webp",
    tags: ["React", "GitHub REST API", "React Query"],
    link: "https://github.com/s4yashh/GitHubDashboard",
    demo: "https://githubdash.vercel.app/",
  },
  {
    id: 2,
    title: "Habit Tracker",
    description: "A full-stack habit tracker for creating routines, recording daily and weekly check-ins, maintaining streaks, and following friends' activity.",
    contribution: "Built the protected product experience across authentication, authorization, data modeling, habit workflows, and responsive interface design.",
    highlights: [
      "Uses JWT-based authorization and protected routes to keep individual accounts and habit data private.",
      "Models users, habits, completions, friendships, and activity with PostgreSQL and Prisma.",
      "Deployed on Vercel with PostgreSQL hosted on Supabase.",
    ],
    image: "habit-tracker.webp",
    tags: ["Next.js 14", "PostgreSQL", "Prisma", "JWT"],
    link: "https://github.com/s4yashh/Health-Tracker",
    demo: "https://healthmatters.vercel.app",
  },
  {
    id: 3,
    title: "Amide",
    description: "A cybersecurity platform that visualizes encrypted network traffic analysis through responsive monitoring dashboards.",
    contribution: "Developed the frontend in a hackathon team, building interactive interfaces with Svelte and Tailwind CSS and connecting them to Flask APIs and Supabase authentication.",
    highlights: [
      "Built responsive dashboards that make encrypted traffic patterns explorable in real time.",
      "Integrated frontend views with Flask APIs and Supabase authentication.",
    ],
    tags: ["Svelte", "Tailwind CSS", "Flask", "Supabase"],
    link: "https://github.com/s4yashh/am4de",
    demo: "https://am4de.vercel.app/",
  },
  {
    id: 4,
    title: "Cadence PII",
    description: "A document pipeline that extracts text from PDFs, DOCX, and PPTX, detects sensitive information, and gates which output is safe to release.",
    contribution: "Built the modular Python pipeline, notebook walkthrough, and evaluation scripts covering extraction, redaction, verification, and audit reporting.",
    highlights: [
      "Replaces detected PII with typed placeholders and emits masked audit reports for review.",
      "Keeps CLEARED text separate from REVIEW_REQUIRED and BLOCKED files so unreviewed documents never reach downstream AI.",
    ],
    tags: ["Python", "Docling", "spaCy", "OCR"],
    link: "https://github.com/s4yashh/Cadence-pii",
  },
]

const experiences = [
  {
    id: 1,
    company: "Loopnot Software Solutions LLP",
    role: "Software Development Intern",
    period: "May 2026 – Jun 2026",
    location: "Kanpur, India",
    description: "Contributed to a hospital management system built with React, TypeScript, Node.js, Express, Prisma, and PostgreSQL.",
    highlights: [
      "Built a real-time OPD queue with Socket.IO, including live updates, status synchronization, and reconnection handling.",
      "Implemented feature-level authorization and row-level access controls for patient, doctor, and receptionist workflows.",
      "Developed prescription search using entity extraction, symptom–medicine matching, and relevance ranking.",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Socket.IO"],
  },
  {
    id: 2,
    company: "Jol Energy",
    role: "Software Developer Intern",
    period: "Sep 2025 – Dec 2025",
    location: "Remote",
    logo: "/jolenergy.jpeg",
    description: "Developed features for an AI-powered interview platform using Next.js, Supabase, and Gemini API.",
    highlights: [
      "Designed database schemas and implemented authentication with Supabase and NextAuth.js.",
      "Integrated speech-to-text pipelines into AI-driven interview workflows.",
    ],
    tech: ["Next.js", "Supabase", "NextAuth.js", "Gemini API", "TypeScript"],
  },
  {
    id: 3,
    company: "Unified Mentor Private Limited",
    role: "Web Development Trainee (Project-Based)",
    period: "Oct 2025 – Jan 2026",
    location: "Remote",
    logo: "/unifiedmentor.jpeg",
    description: "Completed project-based frontend assignments against real requirements and design specifications.",
    highlights: [
      "Built responsive web pages and reusable UI components with HTML, CSS, and JavaScript.",
      "Implemented frontend features from project requirements and design specifications.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 4,
    company: "Hacktoberfest",
    role: "Open Source Contributor",
    period: "Oct 2025",
    location: "Remote",
    logo: "/hacktoberfest.png",
    description: "Contributed fixes to open-source repositories during Hacktoberfest.",
    highlights: ["Collaborated with maintainers through issues and pull requests."],
    tech: [],
  },
  {
    id: 5,
    company: "ADG-VIT",
    role: "Junior Core Member",
    period: "Jan 2024 – Present",
    location: "Vellore, India",
    logo: "/adg.jpeg",
    description: "Organized hackathons and coding workshops for 100+ students while supporting the club's digital presence.",
    highlights: ["Built and maintained the club website and internal event tools."],
    tech: [],
  },
]

const skillGroups = [
  ["Languages", "Java · JavaScript · TypeScript · Python · C++ · Swift"],
  ["Frontend", "HTML · CSS · Tailwind CSS · React · Next.js"],
  ["Backend", "Node.js · Express · REST APIs · Authentication"],
  ["Databases", "PostgreSQL · MongoDB · SQL · Prisma"],
  ["DevOps", "Docker · AWS · Kubernetes · CI/CD · Caching"],
  ["Tools", "Git · GitHub · Unit Testing"],
]

export default function Portfolio() {
  return (
    <div className="site-layout">
      <Navbar />
      <main id="main-content">
        <section id="home" className="hero section-shell">
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow">Software Developer · Computer Science Student</p>
              <h1 aria-label="Suyash Singh"><span>SUYASH</span><span>SINGH</span></h1>
              <p className="hero-role">Full-Stack Developer <span>/</span> Computer Science Student</p>
              <p className="hero-intro">I build full-stack web products with reliable foundations and clear interfaces — from AI-assisted tools to everyday applications.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">View my work <ArrowUpRight size={16} /></a>
                <a className="text-link" href="/Suyash-Singh-Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </div>
            <div className="hero-portrait">
              <Image
                src="/suyash.webp"
                alt="Portrait of Suyash Singh"
                fill
                sizes="(max-width: 900px) 4.75rem, 11rem"
                priority
              />
            </div>
          </div>
          <div className="hero-meta">
            <span className="status-dot" />
            <span>Available for opportunities</span>
            <span className="hero-location">Vellore, India · Interested in full-stack development, AI, and systems</span>
          </div>
        </section>

        <ExperienceStack experiences={experiences} />

        <section id="education" className="section-shell content-section">
          <div className="section-heading"><p className="eyebrow">02 / Education</p><h2>Built on a CS foundation.</h2></div>
          <div className="education-row">
            <span className="education-date">Jun 2024 – May 2028</span>
            <div>
              <h3>B.Tech, Computer Science &amp; Engineering</h3>
              <p className="education-detail">Vellore Institute of Technology · Cyber Security · Vellore, India · Expected 2028</p>
            </div>
          </div>
          <div className="education-row">
            <span className="education-date">Certification</span>
            <div>
              <h3>Introduction to Cybersecurity</h3>
              <p className="education-detail">Cisco Networking Academy</p>
            </div>
          </div>
        </section>

        <ProjectsSection projects={projects} />

        <section id="skills" className="section-shell content-section">
          <div className="section-heading"><p className="eyebrow">04 / Skills</p><h2>Tools I use to ship.</h2></div>
          <div className="skill-list">{skillGroups.map(([category, skills]) => <div className="skill-row" key={category}><span>{category}</span><strong>{skills}</strong></div>)}</div>
        </section>

        <section id="contact" className="section-shell contact-section">
          <div className="section-heading"><p className="eyebrow">05 / Contact</p><h2>Let&apos;s build something useful.</h2></div>
          <div className="contact-row">
            <div>
              <p className="lead-copy">Have a project, opportunity, or idea in mind? I&apos;d be glad to hear from you.</p>
              <p className="contact-availability">Open to internships and junior full-stack roles · Remote or Vellore, India</p>
            </div>
            <address className="contact-links"><a href="mailto:singhsuyash012@gmail.com">Email <ArrowUpRight size={15} aria-hidden="true" /></a><a href="tel:+917985043880">+91 79850 43880 <ArrowUpRight size={15} aria-hidden="true" /></a><a href="https://github.com/s4yashh" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a><a href="https://www.linkedin.com/in/s4yashh/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></address>
          </div>
        </section>
      </main>

      <footer className="site-footer"><span>Suyash Singh</span><span>© {new Date().getFullYear()}</span><div><a href="mailto:singhsuyash012@gmail.com" aria-label="Email Suyash Singh"><Mail size={15} aria-hidden="true" /></a><a href="https://github.com/s4yashh" target="_blank" rel="noreferrer" aria-label="Suyash Singh on GitHub"><Github size={15} aria-hidden="true" /></a><a href="https://www.linkedin.com/in/s4yashh/" target="_blank" rel="noreferrer" aria-label="Suyash Singh on LinkedIn"><Linkedin size={15} aria-hidden="true" /></a></div></footer>
    </div>
  )
}
