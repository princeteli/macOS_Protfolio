import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import {
  ChevronLeft,
  Plus,
  Send,
  Trash2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Calendar as CalendarIcon,
  Mail,
  Moon,
  Volume2,
  Cpu,
  Layers,
  Smartphone,
} from 'lucide-react'
import { notifyEmailSent } from '#components/ToastNotification'
import useThemeStore from '#store/theme'
import CalendarApp from '../windows/CalendarApp'
import WeatherApp from '../windows/WeatherApp'
import PostmanApp from '../windows/PostmanApp'
import FontBookApp from '../windows/FontBookApp'
import MapsApp from '../windows/MapsApp'
const MusicApp = lazy(() => import('../windows/MusicApp'))
const TelegramApp = lazy(() => import('../windows/TelegramApp'))
const VSCodeApp = lazy(() => import('../windows/VSCodeApp'))
const AppStoreApp = lazy(() => import('../windows/AppStoreApp'))
const AppleTVApp = lazy(() => import('../windows/AppleTVApp'))
const PhoneApp = lazy(() => import('../windows/PhoneApp'))
const MessagesApp = lazy(() => import('../windows/MessagesApp'))
const SafariApp = lazy(() => import('../windows/Safari'))

/* ─────────────────────────── 1. NOTES APP ─────────────────────────── */
const DEFAULT_NOTES = [
  {
    id: 'feedback',
    title: 'My Notes & Feedback',
    date: 'Just now',
    body: 'Hey Prince! I checked out your portfolio and...',
  },
  {
    id: 'skills',
    title: 'Tech Stack & Skills',
    date: 'Yesterday',
    body: 'React 19, Next.js, TypeScript, Tailwind CSS, GSAP, Node.js, Express, NestJS, MongoDB, PostgreSQL.',
  },
  {
    id: 'about',
    title: 'About Prince Teli',
    date: 'Earlier',
    body: 'Full-Stack Web Developer building interactive macOS, iPadOS & iOS web experiences.',
  },
]

