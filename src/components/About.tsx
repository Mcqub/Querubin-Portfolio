import { useEffect, useRef, useState } from 'react'
import { profile, skills, tools } from '../data'
import Extras from './Extras'
import Section from './Section'

export default function About() {
  const card = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  // Fill the skill bars once the card scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(card.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="about" level="LV. 02 · CHARACTER SHEET" title="About me">
      <div className="split">
        <div>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-muted">{paragraph}</p>
          ))}
          <dl>
            {profile.facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 border-t border-line py-2.5">
                <dt className="font-mono text-[13px] font-medium text-muted">{term}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={card} className="card">
          <h3 className="tag">PLAYER STATS</h3>
          <ul className="mt-4 mb-6 grid gap-3.5">
            {skills.map((skill) => (
              <li key={skill.name} className="grid grid-cols-[1fr_auto] text-sm font-semibold">
                <span>{skill.name}</span>
                <b className="font-mono text-[13px] text-accent">{skill.level}</b>
                <div className="col-span-full mt-1.5 h-[9px] overflow-hidden rounded-[3px] bg-bg">
                  <div
                    className="h-full bg-linear-to-r from-accent-2 to-accent transition-[width] duration-1000"
                    style={{ width: shown ? `${skill.level}%` : 0 }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <h3 className="tag">EQUIPPED</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <li key={tool} className="chip">{tool}</li>
            ))}
          </ul>
        </div>
      </div>
      <Extras />
    </Section>
  )
}
