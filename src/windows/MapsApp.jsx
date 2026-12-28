import { useCallback, useEffect, useState } from 'react'
import {
  Compass,
  Layers,
  LocateFixed,
  MapPin,
  Menu,
  Minus,
  Navigation,
  Plus,
  Route,
  Search,
  ExternalLink,
  Sun,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const STORAGE_FAVORITES_KEY = 'prince_macos_maps_favorites_v1'
const STORAGE_MODE_KEY = 'prince_macos_maps_mode_v1'

const MAP_MODES = [
  { id: 'm', label: 'Standard' },
  { id: 'k', label: 'Satellite' },
  { id: 'h', label: 'Hybrid' },
]

const DEFAULT_PLACES = [
  {
    id: 'mumbai',
    name: 'Mumbai',
    region: 'Maharashtra, India',
    lat: 19.076,
    lon: 72.8777,
    description:
      "Prince's featured hub. The financial powerhouse and entertainment capital of India, situated on the coastal edge of the Arabian Sea.",
    landmarks: ['Gateway of India', 'Marine Drive', 'Bandra-Worli Sea Link'],
  },
  {
    id: 'delhi',
    name: 'New Delhi',
    region: 'Delhi, India',
    lat: 28.6139,
    lon: 77.209,
    description:
      'The vibrant capital city of India, blending historic Mughal monuments with modern tech hubs.',
    landmarks: ['India Gate', 'Connaught Place', 'Lotus Temple'],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan, India',
    lat: 26.9124,
    lon: 75.7873,
    description:
      'The Pink City, famous for royal palaces, forts, and rich Rajasthani heritage.',
    landmarks: ['Hawa Mahal', 'Amber Fort', 'City Palace'],
  },
]

export default function MapsApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAVORITES_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PLACES
  })

  const [mapMode, setMapMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MODE_KEY)
      return saved === 'm' || saved === 'k' || saved === 'h' ? saved : 'm'
    } catch {
      return 'm'
    }
  })

  const [selectedId, setSelectedId] = useState(() => favorites[0]?.id || 'mumbai')
  const [sidebarTab, setSidebarTab] = useState('explore')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [zoom, setZoom] = useState(12)
  const [ctrlPressed, setCtrlPressed] = useState(false)
  const [locating, setLocating] = useState(false)
  const [weatherSummary, setWeatherSummary] = useState(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      // ignore storage errors
    }
  }, [favorites])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MODE_KEY, mapMode)
    } catch {
      // ignore storage errors
    }
  }, [mapMode])

  // Track Ctrl key so Ctrl + Scroll works smoothly even over the map iframe
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Control') setCtrlPressed(true)
    }
    const onKeyUp = (e) => {
      if (e.key === 'Control') setCtrlPressed(false)
    }
    const onBlur = () => setCtrlPressed(false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [])

  const activePlace = favorites.find((p) => p.id === selectedId) || favorites[0]

  // Fetch quick live weather for the active place
  useEffect(() => {
    if (!activePlace) return
    let cancelled = false
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${activePlace.lat}&longitude=${activePlace.lon}&current=temperature_2m,weather_code`
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.current) return
        const temp = Math.round(data.current.temperature_2m)
        const code = data.current.weather_code
        const label =
          code === 0
            ? 'Clear Sky'
            : code <= 3
            ? 'Partly Cloudy'
            : code >= 61
            ? 'Rainy'
            : 'Cloudy'
        setWeatherSummary(`${temp}°C • ${label}`)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [activePlace?.lat, activePlace?.lon])

  // Debounced search via Open-Meteo Geocoding API
  useEffect(() => {
    const q = searchQuery.trim()
    if (q.length < 2) {
      setSearchResults([])
      return
    }
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`
        )
        if (res.ok) {
          const json = await res.json()
          setSearchResults(json.results || [])
        }
      } catch {
        setSearchResults([])
      } finally {
        setSearching(false)
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  // Detect user's live location when clicking the location icon
  const handleLocateUser = useCallback(() => {
    setLocating(true)

    const applyCoords = async (lat, lon, fallbackName = 'My Live Location') => {
      let cityName = fallbackName
      let regionName = `${lat.toFixed(3)}, ${lon.toFixed(3)}`
      try {
        const rev = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
        )
        if (rev.ok) {
          const info = await rev.json()
          cityName = info.city || info.locality || info.principalSubdivision || fallbackName
          regionName = [info.principalSubdivision, info.countryName].filter(Boolean).join(', ') || regionName
        }
      } catch {
        // ignore reverse geocode error
      }

      const livePlace = {
        id: 'my-live-location',
        name: cityName,
        region: regionName,
        lat,
        lon,
        isLiveLocation: true,
        description: `Your live detected location (${lat.toFixed(4)}, ${lon.toFixed(4)}).`,
        landmarks: ['Current GPS Position', cityName],
      }

      setFavorites((prev) => {
        const withoutOld = prev.filter((p) => p.id !== 'my-live-location')
        return [livePlace, ...withoutOld]
      })
      setSelectedId('my-live-location')
      setZoom(14)
      setLocating(false)
    }

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => applyCoords(pos.coords.latitude, pos.coords.longitude),
        async () => {
          try {
            const ipRes = await fetch('https://ipapi.co/json/')
            if (ipRes.ok) {
              const ip = await ipRes.json()
              if (ip.latitude && ip.longitude) {
                await applyCoords(ip.latitude, ip.longitude, ip.city || 'My Live Location')
                return
              }
            }
          } catch {
            // ignore IP fallback error
          }
          setLocating(false)
        },
        { enableHighAccuracy: true, timeout: 6000 }
      )
    } else {
      setLocating(false)
    }
  }, [])

  const handleSelectSearchResult = (item) => {
    const id = `place-${item.id || `${item.latitude}-${item.longitude}`}`
    const place = {
      id,
      name: item.name,
      region: [item.admin1, item.country].filter(Boolean).join(', '),
      lat: item.latitude,
      lon: item.longitude,
      description: `${item.name} — explored via Maps Search.`,
      landmarks: [item.admin1 || item.name, item.country || 'Landmark'].filter(Boolean),
    }
    setFavorites((prev) => (prev.some((p) => p.id === id) ? prev : [place, ...prev]))
    setSelectedId(id)
    setZoom(12)
    setSearchQuery('')
    setSearchResults([])
    setSidebarOpen(false)
  }

  const handleCycleMapMode = () => {
    const idx = MAP_MODES.findIndex((m) => m.id === mapMode)
    const next = MAP_MODES[(idx + 1) % MAP_MODES.length]
    setMapMode(next.id)
  }

  const handleMapWheel = (e) => {
    if (!e.ctrlKey) return
    e.preventDefault()
    setZoom((z) => Math.min(20, Math.max(3, z + (e.deltaY < 0 ? 1 : -1))))
  }

  const currentModeLabel = MAP_MODES.find((m) => m.id === mapMode)?.label || 'Standard'
  const embedSrc = activePlace
    ? `https://maps.google.com/maps?q=${activePlace.lat},${activePlace.lon}&z=${zoom}&t=${mapMode}&output=embed`
    : ''
  const externalMapUrl = activePlace
    ? `https://www.google.com/maps/@${activePlace.lat},${activePlace.lon},${zoom}z`
    : 'https://www.google.com/maps'

  return (
    <div
      className={`relative flex flex-col select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-245 max-w-[95vw] h-145 max-h-[82vh]'
      } ${isDark ? 'bg-[#181a22] text-gray-100' : 'bg-white text-slate-900'}`}
    >
      {/* ── Top Maps Toolbar ── */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b shrink-0 ${
          isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            className={`md:hidden p-1.5 rounded-lg transition cursor-pointer ${
              isDark ? 'hover:bg-white/10 text-gray-200' : 'hover:bg-slate-100 text-slate-700'
            }`}
            aria-label="Toggle Maps Sidebar"
          >
            <Menu size={18} />
          </button>
          <Compass size={18} className="text-blue-500" />
          <span className="text-sm font-bold">Maps</span>
          <span
            className={`hidden sm:inline-block ml-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              isDark ? 'bg-white/10 text-gray-300' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {currentModeLabel} • Zoom {zoom}x
          </span>
        </div>

        {/* Top-Right Controls: Recenter, User Live Location, Map Mode Switch */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom(12)}
            title="Reset Zoom"
            aria-label="Reset Zoom"
            className={`p-2 rounded-lg transition cursor-pointer ${
              isDark ? 'hover:bg-white/10 text-blue-400' : 'hover:bg-slate-100 text-blue-600'
            }`}
          >
            <Navigation size={17} />
          </button>

          <button
            type="button"
            onClick={handleLocateUser}
            title="Show My Live Location"
            aria-label="Show My Live Location"
            className={`p-2 rounded-lg transition cursor-pointer ${
              activePlace?.isLiveLocation
                ? 'bg-blue-500/15 text-blue-500'
                : isDark
                ? 'hover:bg-white/10 text-gray-300'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <LocateFixed size={18} className={locating ? 'animate-spin text-blue-500' : ''} />
          </button>

          <button
            type="button"
            onClick={handleCycleMapMode}
            title={`Switch Map Mode (Current: ${currentModeLabel})`}
            aria-label="Switch Map Mode"
            className={`p-2 rounded-lg transition cursor-pointer ${
              mapMode !== 'm'
                ? 'bg-blue-500/15 text-blue-500'
                : isDark
                ? 'hover:bg-white/10 text-gray-300'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Layers size={18} />
          </button>
        </div>
      </div>

      {/* ── Main Split: Sidebar + Map Canvas ── */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/45 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          } absolute md:static inset-y-0 left-0 z-30 w-72 shrink-0 flex flex-col border-r transition-transform duration-200 overflow-y-auto p-3.5 space-y-3.5 ${
            isDark ? 'bg-[#161820] border-white/10' : 'bg-[#f8fafc] border-slate-200'
          }`}
        >
          {/* Search Input */}
          <div className="relative">
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm ${
                isDark
                  ? 'bg-[#222532] border-white/10 text-gray-100'
                  : 'bg-slate-200/70 border-transparent text-slate-900'
              }`}
            >
              <Search size={15} className="opacity-55 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Maps"
                className="w-full bg-transparent outline-none text-sm placeholder:opacity-65"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('')
                    setSearchResults([])
                  }}
                  className="opacity-60 hover:opacity-100"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {(searchResults.length > 0 || searching) && (
              <div
                className={`absolute left-0 right-0 top-11 z-40 rounded-xl border shadow-xl overflow-hidden max-h-56 overflow-y-auto ${
                  isDark ? 'bg-[#232634] border-white/15' : 'bg-white border-slate-200'
                }`}
              >
                {searching ? (
                  <div className="px-3 py-2 text-xs opacity-60">Searching...</div>
                ) : (
                  searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSearchResult(item)}
                      className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between transition cursor-pointer ${
                        isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-medium truncate">{item.name}</span>
                      <span className="text-xs opacity-60 ml-2 shrink-0">
                        {[item.admin1, item.country].filter(Boolean).slice(0, 2).join(', ')}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Explore / Directions Switcher */}
          <div className={`grid grid-cols-2 p-1 rounded-xl ${isDark ? 'bg-[#222532]' : 'bg-slate-200/75'}`}>
            {['explore', 'directions'].map((tab) => {
              const active = sidebarTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSidebarTab(tab)}
                  className={`py-1.5 rounded-lg text-xs sm:text-sm font-semibold capitalize transition cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-[#2e3242] text-white shadow-xs'
                        : 'bg-white text-slate-900 shadow-xs'
                      : isDark
                      ? 'text-gray-400 hover:text-gray-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>

          {sidebarTab === 'explore' ? (
            <>
              {/* Favorites */}
              <div className="space-y-1.5">
                <p className={`text-[11px] font-bold uppercase tracking-wider px-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  Favorites
                </p>
                <div className="space-y-1.5">
                  {favorites.map((place) => {
                    const active = place.id === activePlace?.id
                    return (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(place.id)
                          setSidebarOpen(false)
                        }}
                        className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl text-left transition cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-blue-500/15 ring-1 ring-blue-500/30'
                              : 'bg-blue-50 ring-1 ring-blue-200'
                            : isDark
                            ? 'hover:bg-white/5'
                            : 'hover:bg-white'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                          {place.isLiveLocation ? <LocateFixed size={16} /> : <MapPin size={16} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold truncate">{place.name}</p>
                          <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            {place.region}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active Place Detail Card */}
              {activePlace && (
                <div
                  className={`rounded-2xl border p-4 space-y-3 ${
                    isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200 shadow-xs'
                  }`}
                >
                  <div>
                    <h3 className="text-base font-bold">{activePlace.name}</h3>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      {activePlace.region}
                    </p>
                  </div>

                  {weatherSummary && (
                    <div className="flex items-center gap-1.5 text-xs font-medium text-amber-500">
                      <Sun size={14} />
                      <span>{weatherSummary}</span>
                    </div>
                  )}

                  <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                    {activePlace.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSidebarTab('directions')}
                    className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Route size={16} /> Directions
                  </button>

                  {activePlace.landmarks?.length > 0 && (
                    <div className="pt-1 space-y-1.5">
                      <p className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        Landmarks
                      </p>
                      {activePlace.landmarks.map((lm, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <MapPin size={13} className="text-blue-500 shrink-0" />
                          <span className="truncate">{lm}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Directions Card */
            <div
              className={`rounded-2xl border p-4 space-y-4 ${
                isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center shrink-0">
                  <Route size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold">Directions</h3>
                  <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    To {activePlace?.name}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-l-2 border-blue-500/30 ml-2 pl-3.5 text-xs">
                {[
                  `Start from your current location`,
                  `Head toward ${activePlace?.name} main highway`,
                  `Follow city center signs for ${activePlace?.region}`,
                  `Arrive at ${activePlace?.name}`,
                ].map((step, idx) => (
                  <div key={idx} className="relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 absolute -left-5 top-0.5 ring-4 ring-blue-500/15" />
                    <p className="font-bold">Step {idx + 1}</p>
                    <p className={`mt-0.5 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Right Interactive Map Container */}
        <div
          className="relative flex-1 min-w-0 h-full overflow-hidden bg-slate-200"
          onWheel={handleMapWheel}
        >
          <iframe
            title="Interactive Map"
            src={embedSrc}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Transparent overlay while Ctrl is held so Ctrl + Scroll reliably zooms */}
          {ctrlPressed && (
            <div
              onWheel={handleMapWheel}
              className="absolute inset-0 z-20 bg-transparent cursor-zoom-in flex items-start justify-center pt-4"
            >
              <span className="px-3 py-1 rounded-full bg-black/75 text-white text-xs font-semibold shadow-lg">
                Ctrl + Scroll to Zoom ({zoom}x)
              </span>
            </div>
          )}

          {/* Open in Maps floating pill */}
          <a
            href={externalMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-md border transition ${
              isDark
                ? 'bg-[#20232e]/95 border-white/15 text-gray-100 hover:bg-[#2a2e3c]'
                : 'bg-white/95 border-slate-200 text-slate-800 hover:bg-white'
            }`}
          >
            <span>Open in Maps</span>
            <ExternalLink size={13} />
          </a>

          {/* Zoom + / - Controls */}
          <div
            className={`absolute bottom-7 right-3 z-10 flex flex-col rounded-xl border shadow-md overflow-hidden ${
              isDark ? 'bg-[#20232e]/95 border-white/15 text-gray-100' : 'bg-white/95 border-slate-200 text-slate-800'
            }`}
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(20, z + 1))}
              className={`p-2 transition cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
              aria-label="Zoom in"
              title="Zoom in (or Ctrl + Scroll)"
            >
              <Plus size={16} />
            </button>
            <div className={`border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`} />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(3, z - 1))}
              className={`p-2 transition cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
              aria-label="Zoom out"
              title="Zoom out (or Ctrl + Scroll)"
            >
              <Minus size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
