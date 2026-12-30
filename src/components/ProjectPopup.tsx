import { useEffect, useRef } from 'react'
import type { Project } from '../data'

export default function ProjectPopup({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { name, problem, solution, tags } = project

  // showModal keeps keyboard focus inside the popup and lets Esc close it
  useEffect(() => ref.current!.showModal(), [])

  return (
    <dialog
      ref={ref}
      className="popup"
      aria-label={name}
      onClose={onClose}
      // A click on the dialog element itself is a click on the dark backdrop
      onClick={(event) => event.target === event.currentTarget && ref.current!.close()}
    >
      <div className="grid gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-extrabold">{name}</h3>
          <button type="button" className="btn" onClick={() => ref.current!.close()}>Close</button>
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
      </div>
    </dialog>
  )
}
