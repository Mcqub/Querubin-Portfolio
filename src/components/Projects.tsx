import { useState } from 'react'
import { projects, type Project } from '../data'
import QuestReport from './QuestReport'
import Section from './Section'

const LEVELS = { 1: 'EASY', 2: 'MEDIUM', 3: 'HARD' }

function ProjectLink({ href, label, primary = false }: { href?: string; label: string; primary?: boolean }) {
  const [clicked, setClicked] = useState(false)
  const className = primary ? 'btn btn-primary' : 'btn'

  if (href) {
    return <a className={className} href={href} target="_blank" rel="noopener">{label}</a>
  }
  return (
    <button type="button" className={className} onClick={() => setClicked(true)}>
      {clicked ? 'Coming soon' : label}
    </button>
  )
}

function QuestCard({ project }: { project: Project }) {
  const { name, difficulty, problem, solution, tags, demo, repo } = project
  const [open, setOpen] = useState(false)

  return (
    <article className="card relative flex flex-col gap-3 transition hover:-translate-y-1 hover:border-accent">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3 className="text-lg font-bold">
          {/* The invisible overlay makes the whole card open the report */}
          <button type="button" className="cursor-pointer text-left after:absolute after:inset-0" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            {name}
          </button>
        </h3>
        <p className="ml-auto font-mono text-xs font-bold whitespace-nowrap text-accent">
          {'★'.repeat(difficulty) + '☆'.repeat(3 - difficulty)} {LEVELS[difficulty]}
        </p>
      </div>
      {problem && (
        <p className="text-sm text-muted"><strong className="text-text">Problem:</strong> {problem}</p>
      )}
      {solution && (
        <p className="text-sm text-muted"><strong className="text-text">Solution:</strong> {solution}</p>
      )}
      <ul className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="chip">{tag}</li>
        ))}
      </ul>
      <p className="mt-auto pt-1 font-mono text-xs font-bold text-accent-2" aria-hidden="true">OPEN QUEST REPORT →</p>
      {/* Sits above the overlay so the links stay clickable */}
      <div className="relative z-10 flex flex-wrap gap-3 self-start">
        <ProjectLink href={demo} label="Live Demo" primary />
        <ProjectLink href={repo} label="GitHub Repo" />
      </div>
      {open && <QuestReport project={project} onClose={() => setOpen(false)} />}
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" level="LV. 03 · QUEST LOG" title="Academic projects">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-[22px]">
        {projects.map((project) => (
          <QuestCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  )
}
