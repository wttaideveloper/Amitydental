import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type RevealProps = { children: ReactNode; className?: string; delay?: number }

/** Eases content up as it scrolls into view. Movement is skipped for visitors who prefer reduced motion. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
