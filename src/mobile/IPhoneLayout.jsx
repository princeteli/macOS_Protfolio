import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import dayjs from 'dayjs'
import { Wifi, Signal, ChevronLeft, X, Check, Search, Sun } from 'lucide-react'
import InstallAppButton from '#components/InstallAppButton'
import AppleLoadingScreen from '#components/AppleLoadingScreen'

import DockCustomIcon from '#components/DockAppIcons'
import DynamicIsland from '#components/DynamicIsland'
import useWindowStore from '#store/window'
import useThemeStore from '#store/theme'

const MobileAppContent = lazy(() => import('#components/MobileAppContent'))
const MobileExtraApps = lazy(() => import('./MobileExtraApps'))
const CalculatorApp = lazy(() => import('../windows/Calculator'))

const EXTRA_APP_IDS = new Set([
  'camera',
  'safari',
  'notes',
  'phone',
  'messages',
  'music',
  'calendar',
  'weather',
  'postman',
  'dictionary',
  'maps',
  'telegram',
  'vscode',
  'appstore',
  'tv',
  'settings',
  'calculator',
])

const IPHONE_APPS = [
  { id: 'finder',     name: 'Projects',   icon: '/images/finder.png' },
  { id: 'camera',     name: 'Camera',     CustomIcon: () => <DockCustomIcon id="camera" /> },
  { id: 'safari',     name: 'Articles',   icon: '/images/safari.png' },
  { id: 'terminal',   name: 'Skills',     icon: '/images/terminal.png' },
  { id: 'about',      name: 'About Me',   CustomIcon: () => <DockCustomIcon id="about" /> },
  { id: 'resume',     name: 'Resume',     icon: '/images/pdf.png' },
  { id: 'photos',     name: 'Gallery',    icon: '/images/photos.png' },
  { id: 'contact',    name: 'Contact',    icon: '/images/contact.png' },
  { id: 'trash',      name: 'Archive',    icon: '/images/trash.png' },
  { id: 'settings',   name: 'Settings',   CustomIcon: () => <DockCustomIcon id="settings" /> },
  { id: 'calculator', name: 'Calculator', CustomIcon: () => <DockCustomIcon id="calculator" /> },
  { id: 'notes',      name: 'Notes',      CustomIcon: () => <DockCustomIcon id="notes" /> },
  { id: 'phone',      name: 'FaceCall',   CustomIcon: () => <DockCustomIcon id="phone" /> },
  { id: 'messages',   name: 'Messages',   CustomIcon: () => <DockCustomIcon id="messages" /> },
  { id: 'tv',         name: 'Apple TV',   CustomIcon: () => <DockCustomIcon id="tv" /> },
  { id: 'appstore',   name: 'App Store',  CustomIcon: () => <DockCustomIcon id="appstore" /> },
  { id: 'calendar',   name: 'Calendar',   CustomIcon: () => <DockCustomIcon id="calendar" /> },
  { id: 'weather',    name: 'Weather',    CustomIcon: () => <DockCustomIcon id="weather" /> },
  { id: 'vscode',     name: 'VS Code',    CustomIcon: () => <DockCustomIcon id="vscode" /> },
  { id: 'postman',    name: 'Postman',    CustomIcon: () => <DockCustomIcon id="postman" /> },
  { id: 'maps',       name: 'Maps',       CustomIcon: () => <DockCustomIcon id="maps" /> },
  { id: 'dictionary', name: 'Font Book',  CustomIcon: () => <DockCustomIcon id="dictionary" /> },
  { id: 'telegram',   name: 'Telegram',   CustomIcon: () => <DockCustomIcon id="telegram" /> },
  { id: 'music',      name: 'Music',      CustomIcon: () => <DockCustomIcon id="music" /> },
]