function MobileNotesApp() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('prince_mobile_notes')
      return saved ? JSON.parse(saved) : DEFAULT_NOTES
    } catch {
      return DEFAULT_NOTES
    }
  })
  const [selectedId, setSelectedId] = useState(null)
  const [showSendModal, setShowSendModal] = useState(false)
  const [senderName, setSenderName] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem('prince_mobile_notes', JSON.stringify(notes))
    } catch {
      // ignore storage errors
    }
  }, [notes])

  const activeNote = notes.find((n) => n.id === selectedId) ?? null

  const createNote = () => {
    const id = `note-${Date.now()}`
    const newNote = { id, title: 'New Note', date: 'Just now', body: '' }
    setNotes((prev) => [newNote, ...prev])
    setSelectedId(id)
  }

  const updateBody = (body) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === activeNote.id ? { ...n, body, date: 'Edited now' } : n))
    )
  }

  const handleSendEmail = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(activeNote?.title || 'Portfolio Note')
    const body = encodeURIComponent(
      `${activeNote?.body || ''}\n\n— Sent by ${senderName || 'Portfolio Visitor'}`
    )
    window.location.href = `mailto:princeteli240@gmail.com?subject=${subject}&body=${body}`
    notifyEmailSent('princeteli240@gmail.com')
    setShowSendModal(false)
  }

  if (activeNote) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1 text-sm font-medium text-amber-400"
          >
            <ChevronLeft size={18} /> Notes
          </button>
          <span className="text-[11px] text-gray-400">{activeNote.date}</span>
        </div>

        <input
          type="text"
          value={activeNote.title}
          onChange={(e) =>
            setNotes((prev) =>
              prev.map((n) => (n.id === activeNote.id ? { ...n, title: e.target.value } : n))
            )
          }
          className="w-full bg-transparent text-lg font-bold text-white outline-none"
        />

        <textarea
          rows={9}
          value={activeNote.body}
          onChange={(e) => updateBody(e.target.value)}
          placeholder="Start typing your note or feedback for Prince..."
          className="w-full rounded-2xl bg-white/5 border border-white/10 p-3.5 text-sm text-gray-200 outline-none focus:border-amber-400/50 resize-none"
        />

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => updateBody('')}
            className="px-3.5 py-2.5 rounded-xl bg-white/10 text-gray-300 text-xs font-medium inline-flex items-center gap-1.5"
          >
            <Trash2 size={14} /> Clear
          </button>
          <button
            type="button"
            onClick={() => setShowSendModal(true)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 text-black text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Send size={14} /> Send to Prince
          </button>
        </div>

        {showSendModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={handleSendEmail}
              className="w-full max-w-sm rounded-3xl bg-[#1c1e26] border border-white/15 p-5 space-y-3.5 text-white"
            >
              <h3 className="text-sm font-bold">Send Note via Email</h3>
              <p className="text-[11px] text-gray-400">To: princeteli240@gmail.com</p>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your Name (optional)"
                className="w-full rounded-xl bg-white/10 border border-white/10 px-3 py-2 text-xs text-white outline-none"
              />
              <div className="rounded-xl bg-black/30 p-3 text-xs text-gray-300 max-h-28 overflow-y-auto">
                <p className="font-semibold text-amber-400 mb-1">{activeNote.title}</p>
                <p className="whitespace-pre-wrap">{activeNote.body || '(empty note)'}</p>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowSendModal(false)}
                  className="flex-1 py-2 rounded-xl bg-white/10 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold"
                >
                  Send Now
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Notes</h3>
        <button
          type="button"
          onClick={createNote}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500 text-black text-xs font-bold"
        >
          <Plus size={14} /> New
        </button>
      </div>

      <div className="space-y-2.5">
        {notes.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => setSelectedId(note.id)}
            className="w-full text-left rounded-2xl bg-white/8 border border-white/10 p-3.5 space-y-1 active:scale-[0.98] transition"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white truncate">{note.title}</p>
              <span className="text-[10px] text-amber-400 shrink-0">{note.date}</span>
            </div>
            <p className="text-xs text-gray-400 line-clamp-2">{note.body || 'Empty note...'}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────── 2. MUSIC APP ─────────────────────────── */
const TRACKS = [
  {
    title: 'Night Drive',
    artist: 'Portfolio Synthwave · Lossless',
    duration: 180,
    lyrics: [
      '♪ [Intro - Retro Synth Groove] ♪',
      'Neon lights reflecting on the midnight screen',
      'Building clean interfaces, living out the dream',
      'React and GSAP flowing frame by frame',
      'Every pixel crafted, never quite the same',
      '♪ [Chorus - Keep Coding] ♪',
      'Ship it to production, watch the animations glide',
      'Dark mode glowing with the skyline outside',
    ],
  },
  {
    title: 'Midnight Deploy',
    artist: 'Lo-Fi Dev Beats · Lossless',
    duration: 150,
    lyrics: [
      '♪ [Lo-Fi Rain & Keys] ♪',
      '2 AM coffee, terminal is glowing green',
      'Zero console errors, everything is clean',
      'Push to main branch, watch Vercel build it fast',
      'Turning ideas into apps built to last',
    ],
  },
]

function MobileMusicApp() {
  const [trackIdx, setTrackIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(18)

  const track = TRACKS[trackIdx]

  useEffect(() => {
    if (!isPlaying) return
    const id = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.duration) return 0
        return prev + 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [isPlaying, track.duration])

  const activeLine = Math.min(
    track.lyrics.length - 1,
    Math.floor((elapsed / track.duration) * track.lyrics.length)
  )

  const fmt = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

  return (
    <div className="space-y-5">
      {/* Album + Title */}
      <div className="flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-rose-500 via-fuchsia-600 to-indigo-600 flex items-center justify-center shadow-lg text-lg font-black">
          ♪
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white truncate">{track.title}</h3>
          <p className="text-xs text-gray-400 truncate">{track.artist}</p>
        </div>
      </div>

      {/* Synced Lyrics Card */}
      <div className="rounded-3xl bg-linear-to-b from-indigo-950/80 to-slate-900/90 border border-white/10 p-4 space-y-2.5 max-h-60 overflow-y-auto">
        {track.lyrics.map((line, i) => (
          <p
            key={i}
            className={`text-sm leading-snug transition-all duration-300 ${
              i === activeLine ? 'text-white font-bold scale-[1.01]' : 'text-white/35 font-medium'
            }`}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Progress */}
      <div className="space-y-1.5">
        <input
          type="range"
          min={0}
          max={track.duration}
          value={elapsed}
          onChange={(e) => setElapsed(Number(e.target.value))}
          className="w-full accent-rose-500 h-1.5"
        />
        <div className="flex justify-between text-[11px] text-gray-400">
          <span>{fmt(elapsed)}</span>
          <span>-{fmt(track.duration - elapsed)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-7">
        <button
          type="button"
          onClick={() => {
            setTrackIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length)
            setElapsed(0)
          }}
          className="p-2 text-white/80 active:scale-90 transition"
          aria-label="Previous track"
        >
          <SkipBack size={24} />
        </button>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-lg active:scale-95 transition"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => {
            setTrackIdx((i) => (i + 1) % TRACKS.length)
            setElapsed(0)
          }}
          className="p-2 text-white/80 active:scale-90 transition"
          aria-label="Next track"
        >
          <SkipForward size={24} />
        </button>
      </div>
    </div>
  )
}

/* ─────────────────────────── 3. CALENDAR APP ─────────────────────────── */
function MobileCalendarApp() {
  return (
    <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
      <CalendarApp compact />
    </div>
  )
}

/* ─────────────────────────── 4. SETTINGS APP ─────────────────────────── */
function MobileSettingsApp() {
  const { theme, toggleTheme } = useThemeStore()
  const darkMode = theme === 'dark'
  const [ambientAudio, setAmbientAudio] = useState(false)

  return (
    <div className="space-y-5">
      {/* Profile Card */}
      <div className="rounded-3xl bg-white/8 border border-white/10 p-4 flex items-center gap-3.5">
        <img
          src="/images/myImg.png"
          alt="Prince Teli"
          className="w-13 h-13 rounded-full object-cover ring-2 ring-blue-400/40"
        />
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white truncate">Prince Teli</h3>
          <p className="text-xs text-gray-400 truncate">princeteli240@gmail.com</p>
        </div>
      </div>

      {/* Display & Audio */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-1">
          Display &amp; Audio
        </p>
        <div className="rounded-2xl bg-white/8 border border-white/10 divide-y divide-white/10">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2.5 text-sm text-gray-200">
              <Moon size={16} className="text-indigo-400" /> Dark Appearance
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className={`w-11 h-6 rounded-full p-0.5 transition ${
                darkMode ? 'bg-emerald-500' : 'bg-gray-600'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  darkMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2.5 text-sm text-gray-200">
              <Volume2 size={16} className="text-rose-400" /> Ambient Theme Audio
            </span>
            <button
              type="button"
              onClick={() => setAmbientAudio((v) => !v)}
              className={`w-11 h-6 rounded-full p-0.5 transition ${
                ambientAudio ? 'bg-emerald-500' : 'bg-gray-600'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  ambientAudio ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-1">
          System &amp; Architecture
        </p>
        <div className="rounded-2xl bg-white/8 border border-white/10 divide-y divide-white/10 text-xs">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2 text-gray-300"><Smartphone size={14} /> Portfolio OS</span>
            <span className="text-gray-400">iOS 18.2 (Prince)</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2 text-gray-300"><Cpu size={14} /> Framework</span>
            <span className="text-gray-400">React 19 + Vite 8</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2 text-gray-300"><Layers size={14} /> State Engine</span>
            <span className="text-gray-400">Zustand + Immer</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MobileExtraApps({ appId }) {
  switch (appId) {
    case 'notes':
      return <MobileNotesApp />
    case 'music':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading Music...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <MusicApp compact />
          </div>
        </Suspense>
      )
    case 'calendar':
      return <MobileCalendarApp />
    case 'weather':
      return (
        <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
          <WeatherApp compact />
        </div>
      )
    case 'postman':
      return (
        <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
          <PostmanApp compact />
        </div>
      )
    case 'dictionary':
      return (
        <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
          <FontBookApp compact />
        </div>
      )
    case 'maps':
      return (
        <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
          <MapsApp compact />
        </div>
      )
    case 'telegram':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading Telegram...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <TelegramApp compact />
          </div>
        </Suspense>
      )
    case 'vscode':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading VS Code...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <VSCodeApp compact />
          </div>
        </Suspense>
      )
    case 'appstore':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading App Store...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <AppStoreApp compact />
          </div>
        </Suspense>
      )
    case 'tv':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading Apple TV...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <AppleTVApp compact />
          </div>
        </Suspense>
      )
    case 'phone':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading FaceCall...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <PhoneApp compact />
          </div>
        </Suspense>
      )
    case 'messages':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading Messages...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135">
            <MessagesApp compact />
          </div>
        </Suspense>
      )
    case 'safari':
      return (
        <Suspense fallback={<div className="py-12 text-center text-xs text-gray-400">Loading Articles...</div>}>
          <div className="-mx-2 h-[calc(100dvh-160px)] min-h-135 bg-white text-gray-900 rounded-2xl overflow-y-auto">
            <SafariApp />
          </div>
        </Suspense>
      )
    case 'settings':
      return <MobileSettingsApp />
    default:
      return null
  }
}
