import { useState, type FormEvent } from 'react'
import { departments, orcamentoLink, products, site, whatsappLink } from '../data/site'
import { Arrow, PinIcon, WhatsAppIcon } from './Icons'
import { LineTitle, Reveal, RevealItem, Stagger } from './Motion'

type Errors = Partial<Record<'nome' | 'produto', string>>

export function Contact() {
  const [errors, setErrors] = useState<Errors>({})

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) || '').trim()
    const nome = get('nome')
    const produto = get('produto')
    const next: Errors = {}
    if (!nome) next.nome = 'Diga como podemos te chamar.'
    if (!produto) next.produto = 'Escolha um produto ou linha.'
    setErrors(next)
    if (Object.keys(next).length) return

    const texto = [
      `Olá! Meu nome é ${nome}.`,
      get('empresa') && `Estabelecimento: ${get('empresa')}.`,
      get('cidade') && `Cidade: ${get('cidade')}.`,
      `Gostaria de um orçamento de: ${produto}.`,
      get('mensagem'),
    ]
      .filter(Boolean)
      .join('\n')
    window.open(orcamentoLink(texto), '_blank', 'noopener')
  }

  return (
    <section id="contato" className="section contact" aria-labelledby="contato-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal>
            <p className="eyebrow">Contato</p>
          </Reveal>
          <LineTitle id="contato-title" className="display-1" lines={['Fale com', <em key="e">a Mentu's</em>]} />
          <Reveal delay={0.15}>
            <p className="contact__text">Atendemos pelo WhatsApp. Escolha o setor e mande sua mensagem.</p>
          </Reveal>

          <Stagger className="depts" gap={0.08}>
            {departments.map((d) => (
              <RevealItem key={d.id} className="dept">
                <a className="dept__link" href={whatsappLink(d.phone, d.message)} target="_blank" rel="noopener noreferrer">
                  <span className="dept__icon">
                    <WhatsAppIcon />
                  </span>
                  <span className="dept__body">
                    <span className="dept__label">{d.label}</span>
                    <span className="dept__text">{d.text}</span>
                  </span>
                  <span className="dept__phone">{d.display}</span>
                  <Arrow />
                </a>
              </RevealItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <a className="contact__address" href={site.address.maps} target="_blank" rel="noopener noreferrer">
              <PinIcon />
              <span>
                {site.address.street} – {site.address.district}, {site.address.city}, {site.address.zip}
                <span className="contact__map">Ver no mapa</span>
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal className="contact__card" delay={0.1}>
          <form className="order-form" onSubmit={onSubmit} noValidate>
            <h3 className="order-form__title">Peça um orçamento</h3>
            <p className="order-form__hint">Preencha e enviamos a mensagem pronta para o WhatsApp de orçamentos.</p>

            <div className={`field${errors.nome ? ' has-error' : ''}`}>
              <label htmlFor="nome">Seu nome</label>
              <input id="nome" name="nome" autoComplete="name" aria-invalid={!!errors.nome} aria-describedby={errors.nome ? 'nome-erro' : undefined} />
              {errors.nome && (
                <span className="field__error" id="nome-erro">
                  {errors.nome}
                </span>
              )}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="empresa">
                  Estabelecimento <span className="field__optional">(opcional)</span>
                </label>
                <input id="empresa" name="empresa" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="cidade">
                  Cidade <span className="field__optional">(opcional)</span>
                </label>
                <input id="cidade" name="cidade" autoComplete="address-level2" />
              </div>
            </div>

            <div className={`field${errors.produto ? ' has-error' : ''}`}>
              <label htmlFor="produto">Produto</label>
              <select id="produto" name="produto" defaultValue="" aria-invalid={!!errors.produto} aria-describedby={errors.produto ? 'produto-erro' : undefined}>
                <option value="" disabled>
                  Escolha uma opção
                </option>
                <optgroup label="Linhas">
                  <option>Linha Gourmet</option>
                  <option>Linha Fatia</option>
                  <option>Linha Lanche</option>
                </optgroup>
                <optgroup label="Produtos">
                  {products.map((p) => (
                    <option key={p.id}>{p.kind}</option>
                  ))}
                </optgroup>
                <option>Vários produtos</option>
              </select>
              {errors.produto && (
                <span className="field__error" id="produto-erro">
                  {errors.produto}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="mensagem">
                Detalhes <span className="field__optional">(opcional)</span>
              </label>
              <textarea id="mensagem" name="mensagem" rows={3} placeholder="Quantidades, frequência de entrega..." />
            </div>

            <button type="submit" className="btn btn--mustard btn--block">
              <WhatsAppIcon /> Enviar pelo WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
