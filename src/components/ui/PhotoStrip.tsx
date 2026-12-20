import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { officePhoto } from '../../lib/images'

const arrow =
  'absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-brand-700 shadow-xl shadow-brand-950/25 transition hover:bg-brand-600 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:pointer-events-none disabled:opacity-0 sm:h-14 sm:w-14'

/** Row of photos moved with left/right arrows; swiping also works on touch screens */
export function PhotoStrip({ photos, label }: { photos: { file: string; alt: string }[]; label: string }) {
  const list = useRef<HTMLUListElement>(null)
  const target = useRef<number | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = () => {
    const el = list.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4)
  }

  useEffect(() => {
    const el = list.current
    if (!el) return
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const move = (direction: 1 | -1) => {
    const el = list.current
    const [first, second] = el?.children ?? []
    if (!el || !first || !second) return
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
    const last = Math.ceil((el.scrollWidth - el.clientWidth) / step)
    // While still moving, count from where the last click was heading, so quick clicks add up
    const from = target.current ?? (direction === 1 ? Math.floor(el.scrollLeft / step + 0.05) : Math.ceil(el.scrollLeft / step - 0.05))
    target.current = Math.min(last, Math.max(0, from + direction))
    el.scrollTo({ left: target.current * step })
  }

  return (
    <div className="relative mt-10" role="group" aria-label={label}>
      <ul
        ref={list}
        onScroll={update}
        onScrollEnd={() => {
          target.current = null
        }}
        tabIndex={0}
        aria-label={label}
        className="flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 [scrollbar-width:none] motion-safe:scroll-smooth sm:scroll-px-6 sm:px-6 lg:scroll-px-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p) => (
          <li key={p.file} className="w-[82vw] max-w-[34rem] shrink-0 snap-start">
            <img
              src={officePhoto(p.file)}
              alt={p.alt}
              width={1600}
              height={1066}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-[2rem] object-cover"
            />
          </li>
        ))}
      </ul>
      <button type="button" className={`${arrow} left-2 sm:left-4`} onClick={() => move(-1)} disabled={atStart} aria-label="Previous photos">
        <ChevronLeft className="h-6 w-6" aria-hidden />
      </button>
      <button type="button" className={`${arrow} right-2 sm:right-4`} onClick={() => move(1)} disabled={atEnd} aria-label="Next photos">
        <ChevronRight className="h-6 w-6" aria-hidden />
      </button>
    </div>
  )
}