const DOCK_APPS = [
  { id: 'phone',    name: 'Phone',    CustomIcon: () => <DockCustomIcon id="phone" /> },
  { id: 'safari',   name: 'Safari',   icon: '/images/safari.png' },
  { id: 'messages', name: 'Messages', CustomIcon: () => <DockCustomIcon id="messages" /> },
  { id: 'music',    name: 'Music',    CustomIcon: () => <DockCustomIcon id="music" /> },
]

const STORAGE_KEY = 'ios_app_order_v1'

const getInitialOrder = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (Array.isArray(saved)) {
      const allIds = IPHONE_APPS.map((a) => a.id)
      const valid = saved.filter((id) => allIds.includes(id))
      const missing = allIds.filter((id) => !valid.includes(id))
      // Ensure newly added 'camera' appears on Screen 1 if not yet in saved order
      if (missing.includes('camera')) {
        const restMissing = missing.filter((id) => id !== 'camera')
        const next = [...valid]
        next.splice(1, 0, 'camera')
        return [...next, ...restMissing]
      }
      return [...valid, ...missing]
    }
  } catch {
    // ignore
  }
  return IPHONE_APPS.map((a) => a.id)
}

export default function IPhoneLayout() {
  const [activeApp, setActiveApp] = useState(null)
  const [time, setTime] = useState(() => dayjs().format('h:mm'))
  const [page, setPage] = useState(0)
  const [swipeOffset, setSwipeOffset] = useState(0)
  const [isSwiping, setIsSwiping] = useState(false)
  const [appOrder, setAppOrder] = useState(getInitialOrder)
  const [editMode, setEditMode] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [draggedId, setDraggedId] = useState(null)
  const [hoverTargetId, setHoverTargetId] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [widgetWeather, setWidgetWeather] = useState({ temp: 24, high: 28, low: 19, label: 'Partly Cloudy', city: 'Your Location' })

  const holdTimerRef = useRef(null)
  const justEnteredEditRef = useRef(false)
  const swipeStartRef = useRef(null)
  const swipeDeltaRef = useRef(0)

  useEffect(() => {
    const id = setInterval(() => setTime(dayjs().format('h:mm')), 15000)
    return () => clearInterval(id)
  }, [])

  // Fetch live weather for iOS Weather widget
  useEffect(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
          )
          const data = await res.json()
          const cur = Math.round(data?.current?.temperature_2m ?? 24)
          const hi = Math.round(data?.daily?.temperature_2m_max?.[0] ?? cur + 3)
          const lo = Math.round(data?.daily?.temperature_2m_min?.[0] ?? cur - 4)
          setWidgetWeather({
            temp: cur,
            high: hi,
            low: lo,
            label: cur >= 28 ? 'Sunny' : cur >= 18 ? 'Partly Cloudy' : 'Cool & Clear',
            city: 'Current Location',
          })
        } catch {
          // keep fallback
        }
      },
      () => {},
      { timeout: 6000 }
    )
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appOrder))
    } catch {
      // ignore
    }
  }, [appOrder])

  const orderedApps = appOrder
    .map((id) => IPHONE_APPS.find((a) => a.id === id))
    .filter(Boolean)

  // Split into 3 screens: Screen 1 = 8 apps (2 rows below widgets), Screen 2 = 12 apps, Screen 3 = remaining
  const pages = [
    orderedApps.slice(0, 8),
    orderedApps.slice(8, 20),
    orderedApps.slice(20),
  ]

  const swapApps = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return
    setAppOrder((prev) => {
      const next = [...prev]
      const i = next.indexOf(fromId)
      const j = next.indexOf(toId)
      if (i === -1 || j === -1) return prev
      ;[next[i], next[j]] = [next[j], next[i]]
      return next
    })
  }

  const startHold = (appId) => {
    clearTimeout(holdTimerRef.current)
    justEnteredEditRef.current = false
    holdTimerRef.current = setTimeout(() => {
      justEnteredEditRef.current = true
      setEditMode(true)
      setDraggedId(appId)
      if (navigator.vibrate) {
        try { navigator.vibrate(25) } catch { /* ignore */ }
      }
    }, 380)
  }

  const cancelHold = () => {
    clearTimeout(holdTimerRef.current)
  }

  const beginSwipe = (x, y) => {
    swipeStartRef.current = { x, y }
    swipeDeltaRef.current = 0
    setIsSwiping(true)
  }

  const moveSwipe = (x, y) => {
    if (!swipeStartRef.current) return
    const dx = x - swipeStartRef.current.x
    const dy = y - swipeStartRef.current.y
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      cancelHold()
    }
    if (editMode && draggedId) {
      const el = document.elementFromPoint(x, y)?.closest?.('[data-app-id]')
      const targetId = el?.getAttribute('data-app-id') || null
      setHoverTargetId(targetId && targetId !== draggedId ? targetId : null)
      return
    }
    swipeDeltaRef.current = dx
    setSwipeOffset(dx)
  }

  const endSwipe = () => {
    cancelHold()
    if (editMode && draggedId) {
      if (hoverTargetId && hoverTargetId !== draggedId) {
        swapApps(draggedId, hoverTargetId)
      }
      setDraggedId(null)
      setHoverTargetId(null)
      swipeStartRef.current = null
      swipeDeltaRef.current = 0
      setIsSwiping(false)
      setSwipeOffset(0)
      return
    }
    if (!swipeStartRef.current) return
    const dx = swipeDeltaRef.current
    if (dx < -35 && page < pages.length - 1) {
      setPage((p) => p + 1)
    } else if (dx > 35 && page > 0) {
      setPage((p) => p - 1)
    }
    swipeStartRef.current = null
    swipeDeltaRef.current = 0
    setIsSwiping(false)
    setSwipeOffset(0)
  }

  const handleIconClick = (appId) => {
    if (justEnteredEditRef.current) {
      justEnteredEditRef.current = false
      return
    }
    if (editMode) {
      if (!selectedId) {
        setSelectedId(appId)
      } else if (selectedId === appId) {
        setSelectedId(null)
      } else {
        swapApps(selectedId, appId)
        setSelectedId(null)
      }
      return
    }
    setActiveApp(appId)
  }

  const currentMeta = IPHONE_APPS.find((a) => a.id === activeApp)
  const isDark = useThemeStore((s) => s.theme) === 'dark'

  const renderAppIcon = (app) => {
    const CustomIcon = app.CustomIcon
    const isSelected = editMode && (selectedId === app.id || draggedId === app.id)
    const isDropTarget = editMode && hoverTargetId === app.id
    return (
      <button
        key={app.id}
        type="button"
        data-app-id={app.id}
        style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
        onTouchStart={() => {
          if (editMode) {
            setDraggedId(app.id)
          } else {
            startHold(app.id)
          }
        }}
        onTouchEnd={() => cancelHold()}
        onMouseDown={() => {
          if (!editMode) startHold(app.id)
        }}
        onMouseUp={() => cancelHold()}
        onMouseLeave={() => cancelHold()}
        onContextMenu={(e) => {
          e.preventDefault()
          setEditMode(true)
        }}
        onClick={() => handleIconClick(app.id)}
        className={`flex flex-col items-center gap-1.5 transition ${
          editMode
            ? `animate-[pulse_0.9s_ease-in-out_infinite] ${isSelected ? 'scale-110' : ''} ${isDropTarget ? 'scale-95 opacity-80' : ''}`
            : 'active:scale-90'
        }`}
      >
        <div
          className={`relative rounded-[18px] ${
            isSelected
              ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-transparent'
              : isDropTarget
              ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-transparent'
              : ''
          }`}
        >
          {CustomIcon ? (
            <div className="w-15 h-15 rounded-2xl overflow-hidden shadow-lg pointer-events-none">
              <CustomIcon />
            </div>
          ) : (
            <div className="w-15 h-15 rounded-[18px] bg-white/20 backdrop-blur-xl border border-white/25 p-2 shadow-lg flex items-center justify-center pointer-events-none">
              <img
                src={app.icon}
                alt={app.name}
                className="w-11 h-11 object-contain"
                draggable={false}
              />
            </div>
          )}
        </div>
        <span className="text-[11px] font-medium text-white drop-shadow text-center leading-tight pointer-events-none">
          {app.name}
        </span>
      </button>
    )
  }

  return (
    <div className="relative z-10 flex flex-col justify-between h-dvh w-dvw overflow-hidden text-white select-none">
      {/* ── iOS Status Bar + Dynamic Island ── */}
      <header className="flex items-center justify-between px-6 pt-3 pb-10 text-xs font-semibold tracking-tight">
        <span className="w-12">{time}</span>

        <div className="w-28 h-7 shrink-0" aria-hidden="true" />
        <DynamicIsland variant="iphone" onOpenApp={(id) => setActiveApp(id)} />

        {editMode ? (
          <button
            type="button"
            onClick={() => {
              setEditMode(false)
              setSelectedId(null)
              setDraggedId(null)
              setHoverTargetId(null)
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/25 backdrop-blur-md text-[11px] font-semibold text-white"
          >
            <Check size={12} /> Done
          </button>
        ) : (
          <div className="flex items-center gap-1.5 justify-end">
            <Signal size={13} />
            <Wifi size={13} />
            <span className="px-1.5 py-0.5 rounded-md bg-white/90 text-black text-[10px] font-bold leading-none">
              76
            </span>
          </div>
        )}
      </header>

      {editMode && (
        <div className="mx-5 mt-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1 text-center text-[11px] text-white/90">
          {selectedId
            ? 'Tap another icon (even on another screen) to swap'
            : 'Edit Mode: Drag onto another icon or tap two icons to swap'}
        </div>
      )}

      {/* ── iOS 3-Screen Swipeable Home Screen ── */}
      <div
        className="flex-1 overflow-hidden relative"
        style={{ touchAction: 'pan-y' }}
        onTouchStart={(e) => beginSwipe(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchMove={(e) => moveSwipe(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={endSwipe}
        onTouchCancel={endSwipe}
        onMouseDown={(e) => beginSwipe(e.clientX, e.clientY)}
        onMouseMove={(e) => {
          if (swipeStartRef.current) moveSwipe(e.clientX, e.clientY)
        }}
        onMouseUp={endSwipe}
        onMouseLeave={() => {
          if (swipeStartRef.current) endSwipe()
        }}
      >
        <div
          className={`flex h-full ${isSwiping ? '' : 'transition-transform duration-300 ease-out'}`}
          style={{ transform: `translateX(calc(-${page * 100}% + ${swipeOffset}px))` }}
        >
          {/* Screen 1 */}
          <div className="w-full shrink-0 h-full px-5 pt-1 pb-1 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-2">
              {/* iOS Profile Widget */}
              <button
                type="button"
                onClick={() => !editMode && setActiveApp('about')}
                className="w-full text-left rounded-3xl bg-linear-to-br from-white/20 via-white/12 to-indigo-500/20 backdrop-blur-2xl border border-white/25 p-2.5 shadow-xl active:scale-[0.98] transition"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="/images/myImg.png"
                    alt="Prince Teli"
                    className="w-10 h-10 rounded-2xl object-cover ring-2 ring-white/30"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-white/70 font-medium">
                      iOS Portfolio
                    </p>
                    <h1 className="text-sm font-bold text-white truncate">Prince Teli</h1>
                    <p className="text-[11px] text-white/80 truncate">Full-Stack Web Developer</p>
                  </div>
                </div>
              </button>

              <InstallAppButton variant="iphone" />

              {/* 2-Column iOS Weather + Calendar Widgets */}
              <div className="grid grid-cols-2 gap-3 pt-0.5">
                {/* Weather Widget */}
                <div className="flex flex-col items-center gap-1">
                  <button
                    type="button"
                    onClick={() => !editMode && setActiveApp('weather')}
                    className="w-full h-28 rounded-[22px] bg-linear-to-b from-[#2f6fb8] via-[#4a8ad1] to-[#68a3df] p-2.5 text-left text-white shadow-xl flex flex-col justify-between active:scale-95 transition"
                  >
                    <div>
                      <p className="text-[11px] font-semibold truncate">{widgetWeather.city}</p>
                      <p className="text-3xl font-light tracking-tight leading-none mt-0.5">
                        {widgetWeather.temp}°
                      </p>
                    </div>
                    <div>
                      <Sun size={13} className="text-amber-300 mb-0.5" />
                      <p className="text-[10px] font-medium leading-tight">{widgetWeather.label}</p>
                      <p className="text-[9px] text-white/85">
                        H:{widgetWeather.high}° L:{widgetWeather.low}°
                      </p>
                    </div>
                  </button>
                  <span className="text-[10px] font-medium text-white/95 drop-shadow">Weather</span>
                </div>

                {/* Mini Calendar Widget */}
                <div className="flex flex-col items-center gap-1">
                  <button
                    type="button"
                    onClick={() => !editMode && setActiveApp('calendar')}
                    className={`w-full h-28 rounded-[22px] p-2.5 text-left shadow-xl flex flex-col justify-between active:scale-95 transition ${
                      isDark ? 'bg-[#1c1e26] text-white border border-white/10' : 'bg-white text-slate-900'
                    }`}
                  >
                    <p className="text-[10px] font-bold tracking-wider text-rose-500 uppercase">
                      {dayjs().format('MMMM')}
                    </p>
                    <div className="grid grid-cols-7 gap-y-0.5 text-center text-[8px] font-semibold">
                      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                        <span key={i} className="opacity-45">{d}</span>
                      ))}
                      {(() => {
                        const now = dayjs()
                        const start = now.startOf('month').day()
                        const total = now.daysInMonth()
                        const todayD = now.date()
                        const cells = Array.from({ length: start }, () => null).concat(
                          Array.from({ length: total }, (_, i) => i + 1)
                        )
                        return cells.slice(0, 35).map((day, idx) => (
                          <span
                            key={idx}
                            className={`h-3.25 flex items-center justify-center rounded-full ${
                              day === todayD
                                ? 'bg-rose-500 text-white font-bold'
                                : day
                                ? 'opacity-85'
                                : ''
                            }`}
                          >
                            {day ?? ''}
                          </span>
                        ))
                      })()}
                    </div>
                  </button>
                  <span className="text-[10px] font-medium text-white/95 drop-shadow">Calendar</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-x-4 gap-y-2.5 my-auto pt-1">
              {pages[0].map(renderAppIcon)}
            </div>
          </div>

          {/* Screen 2 */}
          <div className="w-full shrink-0 h-full px-5 pt-4 pb-2 overflow-hidden">
            <div className="grid grid-cols-4 gap-x-4 gap-y-5">
              {pages[1].map(renderAppIcon)}
            </div>
          </div>

          {/* Screen 3 */}
          <div className="w-full shrink-0 h-full px-5 pt-4 pb-2 overflow-hidden">
            <div className="grid grid-cols-4 gap-x-4 gap-y-5">
              {pages[2].map(renderAppIcon)}
            </div>
          </div>
        </div>
      </div>

      {/* ── Search Pill + Page Dots + iOS Glass Dock + Home Indicator ── */}
      <footer className="px-4 pb-2 pt-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {pages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Screen ${idx + 1}`}
                onClick={() => setPage(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  page === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/18 backdrop-blur-xl border border-white/20 text-[11px] font-medium text-white shadow-md active:scale-95 transition"
          >
            <Search size={11} /> Search
          </button>
        </div>

        <div className="w-full max-w-sm rounded-[28px] bg-white/20 backdrop-blur-2xl border border-white/25 px-4 py-2.5 flex items-center justify-around shadow-2xl">
          {DOCK_APPS.map((app) => {
            const DockCustom = app.CustomIcon
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setActiveApp(app.id)}
                className="w-13 h-13 rounded-2xl overflow-hidden flex items-center justify-center active:scale-90 transition shadow-md"
                aria-label={app.name}
              >
                {DockCustom ? (
                  <DockCustom />
                ) : (
                  <div className="w-full h-full bg-white/20 p-1.5 flex items-center justify-center">
                    <img src={app.icon} alt={app.name} className="w-10 h-10 object-contain" />
                  </div>
                )}
              </button>
            )
          })}
        </div>
        <div className="w-32 h-1 rounded-full bg-white/70" />
      </footer>

      {/* ── iOS Spotlight Search Modal ── */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xl flex flex-col p-5 pt-12"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-sm mx-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5">
              <Search size={16} className="text-white/70 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/60 outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false)
                  setSearchQuery('')
                }}
                className="text-xs font-semibold text-sky-300"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {IPHONE_APPS.filter((a) =>
                a.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
              )
                .slice(0, 12)
                .map((app) => {
                  const CustomIcon = app.CustomIcon
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false)
                        setSearchQuery('')
                        setActiveApp(app.id)
                      }}
                      className="flex flex-col items-center gap-1.5"
                    >
                      {CustomIcon ? (
                        <div className="w-13 h-13 rounded-2xl overflow-hidden shadow">
                          <CustomIcon />
                        </div>
                      ) : (
                        <div className="w-13 h-13 rounded-2xl bg-white/20 p-2 flex items-center justify-center">
                          <img src={app.icon} alt={app.name} className="w-9 h-9 object-contain" />
                        </div>
                      )}
                      <span className="text-[11px] text-white truncate max-w-full">{app.name}</span>
                    </button>
                  )
                })}
            </div>
          </div>
        </div>
      )}

      {/* ── Full-Screen iOS App Sheet ── */}
      {activeApp && (
        <div
          className={`fixed inset-0 z-50 flex flex-col animate-[fadeIn_0.2s_ease-out] transition-colors ${
            isDark ? 'bg-[#0d0d0f] text-white' : 'bg-[#f2f2f7] text-slate-900'
          }`}
        >
          <div
            className={`flex items-center justify-between px-4 py-3 border-b backdrop-blur-md transition-colors ${
              isDark
                ? 'border-white/10 bg-[#16181e]/90'
                : 'border-slate-200 bg-white/90'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveApp(null)}
              className="inline-flex items-center gap-0.5 text-sm font-medium text-blue-500 active:opacity-70"
            >
              <ChevronLeft size={20} />
              Home
            </button>
            <h2
              className={`text-sm font-bold ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {currentMeta?.name}
            </h2>
            <button
              type="button"
              onClick={() => setActiveApp(null)}
              className={`p-1.5 rounded-full ${
                isDark
                  ? 'bg-white/10 text-gray-300'
                  : 'bg-slate-200/80 text-slate-600'
              }`}
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 pb-8">
            <Suspense fallback={<AppleLoadingScreen />}>
              {activeApp === 'calculator' ? (
                <div className="h-full max-w-sm mx-auto flex flex-col">
                  <CalculatorApp />
                </div>
              ) : EXTRA_APP_IDS.has(activeApp) ? (
                <MobileExtraApps appId={activeApp} />
              ) : (
                <MobileAppContent
                  appId={activeApp}
                  variant="iphone"
                  onOpenInSafari={(url, title) => {
                    useWindowStore.getState().openWindow('safari', {
                      id: `project-${url}`,
                      title,
                      url,
                      ts: Date.now(),
                    })
                    setActiveApp('safari')
                  }}
                />
              )}
            </Suspense>
          </div>
        </div>
      )}
    </div>
  )
}
