import { MotionConfig } from 'framer-motion'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { History } from './components/History'
import { Impact } from './components/Impact'
import { Lines } from './components/Lines'
import { Values } from './components/Values'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Lines />
        <History />
        <Impact />
        <Values />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
