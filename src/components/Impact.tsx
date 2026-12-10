import { useEffect, useRef } from 'react'
import { Blob } from './Brand'
import { LineTitle, Reveal } from './Motion'

/** "Bom apetite": frase à esquerda e o vídeo da fábrica (Instagram da Mentu's) à direita. */
export function Impact() {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = video.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    // só roda quando aparece na tela, e nunca para quem pediu menos movimento
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce.matches) el.play().catch(() => {})
      else el.pause()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="impact" aria-labelledby="impacto-title">
      <div className="impact__grid container">
        <div className="impact__content">
          <Reveal>
            <p className="eyebrow eyebrow--light">Bom apetite</p>
          </Reveal>
          <LineTitle
            id="impacto-title"
            className="impact__title"
            lines={['Junte os amigos,', 'a família, crie', 'seus lanches e', <em key="e">bom apetite!</em>]}
          />
          <Reveal delay={0.3}>
            <a href="/produtos/#gourmet" className="link-underline">
              Conheça a linha gourmet
            </a>
          </Reveal>
        </div>
        <Reveal className="impact__media" delay={0.15}>
          <Blob className="impact__blob" />
          <video
            ref={video}
            className="impact__video"
            src="/video/bom-apetite.mp4"
            poster="/fotos/forno-640.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Vídeo da fábrica da Mentu's: pães saindo do forno e sendo embalados"
          />
        </Reveal>
      </div>
    </section>
  )
}
