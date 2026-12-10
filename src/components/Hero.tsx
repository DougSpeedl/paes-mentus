import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { lines, orcamentoLink, site } from '../data/site'
import { Blob, Pack, Wheat } from './Brand'
import { Arrow, WhatsAppIcon } from './Icons'
import { ease, LineTitle } from './Motion'

const wheat = [
  { x: '3%', y: '19%', s: 54, r: 34, on: 'cream' },
  { x: '41%', y: '16%', s: 40, r: -28, on: 'cream' },
  { x: '6%', y: '83%', s: 46, r: 40, on: 'cream' },
  { x: '43%', y: '69%', s: 46, r: 30, on: 'cream' },
  { x: '93%', y: '77%', s: 52, r: -32, on: 'wine' },
  { x: '57%', y: '85%', s: 38, r: 36, on: 'wine' },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const back = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const front = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  })
  const pack = (delay: number, rotate: number) => ({
    initial: { opacity: 0, y: 60, rotate: rotate * 2 },
    animate: { opacity: 1, y: 0, rotate },
    transition: { duration: 1.3, ease, delay },
  })

  return (
    <section id="inicio" className="hero" ref={ref}>
      {/* ramos de trigo espalhados como na arte: vinho sobre o creme, creme bem leve sobre o vinho */}
      <div className="hero__wheat" aria-hidden="true">
        {wheat.map((w, i) => (
          <Wheat
            key={i}
            className={`hero__sprig hero__sprig--${w.on}`}
            style={{ left: w.x, top: w.y, width: w.s, transform: `rotate(${w.r}deg)` }}
          />
        ))}
      </div>
      <div className="hero__grid container">
        <div className="hero__copy">
          <motion.p className="eyebrow" {...enter(0.15)}>
            Pães Mentu's · São José, SC · Desde {site.founded}
          </motion.p>
          <LineTitle as="h1" className="hero__title" animateOnLoad delay={0.25} lines={['O verdadeiro', <em key="e">pão.</em>]} />
          <motion.p className="hero__lead" {...enter(0.7)}>
            Empresa familiar catarinense que há mais de três décadas faz pães para hambúrguer, hot dog e pão de forma,
            com sabor e qualidade para a hora do seu lanche.
          </motion.p>
          <motion.div className="hero__actions" {...enter(0.85)}>
            <a href="/produtos/" className="btn btn--mustard">
              Conheça nossos produtos
            </a>
            <a href={orcamentoLink()} className="link-arrow" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Peça um orçamento <Arrow />
            </a>
          </motion.div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <motion.div
            className="hero__blob"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease, delay: 0.1 }}
          >
            <Blob />
          </motion.div>
          <motion.div className="hero__pack hero__pack--back" style={{ y: back }}>
            <motion.div {...pack(0.45, -7)}>
              <Pack id="hamburguer" alt="" eager sizes="(max-width: 860px) 30vw, 16vw" />
            </motion.div>
          </motion.div>
          <motion.div className="hero__pack hero__pack--side" style={{ y: back }}>
            <motion.div {...pack(0.6, 8)}>
              <Pack id="roseta" alt="" eager sizes="(max-width: 860px) 40vw, 22vw" />
            </motion.div>
          </motion.div>
          <motion.div className="hero__pack hero__pack--front" style={{ y: front }}>
            <motion.div {...pack(0.75, -3)}>
              <Pack id="brioche" alt="" eager sizes="(max-width: 860px) 60vw, 30vw" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.ul className="hero__notes container" {...enter(1.1)} aria-label="Nossas linhas">
        {lines.map((l) => (
          <li key={l.id}>
            <a href={`/produtos/#${l.id}`}>{l.name}</a>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}
