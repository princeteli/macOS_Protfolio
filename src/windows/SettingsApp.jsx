import { useEffect, useState } from 'react'
import {
  Accessibility,
  ArrowLeft,
  BatteryCharging,
  Bell,
  Bluetooth,
  Check,
  ChevronRight,
  Clock,
  ExternalLink,
  FolderGit2,
  Gamepad2,
  Globe,
  HardDrive,
  Hourglass,
  Info,
  Laptop,
  Lock,
  Menu,
  Monitor,
  Moon,
  Plus,
  RefreshCw,
  Settings as SettingsIcon,
  ShieldCheck,
  Sliders,
  Sun,
  Volume2,
  Wifi,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'
import { locations } from '#constants'

const STORAGE_SETTINGS_KEY = 'prince_macos_settings_v1'

const SIDEBAR_GROUPS = [
  [
    { id: 'wifi', label: 'Wi-Fi', icon: Wifi, bg: 'bg-blue-500' },
    { id: 'bluetooth', label: 'Bluetooth', icon: Bluetooth, bg: 'bg-blue-600' },
    { id: 'network', label: 'Network', icon: Globe, bg: 'bg-sky-500' },
    { id: 'battery', label: 'Battery', icon: BatteryCharging, bg: 'bg-emerald-500' },
  ],
  [
    { id: 'notifications', label: 'Notifications', icon: Bell, bg: 'bg-rose-500' },
    { id: 'sound', label: 'Sound', icon: Volume2, bg: 'bg-pink-500' },
    { id: 'focus', label: 'Focus', icon: Moon, bg: 'bg-indigo-500' },
    { id: 'screentime', label: 'Screen Time', icon: Hourglass, bg: 'bg-purple-600' },
  ],
  [
    { id: 'general', label: 'General', icon: SettingsIcon, bg: 'bg-slate-500' },
    { id: 'appearance', label: 'Appearance', icon: Monitor, bg: 'bg-slate-800' },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility, bg: 'bg-blue-500' },
    { id: 'controlcenter', label: 'Control Center', icon: Sliders, bg: 'bg-slate-500' },
  ],
]

const DEFAULT_PREFS = {
  wifiEnabled: true,
  activeWifi: 'Home Network',
  btEnabled: true,
  btDevices: { 'AirPods Pro': true, 'Magic Keyboard': false, 'Magic Mouse': false },
  firewallEnabled: true,
  lowPowerMode: 'Never',
  batteryRange: '24h',
  showPreviews: 'Always',
  volume: 100,
  outputDevice: 'MacBook Pro Speakers',
  balance: 50,
  alertSound: 'Boop',
  uiSounds: true,
  shareFocus: true,
  focusStates: { dnd: false, work: false, gaming: false },
  reduceMotion: false,
  reduceTransparency: false,
  voiceOver: false,
  highContrast: false,
  pointerSize: 15,
  flashAlerts: false,
  subtitleStyle: 'Transparent',
  autoDateTime: true,
  appearanceMode: 'auto',
  ccModules: {
    'Wi-Fi': 'Show',
    Bluetooth: 'Show',
    AirDrop: "Don't Show",
    Focus: 'When Active',
    'Stage Manager': 'Show',
    Display: 'When Active',
    Sound: 'Show',
    'Now Playing': 'When Active',
  },
  otherModules: {
    accMenu: false,
    accCC: false,
    batMenu: true,
    batCC: false,
    fastSwitch: false,
  },
}

const RECENT_REPOS = (locations.work?.children ?? []).slice(0, 3).map((p) => ({
  name: p.name,
  desc: p.children?.find((c) => c.fileType === 'txt')?.description?.[1] || 'Interactive full-stack project.',
  href: p.children?.find((c) => c.fileType === 'url')?.href || 'https://github.com/princeteli',
}))

