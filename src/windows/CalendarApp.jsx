import { useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import {
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Menu,
  Plus,
  Tag,
  AlignLeft,
  Trash2,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const STORAGE_EVENTS_KEY = 'prince_macos_calendar_events_v1'
const STORAGE_FILTERS_KEY = 'prince_macos_calendar_filters_v1'

const CATEGORIES = [
  {
    id: 'personal',
    label: 'Personal',
    dotClass: 'bg-red-500',
    pillLight: 'bg-blue-50 text-blue-700 border-l-[3px] border-blue-500',
    pillDark: 'bg-blue-500/20 text-blue-200 border-l-[3px] border-blue-400',
  },
  {
    id: 'work',
    label: 'Work',
    dotClass: 'bg-emerald-500',
    pillLight: 'bg-emerald-50 text-emerald-700 border-l-[3px] border-emerald-500',
    pillDark: 'bg-emerald-500/20 text-emerald-200 border-l-[3px] border-emerald-400',
  },
  {
    id: 'birthdays',
    label: 'Birthdays',
    dotClass: 'bg-amber-500',
    pillLight: 'bg-amber-50 text-amber-800 border-l-[3px] border-amber-500',
    pillDark: 'bg-amber-500/20 text-amber-200 border-l-[3px] border-amber-400',
  },
  {
    id: 'holidays',
    label: 'Holidays',
    dotClass: 'bg-purple-500',
    pillLight: 'bg-purple-50 text-purple-700 border-l-[3px] border-purple-500',
    pillDark: 'bg-purple-500/20 text-purple-200 border-l-[3px] border-purple-400',
  },
]

const getDefaultEvents = () => {
  const today = dayjs()
  const currentYear = today.year()
  const nextSep22Year =
    today.month() > 8 || (today.month() === 8 && today.date() > 22)
      ? currentYear + 1
      : currentYear

  return [
    {
      id: 'dob-prince-2006',
      title: "Prince's Birthday 🎂",
      date: `${nextSep22Year}-09-22`,
      startTime: '00:00',
      endTime: '23:59',
      category: 'birthdays',
      description: 'Date of Birth: 22/09/2006',
      recurringYearly: true,
      birthYear: 2006,
    },
    {
      id: 'default-work-1',
      title: 'Portfolio Code Review 🚀',
      date: today.format('YYYY-MM-DD'),
      startTime: '14:00',
      endTime: '15:30',
      category: 'work',
      description: 'Reviewing macOS portfolio UI, responsiveness, and performance.',
    },
    {
      id: 'default-personal-1',
      title: 'Lunch with Design Team',
      date: today.add(1, 'day').format('YYYY-MM-DD'),
      startTime: '12:30',
      endTime: '13:30',
      category: 'personal',
      description: 'Catching up on upcoming UI/UX concepts.',
    },
    {
      id: 'default-work-2',
      title: 'Project Alpha Release 📦',
      date: today.add(3, 'day').format('YYYY-MM-DD'),
      startTime: '09:00',
      endTime: '10:30',
      category: 'work',
      description: 'Final deployment checklist and release notes.',
    },
    {
      id: 'default-holiday-1',
      title: 'New Year Eve Celebration ✨',
      date: `${currentYear}-12-31`,
      startTime: '20:00',
      endTime: '23:59',
      category: 'holidays',
      description: 'Year-end celebration with family and friends.',
    },
  ]
}

const DEFAULT_FILTERS = {
  personal: true,
  work: true,
  birthdays: true,
  holidays: true,
}

export default function CalendarApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [currentMonth, setCurrentMonth] = useState(() => dayjs().startOf('month'))
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [events, setEvents] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_EVENTS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultEvents()
  })

  const [visibleCategories, setVisibleCategories] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FILTERS_KEY)
      if (raw) return { ...DEFAULT_FILTERS, ...JSON.parse(raw) }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_FILTERS
  })

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formState, setFormState] = useState({
    title: '',
    date: dayjs().format('YYYY-MM-DD'),
    startTime: '09:00',
    endTime: '10:00',
    category: 'personal',
    description: '',
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(events))
    } catch {
      // ignore storage errors
    }
  }, [events])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FILTERS_KEY, JSON.stringify(visibleCategories))
    } catch {
      // ignore storage errors
    }
  }, [visibleCategories])

  const todayStr = dayjs().format('YYYY-MM-DD')

  // Build 42-day grid (6 weeks x 7 days)
  const calendarDays = useMemo(() => {
    const startOfMonth = currentMonth.startOf('month')
    const startOffset = startOfMonth.day() // 0 = Sun
    const gridStart = startOfMonth.subtract(startOffset, 'day')
    return Array.from({ length: 42 }, (_, idx) => {
      const dateObj = gridStart.add(idx, 'day')
      return {
        dateObj,
        dateStr: dateObj.format('YYYY-MM-DD'),
        dayNum: dateObj.date(),
        isCurrentMonth: dateObj.month() === currentMonth.month(),
        isToday: dateObj.format('YYYY-MM-DD') === todayStr,
      }
    })
  }, [currentMonth, todayStr])

  // Match events for a given YYYY-MM-DD (supports yearly recurring birthday 22/09/2006)
  const getEventsForDate = (dateStr) => {
    const target = dayjs(dateStr)
    return events
      .filter((ev) => {
        if (!visibleCategories[ev.category]) return false
        if (ev.recurringYearly) {
          const evDate = dayjs(ev.date)
          const sameMonthDay =
            target.month() === evDate.month() && target.date() === evDate.date()
          if (!sameMonthDay) return false
          return ev.birthYear ? target.year() >= ev.birthYear : true
        }
        return ev.date === dateStr
      })
      .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''))
  }

  // Upcoming events list (sorted chronologically, filtered by checked categories)
  const upcomingEvents = useMemo(() => {
    const startOfToday = dayjs().startOf('day')
    return events
      .filter((ev) => visibleCategories[ev.category])
      .map((ev) => {
        if (!ev.recurringYearly) return ev
        const base = dayjs(ev.date)
        let nextDate = startOfToday.month(base.month()).date(base.date())
        if (nextDate.isBefore(startOfToday, 'day')) {
          nextDate = nextDate.add(1, 'year')
        }
        return { ...ev, displayDate: nextDate.format('YYYY-MM-DD') }
      })
      .filter((ev) => {
        const d = dayjs(ev.displayDate || ev.date)
        return !d.isBefore(startOfToday, 'day')
      })
      .sort((a, b) => {
        const da = a.displayDate || a.date
        const db = b.displayDate || b.date
        if (da !== db) return da.localeCompare(db)
        return (a.startTime || '').localeCompare(b.startTime || '')
      })
  }, [events, visibleCategories])

  const openNewEventModal = (dateStr = todayStr) => {
    setEditingId(null)
    setFormState({
      title: '',
      date: dateStr,
      startTime: '09:00',
      endTime: '10:00',
      category: 'personal',
      description: '',
    })
    setModalOpen(true)
  }

  const openEditEventModal = (ev) => {
    setEditingId(ev.id)
    setFormState({
      title: ev.title,
      date: ev.date,
      startTime: ev.startTime || '09:00',
      endTime: ev.endTime || '10:00',
      category: ev.category || 'personal',
      description: ev.description || '',
    })
    setModalOpen(true)
  }

  const handleSaveEvent = (e) => {
    e.preventDefault()
    const trimmedTitle = formState.title.trim()
    if (!trimmedTitle || !formState.date) return

    if (editingId) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingId
            ? {
                ...ev,
                title: trimmedTitle,
                date: formState.date,
                startTime: formState.startTime,
                endTime: formState.endTime,
                category: formState.category,
                description: formState.description.trim(),
              }
            : ev
        )
      )
    } else {
      const newEvent = {
        id: `ev-${Date.now()}`,
        title: trimmedTitle,
        date: formState.date,
        startTime: formState.startTime,
        endTime: formState.endTime,
        category: formState.category,
        description: formState.description.trim(),
      }
      setEvents((prev) => [...prev, newEvent])
    }
    setModalOpen(false)
  }

  const handleDeleteEvent = (id, e) => {
    if (e) e.stopPropagation()
    setEvents((prev) => prev.filter((ev) => ev.id !== id))
  }

  const toggleCategory = (catId) => {
    setVisibleCategories((prev) => ({ ...prev, [catId]: !prev[catId] }))
  }

  const getCategoryMeta = (catId) =>
    CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0]

  const getBirthdayLabel = (ev, targetDateStr) => {
    if (!ev.birthYear) return ev.title
    const yr = dayjs(targetDateStr).year()
    if (yr === ev.birthYear) return `Born: Prince (${ev.birthYear}) 🎂`
    const age = yr - ev.birthYear
    return age > 0 ? `${ev.title} (${age})` : ev.title
  }

  return (
    <div
      className={`relative flex flex-col select-none transition-colors overflow-hidden ${
        compact
          ? 'w-full h-full min-h-[540px] rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-[920px] max-w-[94vw] h-[580px] max-h-[80vh]'
      } ${isDark ? 'bg-[#1c1e26] text-gray-100' : 'bg-white text-slate-900'}`}
    >
      {/* ── Top Calendar Toolbar ── */}
      <div
        className={`flex items-center justify-between px-4 sm:px-6 py-3 border-b shrink-0 ${
          isDark
            ? 'bg-[#222530] border-white/10'
            : 'bg-white border-slate-200'
        }`}
      >
        {/* Mobile Sidebar Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            className={`md:hidden p-2 rounded-lg transition cursor-pointer ${
              isDark
                ? 'hover:bg-white/10 text-gray-200'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            aria-label="Toggle calendars sidebar"
          >
            <Menu size={20} />
          </button>
          <span className="hidden md:inline-block text-xs font-semibold uppercase tracking-wider opacity-50">
            DOB: 22/09/2006
          </span>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => setCurrentMonth((m) => m.subtract(1, 'month'))}
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              isDark
                ? 'hover:bg-white/10 text-gray-200'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight min-w-[150px] sm:min-w-[190px] text-center">
            {currentMonth.format('MMMM YYYY')}
          </h2>
          <button
            type="button"
            onClick={() => setCurrentMonth((m) => m.add(1, 'month'))}
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              isDark
                ? 'hover:bg-white/10 text-gray-200'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Today & Add Event */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setCurrentMonth(dayjs().startOf('month'))}
            className={`px-3.5 py-1.5 rounded-lg text-sm sm:text-base font-semibold border transition cursor-pointer ${
              isDark
                ? 'bg-[#2a2e3b] border-white/15 text-gray-100 hover:bg-white/15'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-xs'
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => openNewEventModal(todayStr)}
            className="p-2 rounded-lg text-blue-500 hover:bg-blue-500/15 transition cursor-pointer"
            title="New Event"
            aria-label="Add new event"
          >
            <Plus size={22} />
          </button>
        </div>
      </div>

      {/* ── Main Content: Sidebar + Calendar Grid ── */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {/* Sidebar Backdrop on Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          } absolute md:static inset-y-0 left-0 z-30 w-68 sm:w-72 shrink-0 flex flex-col border-r overflow-y-auto transition-transform duration-200 ${
            isDark
              ? 'bg-[#161820] border-white/10'
              : 'bg-[#f8fafc] border-slate-200'
          }`}
        >
          {/* Calendars Filter */}
          <div className="p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <p
                className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${
                  isDark ? 'text-gray-400' : 'text-slate-500'
                }`}
              >
                Calendars
              </p>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="md:hidden p-1 rounded-md opacity-70 hover:opacity-100"
                aria-label="Close sidebar"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2.5">
              {CATEGORIES.map((cat) => {
                const checked = Boolean(visibleCategories[cat.id])
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg transition cursor-pointer ${
                      isDark ? 'hover:bg-white/5' : 'hover:bg-slate-200/60'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`w-3.5 h-3.5 rounded-full ${cat.dotClass}`} />
                      <span className="text-[15px] font-medium">{cat.label}</span>
                    </span>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                        checked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : isDark
                          ? 'border-white/25 bg-transparent'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check size={14} strokeWidth={3} />}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={`mx-4 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`} />

          {/* Upcoming Events */}
          <div className="p-4 sm:p-5 space-y-3 flex-1 overflow-y-auto">
            <p
              className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${
                isDark ? 'text-gray-400' : 'text-slate-500'
              }`}
            >
              Upcoming Events
            </p>

            {upcomingEvents.length === 0 ? (
              <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                No upcoming events.
              </p>
            ) : (
              <div className="space-y-2.5">
                {upcomingEvents.map((ev) => {
                  const meta = getCategoryMeta(ev.category)
                  const dateLabel = dayjs(ev.displayDate || ev.date).format('MMM D')
                  const titleText = ev.recurringYearly
                    ? getBirthdayLabel(ev, ev.displayDate || ev.date)
                    : ev.title

                  return (
                    <div
                      key={ev.id}
                      onClick={() => {
                        setCurrentMonth(dayjs(ev.displayDate || ev.date).startOf('month'))
                        setSidebarOpen(false)
                      }}
                      className={`group relative flex items-start justify-between gap-2 p-2.5 rounded-xl cursor-pointer transition ${
                        isDark
                          ? 'hover:bg-white/8'
                          : 'hover:bg-white hover:shadow-xs'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${meta.dotClass}`}
                        />
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold leading-snug truncate">
                            {titleText}
                          </p>
                          <p
                            className={`text-xs sm:text-[13px] mt-0.5 ${
                              isDark ? 'text-gray-400' : 'text-slate-500'
                            }`}
                          >
                            {dateLabel} • {ev.startTime} - {ev.endTime}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleDeleteEvent(ev.id, e)}
                        title="Delete event"
                        aria-label="Delete event"
                        className={`opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 rounded-lg transition shrink-0 cursor-pointer ${
                          isDark
                            ? 'text-red-400 hover:bg-red-500/20'
                            : 'text-red-500 hover:bg-red-50'
                        }`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Calendar Grid */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Weekday Headers */}
          <div
            className={`grid grid-cols-7 border-b shrink-0 ${
              isDark
                ? 'bg-[#20232d] border-white/10 text-gray-400'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
              <div
                key={day}
                className="py-2.5 text-center text-xs sm:text-sm font-bold tracking-wider"
              >
                {day}
              </div>
            ))}
          </div>

          {/* 6x7 Day Cells */}
          <div className="flex-1 grid grid-cols-7 grid-rows-6 min-h-0 overflow-y-auto">
            {calendarDays.map((cell) => {
              const dayEvents = getEventsForDate(cell.dateStr)
              return (
                <div
                  key={cell.dateStr}
                  onClick={() => openNewEventModal(cell.dateStr)}
                  className={`group relative border-b border-r p-1.5 sm:p-2 flex flex-col gap-1 min-h-[76px] sm:min-h-[84px] transition cursor-pointer ${
                    isDark
                      ? `border-white/10 ${
                          cell.isCurrentMonth
                            ? 'bg-[#1c1e26] hover:bg-white/[0.04]'
                            : 'bg-[#161820]/70 text-gray-500'
                        }`
                      : `border-slate-200 ${
                          cell.isCurrentMonth
                            ? 'bg-white hover:bg-slate-50/90'
                            : 'bg-slate-50/60 text-slate-400'
                        }`
                  }`}
                >
                  {/* Day Number + Hover Add Button */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-sm sm:text-base font-semibold ${
                        cell.isToday
                          ? 'border-2 border-blue-500 text-blue-500 font-bold'
                          : cell.isCurrentMonth
                          ? isDark
                            ? 'text-gray-100'
                            : 'text-slate-800'
                          : isDark
                          ? 'text-gray-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        openNewEventModal(cell.dateStr)
                      }}
                      title="Add Event"
                      aria-label={`Add event on ${cell.dateStr}`}
                      className={`opacity-0 group-hover:opacity-100 p-1 rounded-md text-blue-500 transition cursor-pointer ${
                        isDark ? 'hover:bg-blue-500/20' : 'hover:bg-blue-50'
                      }`}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Events in cell */}
                  <div className="space-y-1 overflow-y-auto">
                    {dayEvents.slice(0, 2).map((ev) => {
                      const meta = getCategoryMeta(ev.category)
                      const label = ev.recurringYearly
                        ? getBirthdayLabel(ev, cell.dateStr)
                        : ev.title
                      return (
                        <div
                          key={ev.id}
                          onClick={(e) => {
                            e.stopPropagation()
                            openEditEventModal(ev)
                          }}
                          title={`${label} (${ev.startTime} - ${ev.endTime})`}
                          className={`px-1.5 py-0.5 rounded text-xs sm:text-[13px] font-medium truncate transition ${
                            isDark ? meta.pillDark : meta.pillLight
                          }`}
                        >
                          {label}
                        </div>
                      )
                    })}
                    {dayEvents.length > 2 && (
                      <div
                        className={`text-[11px] font-semibold px-1 ${
                          isDark ? 'text-gray-400' : 'text-slate-500'
                        }`}
                      >
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── New / Edit Event Modal ── */}
      {modalOpen && (
        <div
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSaveEvent}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md max-h-full overflow-y-auto rounded-2xl shadow-2xl border p-4 sm:p-5 space-y-3 ${
              isDark
                ? 'bg-[#232632] border-white/15 text-gray-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CalendarIcon size={20} className="text-blue-500" />
                <h3 className="text-lg font-bold">
                  {editingId ? 'Edit Event' : 'New Event'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-slate-100 text-slate-500'
                }`}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Event Title */}
            <div className="space-y-1">
              <label className="block text-sm font-semibold">Event Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Google Interview"
                value={formState.title}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, title: e.target.value }))
                }
                className={`w-full px-3.5 py-2 rounded-xl border text-base outline-none transition ${
                  isDark
                    ? 'bg-[#1a1c24] border-white/15 text-white placeholder:text-gray-500 focus:border-blue-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Date */}
            <div className="space-y-1">
              <label className="block text-sm font-semibold">Date</label>
              <input
                type="date"
                required
                value={formState.date}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, date: e.target.value }))
                }
                className={`w-full px-3.5 py-2 rounded-xl border text-base outline-none transition ${
                  isDark
                    ? 'bg-[#1a1c24] border-white/15 text-white focus:border-blue-500'
                    : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Start Time & End Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-sm font-semibold">
                  <Clock size={15} className="opacity-65" /> Start Time
                </label>
                <input
                  type="time"
                  value={formState.startTime}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, startTime: e.target.value }))
                  }
                  className={`w-full px-3 py-2 rounded-xl border text-base outline-none transition ${
                    isDark
                      ? 'bg-[#1a1c24] border-white/15 text-white focus:border-blue-500'
                      : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                  }`}
                />
              </div>
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 text-sm font-semibold">
                  <Clock size={15} className="opacity-65" /> End Time
                </label>
                <input
                  type="time"
                  value={formState.endTime}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, endTime: e.target.value }))
                  }
                  className={`w-full px-3 py-2 rounded-xl border text-base outline-none transition ${
                    isDark
                      ? 'bg-[#1a1c24] border-white/15 text-white focus:border-blue-500'
                      : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="flex items-center gap-1.5 text-sm font-semibold">
                <Tag size={15} className="opacity-65" /> Category
              </label>
              <select
                value={formState.category}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, category: e.target.value }))
                }
                className={`w-full px-3.5 py-2 rounded-xl border text-base outline-none transition ${
                  isDark
                    ? 'bg-[#1a1c24] border-white/15 text-white focus:border-blue-500'
                    : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                }`}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="flex items-center gap-1.5 text-sm font-semibold">
                <AlignLeft size={15} className="opacity-65" /> Description
              </label>
              <textarea
                rows={2}
                placeholder="Event details..."
                value={formState.description}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, description: e.target.value }))
                }
                className={`w-full px-3.5 py-2 rounded-xl border text-base outline-none resize-none transition ${
                  isDark
                    ? 'bg-[#1a1c24] border-white/15 text-white placeholder:text-gray-500 focus:border-blue-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-2">
              {editingId ? (
                <button
                  type="button"
                  onClick={() => {
                    handleDeleteEvent(editingId)
                    setModalOpen(false)
                  }}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-500/10 transition cursor-pointer"
                >
                  Delete
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`px-4 py-2 rounded-xl border text-sm sm:text-base font-semibold transition cursor-pointer ${
                    isDark
                      ? 'border-white/15 text-gray-200 hover:bg-white/10'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold shadow-sm transition cursor-pointer"
                >
                  Save Event
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
