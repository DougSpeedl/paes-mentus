import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ProdutosApp from './ProdutosApp'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProdutosApp />
  </StrictMode>,
)
