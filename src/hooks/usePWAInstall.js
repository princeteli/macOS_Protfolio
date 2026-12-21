import { useCallback, useEffect, useState } from 'react'

const checkIsInstalled = () => {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true ||
    document.referrer.includes('android-app://')
  )
}

const checkIsIOS = () => {
  if (typeof navigator === 'undefined') return false
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

export default function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(
    () => (typeof window !== 'undefined' ? window.__deferredPWAInstallPrompt : null)
  )
  const [isInstalled, setIsInstalled] = useState(checkIsInstalled)
  const [showInstructions, setShowInstructions] = useState(false)
  const isIOS = checkIsIOS()

  useEffect(() => {
    const syncPrompt = () => {
      if (window.__deferredPWAInstallPrompt) {
        setDeferredPrompt(window.__deferredPWAInstallPrompt)
      }
    }

    const onBeforeInstallPrompt = (e) => {
      e.preventDefault()
      window.__deferredPWAInstallPrompt = e
      setDeferredPrompt(e)
    }

    const onAppInstalled = () => {
      window.__deferredPWAInstallPrompt = null
      setIsInstalled(true)
      setDeferredPrompt(null)
      setShowInstructions(false)
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)')
    const onDisplayModeChange = (e) => {
      if (e.matches) setIsInstalled(true)
    }

    syncPrompt()
    window.addEventListener('pwa-prompt-ready', syncPrompt)
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)
    mediaQuery.addEventListener('change', onDisplayModeChange)

    return () => {
      window.removeEventListener('pwa-prompt-ready', syncPrompt)
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
      mediaQuery.removeEventListener('change', onDisplayModeChange)
    }
  }, [])

  const triggerInstall = useCallback(async () => {
    const promptEvent = deferredPrompt || window.__deferredPWAInstallPrompt
    if (promptEvent) {
      promptEvent.prompt()
      const { outcome } = await promptEvent.userChoice
      if (outcome === 'accepted') {
        setIsInstalled(true)
      }
      window.__deferredPWAInstallPrompt = null
      setDeferredPrompt(null)
      return
    }
    setShowInstructions(true)
  }, [deferredPrompt])

  return {
    isInstalled,
    isIOS,
    canNativePrompt: Boolean(deferredPrompt),
    showInstructions,
    setShowInstructions,
    triggerInstall,
  }
}
