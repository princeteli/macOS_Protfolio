import { useEffect, useState } from 'react'

const getDeviceType = () => {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  if (w < 640) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

export default function useDeviceType() {
  const [device, setDevice] = useState(getDeviceType)

  useEffect(() => {
    const handleResize = () => {
      const next = getDeviceType()
      setDevice((prev) => (prev !== next ? next : prev))
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return device
}
