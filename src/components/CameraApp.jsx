import { useEffect, useRef, useState } from 'react'
import dayjs from 'dayjs'
import { Camera, RefreshCw } from 'lucide-react'

const FILTERS = [
  { id: 'normal', label: 'Normal', css: 'none' },
  { id: 'mono', label: 'Mono', css: 'grayscale(100%)' },
  { id: 'sepia', label: 'Sepia', css: 'sepia(100%)' },
  { id: 'cold', label: 'Cold', css: 'hue-rotate(180deg) saturate(1.15)' },
  { id: 'warm', label: 'Warm', css: 'sepia(35%) saturate(1.5)' },
  { id: 'xray', label: 'X-Ray', css: 'invert(100%)' },
]

export default function CameraApp() {
  const [filter, setFilter] = useState('normal')
  const [facingMode, setFacingMode] = useState('user')
  const [error, setError] = useState(null)
  const [flash, setFlash] = useState(false)
  const [lastShot, setLastShot] = useState(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    setError(null)

    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Camera is not supported in this browser.')
      return
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode }, audio: false })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Camera permission denied or unavailable.')
        }
      })

    return () => {
      cancelled = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
    }
  }, [facingMode])

  const activeCss = FILTERS.find((f) => f.id === filter)?.css || 'none'

  const capturePhoto = () => {
    setFlash(true)
    setTimeout(() => setFlash(false), 180)
    if (!videoRef.current || !streamRef.current) return
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth || 720
    canvas.height = video.videoHeight || 540
    const ctx = canvas.getContext('2d')
    ctx.filter = activeCss
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0)
      ctx.scale(-1, 1)
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/png')
    setLastShot(dataUrl)
    const link = document.createElement('a')
    link.download = `camera-${dayjs().format('HHmmss')}.png`
    link.href = dataUrl
    link.click()
  }

  return (
    <div className="w-full h-full min-h-105 bg-black rounded-2xl overflow-hidden flex flex-col justify-between text-white select-none">
      <div className="relative flex-1 bg-zinc-900 overflow-hidden">
        {error ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 text-xs gap-2 p-6 text-center">
            <Camera size={28} className="text-zinc-500" />
            <p>{error}</p>
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ filter: activeCss }}
            className={`w-full h-full object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
          />
        )}

        {flash && <div className="absolute inset-0 bg-white/85 pointer-events-none" />}

        <div className="absolute top-3 left-3.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide drop-shadow">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          LIVE
        </div>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 max-w-[92%] overflow-x-auto inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-md px-2 py-1 border border-white/10">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap transition cursor-pointer ${
                filter === f.id ? 'bg-white text-black' : 'text-zinc-200 hover:bg-white/15'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 py-4 bg-black">
        <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-white/15 flex items-center justify-center">
          {lastShot ? (
            <img src={lastShot} alt="Last capture" className="w-full h-full object-cover" />
          ) : (
            <Camera size={16} className="text-zinc-500" />
          )}
        </div>

        <button
          type="button"
          aria-label="Capture Photo"
          onClick={capturePhoto}
          className="w-14 h-14 rounded-full bg-white ring-2 ring-white/50 ring-offset-4 ring-offset-black active:scale-90 transition cursor-pointer"
        />

        <button
          type="button"
          aria-label="Flip Camera"
          onClick={() => setFacingMode((m) => (m === 'user' ? 'environment' : 'user'))}
          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer"
        >
          <RefreshCw size={17} />
        </button>
      </div>
    </div>
  )
}
