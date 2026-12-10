import { values } from '../data/site'
import { Blob, BrandPhoto } from './Brand'
import { ValueIcon } from './Icons'
import { LineTitle, Reveal, RevealItem, Stagger } from './Motion'

export function Values() {
  return (
    <section id="diferenciais" className="section values" aria-labelledby="diferenciais-title">
      <div className="container values__grid">
        <div className="values__media-col">
          <Reveal className="values__media">
            <BrandPhoto id="frota" alt="Caminhão de entrega da Mentu's numa avenida à beira-mar" sizes="(max-width: 900px) 100vw, 45vw" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="values__note">
              <strong>Atendendo o litoral catarinense.</strong> Nossa frota é sempre renovada, e os veículos também
              levam as novidades da marca aos nossos clientes.
            </p>
          </Reveal>
        </div>

        <div className="values__content">
          <Reveal>
            <p className="eyebrow">Diferenciais</p>
          </Reveal>
          <LineTitle id="diferenciais-title" className="display-2" lines={['Da nossa fábrica', <em key="e">até você</em>]} />

          <Stagger className="values__list" gap={0.12}>
            {values.map((v) => (
              <RevealItem key={v.title} className="value">
                <span className="value__icon">
                  <Blob className="value__blob" />
                  <ValueIcon name={v.icon} />
                </span>
                <div>
                  <h3 className="value__title">{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
