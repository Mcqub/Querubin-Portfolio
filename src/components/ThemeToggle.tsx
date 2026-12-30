import { useState } from 'react'

export default function ThemeToggle() {
  // index.html sets the saved theme before the page draws
  const [day, setDay] = useState(() => document.documentElement.dataset.theme === 'day')

  function toggle() {
    const theme = day ? 'night' : 'day'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked. The switch still works until the page reloads.
    }
    setDay(!day)
  }

  const label = day ? 'Switch to night mode' : 'Switch to day mode'

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-line text-accent hover:border-accent">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {day ? (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" />
          </>
        )}
      </svg>
    </button>
  )
}
