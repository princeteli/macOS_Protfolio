import dayjs from 'dayjs'

export default function DockCustomIcon({ id }) {
  switch (id) {
    case 'launchpad':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#f1f5f9" />
          {[
            ['#ef4444', 12, 12], ['#f59e0b', 25, 12], ['#10b981', 38, 12],
            ['#3b82f6', 12, 25], ['#8b5cf6', 25, 25], ['#ec4899', 38, 25],
            ['#06b6d4', 12, 38], ['#6366f1', 25, 38], ['#84cc16', 38, 38],
          ].map(([fill, x, y], i) => (
            <rect key={i} x={x} y={y} width="10" height="10" rx="2.5" fill={fill} />
          ))}
        </svg>
      )
    case 'settings':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#cbd5e1" />
          <circle cx="30" cy="30" r="20" fill="#334155" />
          <circle cx="30" cy="30" r="16" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 3" />
          <circle cx="30" cy="30" r="11" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" fill="#e2e8f0" />
        </svg>
      )
    case 'calculator':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#1e293b" />
          <rect x="9" y="9" width="42" height="12" rx="3" fill="#475569" />
          <circle cx="15" cy="30" r="4" fill="#94a3b8" />
          <circle cx="25" cy="30" r="4" fill="#94a3b8" />
          <circle cx="35" cy="30" r="4" fill="#94a3b8" />
          <circle cx="45" cy="30" r="4" fill="#f97316" />
          <circle cx="15" cy="40" r="4" fill="#94a3b8" />
          <circle cx="25" cy="40" r="4" fill="#94a3b8" />
          <circle cx="35" cy="40" r="4" fill="#94a3b8" />
          <circle cx="45" cy="40" r="4" fill="#f97316" />
          <rect x="11" y="46" width="18" height="7" rx="3.5" fill="#94a3b8" />
          <circle cx="35" cy="49.5" r="3.5" fill="#94a3b8" />
          <circle cx="45" cy="49.5" r="3.5" fill="#f97316" />
        </svg>
      )
    case 'notes':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#ffffff" />
          <path d="M0 14C0 6.268 6.268 0 14 0h32c7.732 0 14 6.268 14 14v5H0v-5z" fill="#f5c518" />
          <rect y="20" width="60" height="1.5" fill="#cbd5e1" />
          <rect y="30" width="60" height="1.2" fill="#e2e8f0" />
          <rect y="40" width="60" height="1.2" fill="#e2e8f0" />
          <rect y="50" width="60" height="1.2" fill="#e2e8f0" />
        </svg>
      )
    case 'phone':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#22c55e" />
          <path
            d="M21 15c1.5 0 3 1.2 3.8 3l1.5 3.6c.5 1.2.2 2.6-.8 3.4l-2.3 1.8c1.7 3.3 4.4 6 7.7 7.7l1.8-2.3c.8-1 2.2-1.3 3.4-.8l3.6 1.5c1.8.8 3 2.3 3 3.8v3.3c0 2.2-1.8 4-4 4C24.5 44 16 35.5 16 21c0-2.2 1.8-4 4-4h1z"
            fill="#ffffff"
          />
        </svg>
      )
    case 'messages':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#4ade80" />
          <ellipse cx="30" cy="28" rx="18" ry="14" fill="#ffffff" />
          <path d="M18 37l-4 9 10-4z" fill="#ffffff" />
        </svg>
      )
    case 'tv':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#18181b" />
          <text x="30" y="36" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700" fontFamily="sans-serif">
            tv
          </text>
        </svg>
      )
    case 'appstore':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#0ea5e9" />
          <path d="M30 14L17 41M30 14l13 27M14 34h32" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      )
    case 'calendar': {
      const now = dayjs()
      return (
        <div className="w-full h-full rounded-[14px] bg-white shadow flex flex-col items-center justify-center leading-none select-none overflow-hidden">
          <span className="text-[9px] font-bold uppercase tracking-wider text-rose-500">
            {now.format('ddd')}
          </span>
          <span className="text-[22px] font-bold text-slate-900 -mt-0.5">
            {now.format('D')}
          </span>
        </div>
      )
    }
    case 'weather':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#38bdf8" />
          <circle cx="38" cy="22" r="9" fill="#facc15" />
          <path d="M18 42h22a8 8 0 0 0 1-15.9A11 11 0 0 0 19.5 29 7 7 0 0 0 18 42z" fill="#ffffff" />
        </svg>
      )
    case 'vscode':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#ffffff" />
          <path d="M42 13l-18 17 18 17 6-3V16l-6-3zM14 23l6-4 14 11-14 11-6-4 9-7-9-7z" fill="#007acc" />
        </svg>
      )
    case 'postman':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#ff6c37" />
          <circle cx="30" cy="30" r="15" fill="#ffffff" opacity="0.2" />
          <path d="M22 38l16-16M32 22h6v6" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'maps':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#bbf7d0" />
          <path d="M0 24h60v12H0z" fill="#60a5fa" />
          <circle cx="30" cy="30" r="12" fill="#2563eb" stroke="#ffffff" strokeWidth="3" />
          <path d="M30 23l5 12-5-3-5 3z" fill="#ffffff" />
        </svg>
      )
    case 'dictionary':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#cbd5e1" />
          <text x="30" y="37" textAnchor="middle" fill="#1e293b" fontSize="22" fontWeight="700" fontFamily="serif">
            Aa
          </text>
        </svg>
      )
    case 'telegram':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#229ed9" />
          <path d="M44 17L15 29l9 3 14-9-10 11 11 8 5-25z" fill="#ffffff" />
        </svg>
      )
    case 'music':
      return (
        <svg viewBox="0 0 60 60" className="w-full h-full rounded-[14px] shadow">
          <rect width="60" height="60" rx="14" fill="#fa243c" />
          <path
            d="M40 16l-16 3.5v17c-1-.4-2-.5-3-.3-2.5.4-4 2.2-3.7 4.2.3 2 2.5 3.3 5 2.8 2.2-.4 3.7-2 3.7-3.9V25l12-2.6v11.5c-1-.4-2-.5-3-.3-2.5.4-4 2.2-3.7 4.2.3 2 2.5 3.3 5 2.8 2.2-.4 3.7-2 3.7-3.9V16z"
            fill="#ffffff"
          />
        </svg>
      )
    default:
      return null
  }
}
