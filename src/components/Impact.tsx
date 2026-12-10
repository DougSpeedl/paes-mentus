import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BrandPhoto } from './Brand'
import { LineTitle, Reveal } from './Motion'

export function Impact() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section className="impact" ref={ref} aria-labelledby="impacto-title">
      <motion.div className="impact__bg" style={{ y }}>
        <BrandPhoto id="gourmet" alt="Pães Mentu's da linha gourmet, brioche e roseta, sobre uma mesa de madeira" />
      </motion.div>
      <div className="impact__shade" aria-hidden="true" />
      <div className="impact__content container">
        <Reveal>
          <p className="eyebrow eyebrow--light">Bom apetite</p>
        </Reveal>
        <LineTitle
          id="impacto-title"
          className="impact__title"
          lines={['Junte os amigos, a família,', 'crie seus lanches e', <em key="e">bom apetite!</em>]}
        />
        <Reveal delay={0.3}>
          <a href="/produtos/#gourmet" className="link-underline">
            Conheça a linha gourmet
          </a>
        </Reveal>
      </div>
    </section>
  )
}
