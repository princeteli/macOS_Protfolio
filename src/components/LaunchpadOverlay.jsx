import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Search } from 'lucide-react'
import { dockApps } from '#constants'
import useWindowStore from '#store/window'
import DockCustomIcon from '#components/DockAppIcons'

export default function LaunchpadOverlay({ isOpen, onClose }) {
  const { openWindow } = useWindowStore()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      return
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const apps = dockApps.filter(
    (app) =>
      app.id !== 'launchpad' &&
      app.id !== 'trash' &&
      app.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  const handleAppClick = (app) => {
    if (app.windowKey) {
      openWindow(app.windowKey, { id: app.id, name: app.name })
    } else {
      openWindow(app.id)
    }
    onClose()
  }

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9990] bg-gradient-to-br from-[#1b1444]/85 via-[#2b1055]/80 to-[#0f172a]/85 backdrop-blur-3xl flex flex-col items-center pt-12 pb-16 px-8 overflow-y-auto select-none animate-[fadeIn_0.2s_ease-out]"
    >
      {/* Search Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xs flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white shadow-lg mb-12"
      >
        <Search size={14} className="text-white/60 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          autoFocus
          className="w-full bg-transparent text-xs text-white placeholder:text-white/50 outline-none"
        />
      </div>

      {/* 8-Column App Grid */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-x-6 gap-y-10 justify-items-center"
      >
        {apps.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => handleAppClick(app)}
            className="flex flex-col items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="w-16 h-16 transition-transform duration-150 group-hover:scale-110 group-active:scale-95">
              {app.customIcon ? (
                <DockCustomIcon id={app.id} />
              ) : (
                <img
                  src={`/images/${app.icon}`}
                  alt={app.name}
                  loading="lazy"
                  className="w-full h-full object-contain drop-shadow-xl"
                />
              )}
            </div>
            <span className="text-xs font-medium text-white/95 drop-shadow text-center">
              {app.name}
            </span>
          </button>
        ))}
      </div>
    </div>,
    document.body
  )
}
