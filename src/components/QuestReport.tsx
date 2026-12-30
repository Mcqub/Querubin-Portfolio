import { useEffect, useRef } from 'react'
import type { Project } from '../data'

function Entry({ title, text, field }: { title: string; text?: string; field: string }) {
  // Empty entries are hidden on the published site; during development they show what to fill in
  if (!text && !import.meta.env.DEV) return null

  return (
    <div>
      <h4 className="tag">{title}</h4>
      <p className={`mt-1 text-sm ${text ? 'text-muted' : 'text-muted/60 italic'}`}>
        {text || `Add "${field}" for this project in src/data.ts (only you see this note).`}
      </p>
    </div>
  )
}

export default function QuestReport({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { name, problem, solution, tags, report = {} } = project

  // showModal keeps keyboard focus inside the popup and lets Esc close it
  useEffect(() => ref.current!.showModal(), [])

  return (
    <dialog
      ref={ref}
      className="report"
      aria-label={`Quest report: ${name}`}
      onClose={onClose}
      // A click on the dialog element itself is a click on the dark backdrop
      onClick={(event) => event.target === event.currentTarget && ref.current!.close()}
    >
      <div className="grid gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="tag">QUEST REPORT</p>
            <h3 className="mt-1 text-2xl font-extrabold">{name}</h3>
          </div>
          <button type="button" className="btn" onClick={() => ref.current!.close()}>Close</button>
        </div>
        <Entry title="THE PROBLEM" text={problem} field="problem" />
        <Entry title="THE SOLUTION" text={solution} field="solution" />
        <Entry title="MY ROLE" text={report.role} field="report.role" />
        <Entry title="HARDEST BATTLE" text={report.challenge} field="report.challenge" />
        <Entry title="SKILLS GAINED" text={report.learned} field="report.learned" />
        {report.screenshots?.map((file, i) => (
          <img key={file} src={`images/projects/${file}`} alt={`${name} screenshot ${i + 1}`} className="w-full rounded-lg border border-line" />
        ))}
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="chip">{tag}</li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
