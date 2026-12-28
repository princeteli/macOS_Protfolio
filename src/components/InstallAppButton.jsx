import { createPortal } from 'react-dom'
import { Download, Share, PlusSquare, X, Smartphone, Monitor } from 'lucide-react'
import usePWAInstall from '../hooks/usePWAInstall'

export default function InstallAppButton({ variant = 'navbar' }) {
  const {
    isInstalled,
    isIOS,
    canNativePrompt,
    showInstructions,
    setShowInstructions,
    triggerInstall,
  } = usePWAInstall()

  if (isInstalled) return null

  const buttonClasses = {
    navbar:
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-medium shadow-sm cursor-pointer whitespace-nowrap transition',
    iphone:
      'w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white/20 hover:bg-white/25 backdrop-blur-xl border border-white/30 text-white text-xs font-semibold shadow-lg active:scale-[0.98] transition',
    ipad:
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 border border-white/25 text-white text-xs font-semibold backdrop-blur-md whitespace-nowrap transition',
  }

  const modal = showInstructions
    ? createPortal(
        <div
          className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowInstructions(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white text-slate-900 p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                  {variant === 'navbar' ? <Monitor size={18} /> : <Smartphone size={18} />}
                </div>
                <div>
                  <h3 className="text-sm font-bold">Install Prince Portfolio</h3>
                  <p className="text-[11px] text-slate-500">
                    {variant === 'navbar' ? 'Install as a desktop app' : 'Add to your home screen'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInstructions(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-xs text-slate-700 bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80">
                <li className="flex items-center gap-2">
                  <Share size={15} className="text-blue-600 shrink-0" />
                  <span>
                    1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <PlusSquare size={15} className="text-blue-600 shrink-0" />
                  <span>
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="pl-6">
                  3. Tap <strong>Add</strong> in the top-right corner.
                </li>
              </ol>
            ) : (
              <div className="space-y-2 text-xs text-slate-700 bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 leading-relaxed">
                {canNativePrompt ? (
                  <p>Click below or use your browser&apos;s install icon to add this app.</p>
                ) : variant === 'navbar' ? (
                  <>
                    <p>
                      Click the <strong>Install</strong> icon (<strong>⊕</strong>) on the right side
                      of your browser&apos;s address bar to install on PC.
                    </p>
                    <p>
                      Or open the browser menu (<strong>⋮</strong>) →{' '}
                      <strong>Cast, save, and share</strong> →{' '}
                      <strong>Install Prince Teli Portfolio…</strong>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      If you see <strong>Open in app</strong> in the address bar, it is already
                      installed on this PC.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      If you see <strong>Open in app</strong> in the address bar, the app is already
                      installed on this device!
                    </p>
                    <p>
                      Otherwise, open your browser menu (<strong>⋮</strong>) and select{' '}
                      <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Tip: If you opened this link inside WhatsApp, LinkedIn, or another app&apos;s
                      browser, tap <strong>⋮ → Open in Chrome</strong> first.
                    </p>
                  </>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer transition"
            >
              Got it
            </button>
          </div>
        </div>,
        document.body
      )
    : null

  return (
    <>
      <button
        type="button"
        onClick={triggerInstall}
        className={buttonClasses[variant] ?? buttonClasses.navbar}
        aria-label="Download App"
      >
        <Download size={13} />
        <span>Download App</span>
      </button>

      {modal}
    </>
  )
}
