import { useCallback, useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Compass,
  LocateFixed,
  Menu,
  Moon,
  Search,
  Sun,
  Sunrise,
  Sunset,
  Trash2,
  Wind,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const STORAGE_CITIES_KEY = 'prince_macos_weather_cities_v1'
const STORAGE_UNIT_KEY = 'prince_macos_weather_unit_v1'

const DEFAULT_CITIES = [
  { id: 'delhi', name: 'Delhi', country: 'India', lat: 28.6139, lon: 77.209 },
  { id: 'lucknow', name: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462 },
  { id: 'jaipur', name: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873 },
]

// Map WMO weather codes from Open-Meteo to label + icon key
const getWeatherMeta = (code, isDay = 1) => {
  if (code === 0) return { label: isDay ? 'Clear Sky' : 'Clear Night', icon: isDay ? 'sun' : 'moon', tone: isDay ? 'clear' : 'night' }
  if (code === 1 || code === 2) return { label: 'Partly Cloudy', icon: isDay ? 'cloud-sun' : 'cloud', tone: 'cloudy' }
  if (code === 3) return { label: 'Overcast', icon: 'cloud', tone: 'cloudy' }
  if (code === 45 || code === 48) return { label: 'Smoky Haze', icon: 'fog', tone: 'cloudy' }
  if (code >= 51 && code <= 57) return { label: 'Light Drizzle', icon: 'drizzle', tone: 'rain' }
  if (code >= 61 && code <= 67) return { label: 'Light Rain Shower', icon: 'rain', tone: 'rain' }
  if (code >= 71 && code <= 77) return { label: 'Snowfall', icon: 'snow', tone: 'cloudy' }
  if (code >= 80 && code <= 82) return { label: 'Rain Showers', icon: 'rain', tone: 'rain' }
  if (code >= 95) return { label: 'Thunderstorm', icon: 'storm', tone: 'rain' }
  return { label: 'Partly Cloudy', icon: 'cloud-sun', tone: 'cloudy' }
}

function WeatherIcon({ icon, size = 20, className = '' }) {
  switch (icon) {
    case 'sun':
      return <Sun size={size} className={`text-amber-300 ${className}`} />
    case 'moon':
      return <Moon size={size} className={`text-indigo-200 ${className}`} />
    case 'cloud-sun':
      return <CloudSun size={size} className={`text-amber-200 ${className}`} />
    case 'fog':
      return <CloudFog size={size} className={`text-slate-200 ${className}`} />
    case 'drizzle':
      return <CloudDrizzle size={size} className={`text-sky-300 ${className}`} />
    case 'rain':
      return <CloudRain size={size} className={`text-sky-300 ${className}`} />
    case 'snow':
      return <CloudSnow size={size} className={`text-cyan-100 ${className}`} />
    case 'storm':
      return <CloudLightning size={size} className={`text-yellow-300 ${className}`} />
    default:
      return <Cloud size={size} className={`text-white/95 ${className}`} />
  }
}

const toF = (c) => Math.round((c * 9) / 5 + 32)

const getWindCardinal = (deg = 0) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return dirs[Math.round(deg / 45) % 8]
}

const getUvLabel = (uv = 0) => {
  if (uv <= 2) return 'Low'
  if (uv <= 5) return 'Moderate'
  if (uv <= 7) return 'High'
  if (uv <= 10) return 'Very High'
  return 'Extreme'
}

const getAqiLabel = (aqi = 0) => {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Sensitive'
  if (aqi <= 200) return 'Unhealthy'
  return 'Very Unhealthy'
}

async function fetchWeatherForCoords(lat, lon) {
  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,is_day&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto&forecast_days=10`
  const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`

  const [forecastRes, aqiRes] = await Promise.all([
    fetch(forecastUrl),
    fetch(aqiUrl).catch(() => null),
  ])

  if (!forecastRes.ok) throw new Error('Failed to fetch forecast')
  const forecast = await forecastRes.json()
  let aqi = null
  if (aqiRes && aqiRes.ok) {
    const aqiJson = await aqiRes.json()
    aqi = aqiJson?.current?.us_aqi ?? null
  }
  return { forecast, aqi }
}

