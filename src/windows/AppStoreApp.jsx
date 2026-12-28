import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownCircle,
  CheckCircle2,
  Compass,
  ExternalLink,
  Gamepad2,
  Gift,
  Menu,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Terminal,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'
import useWindowStore from '#store/window'
import DockCustomIcon from '#components/DockAppIcons'

const STORAGE_INSTALLED_KEY = 'prince_macos_appstore_installed_v1'
const STORAGE_UPDATED_KEY = 'prince_macos_appstore_updated_v1'

const DEFAULT_INSTALLED = [
  'calculator',
  'notes',
  'messages',
  'phone',
  'tv',
  'safari',
  'weather',
  'vscode',
  'postman',
]

const CATALOG_APPS = [
  {
    id: 'calculator',
    name: 'Calculator',
    desc: 'Perform mathematical calculations.',
    rating: '4.5',
    category: 'discover',
    windowKey: 'calculator',
    customIcon: true,
  },
  {
    id: 'notes',
    name: 'Notes',
    desc: 'Capture thoughts, draw, and keep notes.',
    rating: '4.6',
    category: 'discover',
    windowKey: 'notes',
    customIcon: true,
  },
  {
    id: 'messages',
    name: 'Messages',
    desc: 'Connect with friends via iMessage.',
    rating: '4.4',
    category: 'discover',
    windowKey: 'messages',
    customIcon: true,
  },
  {
    id: 'phone',
    name: 'FaceTime',
    desc: 'Make audio and video calls.',
    rating: '4.7',
    category: 'discover',
    windowKey: 'phone',
    customIcon: true,
  },
  {
    id: 'tv',
    name: 'Apple TV',
    desc: 'Watch Apple Originals and movies.',
    rating: '4.8',
    category: 'discover',
    windowKey: 'tv',
    customIcon: true,
  },
  {
    id: 'safari',
    name: 'Safari',
    desc: 'Fast, secure, and private web browsing.',
    rating: '4.6',
    category: 'discover',
    windowKey: 'safari',
    img: '/images/safari.png',
  },
  // Games
  {
    id: 'asphalt9',
    name: 'Asphalt 9',
    desc: 'Arcade racing game adventure.',
    rating: '4.7',
    category: 'games',
    badgeBg: 'from-slate-800 to-orange-600',
    emoji: '🏎️',
  },
  {
    id: 'tombraider',
    name: 'Tomb Raider',
    desc: 'Action adventure tomb exploration.',
    rating: '4.8',
    category: 'games',
    badgeBg: 'from-stone-700 to-amber-700',
    emoji: '🏹',
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    desc: 'Explore infinite worlds and build anything.',
    rating: '4.9',
    category: 'games',
    badgeBg: 'from-emerald-600 to-lime-700',
    emoji: '🟩',
  },
  {
    id: 'monument',
    name: 'Monument Valley',
    desc: 'Guide a silent princess through a beautiful...',
    rating: '4.9',
    category: 'games',
    badgeBg: 'from-teal-500 to-emerald-600',
    emoji: '⛩️',
  },
  // Work & Develop
  {
    id: 'weather',
    name: 'Weather',
    desc: 'Real-time atmospheric forecasts and ma...',
    rating: '4.8',
    category: 'work',
    windowKey: 'weather',
    customIcon: true,
  },
  {
    id: 'xcode',
    name: 'Xcode',
    desc: 'Integrated development for Apple platforms.',
    rating: '4.8',
    category: 'work',
    badgeBg: 'from-blue-500 to-indigo-600',
    emoji: '🛠️',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    desc: 'Code editing. Redefined.',
    rating: '4.9',
    category: 'work',
    windowKey: 'vscode',
    customIcon: true,
  },
  {
    id: 'notion',
    name: 'Notion',
    desc: 'Write, plan, and get organized.',
    rating: '4.7',
    category: 'work',
    badgeBg: 'from-neutral-800 to-black',
    emoji: 'N',
  },
  {
    id: 'docker',
    name: 'Docker Desktop',
    desc: 'Build, run, and share containerized apps.',
    rating: '4.8',
    category: 'work',
    badgeBg: 'from-sky-500 to-blue-700',
    emoji: '🐳',
  },
  {
    id: 'postman',
    name: 'Postman',
    desc: 'API platform for building and using APIs.',
    rating: '4.7',
    category: 'work',
    windowKey: 'postman',
    customIcon: true,
  },
  {
    id: 'figma',
    name: 'Figma',
    desc: 'Collaborative interface design tool.',
    rating: '4.9',
    category: 'featured',
    badgeBg: 'from-purple-600 to-pink-500',
    emoji: '🎨',
  },
]

