import dayjs from 'dayjs'

export function IosNotesIcon() {
  return (
    <svg viewBox="0 0 60 60" className="w-full h-full rounded-[15px] shadow-lg">
      <rect width="60" height="60" rx="14" fill="#ffffff" />
      <path d="M0 14C0 6.268 6.268 0 14 0h32c7.732 0 14 6.268 14 14v5H0v-5z" fill="#f5c518" />
      <rect y="19" width="60" height="1.5" fill="#d1d5db" />
      <rect y="29" width="60" height="1.2" fill="#e5e7eb" />
      <rect y="39" width="60" height="1.2" fill="#e5e7eb" />
      <rect y="49" width="60" height="1.2" fill="#e5e7eb" />
    </svg>
  )
}

export function IosCalendarIcon() {
  const now = dayjs()
  return (
    <div className="w-full h-full rounded-[15px] bg-white shadow-lg flex flex-col items-center justify-center leading-none select-none overflow-hidden">
      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 mt-0.5">
        {now.format('ddd')}
      </span>
      <span className="text-[26px] font-light text-slate-900 -mt-0.5">
        {now.format('D')}
      </span>
    </div>
  )
}

export function IosMusicIcon() {
  return (
    <svg viewBox="0 0 60 60" className="w-full h-full rounded-[15px] shadow-lg">
      <defs>
        <linearGradient id="ios-music-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb5c74" />
          <stop offset="100%" stopColor="#fa243c" />
        </linearGradient>
      </defs>
      <rect width="60" height="60" rx="14" fill="url(#ios-music-grad)" />
      <path
        d="M41 14.5L23.5 18.4c-1.1.24-1.8 1.15-1.8 2.25v18.4c-.9-.45-2-.65-3.2-.45-2.6.45-4.4 2.5-4.1 4.65.35 2.15 2.75 3.55 5.35 3.1 2.4-.4 4.1-2.25 4.1-4.3V25.5l15-3.3v13.2c-.9-.45-2-.65-3.2-.45-2.6.45-4.4 2.5-4.1 4.65.35 2.15 2.75 3.55 5.35 3.1 2.4-.4 4.1-2.25 4.1-4.3V16.6c0-1.35-1.1-2.35-2.05-2.1z"
        fill="#ffffff"
      />
    </svg>
  )
}

export function IosSettingsIcon() {
  return (
    <svg viewBox="0 0 60 60" className="w-full h-full rounded-[15px] shadow-lg">
      <defs>
        <linearGradient id="ios-settings-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5e7eb" />
          <stop offset="100%" stopColor="#9ca3af" />
        </linearGradient>
      </defs>
      <rect width="60" height="60" rx="14" fill="url(#ios-settings-bg)" />
      <circle cx="30" cy="30" r="21" fill="#374151" />
      <circle cx="30" cy="30" r="18.5" fill="none" stroke="#d1d5db" strokeWidth="2.5" strokeDasharray="4 3" />
      <circle cx="30" cy="30" r="13" fill="none" stroke="#9ca3af" strokeWidth="2" />
      <circle cx="30" cy="30" r="6" fill="#e5e7eb" stroke="#4b5563" strokeWidth="2" />
      <line x1="30" y1="11" x2="30" y2="24" stroke="#d1d5db" strokeWidth="2" />
      <line x1="13.5" y1="39.5" x2="24.8" y2="33" stroke="#d1d5db" strokeWidth="2" />
      <line x1="46.5" y1="39.5" x2="35.2" y2="33" stroke="#d1d5db" strokeWidth="2" />
    </svg>
  )
}
