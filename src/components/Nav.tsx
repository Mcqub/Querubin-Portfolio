import { profile, sections } from '../data'

export default function Nav({ active }: { active: number }) {
  return (
    <header className="sticky top-0 z-30 flex h-(--nav-h) items-center justify-between gap-3 border-b border-line bg-bg/90 px-[clamp(14px,4vw,40px)] backdrop-blur-md">
      <a href="#home" className="hidden font-mono text-[15px] font-bold text-accent xs:block">
        &#9670; {profile.shortName}
      </a>
      <nav aria-label="Primary" className="flex w-full justify-between gap-[clamp(12px,2.5vw,30px)] xs:w-auto">
        {sections.map((section, i) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`border-b-2 py-1.5 text-sm font-semibold whitespace-nowrap hover:text-text ${
              i === active ? 'border-accent text-text' : 'border-transparent text-muted'
            }`}
          >
            {section.id === 'projects' && <span className="hidden xs:inline">Academic </span>}
            {section.nav}
          </a>
        ))}
      </nav>
    </header>
  )
}
