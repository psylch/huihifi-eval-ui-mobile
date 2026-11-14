import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BridgeProvider } from './bridge'
import { LOCALE, t } from './i18n'

document.documentElement.lang = LOCALE
document.title = t.pageTitle

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BridgeProvider>
      <App />
    </BridgeProvider>
  </StrictMode>,
)