const UPDATES_LIST = [
  {
    id: 'figma',
    name: 'Figma',
    version: 'v116.4.2',
    notes: 'Improves responsiveness of layout resizing and resolves vector rendering glitches.',
    color: 'from-purple-500 to-rose-500',
    emoji: '🎨',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    version: 'v1.94.0',
    notes: 'Adds TypeScript syntax compiler accelerators and optimizes window redraw load times.',
    color: 'from-sky-500 to-blue-600',
    customIcon: true,
  },
  {
    id: 'slack',
    name: 'Slack',
    version: 'v4.38.1',
    notes: 'Enhances video FaceTime call connection pipelines and optimizes message notification badges.',
    color: 'from-fuchsia-600 to-amber-500',
    emoji: '#',
  },
]

export default function AppStoreApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'
  const { openWindow } = useWindowStore()

  const [activeTab, setActiveTab] = useState('discover')
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [installedModalApp, setInstalledModalApp] = useState(null)

  const [installedIds, setInstalledIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_INSTALLED_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_INSTALLED
  })

  const [updatedIds, setUpdatedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_UPDATED_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return []
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INSTALLED_KEY, JSON.stringify(installedIds))
    } catch {
      // ignore storage errors
    }
  }, [installedIds])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UPDATED_KEY, JSON.stringify(updatedIds))
    } catch {
      // ignore storage errors
    }
  }, [updatedIds])

  const pendingUpdates = UPDATES_LIST.filter((u) => !updatedIds.includes(u.id))

  const handleAction = (app) => {
    const isInstalled = installedIds.includes(app.id)
    if (isInstalled && app.windowKey) {
      openWindow(app.windowKey)
      return
    }
    if (!isInstalled) {
      setInstalledIds((prev) => [...prev, app.id])
      setInstalledModalApp(app)
    } else {
      setInstalledModalApp(app)
    }
  }

  const handleUpdateOne = (id) => {
    setUpdatedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const handleUpdateAll = () => {
    setUpdatedIds(UPDATES_LIST.map((u) => u.id))
  }

  const searchedApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return CATALOG_APPS.filter(
      (a) => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const renderAppIcon = (app) => {
    if (app.customIcon) {
      return (
        <div className="w-12 h-12 shrink-0">
          <DockCustomIcon id={app.id} />
        </div>
      )
    }
    if (app.img) {
      return <img src={app.img} alt={app.name} className="w-12 h-12 object-contain shrink-0" />
    }
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-linear-to-br ${app.badgeBg || 'from-blue-500 to-indigo-600'} text-white flex items-center justify-center text-xl font-black shadow-sm shrink-0`}
      >
        {app.emoji}
      </div>
    )
  }

  const renderAppRow = (app) => {
    const isInstalled = installedIds.includes(app.id)
    return (
      <div key={app.id} className="flex items-center justify-between gap-3 py-2">
        <div className="flex items-center gap-3 min-w-0">
          {renderAppIcon(app)}
          <div className="min-w-0">
            <h4 className="text-sm font-bold truncate">{app.name}</h4>
            <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              {app.desc}
            </p>
            <div className="flex items-center gap-1 mt-0.5 text-[11px] font-semibold text-amber-500">
              <Star size={11} className="fill-amber-400 text-amber-400" />
              <span className={isDark ? 'text-gray-300' : 'text-slate-600'}>{app.rating}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleAction(app)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition cursor-pointer shrink-0 ${
            isInstalled
              ? isDark
                ? 'bg-white/10 text-gray-100 hover:bg-white/15'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
              : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
          }`}
        >
          {isInstalled ? 'OPEN' : 'GET'}
        </button>
      </div>
    )
  }

  return (
    <div
      className={`relative flex select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-245 max-w-[95vw] h-145 max-h-[82vh]'
      } ${isDark ? 'bg-[#181a22] text-gray-100' : 'bg-white text-slate-900'}`}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/45 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Left Sidebar ── */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } absolute md:static inset-y-0 left-0 z-30 w-56 shrink-0 flex flex-col justify-between border-r p-3.5 transition-transform duration-200 ${
          isDark ? 'bg-[#15171e] border-white/10' : 'bg-[#f8fafc] border-slate-200'
        }`}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div
              className={`flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm ${
                isDark
                  ? 'bg-[#222532] border-white/10 text-gray-100'
                  : 'bg-slate-200/65 border-transparent text-slate-900'
              }`}
            >
              <Search size={14} className="opacity-55 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Apps"
                className="w-full bg-transparent outline-none text-xs placeholder:opacity-65"
              />
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1 opacity-70 hover:opacity-100"
              aria-label="Close sidebar"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col space-y-1">
            {[
              { id: 'discover', label: 'Discover', icon: Sparkles },
              { id: 'games', label: 'Play Games', icon: Play },
              { id: 'work', label: 'Work & Develop', icon: Terminal },
              { id: 'updates', label: 'Updates', icon: ArrowDownCircle, badge: pendingUpdates.length },
            ].map((item) => {
              const active = activeTab === item.id && !searchQuery
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id)
                    setSearchQuery('')
                    setSidebarOpen(false)
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-white/10 text-white font-semibold'
                        : 'bg-slate-200/80 text-slate-900 font-semibold'
                      : isDark
                      ? 'text-gray-300 hover:bg-white/5'
                      : 'text-slate-700 hover:bg-slate-200/50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <item.icon size={16} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Bottom Account Profile */}
        <button
          type="button"
          onClick={() => setAccountOpen(true)}
          className={`flex items-center gap-2.5 p-2 rounded-xl text-left transition cursor-pointer ${
            isDark ? 'hover:bg-white/5' : 'hover:bg-slate-200/60'
          }`}
        >
          <img
            src="/images/myImg.png"
            alt="Prince Teli"
            className="w-9 h-9 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold truncate">Prince Teli</p>
            <p className={`text-[11px] truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              @princeteli_dev
            </p>
          </div>
        </button>
      </aside>

      {/* ── Right Content Area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto p-5 sm:p-7 space-y-6">
        <div className="flex items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`p-2 rounded-xl border ${isDark ? 'border-white/10' : 'border-slate-200'}`}
          >
            <Menu size={18} />
          </button>
          <span className="text-sm font-bold">App Store</span>
          <span className="w-8" />
        </div>

        {searchQuery.trim() ? (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">
              Search Results for &ldquo;{searchQuery}&rdquo;
            </h2>
            {searchedApps.length === 0 ? (
              <p className="text-sm opacity-60">No apps found.</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {searchedApps.map(renderAppRow)}
              </div>
            )}
          </div>
        ) : activeTab === 'discover' ? (
          <>
            {/* Featured Section */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Featured</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl p-5 bg-linear-to-br from-[#5b21b6] via-[#4c1d95] to-[#1e1b4b] text-white flex flex-col justify-between min-h-44 shadow-lg">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-purple-200">
                      Figma Design System
                    </p>
                    <h3 className="text-xl font-bold mt-1">Collaborative Prototyping</h3>
                    <p className="text-xs text-purple-100/80 mt-1">
                      Design together in real time with high fidelity mockup tools.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-xs text-purple-200">Developer Preview</span>
                    <button
                      type="button"
                      onClick={() => handleAction(CATALOG_APPS.find((a) => a.id === 'figma'))}
                      className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-xs font-bold backdrop-blur-md transition cursor-pointer"
                    >
                      View
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl p-5 bg-linear-to-br from-[#1e293b] via-[#0f172a] to-[#1e1b4b] text-white flex flex-col justify-between min-h-44 shadow-lg">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                      Xcode 16 Developer Preview
                    </p>
                    <h3 className="text-xl font-bold mt-1">IDE Redefined</h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Build applications with swift predictive compiler engines.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-xs text-slate-300">Developer Preview</span>
                    <button
                      type="button"
                      onClick={() => handleAction(CATALOG_APPS.find((a) => a.id === 'xcode'))}
                      className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-xs font-bold backdrop-blur-md transition cursor-pointer"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Utilities & Productivity */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Top Utilities &amp; Productivity</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3">
                {CATALOG_APPS.filter((a) => a.category === 'discover').map(renderAppRow)}
              </div>
            </div>
          </>
        ) : activeTab === 'games' ? (
          <>
            <div>
              <h2 className="text-xl font-bold">Play Games</h2>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Explore immersive arcade and adventure games designed for Mac.
              </p>
            </div>

            <div className="rounded-2xl p-6 bg-linear-to-r from-[#1c1917] via-[#292524] to-[#7c2d12] text-white space-y-4 shadow-lg">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                Featured Game
              </span>
              <div>
                <h3 className="text-2xl font-extrabold">Asphalt 9</h3>
                <p className="text-xs text-stone-300 mt-1 max-w-md">
                  Tear up the asphalt and take on the world&apos;s most fearless racers. Custom build your dream supercar.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-lg">
                    🏎️
                  </div>
                  <div>
                    <p className="text-sm font-bold">Asphalt 9</p>
                    <p className="text-[11px] text-stone-300">Games</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleAction(CATALOG_APPS.find((a) => a.id === 'asphalt9'))}
                  className="px-5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold cursor-pointer hover:bg-slate-100"
                >
                  {installedIds.includes('asphalt9') ? 'OPEN' : 'GET'}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                All Games
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3">
                {CATALOG_APPS.filter((a) => a.category === 'games').map(renderAppRow)}
              </div>
            </div>
          </>
        ) : activeTab === 'work' ? (
          <>
            <div>
              <h2 className="text-xl font-bold">Developer &amp; Work Tools</h2>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Build apps, manage workspaces, and collaborate with your team.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3">
              {CATALOG_APPS.filter((a) => a.category === 'work').map(renderAppRow)}
            </div>
          </>
        ) : (
          /* Updates Tab */
          <>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">App Updates</h2>
                <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Keep your tools updated for the latest system stability enhancements.
                </p>
              </div>
              {pendingUpdates.length > 0 && (
                <button
                  type="button"
                  onClick={handleUpdateAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition cursor-pointer shrink-0"
                >
                  <RefreshCw size={13} /> Update All
                </button>
              )}
            </div>

            {pendingUpdates.length === 0 ? (
              <div
                className={`rounded-2xl border p-8 text-center space-y-2 ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <CheckCircle2 size={32} className="mx-auto text-emerald-500" />
                <p className="text-sm font-bold">All Apps Are Up to Date</p>
                <p className="text-xs opacity-65">No pending software updates available.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingUpdates.map((u) => (
                  <div
                    key={u.id}
                    className={`flex items-center justify-between gap-4 p-4 rounded-2xl border ${
                      isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      {u.customIcon ? (
                        <div className="w-11 h-11 shrink-0">
                          <DockCustomIcon id={u.id} />
                        </div>
                      ) : (
                        <div
                          className={`w-11 h-11 rounded-xl bg-linear-to-br ${u.color} text-white flex items-center justify-center text-lg font-black shrink-0`}
                        >
                          {u.emoji}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold">{u.name}</h4>
                          <span className="text-xs opacity-55 font-mono">{u.version}</span>
                        </div>
                        <p className={`text-xs mt-1 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                          {u.notes}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUpdateOne(u.id)}
                      className={`px-4 py-1.5 rounded-full border text-xs font-bold text-blue-500 transition cursor-pointer shrink-0 ${
                        isDark ? 'border-white/15 hover:bg-white/10' : 'border-slate-200 hover:bg-blue-50'
                      }`}
                    >
                      UPDATE
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Account Preferences Modal ── */}
      {accountOpen && (
        <div
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAccountOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border shadow-2xl p-5 space-y-4 ${
              isDark ? 'bg-[#222532] border-white/15 text-gray-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Account Preferences</h3>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="p-1 rounded-lg opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className={`rounded-2xl border p-4 text-center space-y-1.5 ${isDark ? 'border-white/10 bg-[#181a22]' : 'border-slate-200 bg-slate-50/60'}`}>
              <img
                src="/images/myImg.png"
                alt="Prince Teli"
                className="w-18 h-18 rounded-full object-cover mx-auto ring-2 ring-blue-500/40"
              />
              <h4 className="text-base font-bold pt-1">Prince Teli</h4>
              <p className="text-xs text-blue-500 font-medium">@princeteli_dev</p>
              <p className="text-xs font-mono opacity-75">$ ./TODO --build=something-great</p>
              <p className="text-[11px] opacity-60">India • DOB 22/09/2006</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              {[
                { val: '25', label: 'Repos' },
                { val: '863', label: 'Followers' },
                { val: '14', label: 'Following' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-xl border py-2.5 ${isDark ? 'border-white/10 bg-[#181a22]' : 'border-slate-200'}`}
                >
                  <div className="text-base font-bold">{stat.val}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-55">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className={`rounded-xl border divide-y text-xs ${isDark ? 'border-white/10 divide-white/10' : 'border-slate-200 divide-slate-200'}`}>
              <a
                href="https://github.com/princeteli"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 hover:bg-blue-500/5"
              >
                <span className="font-semibold">GitHub Profile</span>
                <span className="text-blue-500 inline-flex items-center gap-1">
                  View <ExternalLink size={12} />
                </span>
              </a>
              <div className="flex items-center justify-between px-3.5 py-2.5">
                <span className="flex items-center gap-2 font-semibold">
                  <Gamepad2 size={14} className="text-orange-500" /> Apple Arcade Subscription
                </span>
                <span className="text-emerald-500 font-bold">Active</span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5">
                <span className="flex items-center gap-2 font-semibold">
                  <Gift size={14} className="text-pink-500" /> Redeem Gift Card
                </span>
                <span className="opacity-60">Redeem</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── App Installed Modal ── */}
      {installedModalApp && (
        <div
          className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setInstalledModalApp(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 text-center space-y-4 ${
              isDark ? 'bg-[#222532] border-white/15 text-gray-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mx-auto">
              <Compass size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold">{installedModalApp.name} Installed</h3>
              <p className={`text-xs mt-1.5 leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                {installedModalApp.name} is successfully installed on your desktop! You can now launch and explore it anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInstalledModalApp(null)}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer transition"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
