import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Award,
  Clock,
  Compass,
  Disc3,
  Heart,
  Library,
  ListMusic,
  Menu,
  Mic2,
  Music2,
  Pause,
  Play,
  Radio,
  Repeat,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'
import useMusicStore from '#store/music'

const STORAGE_LIKES_KEY = 'prince_macos_music_likes_v1'
const STORAGE_RECENT_KEY = 'prince_macos_music_recent_v1'

const TRACKS = [
  // English Music
  {
    id: 'en-1',
    title: 'What Is Love',
    artist: 'Melanie Ungar',
    album: 'What Is Love',
    category: 'English Music',
    durationLabel: '3:32',
    src: '/music/english/what-is-love.wav',
    color: 'from-rose-500 to-orange-500',
  },
  {
    id: 'en-2',
    title: 'Love Will Come Back Again',
    artist: 'Chaz Robinson',
    album: 'Chaz Robinson',
    category: 'English Music',
    durationLabel: '3:56',
    src: '/music/english/love-will-come-back.wav',
    color: 'from-amber-500 to-rose-600',
  },
  {
    id: 'en-3',
    title: 'Boys, Girls, Toys & Words',
    artist: 'Modern Pitch',
    album: 'Eye Of The Storm',
    category: 'English Music',
    durationLabel: '5:57',
    src: '/music/english/boys-girls-toys.wav',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    id: 'en-4',
    title: "Safe and Warm in Hunter's Arms",
    artist: 'Roller Genoa',
    album: 'Little Liar - Single',
    category: 'English Music',
    durationLabel: '4:03',
    src: '/music/english/safe-and-warm.wav',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'en-5',
    title: 'Set Me Free',
    artist: 'Chasing Eidolon',
    album: 'Chasing Eidolon',
    category: 'English Music',
    durationLabel: '5:37',
    src: '/music/english/set-me-free.wav',
    color: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'en-6',
    title: 'Horizons',
    artist: 'Train Room',
    album: 'Train Room',
    category: 'English Music',
    durationLabel: '3:39',
    src: '/music/english/horizons.wav',
    color: 'from-fuchsia-500 to-pink-600',
  },

  // Hindi Music
  {
    id: 'hi-1',
    title: 'Kesariya (Lo-Fi)',
    artist: 'Prince Studio',
    album: 'Brahmastra Vibes',
    category: 'Hindi Music',
    durationLabel: '3:24',
    src: '/music/hindi/kesariya-lofi.wav',
    color: 'from-orange-500 to-red-600',
  },
  {
    id: 'hi-2',
    title: 'Tum Hi Ho (Acoustic)',
    artist: 'Arijit Tribute',
    album: 'Aashiqui Sessions',
    category: 'Hindi Music',
    durationLabel: '3:45',
    src: '/music/hindi/tum-hi-ho-acoustic.wav',
    color: 'from-rose-600 to-pink-500',
  },
  {
    id: 'hi-3',
    title: 'Raataan Lambiyan (Chill)',
    artist: 'Bollywood Lo-Fi',
    album: 'Midnight Echoes',
    category: 'Hindi Music',
    durationLabel: '3:18',
    src: '/music/hindi/raataan-lambiyan.wav',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'hi-4',
    title: 'Shayad (Ambient)',
    artist: 'Indie Vibes',
    album: 'Love Aaj Kal',
    category: 'Hindi Music',
    durationLabel: '3:10',
    src: '/music/hindi/shayad-ambient.wav',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    id: 'hi-5',
    title: 'Apna Bana Le (Synth)',
    artist: 'Midnight Mix',
    album: 'Bhediya Lo-Fi',
    category: 'Hindi Music',
    durationLabel: '3:32',
    src: '/music/hindi/apna-bana-le.wav',
    color: 'from-amber-500 to-red-500',
  },
  {
    id: 'hi-6',
    title: 'Portfolio Ambient Theme',
    artist: 'Prince Teli',
    album: 'macOS Original',
    category: 'Hindi Music',
    durationLabel: '2:48',
    src: '/music/bg-music.mp3',
    color: 'from-red-500 to-rose-700',
  },
]

