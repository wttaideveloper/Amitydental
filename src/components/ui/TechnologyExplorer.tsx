import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { technologyData } from '../../data'

/** Choose a technology on the left, read about it on the right */
export function TechnologyExplorer() {
  const [activeId, setActiveId] = useState(technologyData.items[0].id)
  const active = technologyData.items.find((t) => t.id === activeId) ?? technologyData.items[0]

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <ul>
        {technologyData.items.map((t) => {
          const selected = t.id === active.id
          return (
            <li key={t.id} className="border-b border-white/15">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(t.id)}
                className={`w-full cursor-pointer py-4 text-left font-display text-xl font-bold tracking-tight underline underline-offset-8 transition-all duration-300 focus-visible:outline-3 focus-visible:outline-lime-400 sm:text-2xl ${
                  selected
                    ? 'pl-4 text-lime-400 decoration-lime-400'
                    : 'text-white/75 decoration-white/25 hover:pl-2 hover:text-white'
                }`}
              >
                {t.title}
              </button>
            </li>
          )
        })}
      </ul>
      <div
        className="flex min-h-72 items-center rounded-[2rem] rounded-br-[8rem] bg-brand-600 p-8 sm:p-12"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{active.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/95">{active.body}</p>
            <Link
              to={`/biological-dentistry#${active.id}`}
              className="mt-6 inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-lime-400"
            >
              See all our technology
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