export default function WeatherApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [unitMode, setUnitMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_UNIT_KEY)
      return saved === 'C' || saved === 'F' || saved === 'Both' ? saved : 'Both'
    } catch {
      return 'Both'
    }
  })

  const [cities, setCities] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CITIES_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CITIES
  })

  const [selectedCityId, setSelectedCityId] = useState(() => cities[0]?.id || 'delhi')
  const [weatherCache, setWeatherCache] = useState({})
  const [loadingCityId, setLoadingCityId] = useState(null)
  const [locationStatus, setLocationStatus] = useState('idle') // idle | locating | ready | denied
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UNIT_KEY, unitMode)
    } catch {
      // ignore storage errors
    }
  }, [unitMode])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CITIES_KEY, JSON.stringify(cities))
    } catch {
      // ignore storage errors
    }
  }, [cities])

  const loadCityWeather = useCallback(async (city) => {
    if (!city) return
    setLoadingCityId(city.id)
    try {
      const data = await fetchWeatherForCoords(city.lat, city.lon)
      setWeatherCache((prev) => ({ ...prev, [city.id]: data }))
    } catch (err) {
      console.error('Weather fetch error:', err)
    } finally {
      setLoadingCityId((curr) => (curr === city.id ? null : curr))
    }
  }, [])

  // Fetch weather for all saved cities on mount / when new city added
  useEffect(() => {
    cities.forEach((c) => {
      if (!weatherCache[c.id]) {
        loadCityWeather(c)
      }
    })
  }, [cities, weatherCache, loadCityWeather])

  // Detect user's live location
  const detectUserLocation = useCallback(async (selectAfter = true) => {
    setLocationStatus('locating')

    const applyCoords = async (lat, lon, fallbackName = 'My Location') => {
      let cityName = fallbackName
      try {
        const rev = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
        )
        if (rev.ok) {
          const info = await rev.json()
          cityName = info.city || info.locality || info.principalSubdivision || fallbackName
        }
      } catch {
        // ignore reverse-geocode failure
      }

      const myLocCity = {
        id: 'my-location',
        name: cityName,
        country: 'Current Location',
        lat,
        lon,
        isCurrentLocation: true,
      }

      setCities((prev) => {
        const withoutOld = prev.filter((c) => c.id !== 'my-location')
        return [myLocCity, ...withoutOld]
      })
      if (selectAfter) setSelectedCityId('my-location')
      setLocationStatus('ready')
      loadCityWeather(myLocCity)
    }

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          applyCoords(pos.coords.latitude, pos.coords.longitude, 'My Location')
        },
        async () => {
          // Fallback to IP-based location if browser geolocation is denied/unavailable
          try {
            const ipRes = await fetch('https://ipapi.co/json/')
            if (ipRes.ok) {
              const ipData = await ipRes.json()
              if (ipData.latitude && ipData.longitude) {
                await applyCoords(ipData.latitude, ipData.longitude, ipData.city || 'My Location')
                return
              }
            }
          } catch {
            // ignore IP fallback error
          }
          setLocationStatus('denied')
        },
        { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
      )
    } else {
      setLocationStatus('denied')
    }
  }, [loadCityWeather])

  // Auto-detect user location on first open
  useEffect(() => {
    detectUserLocation(true)
  }, [detectUserLocation])

  // Debounced city search via Open-Meteo Geocoding API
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
    }, 320)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const handleAddSearchCity = (item) => {
    const id = `city-${item.id || `${item.latitude}-${item.longitude}`}`
    const newCity = {
      id,
      name: item.name,
      country: item.country || item.admin1 || '',
      lat: item.latitude,
      lon: item.longitude,
    }
    setCities((prev) => (prev.some((c) => c.id === id) ? prev : [...prev, newCity]))
    setSelectedCityId(id)
    setSearchQuery('')
    setSearchResults([])
    setSidebarOpen(false)
    loadCityWeather(newCity)
  }

  const handleRemoveCity = (id, e) => {
    e.stopPropagation()
    setCities((prev) => {
      const next = prev.filter((c) => c.id !== id)
      if (selectedCityId === id && next.length > 0) {
        setSelectedCityId(next[0].id)
      }
      return next
    })
  }

  const activeCity = cities.find((c) => c.id === selectedCityId) || cities[0]
  const activeWeather = activeCity ? weatherCache[activeCity.id] : null
  const forecast = activeWeather?.forecast
  const current = forecast?.current
  const daily = forecast?.daily
  const hourly = forecast?.hourly
  const aqi = activeWeather?.aqi

  const currentTempC = current ? Math.round(current.temperature_2m) : null
  const currentMeta = current ? getWeatherMeta(current.weather_code, current.is_day) : getWeatherMeta(1, 1)

  const todayHighC = daily?.temperature_2m_max?.[0] != null ? Math.round(daily.temperature_2m_max[0]) : null
  const todayLowC = daily?.temperature_2m_min?.[0] != null ? Math.round(daily.temperature_2m_min[0]) : null

  const formatMainTemp = (c) => {
    if (c == null) return '--'
    if (unitMode === 'F') return `${toF(c)}°`
    return `${c}°`
  }

  const formatSubTemp = (c) => {
    if (c == null) return ''
    if (unitMode === 'Both') return `${toF(c)}°F`
    return ''
  }

  const formatInlineTemp = (c) => {
    if (c == null) return '--'
    if (unitMode === 'C') return `${c}°C`
    if (unitMode === 'F') return `${toF(c)}°F`
    return `${c}°C / ${toF(c)}°F`
  }

  // Build next 24 hours starting from current hour
  const hourlyItems = useMemo(() => {
    if (!hourly?.time) return []
    const nowIsoPrefix = dayjs().format('YYYY-MM-DDTHH')
    let startIdx = hourly.time.findIndex((t) => t.startsWith(nowIsoPrefix))
    if (startIdx < 0) startIdx = 0
    return hourly.time.slice(startIdx, startIdx + 24).map((timeStr, idx) => {
      const code = hourly.weather_code?.[startIdx + idx] ?? 1
      const tempC = Math.round(hourly.temperature_2m?.[startIdx + idx] ?? 0)
      const hr = dayjs(timeStr).hour()
      const isDayHr = hr >= 6 && hr <= 18 ? 1 : 0
      return {
        label: idx === 0 ? 'Now' : dayjs(timeStr).format('h A'),
        tempC,
        icon: getWeatherMeta(code, isDayHr).icon,
      }
    })
  }, [hourly])

  // Build 10-day forecast items + global min/max for range bars
  const dailyItems = useMemo(() => {
    if (!daily?.time) return []
    const mins = daily.temperature_2m_min.map((v) => Math.round(v))
    const maxs = daily.temperature_2m_max.map((v) => Math.round(v))
    const globalMin = Math.min(...mins)
    const globalMax = Math.max(...maxs)
    const span = Math.max(1, globalMax - globalMin)

    return daily.time.map((dateStr, idx) => {
      const minC = mins[idx]
      const maxC = maxs[idx]
      const leftPct = ((minC - globalMin) / span) * 100
      const widthPct = Math.max(12, ((maxC - minC) / span) * 100)
      return {
        label: idx === 0 ? 'Today' : dayjs(dateStr).format('ddd'),
        minC,
        maxC,
        leftPct,
        widthPct,
        icon: getWeatherMeta(daily.weather_code?.[idx] ?? 1, 1).icon,
      }
    })
  }, [daily])

  const uvValue = daily?.uv_index_max?.[0] != null ? Math.round(daily.uv_index_max[0]) : 3
  const windMph = current?.wind_speed_10m != null ? Math.round(current.wind_speed_10m * 0.621371) : 0
  const windDeg = current?.wind_direction_10m ?? 0
  const sunriseStr = daily?.sunrise?.[0] ? dayjs(daily.sunrise[0]).format('hh:mm A') : '06:00 AM'
  const sunsetStr = daily?.sunset?.[0] ? dayjs(daily.sunset[0]).format('hh:mm A') : '06:00 PM'
  const aqiVal = aqi ?? 52

  const skyGradient =
    currentMeta.tone === 'clear'
      ? 'from-[#2b6cb0] via-[#4a89c8] to-[#74a9db]'
      : currentMeta.tone === 'night'
      ? 'from-[#0f172a] via-[#1e293b] to-[#334155]'
      : currentMeta.tone === 'rain'
      ? 'from-[#334155] via-[#475569] to-[#64748b]'
      : 'from-[#4b5e73] via-[#5e7187] to-[#728499]'

  return (
    <div
      className={`relative flex select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-[540px] rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-[940px] max-w-[94vw] h-[590px] max-h-[82vh]'
      } ${isDark ? 'bg-[#161820] text-gray-100' : 'bg-[#f1f4f8] text-slate-900'}`}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/45 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Left Sidebar: Search + Cities ── */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } absolute md:static inset-y-0 left-0 z-30 w-72 shrink-0 flex flex-col border-r transition-transform duration-200 ${
          isDark
            ? 'bg-[#181b23] border-white/10'
            : 'bg-[#f4f6f9] border-slate-200'
        }`}
      >
        {/* Search Box */}
        <div className="p-3.5 space-y-2 relative">
          <div className="flex items-center gap-2">
            <div
              className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border text-sm ${
                isDark
                  ? 'bg-[#222633] border-white/10 text-gray-100'
                  : 'bg-white border-slate-200 text-slate-800 shadow-xs'
              }`}
            >
              <Search size={16} className="opacity-55 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cities"
                className="w-full bg-transparent outline-none text-sm placeholder:opacity-60"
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

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-2 rounded-lg opacity-75 hover:opacity-100"
              aria-label="Close cities sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Search Dropdown */}
          {(searchResults.length > 0 || searching) && (
            <div
              className={`absolute left-3.5 right-3.5 top-14 z-40 rounded-xl border shadow-xl overflow-hidden max-h-60 overflow-y-auto ${
                isDark
                  ? 'bg-[#232734] border-white/15'
                  : 'bg-white border-slate-200'
              }`}
            >
              {searching ? (
                <div className="px-3.5 py-2.5 text-xs opacity-65">Searching...</div>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAddSearchCity(item)}
                    className={`w-full text-left px-3.5 py-2.5 text-sm flex items-center justify-between transition cursor-pointer ${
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

        {/* Saved Cities List */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2">
          {cities.map((city) => {
            const cData = weatherCache[city.id]?.forecast
            const cTemp = cData?.current?.temperature_2m != null ? Math.round(cData.current.temperature_2m) : null
            const cHi = cData?.daily?.temperature_2m_max?.[0] != null ? Math.round(cData.daily.temperature_2m_max[0]) : null
            const cLo = cData?.daily?.temperature_2m_min?.[0] != null ? Math.round(cData.daily.temperature_2m_min[0]) : null
            const cCond = cData?.current ? getWeatherMeta(cData.current.weather_code, cData.current.is_day).label : 'Loading...'
            const isSelected = city.id === activeCity?.id

            return (
              <div
                key={city.id}
                onClick={() => {
                  setSelectedCityId(city.id)
                  setSidebarOpen(false)
                }}
                className={`group relative rounded-2xl px-3.5 py-3 cursor-pointer transition ${
                  isSelected
                    ? isDark
                      ? 'bg-[#2a2f3d] shadow-md ring-1 ring-white/15'
                      : 'bg-white shadow-sm ring-1 ring-slate-200/80'
                    : isDark
                    ? 'hover:bg-white/5'
                    : 'hover:bg-white/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      {city.isCurrentLocation && (
                        <LocateFixed size={13} className="text-blue-500 shrink-0" />
                      )}
                      <h3 className="text-base font-bold truncate">{city.name}</h3>
                    </div>
                    <p className={`text-xs mt-0.5 truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      {cCond}
                    </p>
                    <p className={`text-xs mt-1.5 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      {cHi != null && cLo != null ? `H:${formatMainTemp(cHi)} L:${formatMainTemp(cLo)}` : 'H:-- L:--'}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-3xl font-light leading-none">
                      {formatMainTemp(cTemp)}
                    </div>
                    {unitMode === 'Both' && cTemp != null && (
                      <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {toF(cTemp)}°F
                      </div>
                    )}
                  </div>
                </div>

                {!city.isCurrentLocation && cities.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => handleRemoveCity(city.id, e)}
                    aria-label={`Remove ${city.name}`}
                    className="opacity-0 group-hover:opacity-100 absolute -top-1.5 -right-1.5 p-1 rounded-full bg-red-500 text-white shadow transition cursor-pointer"
                  >
                    <Trash2 size={11} />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </aside>

      {/* ── Right Weather Detail Panel ── */}
      <div className={`relative flex-1 min-w-0 overflow-y-auto bg-gradient-to-b ${skyGradient} text-white`}>
        {/* Subtle atmospheric overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_55%)]" />

        <div className="relative z-10 p-4 sm:p-6 space-y-5">
          {/* Top Controls Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 rounded-xl bg-black/25 hover:bg-black/35 backdrop-blur-md transition cursor-pointer"
                aria-label="Open cities"
              >
                <Menu size={18} />
              </button>
              <button
                type="button"
                onClick={() => detectUserLocation(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/25 hover:bg-black/35 backdrop-blur-md text-xs sm:text-sm font-medium transition cursor-pointer"
                title="Detect my current location"
              >
                <LocateFixed size={15} className={locationStatus === 'locating' ? 'animate-spin' : ''} />
                <span className="hidden sm:inline">
                  {locationStatus === 'locating' ? 'Locating...' : 'My Location'}
                </span>
              </button>
            </div>

            {/* Unit Toggle: Both | °C | °F */}
            <div className="inline-flex items-center p-1 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold">
              {['Both', 'C', 'F'].map((u) => {
                const active = unitMode === u
                return (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnitMode(u)}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      active ? 'bg-white text-slate-900 shadow-xs' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {u === 'Both' ? 'Both' : `°${u}`}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Hero City + Big Temp */}
          <div className="text-center py-2 space-y-1">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight drop-shadow-xs">
              {activeCity?.name || 'Weather'}
            </h1>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-6xl sm:text-7xl font-thin tracking-tight">
                {formatMainTemp(currentTempC)}
              </span>
              {unitMode !== 'F' && currentTempC != null && (
                <span className="text-2xl font-light opacity-80">C</span>
              )}
              {unitMode === 'F' && currentTempC != null && (
                <span className="text-2xl font-light opacity-80">F</span>
              )}
            </div>
            <p className="text-base sm:text-lg font-medium">{currentMeta.label}</p>
            {unitMode === 'Both' && currentTempC != null && (
              <p className="text-sm opacity-85">{toF(currentTempC)}°F</p>
            )}
            <p className="text-sm sm:text-base opacity-90 pt-0.5">
              {todayHighC != null && todayLowC != null
                ? `H: ${formatInlineTemp(todayHighC)}   L: ${formatInlineTemp(todayLowC)}`
                : loadingCityId === activeCity?.id
                ? 'Loading forecast...'
                : ''}
            </p>
          </div>

          {/* Hourly Forecast Card */}
          <div className="rounded-2xl bg-black/22 backdrop-blur-md border border-white/15 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-white/75 mb-3">
              Hourly Forecast
            </p>
            <div className="flex items-center gap-5 overflow-x-auto pb-1">
              {hourlyItems.map((h, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 shrink-0 min-w-[50px]">
                  <span className="text-xs sm:text-sm font-semibold">{h.label}</span>
                  <WeatherIcon icon={h.icon} size={22} />
                  <div className="text-center">
                    <div className="text-sm sm:text-base font-semibold">
                      {unitMode === 'F' ? `${toF(h.tempC)}°F` : `${h.tempC}°C`}
                    </div>
                    {unitMode === 'Both' && (
                      <div className="text-xs opacity-75">{toF(h.tempC)}°F</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bento Grid: 10-Day Forecast + UV, Wind, Sunrise/Sunset, AQI */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* 10-Day Forecast */}
            <div className="lg:col-span-6 rounded-2xl bg-black/22 backdrop-blur-md border border-white/15 p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-white/75">
                10-Day Forecast
              </p>
              <div className="divide-y divide-white/10">
                {dailyItems.map((d, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="w-14 text-sm sm:text-base font-semibold">{d.label}</span>
                    <WeatherIcon icon={d.icon} size={20} className="shrink-0" />
                    <div className="w-14 text-right text-xs sm:text-sm opacity-85">
                      <div>{unitMode === 'F' ? `${toF(d.minC)}°F` : `${d.minC}°C`}</div>
                      {unitMode === 'Both' && <div className="text-[11px] opacity-75">{toF(d.minC)}°F</div>}
                    </div>
                    <div className="flex-1 h-1.5 rounded-full bg-white/15 relative overflow-hidden min-w-[60px]">
                      <div
                        className="absolute inset-y-0 rounded-full bg-gradient-to-r from-sky-300 via-amber-300 to-orange-400"
                        style={{ left: `${d.leftPct}%`, width: `${d.widthPct}%` }}
                      />
                    </div>
                    <div className="w-14 text-right text-xs sm:text-sm font-semibold">
                      <div>{unitMode === 'F' ? `${toF(d.maxC)}°F` : `${d.maxC}°C`}</div>
                      {unitMode === 'Both' && <div className="text-[11px] opacity-75">{toF(d.maxC)}°F</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Metrics 2x2 Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* UV Index */}
              <div className="rounded-2xl bg-black/22 backdrop-blur-md border border-white/15 p-4 flex flex-col justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-wider text-white/75">UV Index</p>
                <div>
                  <div className="text-3xl sm:text-4xl font-semibold">{uvValue}</div>
                  <div className="text-base font-medium mt-0.5">{getUvLabel(uvValue)}</div>
                </div>
                <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-500 relative">
                  <span
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow border border-slate-300"
                    style={{ left: `calc(${Math.min(100, (uvValue / 11) * 100)}% - 7px)` }}
                  />
                </div>
              </div>

              {/* Wind */}
              <div className="rounded-2xl bg-black/22 backdrop-blur-md border border-white/15 p-4 flex flex-col justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-wider text-white/75 flex items-center gap-1.5">
                  <Wind size={14} /> Wind
                </p>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-3xl sm:text-4xl font-semibold">{windMph}</div>
                    <div className="text-sm font-medium opacity-85">mph</div>
                    <div className="text-xs opacity-75 mt-1">
                      {getWindCardinal(windDeg)} Direction
                    </div>
                  </div>
                  <div className="w-16 h-16 rounded-full border border-white/25 bg-white/5 flex items-center justify-center relative">
                    <Compass
                      size={28}
                      className="text-white/90 transition-transform"
                      style={{ transform: `rotate(${windDeg}deg)` }}
                    />
                  </div>
                </div>
              </div>

              {/* Sunrise & Sunset */}
              <div className="rounded-2xl bg-black/22 backdrop-blur-md border border-white/15 p-4 flex flex-col justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wider text-white/75">
                  Sunrise &amp; Sunset
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Sunrise size={22} className="text-amber-300 shrink-0" />
                    <div>
                      <div className="text-base sm:text-lg font-semibold">{sunriseStr}</div>
                      <div className="text-xs opacity-75">Sunrise</div>
                    </div>
                  </div>
                  <div className="border-t border-white/10" />
                  <div className="flex items-center gap-3">
                    <Sunset size={22} className="text-orange-300 shrink-0" />
                    <div>
                      <div className="text-base sm:text-lg font-semibold">{sunsetStr}</div>
                      <div className="text-xs opacity-75">Sunset</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Air Quality */}
              <div className="rounded-2xl bg-black/22 backdrop-blur-md border border-white/15 p-4 flex flex-col justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-wider text-white/75">
                  Air Quality
                </p>
                <div>
                  <div className="text-3xl sm:text-4xl font-semibold">{aqiVal}</div>
                  <div className="text-base font-medium mt-0.5">{getAqiLabel(aqiVal)}</div>
                </div>
                <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-yellow-400 to-red-500 relative">
                  <span
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow border border-slate-300"
                    style={{ left: `calc(${Math.min(100, (aqiVal / 200) * 100)}% - 7px)` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
