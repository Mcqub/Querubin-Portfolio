import { useEffect, useRef, useState } from 'react'
import { sections } from '../data'

// Size of the trail area, measured from the SVG
function useSize() {
  const ref = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ width, height })
    })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return [ref, size] as const
}

// A winding path with one node per section
function layout(width: number, height: number) {
  const mobile = width < 100
  const x = mobile ? width / 2 : 64
  const sway = mobile ? 9 : 28
  const top = mobile ? 50 : 100 // room for the character
  const step = (height - 30 - top) / (sections.length - 1)

  let path = `M ${x} ${top}`
  for (let i = 1; i < sections.length; i++) {
    const y = top + step * (i - 1)
    const bend = i % 2 ? sway : -sway
    path += ` C ${x + bend} ${y + step / 3}, ${x + bend} ${y + (step * 2) / 3}, ${x} ${y + step}`
  }
  return { path, x, nodes: sections.map((_, i) => top + step * i) }
}

export default function Trail({ active }: { active: number }) {
  const [svgRef, { width, height }] = useSize()
  const pathRef = useRef<SVGPathElement>(null)
  const doneRef = useRef<SVGPathElement>(null)
  const nodesRef = useRef<SVGGElement>(null)
  const characterRef = useRef<HTMLDivElement>(null)
  const { path, x, nodes } = layout(width, height)

  // Move the character along the path as the page scrolls.
  // It reaches node N exactly when section N reaches the top.
  useEffect(() => {
    if (!height) return
    const line = pathRef.current!
    const done = doneRef.current!
    const character = characterRef.current!
    const total = line.getTotalLength()
    const gap = total / (sections.length - 1)
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    let target = 0
    let current = 0
    let frame = 0

    const draw = () => {
      const point = line.getPointAtLength(current)
      character.style.transform = `translate(${point.x}px, ${point.y}px)`
      character.classList.toggle('near-top', point.y < 165) // no room above: bubble goes below
      done.style.strokeDasharray = `${total}`
      done.style.strokeDashoffset = `${total - current}`
      Array.from(nodesRef.current!.children).forEach((node, i) => {
        node.classList.toggle('reached', current >= gap * i - 2)
      })
    }

    const readScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - innerHeight
      const navHeight = document.querySelector('header')!.offsetHeight
      const stops = sections.map(({ id }) => Math.min(document.getElementById(id)!.offsetTop - navHeight, maxScroll))
      stops[0] = 0

      let i = 0
      while (i < stops.length - 2 && scrollY >= stops[i + 1]) i++
      const span = stops[i + 1] - stops[i] || 1
      target = gap * (i + Math.min(Math.max((scrollY - stops[i]) / span, 0), 1))
    }

    const animate = () => {
      current += (target - current) * (reduceMotion ? 1 : 0.14)
      if (Math.abs(target - current) < 0.5) current = target
      draw()
      frame = current === target ? 0 : requestAnimationFrame(animate)
    }

    const update = () => {
      readScroll()
      if (!frame) frame = requestAnimationFrame(animate)
    }

    readScroll()
    current = target
    draw()
    addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update) // content height changes
    observer.observe(document.body)
    return () => {
      removeEventListener('scroll', update)
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [width, height])

  return (
    <aside className="trail" aria-hidden="true">
      <svg ref={svgRef} className="size-full overflow-visible">
        {height > 0 && (
          <>
            <path ref={pathRef} d={path} className="trail-base" />
            <path ref={doneRef} d={path} className="trail-done" />
            <g ref={nodesRef}>
              {sections.map((section, i) => (
                <g key={section.id} className="node" onClick={() => document.getElementById(section.id)!.scrollIntoView()}>
                  <rect x={x - 7} y={nodes[i] - 7} width="14" height="14" rx="2" transform={`rotate(45 ${x} ${nodes[i]})`} />
                  <text x={x + 40} y={nodes[i] + 4}>{section.node}</text>
                </g>
              ))}
            </g>
          </>
        )}
      </svg>
      <div ref={characterRef} className="character">
        {/* The key restarts the bubble animation when the section changes */}
        <div key={active} className="bubble">{sections[active].say}</div>
        <img src="images/character-avatar.svg" alt="" />
      </div>
    </aside>
  )
}
