import { useEffect, useRef, useState } from 'react'
import dayjs from 'dayjs'
import {
  Camera,
  Cloud,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Star,
  Trash2,
  X,
} from 'lucide-react'
import useMusicStore from '#store/music'
import useWindowStore from '#store/window'

const TRACKS = [
  { title: 'In Tune (J. Glaze)', duration: '0:12', cover: '/images/icons/music.png' },
  { title: 'Midnight Lo-Fi', duration: '2:45', cover: '/images/photos.png' },
  { title: 'Ventura Dreams', duration: '3:18', cover: '/images/icons/appstore.png' },
]

const CAMERA_FILTERS = [
  { id: 'normal', label: 'Normal', css: 'none' },
  { id: 'mono', label: 'Mono', css: 'grayscale(100%)' },
  { id: 'sepia', label: 'Sepia', css: 'sepia(100%)' },
  { id: 'cold', label: 'Cold', css: 'hue-rotate(180deg) saturate(1.15)' },
  { id: 'warm', label: 'Warm', css: 'sepia(35%) saturate(1.5)' },
  { id: 'xray', label: 'X-Ray', css: 'invert(100%)' },
]

const SIRI_QUICK_PROMPTS = [
  'Open Finder',
  "What's the time?",
  'Open Settings',
]

const DynamicIsland = ({ variant = 'desktop', onOpenApp }) => {
  const [mode, setMode] = useState('collapsed') // 'collapsed' | 'panel' | 'camera' | 'siri'
  const [panelTab, setPanelTab] = useState('nook') // 'nook' | 'tray'
  const [trackIdx, setTrackIdx] = useState(0)
  const [trayFiles, setTrayFiles] = useState([])
  const [isDraggingOver, setIsDraggingOver] = useState(false)
  const [showSettingsTip, setShowSettingsTip] = useState(false)

  // Camera state
  const [camFilter, setCamFilter] = useState('normal')
  const [camFullscreen, setCamFullscreen] = useState(false)
  const [camError, setCamError] = useState(null)
  const [flash, setFlash] = useState(false)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const fileInputRef = useRef(null)

  // Siri dummy state
  const [siriQuery, setSiriQuery] = useState('')
  const [siriResponse, setSiriResponse] = useState('Hello, how can I assist you today?')
  const [siriStatus, setSiriStatus] = useState('SPEAKING...')

  const { isPlaying, setIsPlaying } = useMusicStore()
  const { openWindow } = useWindowStore()
  const containerRef = useRef(null)

  // Close when clicking outside
  useEffect(() => {
    if (mode === 'collapsed') return
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setMode('collapsed')
        setCamFullscreen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [mode])

  // Manage webcam stream for Camera mode
  useEffect(() => {
    if (mode !== 'camera') {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
      setCamError(null)
      return
    }

    let cancelled = false
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError('Camera not supported in this browser.')
      return
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user' }, audio: false })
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
          setCamError('Camera permission denied or unavailable.')
        }
      })

    return () => {
      cancelled = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
    }
  }, [mode])

  // Build 7-day strip centered on today
  const today = dayjs()
  const weekDays = Array.from({ length: 7 }, (_, i) => today.add(i - 3, 'day'))

  // Check if user has calendar events today in localStorage
  let todayEventCount = 0
  try {
    const raw = localStorage.getItem('macos_calendar_events_v1')
    if (raw) {
      const parsed = JSON.parse(raw)
      const key = today.format('YYYY-MM-DD')
      if (Array.isArray(parsed?.[key])) todayEventCount = parsed[key].length
    }
  } catch {
    // ignore
  }

  const handleTrayFiles = (fileList) => {
    const next = Array.from(fileList).map((f) => ({
      id: `${f.name}-${f.size}-${Date.now()}-${Math.random()}`,
      name: f.name,
      size: f.size < 1024 ? `${f.size} B` : `${(f.size / 1024).toFixed(1)} KB`,
    }))
    setTrayFiles((prev) => [...prev, ...next])
  }

  const handleCameraCapture = () => {
    setFlash(true)
    setTimeout(() => setFlash(false), 180)
    if (!videoRef.current || !streamRef.current) return
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    const ctx = canvas.getContext('2d')
    const filterCss = CAMERA_FILTERS.find((f) => f.id === camFilter)?.css || 'none'
    ctx.filter = filterCss
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const link = document.createElement('a')
    link.download = `notch-capture-${dayjs().format('HHmmss')}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const handleSiriSubmit = (text) => {
    const q = (text ?? siriQuery).trim()
    if (!q) return
    setSiriQuery('')
    setSiriStatus('THINKING...')

    setTimeout(() => {
      const lower = q.toLowerCase()
      if (lower.includes('finder')) {
        if (onOpenApp) onOpenApp('finder')
        else openWindow('finder')
        setSiriResponse('Opening Finder for you.')
        if (onOpenApp) setMode('collapsed')
      } else if (lower.includes('settings')) {
        if (onOpenApp) onOpenApp('settings')
        else openWindow('settings')
        setSiriResponse('Opening System Settings.')
        if (onOpenApp) setMode('collapsed')
      } else if (lower.includes('time')) {
        setSiriResponse(`It is currently ${dayjs().format('h:mm A, dddd MMM D')}.`)
      } else if (lower.includes('music')) {
        setIsPlaying(true)
        setSiriResponse('Playing your music now.')
      } else {
        setSiriResponse(`"${q}" — Dummy Siri mode active. Connect an AI API later to answer live!`)
      }
      setSiriStatus('SPEAKING...')
    }, 350)
  }

  const activeFilterCss = CAMERA_FILTERS.find((f) => f.id === camFilter)?.css || 'none'
  const currentTrack = TRACKS[trackIdx]

  const isIPhone = variant === 'iphone'

  return (
    <div
      ref={containerRef}
      className={`fixed left-1/2 -translate-x-1/2 z-1300 flex flex-col items-center ${
        isIPhone ? 'top-2.5' : 'top-0'
      }`}
    >
      {/* Collapsed Notch Pill */}
      {mode === 'collapsed' && (
        <div
          onClick={() => setMode('panel')}
          title='Open Dynamic Island'
          className={`group relative bg-[#09090b] shadow-[0_6px_20px_rgba(0,0,0,0.45)] flex items-center justify-center cursor-pointer transition-all duration-300 ${
            isIPhone
              ? 'w-28 hover:w-32 h-7 rounded-full border border-white/15'
              : 'w-36 hover:w-42 h-7 rounded-b-2xl border-x border-b border-white/15'
          }`}
        >
          {/* Center Siri Circle */}
          <button
            type='button'
            aria-label='Activate Siri'
            title='Activate Siri'
            onClick={(e) => {
              e.stopPropagation()
              setSiriResponse('Hello, how can I assist you today?')
              setSiriStatus('SPEAKING...')
              setMode('siri')
            }}
            className='w-3.5 h-3.5 rounded-full bg-zinc-800 ring-1 ring-white/20 hover:ring-cyan-400 hover:scale-115 hover:bg-linear-to-tr hover:from-cyan-400 hover:via-violet-500 hover:to-pink-500 transition-all duration-200 cursor-pointer flex items-center justify-center'
          >
            <span className='w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-white/60 transition-colors' />
          </button>

          {/* Playing indicator dot */}
          {isPlaying && (
            <span className='absolute right-3 flex items-end gap-0.5 h-2.5'>
              <span className='w-0.5 h-1.5 bg-emerald-400 rounded-full animate-pulse' />
              <span className='w-0.5 h-2.5 bg-emerald-400 rounded-full animate-pulse' />
              <span className='w-0.5 h-1 bg-emerald-400 rounded-full animate-pulse' />
            </span>
          )}
        </div>
      )}

      {/* Expanded Nook / Tray Panel */}
      {mode === 'panel' && (
        <div className='mt-2 w-[min(94vw,600px)] rounded-3xl bg-[#0d0e13]/95 border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl p-4 text-white transition-all duration-200'>
          {/* Top Bar */}
          <div className='flex items-center justify-between mb-3.5'>
            <div className='inline-flex items-center gap-1 rounded-full bg-white/6 border border-white/10 p-0.5'>
              <button
                type='button'
                onClick={() => setPanelTab('nook')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                  panelTab === 'nook'
                    ? 'bg-white/15 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Star size={12} className={panelTab === 'nook' ? 'fill-white' : ''} />
                Nook
              </button>
              <button
                type='button'
                onClick={() => setPanelTab('tray')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                  panelTab === 'tray'
                    ? 'bg-white/15 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Cloud size={12} />
                Tray
              </button>
            </div>

            <div className='flex items-center gap-1.5'>
              <button
                type='button'
                title='Notch Settings'
                onClick={() => setShowSettingsTip((v) => !v)}
                className='w-7 h-7 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/15 transition cursor-pointer'
              >
                <Settings size={13} />
              </button>
              <button
                type='button'
                title='Collapse'
                onClick={() => setMode('collapsed')}
                className='w-7 h-7 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/15 transition cursor-pointer'
              >
                <X size={13} />
              </button>
            </div>
          </div>

          {showSettingsTip && (
            <div className='mb-3 rounded-xl bg-white/6 border border-white/10 px-3 py-2 text-[11px] text-zinc-300 flex items-center justify-between'>
              <span>Tip: Click the center circle in the collapsed notch to launch Siri.</span>
              <button
                type='button'
                onClick={() => setMode('siri')}
                className='ml-2 px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 cursor-pointer shrink-0'
              >
                Open Siri
              </button>
            </div>
          )}

          {/* Nook Content */}
          {panelTab === 'nook' && (
            <div className='grid grid-cols-1 sm:grid-cols-[1.2fr_1.45fr_0.75fr] gap-3 items-center'>
              {/* Music Player */}
              <div className='flex items-center gap-2.5 sm:border-r sm:border-white/10 sm:pr-3'>
                <img
                  src={currentTrack.cover}
                  alt={currentTrack.title}
                  className='w-12 h-12 rounded-xl object-cover shrink-0 shadow-md'
                />
                <div className='min-w-0 flex-1'>
                  <p className='text-xs font-semibold truncate text-white'>
                    {currentTrack.title}
                  </p>
                  <p className='text-[10px] text-zinc-400 mt-0.5'>{currentTrack.duration}</p>
                  <div className='flex items-center gap-1.5 mt-1.5'>
                    <button
                      type='button'
                      aria-label='Previous track'
                      onClick={() =>
                        setTrackIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length)
                      }
                      className='w-6 h-6 rounded-full bg-white/8 hover:bg-white/18 flex items-center justify-center transition cursor-pointer'
                    >
                      <SkipBack size={11} />
                    </button>
                    <button
                      type='button'
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      onClick={() => setIsPlaying(!isPlaying)}
                      className='w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer'
                    >
                      {isPlaying ? <Pause size={11} /> : <Play size={11} className='ml-0.5' />}
                    </button>
                    <button
                      type='button'
                      aria-label='Next track'
                      onClick={() => setTrackIdx((i) => (i + 1) % TRACKS.length)}
                      className='w-6 h-6 rounded-full bg-white/8 hover:bg-white/18 flex items-center justify-center transition cursor-pointer'
                    >
                      <SkipForward size={11} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mini Week Calendar */}
              <div className='flex flex-col items-center sm:border-r sm:border-white/10 sm:pr-3'>
                <p className='text-[10px] font-semibold tracking-wider text-zinc-400 uppercase mb-1.5'>
                  {today.format('MMMM')}
                </p>
                <div className='grid grid-cols-7 gap-1 text-center w-full'>
                  {weekDays.map((d) => {
                    const isToday = d.isSame(today, 'day')
                    return (
                      <div key={d.format('YYYY-MM-DD')} className='flex flex-col items-center gap-1'>
                        <span
                          className={`text-[9px] font-semibold ${
                            isToday ? 'text-sky-400' : 'text-zinc-500'
                          }`}
                        >
                          {d.format('dd')[0]}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ${
                            isToday
                              ? 'bg-sky-500 text-white shadow-[0_0_12px_rgba(14,165,233,0.75)]'
                              : 'text-zinc-200'
                          }`}
                        >
                          {d.format('D')}
                        </span>
                      </div>
                    )
                  })}
                </div>
                <div className='mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-[10px] font-medium text-emerald-300 whitespace-nowrap'>
                  <span className='w-1.5 h-1.5 rounded-full bg-emerald-400' />
                  {todayEventCount > 0
                    ? `${todayEventCount} EVENT${todayEventCount > 1 ? 'S' : ''} TODAY`
                    : 'SCHEDULE CLEAR'}
                </div>
              </div>

              {/* Camera Trigger */}
              <div className='flex flex-col items-center justify-center gap-1.5'>
                <button
                  type='button'
                  onClick={() => setMode('camera')}
                  className='w-11 h-11 rounded-full bg-zinc-900 border-2 border-white/15 ring-4 ring-white/5 flex items-center justify-center text-sky-300 hover:border-sky-400/70 hover:scale-105 transition cursor-pointer'
                >
                  <Camera size={18} />
                </button>
                <span className='text-[9px] font-semibold tracking-wider text-zinc-400'>
                  CAMERA
                </span>
              </div>
            </div>
          )}

          {/* Tray Content */}
          {panelTab === 'tray' && (
            <div>
              <input
                ref={fileInputRef}
                type='file'
                multiple
                className='hidden'
                onChange={(e) => {
                  if (e.target.files?.length) handleTrayFiles(e.target.files)
                }}
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDraggingOver(true)
                }}
                onDragLeave={() => setIsDraggingOver(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setIsDraggingOver(false)
                  if (e.dataTransfer.files?.length) handleTrayFiles(e.dataTransfer.files)
                }}
                className={`rounded-2xl border border-dashed p-5 text-center cursor-pointer transition ${
                  isDraggingOver
                    ? 'border-sky-400 bg-sky-500/10'
                    : 'border-white/15 hover:border-white/30 bg-white/3'
                }`}
              >
                <Cloud size={20} className='mx-auto text-zinc-400 mb-1.5' />
                <p className='text-xs font-medium text-zinc-300'>
                  Drop files to store temporarily
                </p>
                <p className='text-[10px] text-zinc-500 mt-0.5'>or click to browse</p>
              </div>

              {trayFiles.length > 0 && (
                <div className='mt-2.5 flex flex-wrap gap-1.5 max-h-24 overflow-y-auto'>
                  {trayFiles.map((f) => (
                    <div
                      key={f.id}
                      className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/8 border border-white/10 text-[11px] text-zinc-200'
                    >
                      <span className='truncate max-w-36'>{f.name}</span>
                      <span className='text-zinc-500 text-[10px]'>{f.size}</span>
                      <button
                        type='button'
                        onClick={() =>
                          setTrayFiles((prev) => prev.filter((item) => item.id !== f.id))
                        }
                        className='text-zinc-400 hover:text-rose-400 cursor-pointer'
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Camera Mode */}
      {mode === 'camera' && (
        <div
          className={
            camFullscreen
              ? 'fixed inset-0 z-2000 bg-black flex flex-col justify-between'
              : 'mt-1.5 w-[min(92vw,540px)] rounded-3xl bg-[#09090b] border border-white/15 shadow-2xl overflow-hidden text-white'
          }
        >
          <div className={`relative ${camFullscreen ? 'flex-1' : 'h-40'} bg-zinc-900 overflow-hidden`}>
            {camError ? (
              <div className='w-full h-full flex flex-col items-center justify-center text-zinc-400 text-xs gap-1 p-4 text-center'>
                <Camera size={22} className='text-zinc-500' />
                <p>{camError}</p>
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ filter: activeFilterCss }}
                className='w-full h-full object-cover scale-x-[-1]'
              />
            )}

            {flash && <div className='absolute inset-0 bg-white/80 pointer-events-none' />}

            {/* LIVE badge */}
            <div className='absolute top-3 left-3.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white drop-shadow'>
              <span className='w-2 h-2 rounded-full bg-red-500 animate-pulse' />
              LIVE
            </div>

            {/* Filter selector */}
            <div className='absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-md px-1.5 py-1 border border-white/10'>
              {CAMERA_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type='button'
                  onClick={() => setCamFilter(f.id)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer ${
                    camFilter === f.id
                      ? 'bg-white text-black'
                      : 'text-zinc-200 hover:bg-white/15'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className='flex items-center justify-between px-5 py-3 bg-black/95'>
            <button
              type='button'
              onClick={() => {
                setCamFullscreen(false)
                setMode('panel')
              }}
              className='flex items-center gap-1.5 text-xs text-zinc-300 hover:text-white cursor-pointer'
            >
              <X size={13} /> Close
            </button>

            <button
              type='button'
              aria-label='Capture photo'
              onClick={handleCameraCapture}
              className='w-9 h-9 rounded-full bg-white ring-2 ring-white/40 ring-offset-2 ring-offset-black hover:scale-105 active:scale-95 transition cursor-pointer'
            />

            <button
              type='button'
              onClick={() => setCamFullscreen((v) => !v)}
              className='flex items-center gap-1.5 text-xs text-zinc-300 hover:text-white cursor-pointer'
            >
              {camFullscreen ? (
                <>
                  <Minimize2 size={13} /> Exit Fullscreen
                </>
              ) : (
                <>
                  <Maximize2 size={13} /> Capture
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Siri Dummy Mode */}
      {mode === 'siri' && (
        <div className='mt-2 w-[min(94vw,560px)] rounded-3xl bg-[#0d0e14]/95 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl p-4 text-white'>
          <div className='flex items-center gap-4'>
            {/* Glowing Siri Orb */}
            <div className='relative w-16 h-16 shrink-0 flex items-center justify-center'>
              <div className='absolute inset-0 rounded-full bg-linear-to-tr from-cyan-400 via-violet-500 to-pink-500 blur-md opacity-75 animate-pulse' />
              <div className='relative w-14 h-14 rounded-full bg-linear-to-tr from-cyan-400 via-blue-500 to-fuchsia-500 p-0.5 shadow-inner'>
                <div className='w-full h-full rounded-full bg-[#0d1020]/70 backdrop-blur-sm flex items-center justify-center overflow-hidden'>
                  <div className='w-10 h-10 rounded-full bg-linear-to-br from-cyan-300/80 via-violet-400/70 to-pink-400/80 blur-[2px] animate-spin' />
                </div>
              </div>
            </div>

            {/* Siri Message & Dummy Input */}
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-semibold text-white leading-snug'>
                {siriResponse}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSiriSubmit()
                }}
                className='mt-2.5 flex items-center gap-1.5'
              >
                <input
                  type='text'
                  value={siriQuery}
                  onChange={(e) => setSiriQuery(e.target.value)}
                  placeholder='Ask Siri anything... (Dummy mode)'
                  className='flex-1 rounded-full bg-white/8 border border-white/12 px-3 py-1 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60'
                />
              </form>

              <div className='mt-2 flex flex-wrap gap-1.5'>
                {SIRI_QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type='button'
                    onClick={() => handleSiriSubmit(prompt)}
                    className='px-2.5 py-0.5 rounded-full bg-white/6 hover:bg-white/15 border border-white/10 text-[10px] text-zinc-300 transition cursor-pointer'
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Siri Footer */}
          <div className='mt-3 pt-2 border-t border-white/8 flex items-center justify-between'>
            <div className='flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-zinc-400'>
              <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
              {siriStatus}
            </div>
            <button
              type='button'
              onClick={() => setMode('collapsed')}
              className='px-3 py-1 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 text-[11px] font-semibold tracking-wide text-zinc-200 transition cursor-pointer'
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DynamicIsland
