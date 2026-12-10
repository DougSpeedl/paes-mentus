import { motion } from 'framer-motion'
import { history } from '../data/site'
import { LineTitle, Reveal, RevealItem, Stagger } from './Motion'

export function History() {
  return (
    <section id="historia" className="section history" aria-labelledby="historia-title">
      <div className="container history__grid">
        <div className="history__left">
          <Reveal>
            <p className="eyebrow">Nossa história</p>
          </Reveal>
          <LineTitle
            id="historia-title"
            className="display-1"
            lines={['Há mais de 30 anos', 'alimentando a', <em key="e">família catarinense.</em>]}
          />
          <Reveal delay={0.1}>
            <p className="history__intro">
              Somos uma empresa familiar e trabalhamos para oferecer os melhores produtos para você e toda a sua
              família. Com sabor e qualidade, buscamos proporcionar satisfação na hora do seu lanche.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="history__seal">
            <img src="/marca/selo-30-anos.webp" width={480} height={480} alt="Selo de 30 anos da Mentu's: alimentando a família catarinense" loading="lazy" />
          </Reveal>
        </div>

        <div className="history__right">
          <motion.div
            className="timeline__rule"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <Stagger className="timeline" gap={0.08}>
            {history.map((h) => (
              <RevealItem key={h.year} className="timeline__item">
                <span className="timeline__year">{h.year}</span>
                <p>{h.text}</p>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
