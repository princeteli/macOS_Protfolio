import { useEffect, useState } from 'react'

export default function BootLoader() {
  const [progress, setProgress] = useState(15)
  const [fading, setFading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(55), 180)
    const t2 = setTimeout(() => setProgress(85), 450)

    const finishBoot = () => {
      setProgress(100)
      setTimeout(() => setFading(true), 220)
      setTimeout(() => setDone(true), 680)
    }

    let t3 = null
    if (document.readyState === 'complete') {
      t3 = setTimeout(finishBoot, 700)
    } else {
      const onLoad = () => {
        t3 = setTimeout(finishBoot, 400)
      }
      window.addEventListener('load', onLoad, { once: true })
      // Fallback in case load takes too long
      const maxTimer = setTimeout(finishBoot, 1800)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
        clearTimeout(maxTimer)
        if (t3) clearTimeout(t3)
        window.removeEventListener('load', onLoad)
      }
    }

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      if (t3) clearTimeout(t3)
    }
  }, [])

  if (done) return null

  return (
    <div
      className={`fixed inset-0 z-[100001] bg-[#0a0c10] flex flex-col items-center justify-center gap-6 select-none transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading Prince Portfolio"
    >
      {/* Apple Logo */}
      <img
        src="/images/logo.svg"
        alt="Prince Portfolio"
        className="w-14 h-14 invert opacity-95 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
      />

      {/* macOS Boot Progress Bar */}
      <div className="w-44 h-1.5 rounded-full bg-white/15 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-white/80 via-white to-sky-200 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-[11px] font-medium tracking-widest uppercase text-white/45">
        Starting PrinceOS...
      </p>
    </div>
  )
}
