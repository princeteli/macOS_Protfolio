import { lazy, Suspense, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { Wifi, Battery, X, ExternalLink, Sun, Moon } from 'lucide-react'
import { locations } from '#constants'
import InstallAppButton from '#components/InstallAppButton'
import AppleLoadingScreen from '#components/AppleLoadingScreen'
import DockCustomIcon from '#components/DockAppIcons'
import DynamicIsland from '#components/DynamicIsland'
import useThemeStore from '#store/theme'
import useWindowStore from '#store/window'

const MobileAppContent = lazy(() => import('#components/MobileAppContent'))
const CalculatorApp = lazy(() => import('../windows/Calculator'))
const CalendarApp = lazy(() => import('../windows/CalendarApp'))
const WeatherApp = lazy(() => import('../windows/WeatherApp'))
const PostmanApp = lazy(() => import('../windows/PostmanApp'))
const FontBookApp = lazy(() => import('../windows/FontBookApp'))
const MapsApp = lazy(() => import('../windows/MapsApp'))
const MusicApp = lazy(() => import('../windows/MusicApp'))
const TelegramApp = lazy(() => import('../windows/TelegramApp'))
const VSCodeApp = lazy(() => import('../windows/VSCodeApp'))
const AppStoreApp = lazy(() => import('../windows/AppStoreApp'))
const AppleTVApp = lazy(() => import('../windows/AppleTVApp'))
const SettingsApp = lazy(() => import('../windows/SettingsApp'))
const NotesApp = lazy(() => import('../windows/NotesApp'))
const PhoneApp = lazy(() => import('../windows/PhoneApp'))
const MessagesApp = lazy(() => import('../windows/MessagesApp'))
const SafariApp = lazy(() =>
  import('../windows/Safari').then((m) => ({ default: m.SafariContent }))
)
const CameraApp = lazy(() => import('#components/CameraApp'))

const IPAD_APPS = [
  { id: 'finder',     name: 'Projects',   icon: '/images/finder.png' },
  { id: 'camera',     name: 'Camera',     customIcon: true },
  { id: 'safari',     name: 'Articles',   icon: '/images/safari.png' },
  { id: 'terminal',   name: 'Skills',     icon: '/images/terminal.png' },
  { id: 'about',      name: 'About Me',   customIcon: true },
  { id: 'resume',     name: 'Resume',     icon: '/images/pdf.png' },
  { id: 'photos',     name: 'Gallery',    icon: '/images/photos.png' },
  { id: 'contact',    name: 'Contact',    icon: '/images/contact.png' },
  { id: 'trash',      name: 'Archive',    icon: '/images/trash.png' },
  { id: 'settings',   name: 'Settings',   customIcon: true },
  { id: 'calculator', name: 'Calculator', customIcon: true },
  { id: 'notes',      name: 'Notes',      customIcon: true },
  { id: 'phone',      name: 'FaceCall',   customIcon: true },
  { id: 'messages',   name: 'Messages',   customIcon: true },
  { id: 'tv',         name: 'Apple TV',   customIcon: true },
  { id: 'appstore',   name: 'App Store',  customIcon: true },
  { id: 'calendar',   name: 'Calendar',   customIcon: true },
  { id: 'weather',    name: 'Weather',    customIcon: true },
  { id: 'vscode',     name: 'VS Code',    customIcon: true },
  { id: 'postman',    name: 'Postman',    customIcon: true },
  { id: 'maps',       name: 'Maps',       customIcon: true },
  { id: 'dictionary', name: 'Font Book',  customIcon: true },
  { id: 'telegram',   name: 'Telegram',   customIcon: true },
  { id: 'music',      name: 'Music',      customIcon: true },
]

const featuredProjects = locations.work?.children ?? []

export default function IPadLayout() {
  const [activeApp, setActiveApp] = useState(null)
  const [now, setNow] = useState(() => dayjs())
  const { theme, toggleTheme } = useThemeStore()

  useEffect(() => {
    const id = setInterval(() => setNow(dayjs()), 15000)
    return () => clearInterval(id)
  }, [])

  const currentMeta = IPAD_APPS.find((a) => a.id === activeApp)

  return (
    <div className="relative z-10 flex flex-col justify-between h-dvh w-dvw overflow-hidden text-white select-none">
      {/* ── iPadOS Status Bar ── */}
      <DynamicIsland variant="ipad" onOpenApp={(id) => setActiveApp(id)} />
      <header className="flex items-center justify-between px-6 py-2.5 text-xs font-semibold tracking-wide bg-black/15 backdrop-blur-md">
        <span>{now.format('h:mm A · ddd MMM D')}</span>
        <span className="text-white/75 font-medium">Prince&apos;s iPadOS</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition"
            aria-label="Toggle Light or Dark Theme"
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>
          <InstallAppButton variant="ipad" />
          <div className="flex items-center gap-2">
            <Wifi size={14} />
            <span className="text-[11px]">100%</span>
            <Battery size={16} />
          </div>
        </div>
      </header>

      {/* ── iPadOS Home Screen ── */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8 max-w-4xl w-full mx-auto">
        {/* Top Widgets Row */}
        <div className="grid grid-cols-2 gap-5">
          {/* Profile Widget */}
          <button
            type="button"
            onClick={() => setActiveApp('about')}
            className="text-left rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/25 p-5 shadow-xl hover:bg-white/20 transition"
          >
            <div className="flex items-center gap-4">
              <img
                src="/images/myImg.png"
                alt="Prince Teli"
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white/30"
              />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-white/70 font-semibold">
                  Welcome to my Portfolio
                </p>
                <h1 className="text-xl font-bold text-white truncate">Prince Teli</h1>
                <p className="text-xs text-white/80 mt-0.5">React · Next.js · GSAP · Node.js</p>
              </div>
            </div>
          </button>

          {/* Featured Projects Widget */}
          <div className="rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/25 p-5 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Featured Projects
              </p>
              <button
                type="button"
                onClick={() => setActiveApp('finder')}
                className="text-xs text-blue-300 font-medium hover:underline"
              >
                Open Files
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {featuredProjects.slice(0, 4).map((proj) => {
                const url = proj.children?.find((c) => c.fileType === 'url')?.href
                return (
                  <a
                    key={proj.id}
                    href={url || '#'}
                    target={url ? '_blank' : undefined}
                    rel={url ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (!url) {
                        e.preventDefault()
                        setActiveApp('finder')
                      }
                    }}
                    className="flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl bg-black/25 hover:bg-black/35 text-xs font-medium truncate transition"
                  >
                    <span className="truncate">{proj.name}</span>
                    <ExternalLink size={12} className="shrink-0 opacity-75" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* iPad App Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-6 pt-2">
          {IPAD_APPS.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => setActiveApp(app.id)}
              className="flex flex-col items-center gap-2 group active:scale-95 transition"
            >
              <div className={`w-18 h-18 rounded-[22px] bg-white/20 backdrop-blur-xl border border-white/25 ${app.customIcon ? 'p-1.5' : 'p-2.5'} shadow-xl group-hover:scale-105 transition flex items-center justify-center`}>
                {app.customIcon ? (
                  <DockCustomIcon id={app.id} />
                ) : (
                  <img src={app.icon} alt={app.name} className="w-12 h-12 object-contain" />
                )}
              </div>
              <span className="text-xs font-medium text-white drop-shadow">{app.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── iPadOS Floating Dock ── */}
      <footer className="px-6 pb-3 flex flex-col items-center gap-2.5">
        <div className="rounded-[26px] bg-white/20 backdrop-blur-2xl border border-white/25 px-5 py-2.5 flex items-center gap-4 shadow-2xl">
          {IPAD_APPS.slice(0, 6).map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => setActiveApp(app.id)}
              className={`w-13 h-13 rounded-2xl p-1.5 flex items-center justify-center transition hover:-translate-y-1.5 ${
                activeApp === app.id ? 'bg-white/35 ring-2 ring-white/60' : 'bg-white/15'
              }`}
              title={app.name}
            >
              {app.customIcon ? (
                <div className="w-10 h-10">
                  <DockCustomIcon id={app.id} />
                </div>
              ) : (
                <img src={app.icon} alt={app.name} className="w-10 h-10 object-contain" />
              )}
            </button>
          ))}
        </div>
        <div className="w-36 h-1 rounded-full bg-white/70" />
      </footer>

      {/* ── iPadOS Floating Stage Window ── */}
      {activeApp && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setActiveApp(null)}
        >
          <div
            className="w-full max-w-3xl h-[78dvh] bg-white text-gray-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-gray-100/90 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveApp(null)}
                  className="w-3.5 h-3.5 rounded-full bg-[#ff6157] hover:opacity-80 flex items-center justify-center"
                  aria-label="Close"
                />
                <span className="w-3.5 h-3.5 rounded-full bg-[#ffc030] opacity-70" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#2acb42] opacity-70" />
              </div>

              <h2 className="text-sm font-bold text-gray-700">{currentMeta?.name}</h2>

              <button
                type="button"
                onClick={() => setActiveApp(null)}
                className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600 transition"
                aria-label="Close window"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <Suspense fallback={<AppleLoadingScreen />}>
                {activeApp === 'calculator' ? (
                  <div className="h-full max-w-sm mx-auto rounded-2xl overflow-hidden flex flex-col">
                    <CalculatorApp />
                  </div>
                ) : activeApp === 'calendar' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <CalendarApp compact />
                  </div>
                ) : activeApp === 'weather' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <WeatherApp compact />
                  </div>
                ) : activeApp === 'postman' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <PostmanApp compact />
                  </div>
                ) : activeApp === 'dictionary' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <FontBookApp compact />
                  </div>
                ) : activeApp === 'maps' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <MapsApp compact />
                  </div>
                ) : activeApp === 'music' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <MusicApp compact />
                  </div>
                ) : activeApp === 'telegram' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <TelegramApp compact />
                  </div>
                ) : activeApp === 'vscode' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <VSCodeApp compact />
                  </div>
                ) : activeApp === 'appstore' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <AppStoreApp compact />
                  </div>
                ) : activeApp === 'tv' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <AppleTVApp compact />
                  </div>
                ) : activeApp === 'settings' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <SettingsApp compact />
                  </div>
                ) : activeApp === 'notes' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <NotesApp compact />
                  </div>
                ) : activeApp === 'phone' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <PhoneApp compact />
                  </div>
                ) : activeApp === 'messages' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <MessagesApp compact />
                  </div>
                ) : activeApp === 'camera' ? (
                  <div className="h-full rounded-2xl overflow-hidden flex flex-col">
                    <CameraApp />
                  </div>
                ) : activeApp === 'safari' ? (
                  <div className="h-full rounded-2xl overflow-y-auto flex flex-col">
                    <SafariApp compact />
                  </div>
                ) : (
                  <MobileAppContent
                    appId={activeApp}
                    variant="ipad"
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
        </div>
      )}
    </div>
  )
}
