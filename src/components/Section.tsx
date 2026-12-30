import type { ReactNode } from 'react'

interface Props {
  id: string
  level: string
  title: string
  children: ReactNode
}

export default function Section({ id, level, title, children }: Props) {
  return (
    <section id={id} className="section">
      <p className="tag">{level}</p>
      <h2 className="mt-1.5 mb-7 text-[clamp(28px,3.5vw,40px)] font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}
