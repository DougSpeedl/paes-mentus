import { nav, orcamentoLink, orcamentos, site } from '../data/site'
import { FacebookIcon, InstagramIcon, PinIcon, WhatsAppIcon } from './Icons'
import { Logo, Slogan } from './Brand'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo className="footer__logo" />
            <Slogan className="slogan--small" />
            <p className="footer__about">
              Empresa familiar catarinense desde {site.founded}. Pães para hambúrguer, hot dog e pão de forma para a sua
              família e o seu negócio.
            </p>
          </div>

          <nav className="footer__col" aria-label="Rodapé">
            <p className="footer__label">Navegação</p>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <p className="footer__label">Contato</p>
            <ul>
              <li>
                <a className="footer__link footer__link--icon" href={orcamentoLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {orcamentos.display}
                </a>
              </li>
              <li>
                <a className="footer__link footer__link--icon" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> {site.instagram.handle}
                </a>
              </li>
              <li>
                <a className="footer__link footer__link--icon" href={site.facebook.url} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon /> Facebook
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__label">Endereço</p>
            <address className="footer__address">
              {site.address.street}
              <br />
              {site.address.district}
              <br />
              {site.address.city}, {site.address.zip}
            </address>
            <a className="footer__link footer__link--icon" href={site.address.maps} target="_blank" rel="noopener noreferrer">
              <PinIcon /> Ver no mapa
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <p>São José, Santa Catarina</p>
        </div>
      </div>
    </footer>
  )
}
