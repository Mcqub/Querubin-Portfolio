import { useSyncExternalStore } from 'react'
import { sections } from '../data'

function subscribe(onChange: () => void) {
  addEventListener('scroll', onChange, { passive: true })
  addEventListener('resize', onChange)
  return () => {
    removeEventListener('scroll', onChange)
    removeEventListener('resize', onChange)
  }
}

// The section in view is the last one whose top has passed 45% of the screen
function getIndex() {
  if (scrollY > 0 && scrollY >= document.documentElement.scrollHeight - innerHeight - 2) {
    return sections.length - 1
  }
  let index = 0
  sections.forEach(({ id }, i) => {
    const element = document.getElementById(id)
    if (element && element.getBoundingClientRect().top <= innerHeight * 0.45) index = i
  })
  return index
}

export function useActiveSection() {
  return useSyncExternalStore(subscribe, getIndex)
}
