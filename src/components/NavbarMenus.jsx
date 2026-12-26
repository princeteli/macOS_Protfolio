import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Wifi,
  WifiOff,
  Bluetooth,
  Radio,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Folder,
  FileText,
  Download,
  Copy,
  Check,
  ExternalLink,
  Mail,
  Terminal,
  User,
  RotateCcw,
  Sparkles,
  HardDrive,
  Shield,
  SlidersHorizontal,
} from 'lucide-react'
import { locations, socials } from '#constants'
import { notifyEmailSent } from '#components/ToastNotification'
import useThemeStore from '#store/theme'

const KNOWN_NETWORKS = ['Home 5G', 'iPhone 15 Pro Hotspot']
const OTHER_NETWORKS = ['Starbucks_Guest', 'Office_Mesh_Ext', 'AirPort_Extreme']

export default function NavbarMenus({
  activeMenu,
  anchorRect,
  onClose,
  openWindow,
  setActiveLocation,
}) {
  const [wifiOn, setWifiOn] = useState(true)
  const [connectedWifi, setConnectedWifi] = useState('Home 5G')
  const [bluetoothOn, setBluetoothOn] = useState(true)
  const [airdropOn, setAirdropOn] = useState(true)
  const [brightness, setBrightness] = useState(100)
  const [volume, setVolume] = useState(0)
  const [copiedResume, setCopiedResume] = useState(false)
  const [profileTab, setProfileTab] = useState('overview')
  const { theme, toggleTheme } = useThemeStore()

  // Apply real display brightness & background music volume
  useEffect(() => {
    const audio = document.getElementById('portfolio-bg-music')
    if (!audio) return
    audio.volume = volume / 100
    if (volume > 0) {
      const p = audio.play()
      if (p && p.catch) p.catch(() => {})
    } else {
      audio.pause()
    }
  }, [volume])

  useEffect(() => {
    document.documentElement.style.filter =
      brightness < 100 ? `brightness(${brightness}%)` : ''
  }, [brightness])

  // Close on Escape
  useEffect(() => {
    if (!activeMenu) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeMenu, onClose])

  if (!activeMenu || !anchorRect) return null

  const projects = locations.work?.children ?? []
  const githubLink = socials.find((s) => s.text === 'Github')?.link ?? 'https://github.com/princeteli'
  const linkedinLink = socials.find((s) => s.text === 'LinkedIn')?.link ?? 'https://www.linkedin.com'
  const instaLink = socials.find((s) => s.text === 'Instagram')?.link ?? 'https://www.instagram.com'

  const isRightAligned = ['wifi', 'profile', 'control-center'].includes(activeMenu)
  const top = anchorRect.bottom + 8
  const style = isRightAligned
    ? { top, right: Math.max(12, window.innerWidth - anchorRect.right) }
    : { top, left: Math.max(12, anchorRect.left) }

  const handleCopyResume = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/files/My_Resume.pdf`)
      setCopiedResume(true)
      setTimeout(() => setCopiedResume(false), 1800)
    } catch {
      onClose()
    }
  }

  const menuItemCls =
    'w-full flex items-center justify-between gap-3 px-3 py-1.5 rounded-lg text-xs text-slate-100 hover:bg-blue-500 hover:text-white transition text-left cursor-pointer'

  return createPortal(
    <div
      className="fixed inset-0 z-[9998]"
      onClick={onClose}
    >
      <div
        style={style}
        onClick={(e) => e.stopPropagation()}
        className="fixed rounded-2xl bg-[#1c1e26]/90 backdrop-blur-2xl border border-white/15 shadow-2xl text-slate-100 p-2 select-none"
      >
        {/* ── Apple / Portfolio Menu ── */}
        {activeMenu === 'apple' && (
          <div className="w-60 space-y-1">
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('about'); onClose() }}
            >
              <span className="flex items-center gap-2"><User size={14} /> About Prince Teli</span>
            </button>
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('terminal'); onClose() }}
            >
              <span className="flex items-center gap-2"><Terminal size={14} /> Tech Stack (Terminal)</span>
            </button>
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('photos'); onClose() }}
            >
              <span className="flex items-center gap-2"><Sparkles size={14} /> Gallery</span>
            </button>
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('trash'); onClose() }}
            >
              <span className="flex items-center gap-2"><Folder size={14} /> Archive</span>
            </button>
            <div className="my-1 border-t border-white/10" />
            <button
              type="button"
              className={menuItemCls}
              onClick={() => window.location.reload()}
            >
              <span className="flex items-center gap-2"><RotateCcw size={14} /> Reload Portfolio</span>
            </button>
          </div>
        )}

        {/* ── Projects Dropdown ── */}
        {activeMenu === 'finder' && (
          <div className="w-68 space-y-1">
            <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Featured Projects
            </p>
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                className={menuItemCls}
                onClick={() => {
                  setActiveLocation(project)
                  openWindow('finder')
                  onClose()
                }}
              >
                <span className="flex items-center gap-2 truncate">
                  <Folder size={14} className="text-sky-400 shrink-0" />
                  <span className="truncate">{project.name}</span>
                </span>
              </button>
            ))}
            <div className="my-1 border-t border-white/10" />
            <button
              type="button"
              className={menuItemCls}
              onClick={() => {
                setActiveLocation(locations.work)
                openWindow('finder')
                onClose()
              }}
            >
              <span className="flex items-center gap-2 font-medium">
                <Folder size={14} /> Open All in Finder
              </span>
            </button>
          </div>
        )}

        {/* ── Resume Dropdown ── */}
        {activeMenu === 'resume' && (
          <div className="w-60 space-y-1">
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('resume'); onClose() }}
            >
              <span className="flex items-center gap-2"><FileText size={14} /> View Interactive Resume</span>
            </button>
            <a
              href="/files/My_Resume.pdf"
              download
              onClick={onClose}
              className={menuItemCls}
            >
              <span className="flex items-center gap-2"><Download size={14} /> Download PDF Resume</span>
            </a>
            <button
              type="button"
              className={menuItemCls}
              onClick={handleCopyResume}
            >
              <span className="flex items-center gap-2">
                {copiedResume ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                {copiedResume ? 'Link Copied!' : 'Copy Resume Link'}
              </span>
            </button>
            <div className="my-1 border-t border-white/10" />
            <a
              href={linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className={menuItemCls}
            >
              <span className="flex items-center gap-2"><ExternalLink size={14} /> View on LinkedIn</span>
            </a>
          </div>
        )}

        {/* ── Contact Dropdown ── */}
        {activeMenu === 'contact' && (
          <div className="w-56 space-y-1">
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('contact'); onClose() }}
            >
              <span className="flex items-center gap-2"><User size={14} /> Open Contact Window</span>
            </button>
            <a
              href="mailto:princeteli240@gmail.com"
              onClick={() => { notifyEmailSent('princeteli240@gmail.com'); onClose() }}
              className={menuItemCls}
            >
              <span className="flex items-center gap-2"><Mail size={14} /> Send Email</span>
            </a>
            <div className="my-1 border-t border-white/10" />
            <a href={githubLink} target="_blank" rel="noopener noreferrer" onClick={onClose} className={menuItemCls}>
              <span className="flex items-center gap-2"><ExternalLink size={14} /> GitHub Profile</span>
            </a>
            <a href={linkedinLink} target="_blank" rel="noopener noreferrer" onClick={onClose} className={menuItemCls}>
              <span className="flex items-center gap-2"><ExternalLink size={14} /> LinkedIn Profile</span>
            </a>
            <a href={instaLink} target="_blank" rel="noopener noreferrer" onClick={onClose} className={menuItemCls}>
              <span className="flex items-center gap-2"><ExternalLink size={14} /> Instagram</span>
            </a>
          </div>
        )}

        {/* ── About Me Dropdown ── */}
        {activeMenu === 'about' && (
          <div className="w-56 space-y-1">
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('about'); onClose() }}
            >
              <span className="flex items-center gap-2"><User size={14} /> About Prince Teli</span>
            </button>
            <button
              type="button"
              className={menuItemCls}
              onClick={() => { openWindow('terminal'); onClose() }}
            >
              <span className="flex items-center gap-2"><Terminal size={14} /> Skills &amp; Tech Stack</span>
            </button>
          </div>
        )}

        {/* ── Wi-Fi Popover ── */}
        {activeMenu === 'wifi' && (
          <div className="w-72 p-1.5 space-y-3">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                {wifiOn ? <Wifi size={16} className="text-blue-400" /> : <WifiOff size={16} className="text-slate-400" />}
                <div>
                  <p className="text-xs font-semibold">Wi-Fi</p>
                  <p className="text-[10px] text-slate-400">
                    {wifiOn ? `Connected to ${connectedWifi}` : 'Wi-Fi Turned Off'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWifiOn((v) => !v)}
                className={`w-10 h-5 rounded-full p-0.5 transition cursor-pointer ${
                  wifiOn ? 'bg-blue-500' : 'bg-slate-600'
                }`}
                aria-label="Toggle Wi-Fi"
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    wifiOn ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {wifiOn && (
              <>
                <div className="border-t border-white/10 pt-2 space-y-1">
                  <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Known Networks
                  </p>
                  {KNOWN_NETWORKS.map((net) => (
                    <button
                      key={net}
                      type="button"
                      onClick={() => setConnectedWifi(net)}
                      className={menuItemCls}
                    >
                      <span className="flex items-center gap-2">
                        <Wifi size={13} className={connectedWifi === net ? 'text-blue-400' : 'text-slate-400'} />
                        {net}
                      </span>
                      {connectedWifi === net && <Check size={13} className="text-blue-400" />}
                    </button>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-2 space-y-1">
                  <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Other Networks
                  </p>
                  {OTHER_NETWORKS.map((net) => (
                    <button
                      key={net}
                      type="button"
                      onClick={() => setConnectedWifi(net)}
                      className={menuItemCls}
                    >
                      <span className="flex items-center gap-2">
                        <Wifi size={13} className="text-slate-400" />
                        {net}
                      </span>
                      {connectedWifi === net && <Check size={13} className="text-blue-400" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── Profile / Apple Account Popover ── */}
        {activeMenu === 'profile' && (
          <div className="w-[380px] p-1.5 flex gap-3">
            {/* Sidebar */}
            <div className="w-28 border-r border-white/10 pr-2 space-y-1">
              <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Account
              </p>
              {[
                { id: 'overview', label: 'Overview', icon: User },
                { id: 'icloud', label: 'iCloud+', icon: HardDrive },
                { id: 'session', label: 'Session', icon: Shield },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setProfileTab(id)}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition ${
                    profileTab === id ? 'bg-blue-500 text-white font-medium' : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Icon size={13} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 py-1 space-y-3">
              {profileTab === 'overview' && (
                <>
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/myImg.png"
                      alt="Prince Teli"
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-400/50"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">Prince Teli</p>
                      <p className="text-[11px] text-slate-400 truncate">@princeteli · India</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-[11px] text-slate-300">
                    &ldquo;Building sleek, fast &amp; interactive web apps.&rdquo;
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-[11px] font-medium text-center transition"
                    >
                      GitHub Profile
                    </a>
                    <button
                      type="button"
                      onClick={() => { openWindow('about'); onClose() }}
                      className="py-1.5 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-medium cursor-pointer transition"
                    >
                      About
                    </button>
                  </div>
                </>
              )}

              {profileTab === 'icloud' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">iCloud+</span>
                    <span className="text-[11px] text-slate-400">48.2 / 200 GB</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-1/4 bg-blue-500 rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-300">
                    <div className="p-2 rounded-lg bg-white/5">Projects: 18 GB</div>
                    <div className="p-2 rounded-lg bg-white/5">Docs &amp; CV: 4 GB</div>
                    <div className="p-2 rounded-lg bg-white/5">Photos: 14 GB</div>
                    <div className="p-2 rounded-lg bg-white/5">Backups: 12 GB</div>
                  </div>
                </div>
              )}

              {profileTab === 'session' && (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold mb-1">Session Controls</p>
                  <button
                    type="button"
                    className={menuItemCls}
                    onClick={() => { openWindow('resume'); onClose() }}
                  >
                    <span>Open Resume</span>
                  </button>
                  <button
                    type="button"
                    className={menuItemCls}
                    onClick={() => { openWindow('contact'); onClose() }}
                  >
                    <span>Open Contact</span>
                  </button>
                  <button
                    type="button"
                    className={menuItemCls}
                    onClick={() => window.location.reload()}
                  >
                    <span className="text-rose-400">Restart Session</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Control Center Popover ── */}
        {activeMenu === 'control-center' && (
          <div className="w-76 p-2 space-y-2.5">
            {/* Quick Toggles Grid */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setWifiOn((v) => !v)}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 cursor-pointer transition text-left"
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center ${wifiOn ? 'bg-blue-500 text-white' : 'bg-white/15 text-slate-300'}`}>
                  <Wifi size={14} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold">Wi-Fi</p>
                  <p className="text-[10px] text-slate-400 truncate">{wifiOn ? connectedWifi : 'Off'}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setBluetoothOn((v) => !v)}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 cursor-pointer transition text-left"
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center ${bluetoothOn ? 'bg-blue-500 text-white' : 'bg-white/15 text-slate-300'}`}>
                  <Bluetooth size={14} />
                </span>
                <div>
                  <p className="text-xs font-semibold">Bluetooth</p>
                  <p className="text-[10px] text-slate-400">{bluetoothOn ? 'On' : 'Off'}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAirdropOn((v) => !v)}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 cursor-pointer transition text-left"
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center ${airdropOn ? 'bg-blue-500 text-white' : 'bg-white/15 text-slate-300'}`}>
                  <Radio size={14} />
                </span>
                <div>
                  <p className="text-xs font-semibold">AirDrop</p>
                  <p className="text-[10px] text-slate-400">{airdropOn ? 'Contacts' : 'Off'}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 cursor-pointer transition text-left"
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center ${theme === 'dark' ? 'bg-indigo-500 text-white' : 'bg-amber-400 text-slate-900'}`}>
                  {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
                </span>
                <div>
                  <p className="text-xs font-semibold">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</p>
                  <p className="text-[10px] text-slate-400">{theme === 'dark' ? 'On' : 'Light'}</p>
                </div>
              </button>
            </div>

            {/* Display Brightness Slider */}
            <div className="rounded-xl bg-white/10 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-medium">
                <span className="flex items-center gap-1.5"><Sun size={13} /> Display</span>
                <span className="text-slate-400">{brightness}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-white cursor-pointer h-1.5"
                aria-label="Display Brightness"
              />
            </div>

            {/* Sound Volume Slider */}
            <div className="rounded-xl bg-white/10 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-medium">
                <span className="flex items-center gap-1.5">
                  {volume === 0 ? <VolumeX size={13} /> : <Volume2 size={13} />} Sound
                </span>
                <span className="text-slate-400">{volume === 0 ? 'Muted' : `${volume}%`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full accent-white cursor-pointer h-1.5"
                aria-label="Sound Volume"
              />
            </div>

            {/* Portfolio Background Status */}
            <div className="rounded-xl bg-white/10 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <SlidersHorizontal size={14} />
                </span>
                <div>
                  <p className="text-xs font-semibold">Portfolio Background</p>
                  <p className="text-[10px] text-slate-400">
                    {volume > 0 ? 'Ambient Video + Audio' : 'Ambient Video (Muted)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
