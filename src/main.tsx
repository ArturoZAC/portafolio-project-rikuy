import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppRikuy } from './app/AppRikuy.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRikuy />
  </StrictMode>,
)
