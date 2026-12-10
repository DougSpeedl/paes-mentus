import { useEffect, useRef } from 'react'
import { lineOf, products, type Product } from '../data/site'
import { Pack } from './Brand'
import { Arrow } from './Icons'
import { LineTitle, Reveal } from './Motion'

const SPEED = 32 // pixels por segundo
const MIN_ITEMS = 8 // repete a lista até ter cartões suficientes para dar a volta sem buraco
const COPIES = 3 // três cópias: a do meio é a "real", as outras servem para dar a volta

/**
 * Carrossel infinito dos produtos: roda devagar sozinho e para com o mouse em cima,
 * com foco do teclado ou ao arrastar. Cada cartão leva ao produto em /produtos/.
 */
export function Lines() {
  const track = useRef<HTMLUListElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const state = useRef({ pos: 0, hover: false, focus: false, holdUntil: 0, last: 0, target: null as number | null })
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 })

  const shown = products
  const reps = Math.max(1, Math.ceil(MIN_ITEMS / shown.length))
  const base: Product[] = Array.from({ length: reps }, () => shown).flat()
  const items = Array.from({ length: COPIES }, () => base).flat()

  // medidas de uma volta (uma cópia da lista)
  function loop() {
    const el = track.current!
    const cards = el.children
    const n = base.length
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0
    const start = (cards[0] as HTMLElement).offsetLeft - pad
    const set = (cards[n] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft
    return { start, set }
  }
  function wrap(pos: number) {
    const { start, set } = loop()
    if (set <= 0) return pos
    const lo = start + set
    while (pos >= lo + set) pos -= set
    while (pos < lo) pos += set
    return pos
  }

  // começa na cópia do meio sempre que a lista muda
  useEffect(() => {
    const el = track.current
    if (!el) return
    const { start, set } = loop()
    state.current.pos = start + set
    el.scrollLeft = state.current.pos
  }, [])

  // o motor: um passo por quadro
  useEffect(() => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const tick = (now: number) => {
      const s = state.current
      const dt = s.last ? Math.min(0.25, (now - s.last) / 1000) : 0 // mesma velocidade mesmo com poucos quadros
      s.last = now
      const paused = reduce.matches || s.hover || s.focus || drag.current.down || now < s.holdUntil || document.hidden
      if (s.target !== null) {
        // setas: desliza até o próximo cartão (feito aqui para não brigar com o movimento automático)
        s.pos += (s.target - s.pos) * Math.min(1, dt * 9)
        if (Math.abs(s.target - s.pos) < 0.5) {
          s.pos = s.target
          s.target = null
        }
      } else if (paused) {
        s.pos = el.scrollLeft // acompanha o que a pessoa fez (arrastar, dedo, rolagem)
      } else {
        s.pos += SPEED * dt
      }
      const w = wrap(s.pos)
      if (s.target !== null) s.target += w - s.pos
      const moving = s.target !== null || !paused
      if (w !== s.pos || moving) {
        s.pos = w
        el.scrollLeft = w
      }
      const { start, set } = loop()
      if (bar.current && set > 0) bar.current.style.transform = `scaleX(${Math.max(0.04, (s.pos - start - set) / set)})`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  function step(dir: 1 | -1) {
    const el = track.current
    const card = el?.querySelector('li')
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const s = state.current
    s.holdUntil = performance.now() + 1200
    s.target = (s.target ?? el.scrollLeft) + dir * (card.getBoundingClientRect().width + gap)
  }

  // arrastar com o mouse (no toque o próprio navegador rola)
  function onPointerDown(e: React.PointerEvent) {
    if (!track.current) return
    if (e.pointerType !== 'mouse') {
      state.current.holdUntil = performance.now() + 3000
      return
    }
    drag.current = { down: true, moved: false, x: e.clientX, left: track.current.scrollLeft }
  }
  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current
    const el = track.current
    if (!d.down || !el) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      el.classList.add('is-dragging')
      el.setPointerCapture(e.pointerId)
    }
    if (d.moved) el.scrollLeft = d.left - dx
  }
  function onPointerUp(e: React.PointerEvent) {
    if (e.pointerType !== 'mouse') state.current.holdUntil = performance.now() + 2500
    drag.current.down = false
    track.current?.classList.remove('is-dragging')
  }
  function onClickCapture(e: React.MouseEvent) {
    // um arrasto não vira clique no produto
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <section className="section lines" aria-labelledby="linhas-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">Nossas linhas</p>
            </Reveal>
            <LineTitle id="linhas-title" className="display-2" lines={['Três linhas,', <em key="e">um só padrão</em>]} />
          </div>
          <Reveal className="section-head__text" delay={0.2}>
            <p>Nossos produtos são divididos em três linhas: gourmet, fatia e lanche. Escolha um pão para ver ingredientes e tabela nutricional.</p>
          </Reveal>
        </div>

        <Reveal className="carousel__bar">
          <div className="carousel__nav">
            <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={() => step(-1)} aria-label="Produtos anteriores">
              <Arrow />
            </button>
            <button type="button" className="carousel__arrow" onClick={() => step(1)} aria-label="Próximos produtos">
              <Arrow />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <ul
          ref={track}
          className="carousel__track"
          aria-label="Produtos Mentu's"
          onMouseEnter={() => (state.current.hover = true)}
          onMouseLeave={() => (state.current.hover = false)}
          onFocus={() => (state.current.focus = true)}
          onBlur={() => (state.current.focus = false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          {items.map((p, i) => {
            const line = lineOf(p.line)
            // só a primeira passada da cópia do meio é lida e recebe foco; o resto é repetição visual
            const real = i >= base.length && i < base.length + shown.length
            return (
              <li key={i} className={`p-card p-card--${line.tone}`} aria-hidden={real ? undefined : true}>
                <a href={`/produtos/#${p.id}`} className="p-card__link" tabIndex={real ? undefined : -1}>
                  <div className={`p-card__media${p.wide ? ' is-wide' : ''}`}>
                    <Pack id={p.id} alt={real ? `Embalagem do pão ${p.name} Mentu's` : ''} sizes="(max-width: 600px) 75vw, 30vw" />
                  </div>
                  <div className="p-card__body">
                    <span className="p-card__line">{line.name}</span>
                    <h3 className="p-card__name">{p.name}</h3>
                    <p className="p-card__kind">{p.kind}</p>
                    <span className="link-arrow p-card__cta">
                      Ver produto <Arrow />
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      </Reveal>

      <div className="container">
        <div className="carousel__progress" aria-hidden="true">
          <span ref={bar} />
        </div>
      </div>
    </section>
  )
}
