import { MotionConfig } from 'framer-motion'
import { Catalog } from './components/Catalog'
import { Footer } from './components/Footer'
import { Header } from './components/Header'

export default function ProdutosApp() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header current="produtos" />
      <main id="conteudo">
        <Catalog />
      </main>
      <Footer />
    </MotionConfig>
  )
}