export default function SettingsApp({ compact = false, fillWindow = false }) {
  const { theme, setTheme } = useThemeStore()
  const isDark = theme === 'dark'

  const [activeSection, setActiveSection] = useState('profile')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [focusDetailId, setFocusDetailId] = useState(null)
  const [generalSub, setGeneralSub] = useState(null)
  const [checkingUpdate, setCheckingUpdate] = useState(false)
  const [lastChecked, setLastChecked] = useState('Today at 16:30')
  const [ttsText, setTtsText] = useState('Welcome to macOS accessibility controls.')

  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS_KEY)
      if (raw) return { ...DEFAULT_PREFS, ...JSON.parse(raw) }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PREFS
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(prefs))
    } catch {
      // ignore storage errors
    }
  }, [prefs])

  const updatePref = (key, val) => setPrefs((p) => ({ ...p, [key]: val }))

  const cardClass = `rounded-2xl border ${
    isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200/90 shadow-xs'
  }`
  const dividerClass = isDark ? 'divide-white/10' : 'divide-slate-200/80'

  const Toggle = ({ checked, onChange, label }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-label={label}
      className={`w-11 h-6 rounded-full p-0.5 transition cursor-pointer shrink-0 ${
        checked ? 'bg-blue-600' : isDark ? 'bg-white/20' : 'bg-slate-300'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  )

  return (
    <div
      className={`relative flex select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-245 max-w-[95vw] h-145 max-h-[82vh]'
      } ${isDark ? 'bg-[#161820] text-gray-100' : 'bg-[#f8fafc] text-slate-900'}`}
    >
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/45 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Left Sidebar ── */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } absolute md:static inset-y-0 left-0 z-30 w-60 shrink-0 border-r overflow-y-auto p-3 space-y-4 transition-transform duration-200 ${
          isDark ? 'bg-[#15171e] border-white/10' : 'bg-[#f4f6f9] border-slate-200'
        }`}
      >
        <div className="flex items-center justify-between md:hidden px-1">
          <span className="text-xs font-bold uppercase opacity-60">Settings</span>
          <button type="button" onClick={() => setSidebarOpen(false)} className="p-1">
            <X size={16} />
          </button>
        </div>

        {/* Profile Card */}
        <button
          type="button"
          onClick={() => {
            setActiveSection('profile')
            setFocusDetailId(null)
            setGeneralSub(null)
            setSidebarOpen(false)
          }}
          className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
            activeSection === 'profile'
              ? isDark
                ? 'bg-white/10'
                : 'bg-slate-200/75'
              : isDark
              ? 'hover:bg-white/5'
              : 'hover:bg-slate-200/50'
          }`}
        >
          <img
            src="/images/myImg.png"
            alt="Prince Teli"
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">Prince Teli</p>
            <p className={`text-[11px] truncate ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              Apple ID, iCloud, Media
            </p>
          </div>
        </button>

        {/* Settings Groups */}
        {SIDEBAR_GROUPS.map((group, gIdx) => (
          <div key={gIdx} className="space-y-0.5">
            {group.map((item) => {
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id)
                    setFocusDetailId(null)
                    setGeneralSub(null)
                    setSidebarOpen(false)
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#007aff] text-white'
                      : isDark
                      ? 'text-gray-200 hover:bg-white/5'
                      : 'text-slate-800 hover:bg-slate-200/60'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md ${
                      active ? 'bg-white/20' : item.bg
                    } text-white flex items-center justify-center shrink-0`}
                  >
                    <item.icon size={14} />
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </div>
        ))}
      </aside>

      {/* ── Right Settings Content ── */}
      <div className="flex-1 min-w-0 overflow-y-auto p-5 sm:p-8">
        <div className="flex items-center justify-between md:hidden mb-4">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`p-2 rounded-xl border ${isDark ? 'border-white/10' : 'border-slate-200'}`}
          >
            <Menu size={18} />
          </button>
          <span className="text-sm font-bold capitalize">{activeSection}</span>
          <span className="w-8" />
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* 1. PROFILE */}
          {activeSection === 'profile' && (
            <>
              <div className="text-center space-y-2">
                <img
                  src="/images/myImg.png"
                  alt="Prince Teli"
                  className="w-22 h-22 rounded-full object-cover mx-auto ring-4 ring-blue-500/20"
                />
                <h1 className="text-2xl font-bold">Prince Teli</h1>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  princeteli240@gmail.com • DOB 22/09/2006
                </p>
              </div>

              <div className={`${cardClass} divide-y ${dividerClass}`}>
                <div className="p-4 font-mono text-xs opacity-80">
                  $ ./TODO --build=something-great
                </div>
                <a
                  href="https://github.com/princeteli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-blue-500/5"
                >
                  <span>GitHub Profile</span>
                  <ExternalLink size={15} className="opacity-60" />
                </a>
              </div>

              <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="opacity-70">Location</span>
                  <span className="font-semibold">India</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="opacity-70">Public Repositories</span>
                  <span className="font-semibold">25</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="opacity-70">Followers</span>
                  <span className="font-semibold">864</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider opacity-55 px-1">
                  Recent Repositories
                </p>
                <div className={`${cardClass} divide-y ${dividerClass}`}>
                  {RECENT_REPOS.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-blue-500/5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FolderGit2 size={18} className="text-blue-500 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">{repo.name}</p>
                          <p className="text-xs opacity-65 truncate">{repo.desc}</p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="opacity-50 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* 2. WI-FI */}
          {activeSection === 'wifi' && (
            <>
              <div className={`${cardClass} p-4 flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Wifi size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Wi-Fi</h3>
                    <p className="text-xs opacity-65">
                      {prefs.wifiEnabled ? `Connected to ${prefs.activeWifi}` : 'Off'}
                    </p>
                  </div>
                </div>
                <Toggle
                  checked={prefs.wifiEnabled}
                  onChange={(v) => updatePref('wifiEnabled', v)}
                  label="Toggle Wi-Fi"
                />
              </div>

              {prefs.wifiEnabled && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1 text-xs font-bold uppercase opacity-55">
                      <span>Available Networks</span>
                      <span className="inline-flex items-center gap-1 normal-case">
                        <RefreshCw size={12} /> Scan
                      </span>
                    </div>
                    <div className={`${cardClass} divide-y ${dividerClass}`}>
                      {[
                        { name: 'Home Network', locked: true },
                        { name: 'Coffee Shop 5G', locked: true },
                        { name: 'iPhone (Prince)', locked: true },
                        { name: 'Airport Free WiFi', locked: false },
                      ].map((net) => {
                        const active = prefs.activeWifi === net.name
                        return (
                          <button
                            key={net.name}
                            type="button"
                            onClick={() => updatePref('activeWifi', net.name)}
                            className="w-full flex items-center justify-between px-4 py-3 text-sm cursor-pointer hover:bg-blue-500/5"
                          >
                            <span className={`flex items-center gap-2.5 ${active ? 'text-blue-500 font-bold' : ''}`}>
                              <Wifi size={15} /> {net.name}
                            </span>
                            <span className="flex items-center gap-2 opacity-65">
                              {net.locked && <Lock size={13} />}
                              {active && <Check size={15} className="text-blue-500" />}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className={`${cardClass} divide-y ${dividerClass} text-xs`}>
                    <div className="px-4 py-3 font-bold text-sm flex items-center gap-2">
                      <Info size={15} className="text-blue-500" /> Connection Details
                    </div>
                    {[
                      ['IP Address', '192.168.1.142'],
                      ['Router', '192.168.1.1'],
                      ['Security', 'WPA3 Personal'],
                      ['MAC Address', 'f4:5c:89:a2:11:c3'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between px-4 py-2.5">
                        <span className="opacity-65">{k}</span>
                        <span className="font-mono">{v}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}

          {/* 3. BLUETOOTH */}
          {activeSection === 'bluetooth' && (
            <>
              <div className={`${cardClass} p-4 flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
                    <Bluetooth size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Bluetooth</h3>
                    <p className="text-xs opacity-65">
                      {prefs.btEnabled ? 'Discoverable as "MacBook Pro"' : 'Off'}
                    </p>
                  </div>
                </div>
                <Toggle
                  checked={prefs.btEnabled}
                  onChange={(v) => updatePref('btEnabled', v)}
                  label="Toggle Bluetooth"
                />
              </div>

              {prefs.btEnabled && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase opacity-55 px-1">My Devices</p>
                  <div className={`${cardClass} divide-y ${dividerClass}`}>
                    {Object.entries(prefs.btDevices).map(([dev, connected]) => (
                      <button
                        key={dev}
                        type="button"
                        onClick={() =>
                          updatePref('btDevices', { ...prefs.btDevices, [dev]: !connected })
                        }
                        className="w-full flex items-center justify-between px-4 py-3 text-sm cursor-pointer hover:bg-blue-500/5"
                      >
                        <span className="font-semibold">{dev}</span>
                        <span className={`text-xs font-semibold ${connected ? 'text-blue-500' : 'opacity-55'}`}>
                          {connected ? 'Connected' : 'Not Connected'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* 4. NETWORK */}
          {activeSection === 'network' && (
            <>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Network Interfaces</p>
                <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <div>
                        <p className="font-semibold">Wi-Fi</p>
                        <p className="text-xs opacity-60">{prefs.activeWifi}</p>
                      </div>
                    </div>
                    <span className="text-xs opacity-70">Connected</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Thunderbolt Bridge
                    </span>
                    <span className="text-xs opacity-60">Not Connected</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> VPN
                    </span>
                    <span className="text-xs opacity-60">Not Configured</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Security</p>
                <div className={`${cardClass} p-4 space-y-3`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ShieldCheck size={20} className="text-emerald-500" />
                      <div>
                        <p className="text-sm font-bold">Firewall</p>
                        <p className="text-xs opacity-60">Block incoming connections</p>
                      </div>
                    </div>
                    <Toggle
                      checked={prefs.firewallEnabled}
                      onChange={(v) => updatePref('firewallEnabled', v)}
                      label="Toggle Firewall"
                    />
                  </div>
                  {prefs.firewallEnabled && (
                    <p className="text-xs text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
                      Firewall is enabled and active. Your Mac is preventing unauthorized applications from accepting incoming connections.
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* 5. BATTERY */}
          {activeSection === 'battery' && (
            <>
              <div className="text-center space-y-1.5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border-4 border-emerald-500/40 text-emerald-500 flex items-center justify-center mx-auto">
                  <BatteryCharging size={28} />
                </div>
                <p className="text-2xl font-bold">97%</p>
                <p className="text-xs font-bold uppercase tracking-wider opacity-55">
                  Power Adapter Charging
                </p>
              </div>

              <div className={`${cardClass} p-4 flex items-center justify-between gap-4`}>
                <div>
                  <p className="text-sm font-bold">Low Power Mode</p>
                  <p className="text-xs opacity-65">Reduces energy usage to increase battery life.</p>
                </div>
                <select
                  value={prefs.lowPowerMode}
                  onChange={(e) => updatePref('lowPowerMode', e.target.value)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold outline-none ${
                    isDark ? 'bg-[#181a22] border-white/15' : 'bg-white border-slate-300'
                  }`}
                >
                  <option value="Never">Never</option>
                  <option value="Always">Always</option>
                  <option value="Only on Battery">Only on Battery</option>
                </select>
              </div>

              <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-semibold">Battery Health</span>
                  <span className="text-xs opacity-70">Normal</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-semibold">Optimized Battery Charging</span>
                  <span className="text-xs text-emerald-500 font-semibold">Enabled</span>
                </div>
              </div>

              <div className={`${cardClass} p-4 space-y-4`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">Usage History</span>
                  <div className={`inline-flex rounded-lg p-0.5 text-xs ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
                    {['24h', '10d'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => updatePref('batteryRange', r)}
                        className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                          prefs.batteryRange === r
                            ? isDark
                              ? 'bg-[#2a2e3c] text-white'
                              : 'bg-white shadow-xs'
                            : 'opacity-65'
                        }`}
                      >
                        {r === '24h' ? 'Last 24 Hours' : 'Last 10 Days'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-end gap-1.5 h-28 pt-2">
                  {[85, 72, 68, 76, 62, 60, 70, 56, 54, 82, 74, 78, 86, 70, 68, 75, 64, 62].map(
                    (h, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t bg-emerald-500"
                        style={{ height: `${prefs.batteryRange === '24h' ? h : Math.max(35, h - 15)}%` }}
                      />
                    )
                  )}
                </div>
              </div>
            </>
          )}

          {/* 6. NOTIFICATIONS */}
          {activeSection === 'notifications' && (
            <>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Global Settings</p>
                <div className={`${cardClass} p-4 flex items-center justify-between`}>
                  <span className="text-sm font-semibold">Show Previews</span>
                  <select
                    value={prefs.showPreviews}
                    onChange={(e) => updatePref('showPreviews', e.target.value)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold outline-none ${
                      isDark ? 'bg-[#181a22] border-white/15' : 'bg-white border-slate-300'
                    }`}
                  >
                    <option value="Always">Always</option>
                    <option value="When Unlocked">When Unlocked</option>
                    <option value="Never">Never</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Notification Style</p>
                <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                  {[
                    ['Safari', 'Banners, Sounds, Badges'],
                    ['Finder', 'Badges'],
                    ['System', 'Alerts, Sounds, Badges'],
                    ['Mail', 'Banners, Sounds, Badges'],
                    ['Telegram', 'Off'],
                    ['App Store', 'Banners, Badges'],
                  ].map(([app, style]) => (
                    <div key={app} className="flex items-center justify-between px-4 py-3">
                      <span className="font-semibold">{app}</span>
                      <span className="text-xs opacity-60">{style}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* 7. SOUND */}
          {activeSection === 'sound' && (
            <>
              <div className={`${cardClass} p-4 space-y-4`}>
                <div className="flex items-center gap-3">
                  <Volume2 size={18} className="opacity-70" />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={prefs.volume}
                    onChange={(e) => updatePref('volume', Number(e.target.value))}
                    className="flex-1 accent-blue-600 cursor-pointer"
                  />
                  <span className="text-xs font-semibold w-10 text-right">{prefs.volume}%</span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase opacity-55">Select Output Device</p>
                  <div className={`rounded-xl border divide-y ${isDark ? 'border-white/10 divide-white/10' : 'border-slate-200 divide-slate-200'}`}>
                    {['MacBook Pro Speakers', 'AirPods Pro'].map((dev) => {
                      const active = prefs.outputDevice === dev
                      return (
                        <button
                          key={dev}
                          type="button"
                          onClick={() => updatePref('outputDevice', dev)}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm cursor-pointer"
                        >
                          <span className={active ? 'text-blue-500 font-bold' : ''}>{dev}</span>
                          {active && <Check size={15} className="text-blue-500" />}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className={`${cardClass} p-4 space-y-2`}>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>Output Balance</span>
                  <span className="opacity-60">CENTER</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={prefs.balance}
                  onChange={(e) => updatePref('balance', Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                {['Boop', 'Breeze', 'Crystal', 'Submarine'].map((snd) => (
                  <button
                    key={snd}
                    type="button"
                    onClick={() => updatePref('alertSound', snd)}
                    className="w-full flex items-center justify-between px-4 py-2.5 cursor-pointer"
                  >
                    <span className={prefs.alertSound === snd ? 'text-blue-500 font-bold' : ''}>
                      {snd}
                    </span>
                    {prefs.alertSound === snd && <Check size={15} className="text-blue-500" />}
                  </button>
                ))}
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-semibold">Play user interface sound effects</span>
                  <Toggle
                    checked={prefs.uiSounds}
                    onChange={(v) => updatePref('uiSounds', v)}
                    label="Toggle UI sounds"
                  />
                </div>
              </div>
            </>
          )}

          {/* 8. FOCUS */}
          {activeSection === 'focus' && (
            focusDetailId ? (
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setFocusDetailId(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-75 hover:opacity-100 cursor-pointer"
                >
                  <ArrowLeft size={14} /> Back to Focus
                </button>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold capitalize">
                    {focusDetailId === 'dnd' ? 'Do Not Disturb' : focusDetailId}
                  </h3>
                  <Toggle
                    checked={Boolean(prefs.focusStates[focusDetailId])}
                    onChange={(v) =>
                      updatePref('focusStates', { ...prefs.focusStates, [focusDetailId]: v })
                    }
                    label="Toggle Focus Profile"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={`${cardClass} p-4 space-y-2`}>
                    <p className="text-sm font-bold">Allowed People</p>
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      <span className={`px-2.5 py-1 rounded-md ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>Family</span>
                      <span className={`px-2.5 py-1 rounded-md ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>Co-workers</span>
                    </div>
                  </div>
                  <div className={`${cardClass} p-4 space-y-2`}>
                    <p className="text-sm font-bold">Allowed Apps</p>
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      <span className={`px-2.5 py-1 rounded-md ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>Calendar</span>
                      <span className={`px-2.5 py-1 rounded-md ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>Messages</span>
                    </div>
                  </div>
                </div>
                <div className={`${cardClass} p-4 flex items-center justify-between text-xs`}>
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <Clock size={15} /> Set a Schedule
                  </span>
                  <span className="opacity-65">22:00 - 07:00</span>
                </div>
              </div>
            ) : (
              <>
                <div className={`${cardClass} divide-y ${dividerClass}`}>
                  {[
                    { id: 'dnd', label: 'Do Not Disturb', desc: 'Silences notifications', icon: Moon, bg: 'bg-indigo-500' },
                    { id: 'work', label: 'Work', desc: 'Turned on during office hours', icon: Laptop, bg: 'bg-orange-500' },
                    { id: 'gaming', label: 'Gaming', desc: 'Silences alerts during full screen play', icon: Gamepad2, bg: 'bg-rose-500' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFocusDetailId(f.id)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left cursor-pointer hover:bg-blue-500/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-lg ${f.bg} text-white flex items-center justify-center`}>
                          <f.icon size={16} />
                        </span>
                        <div>
                          <p className="text-sm font-bold">{f.label}</p>
                          <p className="text-xs opacity-60">{f.desc}</p>
                        </div>
                      </div>
                      <span className="text-xs opacity-65 flex items-center gap-1">
                        {prefs.focusStates[f.id] ? 'On' : 'Off'} <ChevronRight size={14} />
                      </span>
                    </button>
                  ))}
                </div>
                <div className={`${cardClass} p-4 flex items-center justify-between`}>
                  <div>
                    <p className="text-sm font-bold">Share Across Devices</p>
                    <p className="text-xs opacity-60">Sync focus statuses with iCloud</p>
                  </div>
                  <Toggle
                    checked={prefs.shareFocus}
                    onChange={(v) => updatePref('shareFocus', v)}
                    label="Share focus"
                  />
                </div>
              </>
            )
          )}

          {/* 9. SCREEN TIME */}
          {activeSection === 'screentime' && (
            <>
              <div className={`${cardClass} p-5 space-y-4`}>
                <div>
                  <h2 className="text-2xl font-bold">6h 24m</h2>
                  <p className="text-xs opacity-60">Today, Selected: Thu (Average: 5h 15m)</p>
                </div>
                <div className="grid grid-cols-7 gap-3 items-end h-28 pt-2">
                  {[
                    ['Mon', 62],
                    ['Tue', 78],
                    ['Wed', 76],
                    ['Thu', 84],
                    ['Fri', 52],
                    ['Sat', 36],
                    ['Sun', 28],
                  ].map(([day, pct]) => (
                    <div key={day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <div
                        className="w-full rounded-t-md bg-linear-to-t from-blue-600 via-indigo-500 to-cyan-400"
                        style={{ height: `${pct}%` }}
                      />
                      <span className="text-[11px] opacity-65">{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                {[
                  ['VS Code', 'Development', '4h 10m', 78],
                  ['Safari', 'Productivity', '1h 50m', 40],
                  ['Music', 'Other', '24m', 14],
                ].map(([app, cat, dur, pct]) => (
                  <div key={app} className="flex items-center justify-between gap-4 px-4 py-3">
                    <div>
                      <p className="font-bold">{app}</p>
                      <p className="text-xs opacity-60">{cat}</p>
                    </div>
                    <div className="flex items-center gap-3 w-40">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-200/30 overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs opacity-70 w-12 text-right">{dur}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 10. GENERAL */}
          {activeSection === 'general' && (
            <>
              {generalSub ? (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setGeneralSub(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    <ArrowLeft size={14} /> Back to General
                  </button>

                  {generalSub === 'about' && (
                    <div className="space-y-5">
                      <div className="text-center space-y-1.5">
                        <Monitor size={44} className="mx-auto text-blue-500" />
                        <h3 className="text-xl font-bold">macOS Ventura</h3>
                        <p className="text-xs opacity-60">Version 13.5.2</p>
                      </div>
                      <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                        {[
                          ['MacBook Pro', '14-inch, 2023'],
                          ['Chip', 'Apple M2 Pro'],
                          ['Memory', '16 GB'],
                          ['Startup Disk', 'Macintosh HD'],
                          ['Serial Number', 'C02X20YZJHD3'],
                        ].map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between px-4 py-3">
                            <span className="opacity-65">{k}</span>
                            <span className="font-semibold font-mono text-xs sm:text-sm">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {generalSub === 'update' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center">
                          <RefreshCw size={18} />
                        </span>
                        <div>
                          <h3 className="text-base font-bold">Software Update</h3>
                          <p className="text-xs opacity-60">Check and deploy system revisions</p>
                        </div>
                      </div>
                      <div className={`${cardClass} p-6 text-center space-y-3`}>
                        <Monitor size={36} className="mx-auto text-sky-400 opacity-75" />
                        {checkingUpdate ? (
                          <>
                            <RefreshCw size={22} className="mx-auto text-blue-500 animate-spin" />
                            <p className="text-sm font-bold">Checking for updates...</p>
                          </>
                        ) : (
                          <>
                            <p className="text-sm font-bold">
                              macOS Ventura 13.5.2 is currently the latest version available.
                            </p>
                            <p className="text-xs opacity-60">Last Checked: {lastChecked}</p>
                          </>
                        )}
                        <button
                          type="button"
                          disabled={checkingUpdate}
                          onClick={() => {
                            setCheckingUpdate(true)
                            setTimeout(() => {
                              setCheckingUpdate(false)
                              setLastChecked('Just now')
                            }, 1400)
                          }}
                          className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer transition"
                        >
                          Check for Updates
                        </button>
                      </div>
                    </div>
                  )}

                  {generalSub === 'storage' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center">
                          <HardDrive size={18} />
                        </span>
                        <div>
                          <h3 className="text-base font-bold">Storage</h3>
                          <p className="text-xs opacity-60">Macintosh HD disk space status</p>
                        </div>
                      </div>
                      <div className={`${cardClass} p-5 space-y-4`}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-sm">Macintosh HD</span>
                          <span className="opacity-65">245 GB of 512 GB Used</span>
                        </div>
                        <div className={`h-4 rounded-full overflow-hidden flex ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
                          <div className="bg-blue-500 h-full" style={{ width: '28%' }} />
                          <div className="bg-indigo-400 h-full" style={{ width: '16%' }} />
                          <div className="bg-amber-400 h-full" style={{ width: '12%' }} />
                          <div className="bg-cyan-400 h-full" style={{ width: '9%' }} />
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 text-xs pt-1">
                          {[
                            ['bg-blue-500', 'Apps (92 GB)'],
                            ['bg-indigo-400', 'Developer (52 GB)'],
                            ['bg-amber-400', 'macOS System Data (38 GB)'],
                            ['bg-cyan-400', 'Other (26 GB)'],
                          ].map(([dot, lbl]) => (
                            <div key={lbl} className="flex items-center gap-2">
                              <span className={`w-2.5 h-2.5 rounded-full ${dot}`} />
                              <span>{lbl}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {generalSub === 'datetime' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                          <Clock size={18} />
                        </span>
                        <div>
                          <h3 className="text-base font-bold">Date &amp; Time</h3>
                          <p className="text-xs opacity-60">Sync system clock and locations</p>
                        </div>
                      </div>
                      <div className={`${cardClass} p-4 flex items-center justify-between`}>
                        <div>
                          <p className="text-sm font-bold">Set date and time automatically</p>
                          <p className="text-xs opacity-60">Use Apple network time servers (time.apple.com)</p>
                        </div>
                        <Toggle
                          checked={prefs.autoDateTime}
                          onChange={(v) => updatePref('autoDateTime', v)}
                          label="Auto Date and Time"
                        />
                      </div>
                      <div className={`${cardClass} divide-y ${dividerClass} text-xs`}>
                        <div className="flex items-center justify-between px-4 py-3">
                          <span className="opacity-65">Time Zone</span>
                          <span className="font-semibold">India Standard Time (IST)</span>
                        </div>
                        <div className="flex items-center justify-between px-4 py-3">
                          <span className="opacity-65">Source server</span>
                          <span className="font-mono">time.apple.com</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <div className="text-center space-y-2 py-2">
                    <Monitor size={42} className="mx-auto text-sky-500" />
                    <h2 className="text-xl font-bold">General settings</h2>
                  </div>
                  <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                  {[
                    ['about', 'About', Info, 'bg-blue-500'],
                    ['update', 'Software Update', RefreshCw, 'bg-emerald-500'],
                    ['storage', 'Storage', HardDrive, 'bg-indigo-500'],
                    ['datetime', 'Date & Time', Clock, 'bg-rose-500'],
                  ].map(([id, label, Icon, bg]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setGeneralSub(id)}
                      className="w-full flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-blue-500/5"
                    >
                      <span className="flex items-center gap-3 font-semibold">
                        <span className={`w-7 h-7 rounded-lg ${bg} text-white flex items-center justify-center`}>
                          <Icon size={15} />
                        </span>
                        {label}
                      </span>
                      <ChevronRight size={16} className="opacity-50" />
                    </button>
                  ))}
                </div>
                </>
              )}
            </>
          )}

          {/* 11. APPEARANCE */}
          {activeSection === 'appearance' && (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider opacity-55">Appearance</p>
              <div className="flex flex-wrap items-center gap-5">
                {[
                  { id: 'light', label: 'Light', box: 'bg-white border-slate-300' },
                  { id: 'dark', label: 'Dark', box: 'bg-zinc-800 border-zinc-700' },
                  { id: 'auto', label: 'Auto', box: 'bg-linear-to-r from-white from-50% to-zinc-800 to-50% border-slate-400' },
                ].map((opt) => {
                  const active =
                    opt.id === 'auto'
                      ? prefs.appearanceMode === 'auto'
                      : prefs.appearanceMode !== 'auto' && theme === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        updatePref('appearanceMode', opt.id)
                        if (opt.id === 'auto') {
                          const sysDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
                          setTheme(sysDark ? 'dark' : 'light')
                        } else {
                          setTheme(opt.id)
                        }
                      }}
                      className="flex flex-col items-center gap-2 cursor-pointer"
                    >
                      <div
                        className={`w-24 h-16 rounded-xl border-2 transition ${opt.box} ${
                          active ? 'ring-2 ring-blue-500 border-blue-500' : 'opacity-80 hover:opacity-100'
                        }`}
                      />
                      <span className={`text-xs font-semibold ${active ? 'text-blue-500' : 'opacity-70'}`}>
                        {opt.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* 12. ACCESSIBILITY */}
          {activeSection === 'accessibility' && (
            <>
              <div className="flex items-center gap-3">
                <Sliders size={20} className="text-blue-500" />
                <div>
                  <h3 className="text-base font-bold">Accessibility</h3>
                  <p className="text-xs opacity-60">Customize display, hearing, and control features</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Vision</p>
                <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold">VoiceOver</p>
                      <p className="text-xs opacity-60">Spoken descriptions of items on the screen</p>
                    </div>
                    <Toggle checked={prefs.voiceOver} onChange={(v) => updatePref('voiceOver', v)} label="VoiceOver" />
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold">Reduce Transparency</p>
                      <p className="text-xs opacity-60">Remove background glass blur styling on panel overlays</p>
                    </div>
                    <Toggle
                      checked={prefs.reduceTransparency}
                      onChange={(v) => updatePref('reduceTransparency', v)}
                      label="Reduce Transparency"
                    />
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold">Increase Contrast</p>
                      <p className="text-xs opacity-60">Sharpen layout borders and darken visual contrasts</p>
                    </div>
                    <Toggle
                      checked={prefs.highContrast}
                      onChange={(v) => updatePref('highContrast', v)}
                      label="Increase Contrast"
                    />
                  </div>
                  <div className="px-4 py-3 space-y-2">
                    <p className="font-semibold">Pointer Size</p>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="opacity-60">Normal</span>
                      <input
                        type="range"
                        min={10}
                        max={40}
                        value={prefs.pointerSize}
                        onChange={(e) => updatePref('pointerSize', Number(e.target.value))}
                        className="flex-1 accent-blue-600 cursor-pointer"
                      />
                      <span className="opacity-60">Large</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Hearing</p>
                <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold">Screen Flash for Alerts</p>
                      <p className="text-xs opacity-60">Flash the display window when notification events trigger</p>
                    </div>
                    <Toggle
                      checked={prefs.flashAlerts}
                      onChange={(v) => updatePref('flashAlerts', v)}
                      label="Screen Flash"
                    />
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="font-semibold">Subtitles &amp; Captioning</p>
                    <div className="grid grid-cols-3 gap-2.5 text-xs">
                      {['Transparent', 'Classic', 'Large Text'].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => updatePref('subtitleStyle', st)}
                          className={`p-3 rounded-xl border text-center space-y-1.5 cursor-pointer transition ${
                            prefs.subtitleStyle === st
                              ? 'border-blue-500 ring-1 ring-blue-500/30'
                              : isDark
                              ? 'border-white/10'
                              : 'border-slate-200'
                          }`}
                        >
                          <p className="font-semibold">{st}</p>
                          <span className="inline-block px-2 py-0.5 rounded bg-zinc-700 text-white text-[10px]">
                            Aa
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Speech Synthesizer</p>
                <div className={`${cardClass} p-4 space-y-3`}>
                  <p className="text-sm font-bold">Text to Speech Reader</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={ttsText}
                      onChange={(e) => setTtsText(e.target.value)}
                      className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${
                        isDark ? 'bg-[#181a22] border-white/15' : 'bg-white border-slate-200'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          window.speechSynthesis?.cancel()
                          window.speechSynthesis?.speak(new SpeechSynthesisUtterance(ttsText))
                        } catch {
                          // ignore speech synthesis errors
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Volume2 size={14} /> Speak
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 13. CONTROL CENTER */}
          {activeSection === 'controlcenter' && (
            <>
              <div className="flex items-center gap-3">
                <Sliders size={20} className="text-blue-500" />
                <div>
                  <h3 className="text-base font-bold">Control Center</h3>
                  <p className="text-xs opacity-60">
                    Modules always show in Control Center. You can also show them in the menu bar.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Control Center Modules</p>
                <div className={`${cardClass} divide-y ${dividerClass} text-sm`}>
                  {Object.entries(prefs.ccModules).map(([mod, val]) => (
                    <div key={mod} className="flex items-center justify-between px-4 py-3">
                      <span className="font-semibold">{mod}</span>
                      <select
                        value={val}
                        onChange={(e) =>
                          updatePref('ccModules', { ...prefs.ccModules, [mod]: e.target.value })
                        }
                        className={`px-3 py-1 rounded-lg border text-xs font-semibold outline-none ${
                          isDark ? 'bg-[#181a22] border-white/15' : 'bg-white border-slate-300'
                        }`}
                      >
                        <option value="Show">Show</option>
                        <option value="When Active">When Active</option>
                        <option value="Don't Show">Don&apos;t Show</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase opacity-55 px-1">Other Modules</p>
                <div className={`${cardClass} divide-y ${dividerClass} text-xs`}>
                  <div className="p-4 space-y-2.5">
                    <p className="text-sm font-bold">Accessibility Shortcuts</p>
                    <div className="flex items-center justify-between">
                      <span>Show in Menu Bar</span>
                      <Toggle
                        checked={prefs.otherModules.accMenu}
                        onChange={(v) =>
                          updatePref('otherModules', { ...prefs.otherModules, accMenu: v })
                        }
                        label="Accessibility Menu Bar"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Show in Control Center</span>
                      <Toggle
                        checked={prefs.otherModules.accCC}
                        onChange={(v) =>
                          updatePref('otherModules', { ...prefs.otherModules, accCC: v })
                        }
                        label="Accessibility Control Center"
                      />
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="text-sm font-bold">Battery</p>
                    <div className="flex items-center justify-between">
                      <span>Show in Menu Bar</span>
                      <Toggle
                        checked={prefs.otherModules.batMenu}
                        onChange={(v) =>
                          updatePref('otherModules', { ...prefs.otherModules, batMenu: v })
                        }
                        label="Battery Menu Bar"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Show in Control Center</span>
                      <Toggle
                        checked={prefs.otherModules.batCC}
                        onChange={(v) =>
                          updatePref('otherModules', { ...prefs.otherModules, batCC: v })
                        }
                        label="Battery Control Center"
                      />
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="text-sm font-bold">Fast User Switching</p>
                    <div className="flex items-center justify-between">
                      <span>Show in Control Center</span>
                      <Toggle
                        checked={prefs.otherModules.fastSwitch}
                        onChange={(v) =>
                          updatePref('otherModules', { ...prefs.otherModules, fastSwitch: v })
                        }
                        label="Fast User Switching"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
