import { useEffect, useMemo, useState } from 'react'
import {
  Info,
  Menu,
  Plus,
  Search,
  Trash2,
  Type,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const STORAGE_CUSTOM_FONTS_KEY = 'prince_macos_fontbook_custom_fonts_v1'
const STORAGE_PREFS_KEY = 'prince_macos_fontbook_prefs_v1'

const DEFAULT_FONTS = [
  {
    id: 'inter',
    name: 'Inter',
    family: "'Inter', sans-serif",
    category: 'Sans-Serif',
    designer: 'Rasmus Andersson • Google Fonts',
    about: 'A variable sans-serif typeface carefully crafted & designed for computer screens.',
    googleName: 'Inter',
  },
  {
    id: 'roboto',
    name: 'Roboto',
    family: "'Roboto', sans-serif",
    category: 'Sans-Serif',
    designer: 'Christian Robertson • Google Fonts',
    about: 'Dual-nature sans-serif with a mechanical skeleton and largely geometric forms.',
    googleName: 'Roboto',
  },
  {
    id: 'playfair-display',
    name: 'Playfair Display',
    family: "'Playfair Display', serif",
    category: 'Serif',
    designer: 'Claus Eggers Sørensen • Google Fonts',
    about: 'Transitional high-contrast serif inspired by 18th-century European letterforms.',
    googleName: 'Playfair Display',
  },
  {
    id: 'outfit',
    name: 'Outfit',
    family: "'Outfit', sans-serif",
    category: 'Sans-Serif',
    designer: 'Rodrigo Fuenzalida • Google Fonts',
    about: 'Clean geometric sans-serif designed for modern interfaces and brand headings.',
    googleName: 'Outfit',
  },
  {
    id: 'pacifico',
    name: 'Pacifico',
    family: "'Pacifico', cursive",
    category: 'Handwriting',
    designer: 'Vernon Adams • Google Fonts',
    about: 'Original and fun brush script handwriting font inspired by 1950s surf culture.',
    googleName: 'Pacifico',
  },
  {
    id: 'courier-new',
    name: 'Courier New',
    family: "'Courier New', monospace",
    category: 'Monospaced',
    designer: 'Howard Kettler • System Font',
    about: 'Classic fixed-width slab-serif monospace typeface widely used in code editors.',
    googleName: null,
  },
  {
    id: 'press-start-2p',
    name: 'Press Start 2P',
    family: "'Press Start 2P', monospace",
    category: 'Retro/Display',
    designer: 'CodeMan38 • Google Fonts',
    about: 'Bitmap display font inspired by 1980s arcade video games.',
    googleName: 'Press Start 2P',
  },
  {
    id: 'great-vibes',
    name: 'Great Vibes',
    family: "'Great Vibes', cursive",
    category: 'Handwriting',
    designer: 'TypeSETit • Google Fonts',
    about: 'Flowing, elegant connecting script with dramatic uppercase letterforms.',
    googleName: 'Great Vibes',
  },
]

const COLLECTIONS = [
  'All Fonts',
  'Sans-Serif',
  'Serif',
  'Monospaced',
  'Handwriting',
  'Retro/Display',
  'Google Fonts',
]

const DEFAULT_PREVIEW_TEXT =
  'The quick brown fox jumps over the lazy dog.\nAaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz\n1234567890'

function injectGoogleFont(fontName) {
  if (typeof document === 'undefined' || !fontName) return
  const slug = fontName.trim().replace(/\s+/g, '+')
  const id = `gf-${slug.toLowerCase()}`
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${slug}:ital,wght@0,400;0,700;1,400;1,700&display=swap`
  document.head.appendChild(link)
}

export default function FontBookApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [customFonts, setCustomFonts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_FONTS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return []
  })

  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PREFS_KEY)
      if (raw) return JSON.parse(raw)
    } catch {
      // ignore storage errors
    }
    return {
      fontSize: 24,
      bold: false,
      italic: false,
      previewText: DEFAULT_PREVIEW_TEXT,
    }
  })

  const [activeCollection, setActiveCollection] = useState('All Fonts')
  const [selectedFontId, setSelectedFontId] = useState('roboto')
  const [searchQuery, setSearchQuery] = useState('')
  const [googleInput, setGoogleInput] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const allFonts = useMemo(() => [...DEFAULT_FONTS, ...customFonts], [customFonts])

  // Load Google Font stylesheets for all fonts
  useEffect(() => {
    allFonts.forEach((f) => {
      if (f.googleName) injectGoogleFont(f.googleName)
    })
  }, [allFonts])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_FONTS_KEY, JSON.stringify(customFonts))
    } catch {
      // ignore storage errors
    }
  }, [customFonts])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(prefs))
    } catch {
      // ignore storage errors
    }
  }, [prefs])

  const getCountForCollection = (col) => {
    if (col === 'All Fonts') return allFonts.length
    if (col === 'Google Fonts') return customFonts.length
    return allFonts.filter((f) => f.category === col).length
  }

  const filteredFonts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allFonts.filter((f) => {
      const matchesCol =
        activeCollection === 'All Fonts'
          ? true
          : activeCollection === 'Google Fonts'
          ? Boolean(f.isCustomGoogleFont)
          : f.category === activeCollection
      if (!matchesCol) return false
      if (!q) return true
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
      )
    })
  }, [allFonts, activeCollection, searchQuery])

  const activeFont =
    allFonts.find((f) => f.id === selectedFontId) || filteredFonts[0] || allFonts[0]

  const handleLoadGoogleFont = (e) => {
    e.preventDefault()
    const name = googleInput.trim()
    if (!name) return
    const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    if (!allFonts.some((f) => f.id === id)) {
      const newFont = {
        id,
        name,
        family: `'${name}', sans-serif`,
        category: 'Google Fonts',
        designer: 'Google Fonts Contributor • Google Fonts',
        about: 'Dynamically installed web font loaded directly via Google Fonts API.',
        googleName: name,
        isCustomGoogleFont: true,
      }
      injectGoogleFont(name)
      setCustomFonts((prev) => [...prev, newFont])
    }
    setSelectedFontId(id)
    setActiveCollection('All Fonts')
    setGoogleInput('')
  }

  const handleRemoveCustomFont = (id, e) => {
    e.stopPropagation()
    setCustomFonts((prev) => prev.filter((f) => f.id !== id))
    if (selectedFontId === id) {
      setSelectedFontId('roboto')
    }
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
      {/* ── Top Bar ── */}
      <div
        className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b shrink-0 ${
          isDark ? 'bg-[#20232e] border-white/10' : 'bg-slate-50/90 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            className={`md:hidden p-1.5 rounded-lg transition cursor-pointer ${
              isDark ? 'hover:bg-white/10 text-gray-200' : 'hover:bg-slate-200 text-slate-700'
            }`}
            aria-label="Toggle Collections"
          >
            <Menu size={18} />
          </button>
          <Type size={17} className="text-indigo-500 shrink-0" />
          <span className="text-sm font-bold">Font Book</span>
        </div>

        {/* Search Input */}
        <div
          className={`flex-1 max-w-xs flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm ${
            isDark
              ? 'bg-[#161820] border-white/15 text-gray-100'
              : 'bg-white border-slate-200 text-slate-800 shadow-xs'
          }`}
        >
          <Search size={15} className="opacity-55 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search fonts..."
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

        <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-xs font-extrabold tracking-wider">
          FONTS
        </span>
      </div>

      {/* ── Main 3-Column Layout ── */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/45 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Column 1: Collections + Load Google Font */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          } absolute md:static inset-y-0 left-0 z-30 w-56 shrink-0 flex flex-col justify-between border-r transition-transform duration-200 ${
            isDark ? 'bg-[#15171e] border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="p-3 space-y-2 overflow-y-auto">
            <div className="flex items-center justify-between px-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                Collections
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="md:hidden p-1 opacity-70 hover:opacity-100"
                aria-label="Close sidebar"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-1">
              {COLLECTIONS.map((col) => {
                const active = activeCollection === col
                const count = getCountForCollection(col)
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => {
                      setActiveCollection(col)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : isDark
                        ? 'text-gray-300 hover:bg-white/5'
                        : 'text-slate-700 hover:bg-slate-200/60'
                    }`}
                  >
                    <span className="truncate">{col}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
                        active
                          ? 'bg-white/20 text-white'
                          : isDark
                          ? 'bg-white/10 text-gray-400'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Load Google Font */}
          <form
            onSubmit={handleLoadGoogleFont}
            className={`p-3 border-t space-y-2 ${isDark ? 'border-white/10' : 'border-slate-200'}`}
          >
            <label className={`block text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              Load Google Font
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={googleInput}
                onChange={(e) => setGoogleInput(e.target.value)}
                placeholder="e.g. Lobster"
                className={`flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border text-sm outline-none ${
                  isDark
                    ? 'bg-[#1f222d] border-white/15 text-gray-100 placeholder:text-gray-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                }`}
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition cursor-pointer shrink-0"
                title="Load Google Font"
                aria-label="Load Google Font"
              >
                <Plus size={16} />
              </button>
            </div>
          </form>
        </aside>

        {/* Column 2: Fonts List */}
        <div
          className={`w-48 sm:w-56 shrink-0 border-r flex flex-col overflow-hidden ${
            isDark ? 'bg-[#181a22] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          <div className={`px-3.5 py-2.5 border-b text-xs font-bold uppercase tracking-wider shrink-0 ${
            isDark ? 'border-white/10 text-gray-400' : 'border-slate-200 text-slate-500'
          }`}>
            Fonts List ({filteredFonts.length})
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-200/60 dark:divide-white/5">
            {filteredFonts.length === 0 ? (
              <p className="p-4 text-xs opacity-60">No fonts match your search.</p>
            ) : (
              filteredFonts.map((font) => {
                const selected = font.id === activeFont?.id
                return (
                  <div
                    key={font.id}
                    onClick={() => setSelectedFontId(font.id)}
                    style={{ fontFamily: font.family }}
                    className={`group relative flex items-center justify-between px-3.5 py-3 text-base cursor-pointer transition border-l-[3px] ${
                      selected
                        ? isDark
                          ? 'bg-indigo-500/15 border-indigo-400 text-indigo-300 font-semibold'
                          : 'bg-indigo-50 border-indigo-600 text-indigo-700 font-semibold'
                        : `border-transparent ${isDark ? 'hover:bg-white/5 text-gray-200' : 'hover:bg-slate-50 text-slate-800'}`
                    }`}
                  >
                    <span className="truncate">{font.name}</span>
                    {font.isCustomGoogleFont && (
                      <button
                        type="button"
                        onClick={(e) => handleRemoveCustomFont(font.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-rose-500 hover:opacity-80 cursor-pointer"
                        aria-label={`Remove ${font.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Column 3: Font Preview & Controls */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Font Header & Controls */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b shrink-0 ${
              isDark ? 'border-white/10' : 'border-slate-200'
            }`}
          >
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-bold truncate">{activeFont?.name}</h2>
              <p className={`text-xs mt-0.5 truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                {activeFont?.designer}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Bold / Italic */}
              <div className={`inline-flex rounded-xl p-1 border ${isDark ? 'bg-[#222532] border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                <button
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, bold: !p.bold }))}
                  className={`w-8 h-7 rounded-lg text-sm font-bold transition cursor-pointer ${
                    prefs.bold
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : isDark
                      ? 'text-gray-300 hover:bg-white/10'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                  aria-label="Toggle Bold"
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, italic: !p.italic }))}
                  className={`w-8 h-7 rounded-lg text-sm italic font-serif transition cursor-pointer ${
                    prefs.italic
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : isDark
                      ? 'text-gray-300 hover:bg-white/10'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                  aria-label="Toggle Italic"
                >
                  I
                </button>
              </div>

              {/* Font Size Slider */}
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={14}
                  max={56}
                  value={prefs.fontSize}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, fontSize: Number(e.target.value) }))
                  }
                  className="w-24 sm:w-28 accent-indigo-600 cursor-pointer"
                />
                <span className={`text-xs font-semibold w-10 text-right ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                  {prefs.fontSize}px
                </span>
              </div>
            </div>
          </div>

          {/* Live Editable Preview */}
          <div className="flex-1 p-5 overflow-y-auto">
            <textarea
              value={prefs.previewText}
              onChange={(e) =>
                setPrefs((p) => ({ ...p, previewText: e.target.value }))
              }
              style={{
                fontFamily: activeFont?.family,
                fontSize: `${prefs.fontSize}px`,
                fontWeight: prefs.bold ? 700 : 400,
                fontStyle: prefs.italic ? 'italic' : 'normal',
              }}
              className={`w-full h-full min-h-48 bg-transparent outline-none resize-none leading-relaxed ${
                isDark ? 'text-gray-100' : 'text-slate-900'
              }`}
            />
          </div>

          {/* Bottom Info Bar */}
          <div
            className={`flex items-center justify-between gap-3 px-5 py-3 border-t shrink-0 ${
              isDark ? 'bg-[#1b1d26] border-white/10' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <Info size={16} className="text-indigo-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">About {activeFont?.name}</p>
                <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  {activeFont?.about}
                </p>
              </div>
            </div>

            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 ${
                isDark
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              {activeFont?.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
