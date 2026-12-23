import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RoutesList from './components/routes/RoutesList.tsx'
import MovesProvider from './components/providers/MovesProvider.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MovesProvider>
      <RoutesList/>
    </MovesProvider>
  </StrictMode>,
)
