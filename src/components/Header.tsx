import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { nav } from '../data/site'
import { LogoMark } from './Brand'
import { ease } from './Motion'

export function Header({ current }: { current?: 'produtos' }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1080px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  const isCurrent = (href: string) => current === 'produtos' && href === '/produtos/'
  const left = nav.slice(0, 3)
  const right = nav.slice(3)

  return (
    <header className={`header${current ? "" : " header--split"}${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="header__inner container">
        <nav className="header__nav header__nav--left" aria-label="Principal">
          {left.map((item) => (
            <a key={item.href} href={item.href} className="nav-link" aria-current={isCurrent(item.href) ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="/" className="brand" aria-label="Pães Mentu's, página inicial">
          <LogoMark className="brand__logo" />
        </a>

        <div className="header__nav header__nav--right">
          <nav aria-label="Secundária" className="header__nav">
            {right.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="/#contato" className="btn btn--outline btn--small">
            Peça um orçamento
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
          >
            <motion.nav
              className="mobile-menu__nav container"
              aria-label="Menu"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
            >
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                >
                  <span className="mobile-menu__index">0{i + 1}</span>
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="/#contato"
                className="btn btn--mustard"
                onClick={() => setOpen(false)}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              >
                Peça um orçamento
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
