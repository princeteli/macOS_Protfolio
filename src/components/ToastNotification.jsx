import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Mail, X } from 'lucide-react'

export function notifyEmailSent(email = 'princeteli240@gmail.com') {
  window.dispatchEvent(
    new CustomEvent('portfolio-notify', {
      detail: {
        title: 'Mail',
        message: `Opening email client for ${email}`,
      },
    })
  )
}

export default function ToastNotification() {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    let timer = null
    const onNotify = (e) => {
      setToast(e.detail)
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => setToast(null), 3500)
    }

    window.addEventListener('portfolio-notify', onNotify)
    return () => {
      window.removeEventListener('portfolio-notify', onNotify)
      if (timer) clearTimeout(timer)
    }
  }, [])

  if (!toast) return null

  return createPortal(
    <div className="fixed top-12 left-1/2 -translate-x-1/2 sm:left-auto sm:right-5 sm:translate-x-0 z-[100000] w-[90vw] max-w-xs rounded-2xl bg-[#1c1e26]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-3 text-white flex items-center gap-3 animate-[fadeIn_0.2s_ease-out]">
      <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-400 flex items-center justify-center shrink-0">
        <Mail size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold leading-tight">{toast.title}</p>
        <p className="text-[11px] text-gray-300 truncate">{toast.message}</p>
      </div>
      <button
        type="button"
        onClick={() => setToast(null)}
        className="p-1 rounded-full hover:bg-white/10 text-gray-400 cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>,
    document.body
  )
}
