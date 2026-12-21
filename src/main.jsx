import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.jsx'

// Capture beforeinstallprompt early before lazy-loaded layouts mount
window.__deferredPWAInstallPrompt = null
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  window.__deferredPWAInstallPrompt = e
  window.dispatchEvent(new Event('pwa-prompt-ready'))
})
window.addEventListener('appinstalled', () => {
  window.__deferredPWAInstallPrompt = null
})

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    updateSW(true)
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
