import { profile, sections } from '../data'
import ThemeToggle from './ThemeToggle'

export default function Nav({ active }: { active: number }) {
  return (
    <header className="sticky top-0 z-30 flex h-(--nav-h) items-center justify-between gap-3 border-b border-line bg-bg/90 px-[clamp(14px,4vw,40px)] backdrop-blur-md">
      <a href="#home" className="hidden font-mono text-[15px] font-bold text-accent xs:block">
        &#9670; {profile.shortName}
      </a>
      <div className="flex w-full items-center gap-4 xs:w-auto xs:gap-6">
      <nav aria-label="Primary" className="flex flex-1 justify-between gap-[clamp(10px,2.5vw,30px)]">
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
      <ThemeToggle />
      </div>
    </header>
  )
}
