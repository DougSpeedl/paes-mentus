import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

export const ease = [0.22, 1, 0.36, 1] as const

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

type RevealProps = { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'p' }

/** Entra uma vez, com fade e leve subida, quando chega na tela. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </Tag>
  )
}

/** Grupo com entrada escalonada (stagger) dos filhos <RevealItem>. */
export function Stagger({ children, className, gap = 0.12 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.ul>
  )
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={fadeUp}>
      {children}
    </motion.li>
  )
}

/** Título que sobe linha a linha por trás de uma máscara. */
export function LineTitle({
  lines,
  as = 'h2',
  className,
  delay = 0,
  animateOnLoad = false,
  id,
}: {
  id?: string
  lines: ReactNode[]
  as?: 'h1' | 'h2'
  className?: string
  delay?: number
  animateOnLoad?: boolean
}) {
  const Tag = motion[as]
  const trigger = animateOnLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: delay } } }}
    >
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            className="line"
            variants={{
              hidden: { y: '105%' },
              show: { y: '0%', transition: { duration: 1.05, ease } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
