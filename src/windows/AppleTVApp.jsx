import { useEffect, useMemo, useRef, useState } from 'react'
import {
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  ListVideo,
  Menu,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Tv,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'
import {
  APPLE_ORIGINALS,
  FEATURED_SHOWS,
  MORE_SHOWS,
  MOVIES_YT_CATALOG,
  STORE_MOVIES,
} from './appleTvData'

const STORAGE_UPNEXT_KEY = 'prince_macos_tv_upnext_v1'
const BATCH_SIZE = 12

const MOVIE_CATEGORIES = [
  'All',
  'Trailers',
  'Sci-Fi & Action',
  'Tech & Dev',
  'Documentaries',
  'Music & Lo-Fi',
]

export default function AppleTVApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [activeTab, setActiveTab] = useState('tvplus') // tvplus | store | movies | upnext
  const [searchQuery, setSearchQuery] = useState('')
  const [movieCat, setMovieCat] = useState('All')
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE)
  const [featuredIdx, setFeaturedIdx] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [activePlayer, setActivePlayer] = useState(null) // { title, ytId }

  const [upNext, setUpNext] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_UPNEXT_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'ted-lasso',
        title: 'Ted Lasso',
        subtitle: 'Comedy • Apple TV+',
        ytId: '3u7EIiohs6U',
      },
    ]
  })

  const scrollContainerRef = useRef(null)
  const loadMoreRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UPNEXT_KEY, JSON.stringify(upNext))
    } catch {
      // ignore storage errors
    }
  }, [upNext])

  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return MOVIES_YT_CATALOG.filter((m) => {
      const matchesCat = movieCat === 'All' || m.category === movieCat
      if (!matchesCat) return false
      if (!q) return true
      return (
        m.title.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      )
    })
  }, [movieCat, searchQuery])

  // Reset scroll batch when switching filter/search/tab
  useEffect(() => {
    setVisibleCount(BATCH_SIZE)
  }, [movieCat, searchQuery, activeTab])

  // Scroll-based lazy loading via IntersectionObserver (loads 12 videos per scroll)
  useEffect(() => {
    if (activeTab !== 'movies' && !searchQuery.trim()) return
    const target = loadMoreRef.current
    const root = scrollContainerRef.current
    if (!target || !root) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(filteredMovies.length, prev + BATCH_SIZE))
        }
      },
      { root, rootMargin: '180px', threshold: 0.05 }
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [activeTab, filteredMovies.length, searchQuery])

  const visibleMovies = useMemo(
    () => filteredMovies.slice(0, visibleCount),
    [filteredMovies, visibleCount]
  )

  const toggleUpNext = (item, e) => {
    if (e) e.stopPropagation()
    setUpNext((prev) => {
      const exists = prev.some((x) => x.id === item.id)
      if (exists) return prev.filter((x) => x.id !== item.id)
      return [
        {
          id: item.id,
          title: item.title,
          subtitle: item.subtitle || item.category || 'TV & Movies',
          ytId: item.ytId,
        },
        ...prev,
      ]
    })
  }

  const isInUpNext = (id) => upNext.some((x) => x.id === id)

  const featured = FEATURED_SHOWS[featuredIdx % FEATURED_SHOWS.length]

  return (
    <div
      className={`relative flex select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-245 max-w-[95vw] h-145 max-h-[82vh]'
      } ${isDark ? 'bg-[#161820] text-gray-100' : 'bg-white text-slate-900'}`}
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
        <div className="space-y-5">
          {/* Search Input */}
          <div className="flex items-center gap-2">
            <div
              className={`flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs ${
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
                placeholder="Search"
                className="w-full bg-transparent outline-none placeholder:opacity-65"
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

          {/* Apple TV Section */}
          <div className="space-y-1">
            <p className={`px-2.5 text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
              Apple TV
            </p>
            {[
              { id: 'tvplus', label: 'Apple TV+', icon: Play, color: 'text-orange-500' },
              { id: 'store', label: 'Store', icon: ShoppingBag, color: 'text-blue-500' },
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
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-white/10 text-white font-semibold'
                        : 'bg-slate-200/80 text-slate-900 font-semibold'
                      : isDark
                      ? 'text-gray-300 hover:bg-white/5'
                      : 'text-slate-700 hover:bg-slate-200/50'
                  }`}
                >
                  <item.icon size={16} className={item.color} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Library Section */}
          <div className="space-y-1">
            <p className={`px-2.5 text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
              Library
            </p>
            {[
              { id: 'movies', label: 'Movies', icon: Film, color: 'text-emerald-500', badge: MOVIES_YT_CATALOG.length },
              { id: 'upnext', label: 'Up Next', icon: ListVideo, color: 'text-rose-500', badge: upNext.length },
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
                    <item.icon size={16} className={item.color} />
                    <span>{item.label}</span>
                  </span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-300' : 'bg-slate-200 text-slate-600'}`}>
                    {item.badge}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Bottom Profile */}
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

      {/* ── Main Content Scroll Container ── */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-w-0 overflow-y-auto p-5 sm:p-6 space-y-6"
      >
        <div className="flex items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`p-2 rounded-xl border ${isDark ? 'border-white/10' : 'border-slate-200'}`}
          >
            <Menu size={18} />
          </button>
          <span className="text-sm font-bold">Apple TV</span>
          <span className="w-8" />
        </div>

        {/* Search Results OR Movies Tab (105 YouTube Videos with Scroll Lazy Loading) */}
        {searchQuery.trim() || activeTab === 'movies' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold">
                  {searchQuery.trim()
                    ? `Search: "${searchQuery}" (${filteredMovies.length})`
                    : `Movies & YouTube Library (${MOVIES_YT_CATALOG.length})`}
                </h2>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Showing {visibleMovies.length} of {filteredMovies.length} videos • Scroll down to load more
                </p>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {MOVIE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMovieCat(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition cursor-pointer ${
                    movieCat === cat
                      ? 'bg-blue-600 text-white'
                      : isDark
                      ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Lazy-Loaded Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {visibleMovies.map((vid) => {
                const queued = isInUpNext(vid.id)
                return (
                  <div
                    key={vid.id}
                    onClick={() => setActivePlayer({ title: vid.title, ytId: vid.ytId })}
                    className="group cursor-pointer space-y-2"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 shadow-sm">
                      <img
                        src={`https://i.ytimg.com/vi/${vid.ytId}/hqdefault.jpg`}
                        alt={vid.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg opacity-90 group-hover:scale-110 transition">
                          <Play size={18} className="ml-0.5 fill-slate-900" />
                        </div>
                      </div>
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-bold">
                        {vid.duration}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleUpNext(vid, e)}
                        title={queued ? 'Remove from Up Next' : 'Add to Up Next'}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition cursor-pointer"
                      >
                        {queued ? <Check size={14} className="text-emerald-400" /> : <Plus size={14} />}
                      </button>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold line-clamp-1">{vid.title}</h4>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {vid.category} • {vid.views}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Scroll Sentinel */}
            {visibleCount < filteredMovies.length && (
              <div ref={loadMoreRef} className="py-6 text-center text-xs opacity-65">
                Loading more videos on scroll...
              </div>
            )}
          </div>
        ) : activeTab === 'tvplus' ? (
          <>
            {/* Featured Carousel Banner */}
            <div
              className={`relative rounded-3xl overflow-hidden bg-linear-to-r ${featured.gradient} text-white p-6 sm:p-8 min-h-64 flex flex-col justify-between shadow-xl`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-black/45 text-[10px] font-extrabold uppercase tracking-wider">
                  Featured
                </span>

                <div className="flex items-center gap-2 bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-full">
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedIdx((i) => (i - 1 + FEATURED_SHOWS.length) % FEATURED_SHOWS.length)
                    }
                    className="p-0.5 hover:opacity-75 cursor-pointer"
                    aria-label="Previous featured"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <div className="flex items-center gap-1">
                    {FEATURED_SHOWS.map((s, idx) => (
                      <span
                        key={s.id}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === featuredIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeaturedIdx((i) => (i + 1) % FEATURED_SHOWS.length)}
                    className="p-0.5 hover:opacity-75 cursor-pointer"
                    aria-label="Next featured"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              <div className="max-w-lg space-y-2.5 pt-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  {featured.tag}
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {featured.title}
                </h1>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {featured.desc}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActivePlayer({ title: `${featured.title} — Trailer`, ytId: featured.ytId })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm font-bold shadow hover:bg-slate-100 transition cursor-pointer"
                  >
                    <Play size={15} className="fill-slate-900" /> Play Trailer
                  </button>
                  <button
                    type="button"
                    onClick={(e) => toggleUpNext(featured, e)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    {isInUpNext(featured.id) ? (
                      <>
                        <Check size={15} className="text-emerald-400" /> In Up Next
                      </>
                    ) : (
                      <>
                        <Plus size={15} /> Add to Up Next
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Apple Originals */}
            <div className="space-y-3">
              <h3 className="text-base font-bold">Apple Originals</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {APPLE_ORIGINALS.map((show) => {
                  const queued = isInUpNext(show.id)
                  return (
                    <div
                      key={show.id}
                      onClick={() => setActivePlayer({ title: show.title, ytId: show.ytId })}
                      className="group cursor-pointer space-y-1.5"
                    >
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
                        <img
                          src={`https://i.ytimg.com/vi/${show.ytId}/hqdefault.jpg`}
                          alt={show.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          type="button"
                          onClick={(e) => toggleUpNext(show, e)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
                        >
                          {queued ? <Check size={13} className="text-emerald-400" /> : <Plus size={13} />}
                        </button>
                      </div>
                      <p className="text-xs font-bold truncate">{show.title}</p>
                      <p className={`text-[11px] truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {show.subtitle}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* More Like Severance */}
            <div className="space-y-3">
              <h3 className="text-base font-bold">More Like Severance</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {MORE_SHOWS.map((show) => {
                  const queued = isInUpNext(show.id)
                  return (
                    <div
                      key={show.id}
                      onClick={() => setActivePlayer({ title: show.title, ytId: show.ytId })}
                      className="group cursor-pointer space-y-1.5"
                    >
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
                        <img
                          src={`https://i.ytimg.com/vi/${show.ytId}/hqdefault.jpg`}
                          alt={show.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          type="button"
                          onClick={(e) => toggleUpNext(show, e)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
                        >
                          {queued ? <Check size={13} className="text-emerald-400" /> : <Plus size={13} />}
                        </button>
                      </div>
                      <p className="text-xs font-bold truncate">{show.title}</p>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {show.rating} ★ • TV Show
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        ) : activeTab === 'store' ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold">Movie Store</h2>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Stream featured cinema trailers and free YouTube collections.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STORE_MOVIES.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setActivePlayer({ title: m.title, ytId: m.ytId })}
                  className="group cursor-pointer space-y-2"
                >
                  <div className={`relative aspect-2/3 rounded-2xl overflow-hidden bg-linear-to-b ${m.color} shadow-lg`}>
                    <img
                      src={`https://i.ytimg.com/vi/${m.ytId}/hqdefault.jpg`}
                      alt={m.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-x-3 bottom-3">
                      <span className="block w-full py-1.5 rounded-xl bg-white/95 text-slate-900 text-center text-xs font-bold shadow opacity-0 group-hover:opacity-100 transition">
                        Stream Free
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold truncate">{m.title}</p>
                    <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      Free Stream
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Up Next Queue */
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Your Up Next Queue</h2>
            {upNext.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <p className={`text-sm italic ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Your queue is empty. Go to Apple TV+ or Movies to add videos to your list.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {upNext.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setActivePlayer({ title: item.title, ytId: item.ytId })}
                    className={`rounded-2xl border overflow-hidden cursor-pointer transition ${
                      isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <div className="relative aspect-video bg-slate-900">
                      <img
                        src={`https://i.ytimg.com/vi/${item.ytId}/hqdefault.jpg`}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={(e) => toggleUpNext(item, e)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-rose-600 transition cursor-pointer"
                        title="Remove from Up Next"
                      >
                        <X size={13} />
                      </button>
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-bold truncate">{item.title}</p>
                      <p className={`text-[11px] truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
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
            className={`w-full max-w-md max-h-full overflow-y-auto rounded-2xl border shadow-2xl p-5 space-y-4 ${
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
                { val: '864', label: 'Followers' },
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
                  <Tv size={14} className="text-blue-500" /> Apple TV+ Subscription
                </span>
                <span className="text-emerald-500 font-bold">Active</span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5">
                <span className="flex items-center gap-2 font-semibold">
                  <Sparkles size={14} className="text-purple-500" /> Playback Quality
                </span>
                <span className="opacity-65">Auto (4K)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── On-Demand YouTube Video Player Modal ── */}
      {activePlayer && (
        <div
          className="absolute inset-0 z-50 bg-black/90 flex flex-col"
          onClick={() => setActivePlayer(null)}
        >
          <div
            className="flex items-center justify-between px-4 py-3 text-white bg-black/60"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                YouTube Stream
              </p>
              <h3 className="text-sm font-bold truncate">{activePlayer.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => setActivePlayer(null)}
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              aria-label="Close video player"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 p-2 sm:p-4" onClick={(e) => e.stopPropagation()}>
            <iframe
              title={activePlayer.title}
              src={`https://www.youtube.com/embed/${activePlayer.ytId}?autoplay=1&rel=0`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-xl border-0 bg-black"
            />
          </div>
        </div>
      )}
    </div>
  )
}