const formatSeconds = (sec) => {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function MusicApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [activeNav, setActiveNav] = useState('English Music')
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [currentTrackId, setCurrentTrackId] = useState(TRACKS[0].id)
  // Per-song lazy loading: loadedSrc stays null until the user actually clicks Play!
  const [loadedSrc, setLoadedSrc] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)

  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.75)
  const [muted, setMuted] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const [likes, setLikes] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_LIKES_KEY)
      return raw ? JSON.parse(raw) : { 'en-1': true }
    } catch {
      return { 'en-1': true }
    }
  })

  const [recentIds, setRecentIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_RECENT_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [eqBars, setEqBars] = useState([22, 35, 18, 42, 28, 48, 30, 24])
  const audioRef = useRef(null)
  const audioCtxRef = useRef(null)
  const analyserRef = useRef(null)
  const sourceRef = useRef(null)
  const setGlobalPlaying = useMusicStore((s) => s.setIsPlaying)
  const setGlobalBars = useMusicStore((s) => s.setBars)
  const resetGlobalBars = useMusicStore((s) => s.resetBars)

  useEffect(() => {
    setGlobalPlaying(isPlaying)
  }, [isPlaying, setGlobalPlaying])

  useEffect(() => {
    return () => {
      setGlobalPlaying(false)
      resetGlobalBars()
    }
  }, [setGlobalPlaying, resetGlobalBars])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify(likes))
    } catch {
      // ignore storage errors
    }
  }, [likes])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RECENT_KEY, JSON.stringify(recentIds))
    } catch {
      // ignore storage errors
    }
  }, [recentIds])

  // Real-time Web Audio API frequency analyser synced to current song's vibe
  useEffect(() => {
    if (!isPlaying) {
      setEqBars([18, 18, 18, 18, 18, 18, 18, 18])
      resetGlobalBars()
      return
    }

    const audioEl = audioRef.current
    if (audioEl && !analyserRef.current) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        if (AudioCtx) {
          const ctx = new AudioCtx()
          const analyser = ctx.createAnalyser()
          analyser.fftSize = 256
          analyser.smoothingTimeConstant = 0.78
          const source = ctx.createMediaElementSource(audioEl)
          source.connect(analyser)
          analyser.connect(ctx.destination)
          audioCtxRef.current = ctx
          analyserRef.current = analyser
          sourceRef.current = source
        }
      } catch {
        // Fallback to procedural animation if Web Audio API is unavailable
      }
    }

    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }

    let rafId
    const dataArray = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null

    const tick = () => {
      if (analyserRef.current && dataArray) {
        analyserRef.current.getByteFrequencyData(dataArray)
        const hasSignal = dataArray.some((v) => v > 2)

        if (hasSignal) {
          const dockBars = Array.from({ length: 64 }, (_, i) => {
            const distFromCenter = Math.abs(i - 31.5) / 31.5 // 0 at center, 1 at edges
            const binIdx = Math.min(dataArray.length - 1, Math.floor(distFromCenter * 44))
            const val = dataArray[binIdx] / 255
            return Math.max(8, Math.min(100, Math.round(10 + Math.pow(val, 0.85) * 90)))
          })
          setGlobalBars(dockBars)

          const mini = Array.from({ length: 8 }, (_, b) => {
            const dist = Math.abs(b - 3.5) / 3.5
            const start = Math.floor(dist * 32)
            let sum = 0
            for (let j = 0; j < 6; j++) sum += dataArray[start + j] || 0
            const avg = sum / (6 * 255)
            return Math.max(15, Math.min(100, Math.round(15 + avg * 85)))
          })
          setEqBars(mini)
        }
      } else {
        const t = Date.now() / 180
        setGlobalBars(
          Array.from({ length: 64 }, (_, i) => {
            const distFromCenter = Math.abs(i - 31.5) / 31.5
            return Math.round(14 + Math.abs(Math.sin(t - distFromCenter * 5.5)) * 75)
          })
        )
        setEqBars(Array.from({ length: 8 }, () => Math.floor(20 + Math.random() * 75)))
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isPlaying, resetGlobalBars, setGlobalBars])

  // Sync volume & mute to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume
    }
  }, [volume, muted])

  const currentTrack = TRACKS.find((t) => t.id === currentTrackId) || TRACKS[0]

  const visibleTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    let list = TRACKS
    if (activeNav === 'Hindi Music' || activeNav === 'English Music') {
      list = TRACKS.filter((t) => t.category === activeNav)
    } else if (activeNav === 'Recently Added') {
      const recentSet = new Set(recentIds)
      const recents = TRACKS.filter((t) => recentSet.has(t.id))
      list = recents.length > 0 ? recents : TRACKS.slice(0, 6)
    }
    if (!q) return list
    return list.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    )
  }, [activeNav, searchQuery, recentIds])

  // Lazy-load and play a specific track only when requested
  const playTrack = (track) => {
    if (!track) return
    setCurrentTrackId(track.id)
    setRecentIds((prev) => [track.id, ...prev.filter((id) => id !== track.id)].slice(0, 10))

    if (loadedSrc !== track.src) {
      setIsBuffering(true)
      setCurrentTime(0)
      setLoadedSrc(track.src)
      // Play will be triggered by onCanPlay or effect below
      setTimeout(() => {
        const audio = audioRef.current
        if (!audio) return
        audio.load()
        const p = audio.play()
        if (p && p.catch) p.catch(() => {})
        setIsPlaying(true)
      }, 30)
    } else {
      const audio = audioRef.current
      if (!audio) return
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        const p = audio.play()
        if (p && p.catch) p.catch(() => {})
        setIsPlaying(true)
      }
    }
  }

  const togglePlayPause = () => {
    if (!loadedSrc) {
      playTrack(currentTrack)
      return
    }
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      const p = audio.play()
      if (p && p.catch) p.catch(() => {})
      setIsPlaying(true)
    }
  }

  const playNext = () => {
    const pool = visibleTracks.length > 0 ? visibleTracks : TRACKS
    if (shuffle && pool.length > 1) {
      const others = pool.filter((t) => t.id !== currentTrackId)
      const pick = others[Math.floor(Math.random() * others.length)]
      playTrack(pick)
      return
    }
    const idx = pool.findIndex((t) => t.id === currentTrackId)
    const next = pool[(idx + 1) % pool.length]
    playTrack(next)
  }

  const playPrev = () => {
    const pool = visibleTracks.length > 0 ? visibleTracks : TRACKS
    const idx = pool.findIndex((t) => t.id === currentTrackId)
    const prev = pool[(idx - 1 + pool.length) % pool.length]
    playTrack(prev)
  }

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value)
    setCurrentTime(nextTime)
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime
    }
  }

  const toggleLike = (id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }))
  }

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
      {/* Hidden Audio Element — preload="none" & src only set on play */}
      <audio
        ref={audioRef}
        src={loadedSrc || undefined}
        preload="none"
        loop={repeat}
        onLoadStart={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={() => {
          if (!repeat) playNext()
        }}
      />

      {/* ── Top Music Toolbar ── */}
      <div
        className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b shrink-0 ${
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
            aria-label="Toggle Music Sidebar"
          >
            <Menu size={18} />
          </button>
          <Music2 size={17} className="text-[#fa233b]" />
          <span className="text-sm font-bold">Music</span>
        </div>

        <div
          className={`flex-1 max-w-xs flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm ${
            isDark
              ? 'bg-[#161820] border-white/15 text-gray-100'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <Search size={14} className="opacity-55 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search songs, artists..."
            className="w-full bg-transparent outline-none text-sm placeholder:opacity-60"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="opacity-60 hover:opacity-100"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <span className="px-2.5 py-0.5 rounded-md bg-[#fa233b] text-white text-xs font-extrabold tracking-wider">
          HIFI
        </span>
      </div>

      {/* ── Main Content: Sidebar + Track List ── */}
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
          } absolute md:static inset-y-0 left-0 z-30 w-56 shrink-0 flex flex-col justify-between border-r transition-transform duration-200 overflow-y-auto p-3 ${
            isDark ? 'bg-[#15171e] border-white/10' : 'bg-[#f8fafc] border-slate-200'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between md:hidden px-2">
              <span className="text-xs font-bold uppercase tracking-wider opacity-60">Menu</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1 opacity-70 hover:opacity-100"
                aria-label="Close sidebar"
              >
                <X size={16} />
              </button>
            </div>

            {/* Primary Nav */}
            <div className="space-y-1">
              {[
                { id: 'Listen Now', icon: Radio },
                { id: 'Browse', icon: Compass },
              ].map(({ id, icon: Icon }) => {
                const active = activeNav === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setActiveNav(id)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                      active
                        ? isDark
                          ? 'bg-[#fa233b]/20 text-[#ff4d61] font-semibold'
                          : 'bg-[#fa233b]/10 text-[#fa233b] font-semibold'
                        : isDark
                        ? 'text-gray-300 hover:bg-white/5'
                        : 'text-slate-700 hover:bg-slate-200/60'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{id}</span>
                  </button>
                )
              })}
            </div>

            {/* Categories */}
            <div className="space-y-1">
              <p className={`px-3 text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                Categories
              </p>
              {['Hindi Music', 'English Music'].map((cat) => {
                const active = activeNav === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveNav(cat)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                      active
                        ? isDark
                          ? 'bg-[#fa233b]/20 text-[#ff4d61] font-semibold'
                          : 'bg-[#fa233b]/10 text-[#fa233b] font-semibold'
                        : isDark
                        ? 'text-gray-300 hover:bg-white/5'
                        : 'text-slate-700 hover:bg-slate-200/60'
                    }`}
                  >
                    <Music2 size={15} />
                    <span>{cat}</span>
                  </button>
                )
              })}
            </div>

            {/* Library */}
            <div className="space-y-1">
              <p className={`px-3 text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                Library
              </p>
              {[
                { id: 'Recently Added', icon: Library },
                { id: 'Artists', icon: Mic2 },
                { id: 'Albums', icon: Disc3 },
                { id: 'Songs', icon: ListMusic },
              ].map(({ id, icon: Icon }) => {
                const active = activeNav === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setActiveNav(id)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                      active
                        ? isDark
                          ? 'bg-[#fa233b]/20 text-[#ff4d61] font-semibold'
                          : 'bg-[#fa233b]/10 text-[#fa233b] font-semibold'
                        : isDark
                        ? 'text-gray-300 hover:bg-white/5'
                        : 'text-slate-700 hover:bg-slate-200/60'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{id}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Visualizer */}
          <div className={`pt-4 mt-4 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between px-1 mb-2">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                Visualizer
              </span>
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-[#fa233b] animate-pulse' : 'bg-slate-400/50'}`} />
            </div>
            <div className="flex items-end justify-between gap-1 h-10 px-1">
              {eqBars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-[#fa233b] transition-all duration-150"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Right Track List Panel */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Category Banner */}
          <div
            className={`px-6 py-5 border-b shrink-0 ${
              isDark
                ? 'bg-linear-to-r from-[#fa233b]/20 via-[#fa233b]/8 to-transparent border-white/10'
                : 'bg-linear-to-r from-[#fa233b]/12 via-[#fa233b]/5 to-transparent border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">{activeNav}</h1>
              <Award size={20} className="text-[#fa233b]" />
            </div>
            <p className={`text-sm mt-1 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
              Explore high-fidelity tracks, albums, and curated playlists in your library.
            </p>
          </div>

          {/* Tracks Table */}
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className={`border-b text-xs font-bold uppercase tracking-wider ${
                    isDark ? 'border-white/10 text-gray-400' : 'border-slate-200 text-slate-500'
                  }`}
                >
                  <th className="py-3 pl-5 pr-2 w-12">#</th>
                  <th className="py-3 px-3">Title</th>
                  <th className="py-3 px-3 hidden sm:table-cell">Artist</th>
                  <th className="py-3 px-3 hidden lg:table-cell">Album</th>
                  <th className="py-3 pl-3 pr-5 text-right w-16">
                    <Clock size={14} className="inline" />
                  </th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-slate-100'}`}>
                {visibleTracks.map((track, idx) => {
                  const isCurrent = track.id === currentTrackId
                  const activePlaying = isCurrent && isPlaying
                  return (
                    <tr
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className={`group cursor-pointer transition text-sm ${
                        isCurrent
                          ? isDark
                            ? 'bg-[#fa233b]/15'
                            : 'bg-[#fa233b]/8'
                          : isDark
                          ? 'hover:bg-white/5'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 pl-5 pr-2 font-medium">
                        {activePlaying ? (
                          <Pause size={15} className="text-[#fa233b]" />
                        ) : isCurrent ? (
                          <Play size={15} className="text-[#fa233b]" />
                        ) : (
                          <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>
                            {idx + 1}
                          </span>
                        )}
                      </td>
                      <td className={`py-3 px-3 font-semibold ${isCurrent ? 'text-[#fa233b]' : ''}`}>
                        {track.title}
                      </td>
                      <td className={`py-3 px-3 hidden sm:table-cell ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                        {track.artist}
                      </td>
                      <td className={`py-3 px-3 hidden lg:table-cell ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {track.album}
                      </td>
                      <td className={`py-3 pl-3 pr-5 text-right ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        {track.durationLabel}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Bottom Player Bar ── */}
      <div
        className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3 border-t shrink-0 ${
          isDark ? 'bg-[#1c1f29] border-white/10' : 'bg-white border-slate-200'
        }`}
      >
        {/* Current Track Info */}
        <div className="flex items-center gap-3 min-w-44 max-w-60">
          <div
            className={`w-11 h-11 rounded-xl bg-linear-to-br ${currentTrack.color} flex items-center justify-center text-white shadow-sm shrink-0`}
          >
            <Music2 size={20} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-bold truncate">{currentTrack.title}</p>
              <button
                type="button"
                onClick={() => toggleLike(currentTrack.id)}
                className="shrink-0 cursor-pointer"
                aria-label="Favorite track"
              >
                <Heart
                  size={14}
                  className={
                    likes[currentTrack.id]
                      ? 'fill-[#fa233b] text-[#fa233b]'
                      : 'text-slate-400 hover:text-[#fa233b]'
                  }
                />
              </button>
            </div>
            <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              {isBuffering ? 'Loading track...' : currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Playback Controls + Seek Bar */}
        <div className="flex-1 max-w-md flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShuffle((s) => !s)}
              className={`transition cursor-pointer ${
                shuffle ? 'text-[#fa233b]' : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'
              }`}
              aria-label="Shuffle"
            >
              <Shuffle size={15} />
            </button>
            <button
              type="button"
              onClick={playPrev}
              className={`transition cursor-pointer ${isDark ? 'text-gray-200 hover:text-white' : 'text-slate-700 hover:text-black'}`}
              aria-label="Previous track"
            >
              <SkipBack size={18} />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              className="w-10 h-10 rounded-full bg-[#fa233b] hover:bg-[#e11d34] text-white flex items-center justify-center shadow-md transition cursor-pointer"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={playNext}
              className={`transition cursor-pointer ${isDark ? 'text-gray-200 hover:text-white' : 'text-slate-700 hover:text-black'}`}
              aria-label="Next track"
            >
              <SkipForward size={18} />
            </button>
            <button
              type="button"
              onClick={() => setRepeat((r) => !r)}
              className={`transition cursor-pointer ${
                repeat ? 'text-[#fa233b]' : isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'
              }`}
              aria-label="Repeat"
            >
              <Repeat size={15} />
            </button>
          </div>

          <div className="w-full flex items-center gap-2 text-[11px] font-medium opacity-75">
            <span className="w-8 text-right">{formatSeconds(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 10}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 h-1.5 accent-[#fa233b] cursor-pointer"
            />
            <span className="w-8">{duration ? formatSeconds(duration) : currentTrack.durationLabel}</span>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden sm:flex items-center gap-2 w-32 justify-end">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className={`cursor-pointer ${isDark ? 'text-gray-300' : 'text-slate-600'}`}
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setMuted(false)
              setVolume(Number(e.target.value))
            }}
            className="w-20 h-1.5 accent-[#fa233b] cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}
