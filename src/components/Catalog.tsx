import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { lineOf, lines, orcamentoLink, products, type LineId, type Product } from '../data/site'
import { BrandPhoto, Pack } from './Brand'
import { Arrow, WhatsAppIcon } from './Icons'
import { ease, LineTitle, Reveal } from './Motion'

type Tab = 'todos' | LineId

const tabs: { id: Tab; label: string; count: number }[] = [
  { id: 'todos', label: 'Todos', count: products.length },
  ...lines.map((l) => ({ id: l.id, label: l.name, count: products.filter((p) => p.line === l.id).length })),
]

function tabFromHash(): { tab: Tab; product?: string } {
  const h = decodeURIComponent(window.location.hash.slice(1))
  if (lines.some((l) => l.id === h)) return { tab: h as LineId }
  const p = products.find((x) => x.id === h)
  if (p) return { tab: p.line, product: p.id }
  return { tab: 'todos' }
}

export function Catalog() {
  const [tab, setTab] = useState<Tab>('todos')
  const [table, setTable] = useState<Product | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [scrollTarget, setScrollTarget] = useState<{ id: string } | null>(null)
  const arrived = useRef(false)

  useEffect(() => {
    const apply = () => {
      const { tab: t, product } = tabFromHash()
      setTab(t)
      if (product || t !== 'todos') setScrollTarget({ id: product ?? 'catalogo' })
    }
    apply()
    window.addEventListener('hashchange', apply)
    return () => window.removeEventListener('hashchange', apply)
  }, [])

  // rola só depois que a lista nova já está na página
  useEffect(() => {
    if (!scrollTarget) return
    const target = scrollTarget.id
    const go = (behavior: ScrollBehavior) => document.getElementById(target)?.scrollIntoView({ behavior, block: 'start' })
    const id = requestAnimationFrame(() => {
      const firstLoad = !arrived.current
      arrived.current = true
      if (firstLoad) {
        // chegando de outra página (ex.: carrossel do início): vai direto e confere de novo
        // depois que as fontes carregam, porque o texto cresce e empurra o produto para baixo
        go('instant')
        document.fonts?.ready.then(() => go('instant'))
        window.setTimeout(() => go('instant'), 700)
      } else {
        go('smooth')
      }
      setScrollTarget(null)
    })
    return () => cancelAnimationFrame(id)
  }, [scrollTarget, tab])

  function choose(t: Tab) {
    setTab(t)
    history.replaceState(null, '', t === 'todos' ? window.location.pathname : `#${t}`)
  }

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + tabs.length) % tabs.length
    choose(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  const shown = tab === 'todos' ? products : products.filter((p) => p.line === tab)

  return (
    <>
      <section className="page-hero" aria-labelledby="catalogo-title">
        <div className="container page-hero__grid">
          <div>
            <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 }}>
              Produtos
            </motion.p>
            <LineTitle as="h1" id="catalogo-title" className="hero__title page-hero__title" animateOnLoad delay={0.2} lines={['Nossos', <em key="e">produtos</em>]} />
            <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.6 }}>
              Feitos por uma equipe de profissionais qualificados, nossos pães são pensados do início ao fim do processo
              para chegar saborosos à sua mesa. São três linhas: gourmet, fatia e lanche.
            </motion.p>
          </div>
          <motion.div
            className="page-hero__media"
            initial={{ clipPath: 'inset(10% 0 10% 10%)', opacity: 0 }}
            animate={{ clipPath: 'inset(0% 0 0% 0%)', opacity: 1 }}
            transition={{ duration: 1.3, ease, delay: 0.15 }}
          >
            <BrandPhoto id="fornada" alt="Pães de hambúrguer dourados nas formas, recém-saídos do forno da Mentu's" sizes="(max-width: 860px) 100vw, 50vw" />
          </motion.div>
        </div>
      </section>

      <section id="catalogo" className="catalog" aria-label="Catálogo">
        <div className="tabs-bar">
          <div className="container">
            <div className="tabs" role="tablist" aria-label="Filtrar por linha">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls="catalogo-lista"
                  tabIndex={tab === t.id ? 0 : -1}
                  className="tab"
                  onClick={() => choose(t.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  {tab === t.id && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ duration: 0.5, ease }} />}
                  <span className="tab__label">{t.label}</span>
                  <span className="tab__count">{t.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          {tab !== 'todos' && (
            <Reveal key={tab} className="catalog__intro">
              <p>{lineOf(tab).text}</p>
            </Reveal>
          )}
          <div id="catalogo-lista" role="tabpanel" aria-labelledby={`tab-${tab}`} className="catalog__list">
                          {shown.map((p, i) => (
                <motion.article
                  key={tab + p.id}
                  id={p.id}
                  className={`product-row product-row--${lineOf(p.line).tone}${i % 2 ? ' is-flipped' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: Math.min(i, 3) * 0.08 }}
                  aria-labelledby={`${p.id}-nome`}
                >
                  <div className={`product-row__media${p.wide ? ' is-wide' : ''}`}>
                    <Pack id={p.id} alt={`Embalagem do pão ${p.name} Mentu's`} sizes="(max-width: 860px) 70vw, 34vw" />
                  </div>
                  <div className="product-row__body">
                    <p className="product-row__line">{lineOf(p.line).name}</p>
                    <h2 className="product-row__name" id={`${p.id}-nome`}>
                      {p.name}
                    </h2>
                    <p className="product-row__kind">{p.kind}</p>
                    <div className="product-row__ingredients">
                      <h3>Ingredientes</h3>
                      <p>{p.ingredients}</p>
                      {p.gluten && <p className="product-row__allergen">Contém glúten.</p>}
                    </div>
                    <div className="product-row__actions">
                      <button type="button" className="btn btn--outline-dark" onClick={() => setTable(p)}>
                        Tabela nutricional
                      </button>
                      <a
                        className="link-arrow"
                        href={orcamentoLink(`Olá! Gostaria de um orçamento do ${p.kind} Mentu's.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon /> Pedir orçamento <Arrow />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>

      <section className="catalog-cta">
        <div className="container catalog-cta__inner">
          <LineTitle className="display-2" lines={['Quer os pães Mentu’s', <em key="e">no seu negócio?</em>]} />
          <Reveal delay={0.15}>
            <a className="btn btn--mustard" href={orcamentoLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Falar com orçamentos
            </a>
          </Reveal>
        </div>
      </section>

      <NutritionDialog product={table} onClose={() => setTable(null)} />
    </>
  )
}

function NutritionDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (product && !d.open) d.showModal()
    if (!product && d.open) d.close()
  }, [product])

  return (
    <dialog
      ref={ref}
      className="nutrition"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="nutrition-title"
    >
      {product && (
        <div className="nutrition__inner">
          <div className="nutrition__head">
            <h2 id="nutrition-title">Tabela nutricional · {product.name}</h2>
            <button type="button" className="nutrition__close" onClick={onClose} aria-label="Fechar tabela">
              ×
            </button>
          </div>
          <img
            src={`/produtos/tabela-${product.id}.webp`}
            alt={`Tabela de informação nutricional do pão ${product.name} Mentu's`}
            width={1240}
            height={680}
          />
          <p className="nutrition__note">{product.kind}. Informações conforme a embalagem.</p>
        </div>
      )}
    </dialog>
  )
}
