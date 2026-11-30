import { Github, ExternalLink, ArrowUpRight } from "lucide-react"
import Image from "next/image"

interface Project {
  id: number
  title: string
  description: string
  contribution: string
  highlights: string[]
  image?: string
  tags: string[]
  link: string
  demo?: string
}

interface ProjectsSectionProps {
  projects: Project[]
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const initials = project.title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)

  return (
    <article className={`project-item ${index === 0 ? "project-featured" : ""}`}>
      <div className="project-grid">
        <div className="project-media">
          {project.image ? (
            <div className="project-frame">
              <Image
                src={`/${project.image}`}
                alt={`${project.title} interface preview`}
                fill
                className="project-image"
                sizes="(max-width: 900px) 100vw, 38vw"
                loading={index === 0 ? "eager" : "lazy"}
                priority={index === 0}
              />
            </div>
          ) : (
            <div className="project-frame project-cover" aria-hidden="true">
              <span className="project-cover-mark">{initials}</span>
              <span className="project-cover-label">Case study</span>
            </div>
          )}
        </div>

        <div className="project-body">
          <div className="project-title-row">
            <h3 className="project-title">{project.title}</h3>
            {index === 0 && <span className="project-badge">Featured</span>}
          </div>

          <p className="project-tags">{project.tags.join(" · ")}</p>
          <p className="project-description">{project.description}</p>
          <p className="project-contribution"><span>Contribution</span>{project.contribution}</p>
          <ul className="project-highlights" aria-label={`${project.title} engineering highlights`}>
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>

          <div className="project-actions">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
              <Github size={14} aria-hidden="true" />
              Code
              <ArrowUpRight size={12} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                <ExternalLink size={14} aria-hidden="true" />
                Live demo
                <ArrowUpRight size={12} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section-shell content-section">
      <div className="section-heading"><p className="eyebrow">03 / Selected work</p><h2>Projects with a purpose.</h2></div>
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
