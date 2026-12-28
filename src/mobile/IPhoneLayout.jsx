import { lazy, Suspense, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { Wifi, Battery, Signal, ChevronLeft, X } from 'lucide-react'
import InstallAppButton from '#components/InstallAppButton'

import DockCustomIcon from '#components/DockAppIcons'

const MobileAppContent = lazy(() => import('#components/MobileAppContent'))
const MobileExtraApps = lazy(() => import('./MobileExtraApps'))
const CalculatorApp = lazy(() => import('../windows/Calculator'))

const EXTRA_APP_IDS = new Set([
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
  { id: 'safari',     name: 'Articles',   icon: '/images/safari.png' },
  { id: 'terminal',   name: 'Skills',     icon: '/images/terminal.png' },
  { id: 'about',      name: 'About Me',   icon: '/images/safari.png' },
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
  { id: 'finder',   name: 'Projects', icon: '/images/finder.png' },
  { id: 'terminal', name: 'Skills',   icon: '/images/terminal.png' },
  { id: 'photos',   name: 'Gallery',  icon: '/images/photos.png' },
  { id: 'contact',  name: 'Contact',  icon: '/images/contact.png' },
]

export default function IPhoneLayout() {
  const [activeApp, setActiveApp] = useState(null)
  const [time, setTime] = useState(() => dayjs().format('h:mm'))

  useEffect(() => {
    const id = setInterval(() => setTime(dayjs().format('h:mm')), 15000)
    return () => clearInterval(id)
  }, [])

  const currentMeta = IPHONE_APPS.find((a) => a.id === activeApp)

  return (
    <div className="relative z-10 flex flex-col justify-between h-dvh w-dvw overflow-hidden text-white select-none">
      {/* ── iOS Status Bar + Dynamic Island ── */}
      <header className="flex items-center justify-between px-6 pt-3 pb-2 text-xs font-semibold tracking-tight">
        <span className="w-12">{time}</span>

        <div className="h-7 w-28 rounded-full bg-black/90 border border-white/10 shadow-inner flex items-center justify-end px-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>

        <div className="flex items-center gap-1.5 w-12 justify-end">
          <Signal size={13} />
          <Wifi size={13} />
          <Battery size={15} />
        </div>
      </header>

      {/* ── iOS Home Screen ── */}
      <div className="flex-1 overflow-y-auto px-5 pt-3 pb-6 space-y-6">
        {/* iOS Profile Widget */}
        <button
          type="button"
          onClick={() => setActiveApp('about')}
          className="w-full text-left rounded-3xl bg-gradient-to-br from-white/20 via-white/12 to-indigo-500/20 backdrop-blur-2xl border border-white/25 p-4 shadow-xl active:scale-[0.98] transition"
        >
          <div className="flex items-center gap-3.5">
            <img
              src="/images/myImg.png"
              alt="Prince Teli"
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white/30"
            />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-widest text-white/70 font-medium">
                iOS Portfolio
              </p>
              <h1 className="text-lg font-bold text-white truncate">Prince Teli</h1>
              <p className="text-xs text-white/80 truncate">Full-Stack Web Developer</p>
            </div>
          </div>
        </button>

        <InstallAppButton variant="iphone" />

        {/* 4-Column App Icon Grid */}
        <div className="grid grid-cols-4 gap-x-4 gap-y-5">
          {IPHONE_APPS.map((app) => {
            const CustomIcon = app.CustomIcon
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setActiveApp(app.id)}
                className="flex flex-col items-center gap-1.5 active:scale-90 transition"
              >
                {CustomIcon ? (
                  <div className="w-15 h-15 rounded-[16px] overflow-hidden shadow-lg">
                    <CustomIcon />
                  </div>
                ) : (
                  <div className="w-15 h-15 rounded-[18px] bg-white/20 backdrop-blur-xl border border-white/25 p-2 shadow-lg flex items-center justify-center">
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="w-11 h-11 object-contain"
                    />
                  </div>
                )}
                <span className="text-[11px] font-medium text-white drop-shadow text-center leading-tight">
                  {app.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── iOS Glass Dock + Home Indicator ── */}
      <footer className="px-4 pb-2 pt-1 flex flex-col items-center gap-2.5">
        <div className="w-full max-w-sm rounded-[28px] bg-white/20 backdrop-blur-2xl border border-white/25 px-4 py-2.5 flex items-center justify-around shadow-2xl">
          {DOCK_APPS.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => setActiveApp(app.id)}
              className="w-13 h-13 rounded-2xl bg-white/15 p-1.5 flex items-center justify-center active:scale-90 transition"
              aria-label={app.name}
            >
              <img src={app.icon} alt={app.name} className="w-10 h-10 object-contain" />
            </button>
          ))}
        </div>
        <div className="w-32 h-1 rounded-full bg-white/70" />
      </footer>

      {/* ── Full-Screen iOS App Sheet ── */}
      {activeApp && (
        <div
          className={`fixed inset-0 z-50 flex flex-col animate-[fadeIn_0.2s_ease-out] ${
            EXTRA_APP_IDS.has(activeApp) ? 'bg-[#0d0d0f] text-white' : 'bg-white text-gray-900'
          }`}
        >
          <div
            className={`flex items-center justify-between px-4 py-3 border-b backdrop-blur-md ${
              EXTRA_APP_IDS.has(activeApp)
                ? 'border-white/10 bg-[#16181e]/90'
                : 'border-gray-200 bg-gray-50/90'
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
                EXTRA_APP_IDS.has(activeApp) ? 'text-white' : 'text-gray-900'
              }`}
            >
              {currentMeta?.name}
            </h2>
            <button
              type="button"
              onClick={() => setActiveApp(null)}
              className={`p-1.5 rounded-full ${
                EXTRA_APP_IDS.has(activeApp)
                  ? 'bg-white/10 text-gray-300'
                  : 'bg-gray-200/80 text-gray-600'
              }`}
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 pb-8">
            <Suspense fallback={<div className="py-12 text-center text-xs opacity-60">Loading...</div>}>
              {activeApp === 'calculator' ? (
                <div className="h-full max-w-sm mx-auto flex flex-col">
                  <CalculatorApp />
                </div>
              ) : EXTRA_APP_IDS.has(activeApp) ? (
                <MobileExtraApps appId={activeApp} />
              ) : (
                <MobileAppContent appId={activeApp} variant="iphone" />
              )}
            </Suspense>
          </div>
        </div>
      )}
    </div>
  )
}
