import { useEffect, useMemo, useRef, useState } from 'react'
import dayjs from 'dayjs'
import {
  ArrowLeft,
  Bookmark,
  Bot,
  CheckCheck,
  ExternalLink,
  Info,
  Megaphone,
  Menu,
  Moon,
  Paperclip,
  Phone,
  Search,
  Send,
  Settings,
  Smile,
  User,
  Users,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'
import { locations, techStack } from '#constants'

const STORAGE_CHATS_KEY = 'prince_macos_telegram_chats_v1'

const QUICK_EMOJIS = ['👋', '🔥', '🚀', '💻', '🎉', '❤️', '👍', '✨']

const DEFAULT_CHATS = [
  {
    id: 'bot',
    name: 'Telegram Assistant Bot',
    handle: '@prince_portfolio_bot',
    type: 'personal',
    isBot: true,
    status: 'bot',
    bio: 'Interactive portfolio assistant bot. Type /start, /projects, /skills, or /contact.',
    messages: [
      {
        id: 'b1',
        fromMe: false,
        text: 'Welcome to the Telegram macOS Simulator! ✈️',
        time: '12:00 PM',
      },
      {
        id: 'b2',
        fromMe: false,
        text: 'I can help you navigate this portfolio. Try sending:\n• /start - Reset helper\n• /projects - Browse developer projects\n• /skills - View tech stack\n• /contact - Get contact details',
        time: '12:01 PM',
      },
    ],
  },
  {
    id: 'prince',
    name: 'Prince Teli',
    handle: '@princeteli_dev',
    type: 'personal',
    avatar: '/images/myImg.png',
    status: 'online',
    bio: 'Full Stack Engineer | React, Next.js, Node.js & TypeScript enthusiast.',
    phone: '+91 ••••• •••••',
    github: 'https://github.com/princeteli',
    messages: [
      {
        id: 'p1',
        fromMe: false,
        text: 'Hey! Glad you opened Telegram. Let me know if you have any questions or want to collaborate.',
        time: '10:30 AM',
      },
    ],
  },
  {
    id: 'react-india',
    name: 'React Community India',
    handle: '@react_india',
    type: 'groups',
    status: '142,504 members',
    bio: 'Official React & Next.js developer community across India.',
    messages: [
      {
        id: 'g1',
        fromMe: false,
        sender: 'Amit',
        text: 'Vite 8 is extremely fast! Has anyone migrated their Next.js project yet?',
        time: '09:15 AM',
      },
      {
        id: 'g2',
        fromMe: false,
        sender: 'Sneha',
        text: 'Vite is primarily for SPAs. For Next.js, you would use Turbopack.',
        time: '09:18 AM',
      },
      {
        id: 'g3',
        fromMe: false,
        sender: 'Amit',
        text: 'Ah, right! Thanks for the clarification.',
        time: '09:20 AM',
      },
    ],
  },
  {
    id: 'updates',
    name: 'Portfolio Updates',
    handle: '@prince_updates',
    type: 'channels',
    status: '2,480 subscribers',
    bio: 'Release notes and feature announcements for Prince Teli macOS Portfolio.',
    messages: [
      {
        id: 'c1',
        fromMe: false,
        sender: 'Prince Teli',
        text: '📢 Release v1.3: Brand new Telegram Desktop, Music Visualizer, Maps, Weather, Postman, Font Book, and Calendar apps are now live!',
        time: '11:00 AM',
      },
    ],
  },
]

function getBotReply(text) {
  const cmd = text.trim().toLowerCase()
  if (cmd === '/start') {
    return 'Welcome back! Send /projects, /skills, or /contact to explore Prince Teli’s portfolio.'
  }
  if (cmd === '/projects') {
    const names = (locations.work?.children ?? []).map((p, i) => `${i + 1}. ${p.name}`).join('\n')
    return `Featured Projects:\n${names}`
  }
  if (cmd === '/skills') {
    const lines = techStack.map((g) => `• ${g.category}: ${g.items.join(', ')}`).join('\n')
    return `Tech Stack:\n${lines}`
  }
  if (cmd === '/contact') {
    return 'Email: princeteli240@gmail.com\nGitHub: https://github.com/princeteli\nLinkedIn: https://www.linkedin.com/in/prince-teli-9054b5345'
  }
  return 'Command not recognized. Try /start, /projects, /skills, or /contact.'
}

export default function TelegramApp({ compact = false, fillWindow = false }) {
  const { theme, toggleTheme } = useThemeStore()
  const isDark = theme === 'dark'

  const [chats, setChats] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CHATS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CHATS
  })

  const [activeChatId, setActiveChatId] = useState('prince')
  const [filterTab, setFilterTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [drawerSubView, setDrawerSubView] = useState(null)
  const [newTitle, setNewTitle] = useState('')
  const [infoOpen, setInfoOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [emojiOpen, setEmojiOpen] = useState(false)
  const [draft, setDraft] = useState('')

  const bottomRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHATS_KEY, JSON.stringify(chats))
    } catch {
      // ignore storage errors
    }
  }, [chats])

  const filteredChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return chats.filter((c) => {
      const matchesTab = filterTab === 'all' || c.type === filterTab
      if (!matchesTab) return false
      if (!q) return true
      return c.name.toLowerCase().includes(q)
    })
  }, [chats, filterTab, searchQuery])

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeChat?.messages?.length, activeChatId])

  const handleSend = (e) => {
    if (e) e.preventDefault()
    const text = draft.trim()
    if (!text || !activeChat) return

    const nowTime = dayjs().format('hh:mm A')
    const userMsg = { id: `m-${Date.now()}`, fromMe: true, text, time: nowTime }

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id ? { ...c, messages: [...c.messages, userMsg] } : c
      )
    )
    setDraft('')
    setEmojiOpen(false)

    // Auto-reply for Bot or Prince
    if (activeChat.isBot || activeChat.id === 'prince') {
      const targetId = activeChat.id
      const replyText = activeChat.isBot
        ? getBotReply(text)
        : "Awesome! Thanks for reaching out. I'll get back to you as soon as I'm back at my workstation. 💻"

      setTimeout(() => {
        setChats((prev) =>
          prev.map((c) =>
            c.id === targetId
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      id: `r-${Date.now()}`,
                      fromMe: false,
                      text: replyText,
                      time: dayjs().format('hh:mm A'),
                    },
                  ],
                }
              : c
          )
        )
      }, 450)
    }
  }

  const handleCreateChat = (type) => {
    const title = newTitle.trim()
    if (!title) return
    const id = `${type}-${Date.now()}`
    const newChat = {
      id,
      name: title,
      handle: `@${title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      type,
      status: type === 'groups' ? '1 member' : '1 subscriber',
      bio: `Created in Telegram ${type === 'groups' ? 'Group' : 'Channel'}.`,
      messages: [
        {
          id: `init-${Date.now()}`,
          fromMe: false,
          sender: 'System',
          text: `${type === 'groups' ? 'Group' : 'Channel'} "${title}" created!`,
          time: dayjs().format('hh:mm A'),
        },
      ],
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(id)
    setNewTitle('')
    setDrawerSubView(null)
    setMenuOpen(false)
    setSidebarOpen(false)
  }

  const handleOpenSavedMessages = () => {
    const existing = chats.find((c) => c.id === 'saved-messages')
    if (!existing) {
      const savedChat = {
        id: 'saved-messages',
        name: 'Saved Messages',
        handle: '@saved',
        type: 'personal',
        status: 'cloud storage',
        bio: 'Your personal cloud storage for notes and links.',
        messages: [
          {
            id: 'sm-1',
            fromMe: true,
            text: 'Saved notes & portfolio links stay here in localStorage.',
            time: dayjs().format('hh:mm A'),
          },
        ],
      }
      setChats((prev) => [savedChat, ...prev])
    }
    setActiveChatId('saved-messages')
    setDrawerSubView('saved')
  }

  return (
    <div
      className={`relative flex select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-245 max-w-[95vw] h-145 max-h-[82vh]'
      } ${isDark ? 'bg-[#0e1621] text-gray-100' : 'bg-[#f4f6f9] text-slate-900'}`}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/45 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Left Sidebar: Chats OR Drawer Menu ── */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } absolute md:static inset-y-0 left-0 z-30 w-72 shrink-0 flex flex-col border-r transition-transform duration-200 ${
          isDark ? 'bg-[#17212b] border-white/10' : 'bg-white border-slate-200'
        }`}
      >
        {menuOpen ? (
          /* Telegram Drawer Menu & Sub-Sidebars */
          <div className="flex flex-col h-full">
            <div className={`flex items-center gap-3 px-4 py-3 border-b ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => {
                  if (drawerSubView) {
                    setDrawerSubView(null)
                  } else {
                    setMenuOpen(false)
                  }
                }}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                }`}
                aria-label="Back"
              >
                <ArrowLeft size={18} />
              </button>
              <span className="text-sm font-bold">
                {drawerSubView === 'profile'
                  ? 'My Profile'
                  : drawerSubView === 'new-group'
                  ? 'New Group'
                  : drawerSubView === 'new-channel'
                  ? 'New Channel'
                  : drawerSubView === 'contacts'
                  ? 'Contacts'
                  : drawerSubView === 'calls'
                  ? 'Calls'
                  : drawerSubView === 'saved'
                  ? 'Saved Messages'
                  : drawerSubView === 'settings'
                  ? 'Settings'
                  : 'Back'}
              </span>
            </div>

            {drawerSubView === 'profile' ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="flex flex-col items-center text-center gap-2">
                  <img
                    src="/images/myImg.png"
                    alt="Prince Teli"
                    className="w-20 h-20 rounded-full object-cover ring-2 ring-[#3390ec]/50"
                  />
                  <div>
                    <p className="text-base font-bold">Prince Teli</p>
                    <p className="text-xs text-[#3390ec]">@princeteli_dev • online</p>
                  </div>
                </div>
                <div className={`border-t pt-3 space-y-2.5 text-xs ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                  <div>
                    <p className="font-bold uppercase opacity-55">Bio</p>
                    <p className="mt-0.5">Full Stack Engineer | React, Next.js, Node.js & TypeScript.</p>
                  </div>
                  <div>
                    <p className="font-bold uppercase opacity-55">Email</p>
                    <p className="mt-0.5">princeteli240@gmail.com</p>
                  </div>
                  <div>
                    <p className="font-bold uppercase opacity-55">Date of Birth</p>
                    <p className="mt-0.5">22/09/2006</p>
                  </div>
                </div>
              </div>
            ) : drawerSubView === 'new-group' || drawerSubView === 'new-channel' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleCreateChat(drawerSubView === 'new-group' ? 'groups' : 'channels')
                }}
                className="p-4 space-y-3"
              >
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  {drawerSubView === 'new-group'
                    ? 'Create a new group chat in your sidebar.'
                    : 'Create a new broadcast channel.'}
                </p>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={drawerSubView === 'new-group' ? 'Group Name...' : 'Channel Name...'}
                  className={`w-full px-3 py-2 rounded-xl border text-sm outline-none ${
                    isDark
                      ? 'bg-[#242f3d] border-white/15 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-[#3390ec] hover:bg-[#2a7fd4] text-white text-sm font-semibold cursor-pointer transition"
                >
                  {drawerSubView === 'new-group' ? 'Create Group' : 'Create Channel'}
                </button>
              </form>
            ) : drawerSubView === 'contacts' ? (
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {chats
                  .filter((c) => c.type === 'personal')
                  .map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setActiveChatId(c.id)
                        setDrawerSubView(null)
                        setMenuOpen(false)
                        setSidebarOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                        isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-full bg-[#3390ec] text-white flex items-center justify-center font-bold text-sm shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{c.name}</p>
                        <p className="text-xs text-[#3390ec] truncate">{c.status}</p>
                      </div>
                    </button>
                  ))}
              </div>
            ) : drawerSubView === 'calls' ? (
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 text-xs">
                {[
                  { name: 'Prince Teli', detail: 'Outgoing Call • Today, 11:20 AM' },
                  { name: 'React Community India', detail: 'Voice Chat • Yesterday' },
                ].map((call, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-xl border ${
                      isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm truncate">{call.name}</p>
                      <p className="opacity-65 mt-0.5">{call.detail}</p>
                    </div>
                    <Phone size={16} className="text-[#3390ec] shrink-0" />
                  </div>
                ))}
              </div>
            ) : drawerSubView === 'saved' ? (
              <div className="p-4 space-y-3 text-xs">
                <div className="flex items-center gap-2.5 text-[#3390ec]">
                  <Bookmark size={20} />
                  <span className="text-sm font-bold">Saved Messages Opened</span>
                </div>
                <p className={isDark ? 'text-gray-300' : 'text-slate-600'}>
                  Your Saved Messages chat is active on the right. Any notes or links you send are persisted in localStorage.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerSubView(null)
                    setMenuOpen(false)
                    setSidebarOpen(false)
                  }}
                  className="w-full py-2 rounded-xl bg-[#3390ec] text-white font-semibold cursor-pointer"
                >
                  Go to Chat
                </button>
              </div>
            ) : drawerSubView === 'settings' ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2.5 font-medium">
                    <Moon size={16} className="text-[#3390ec]" /> Night Mode
                  </span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className={`w-11 h-6 rounded-full p-0.5 transition cursor-pointer ${
                      isDark ? 'bg-[#3390ec]' : 'bg-slate-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        isDark ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setChats(DEFAULT_CHATS)
                    setActiveChatId('prince')
                  }}
                  className="w-full py-2 rounded-xl border border-rose-500/30 text-rose-500 text-xs font-semibold hover:bg-rose-500/10 transition cursor-pointer"
                >
                  Reset Default Chats
                </button>
              </div>
            ) : (
              <>
                <div className="p-4 flex items-center gap-3">
                  <img
                    src="/images/myImg.png"
                    alt="Prince Teli"
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-[#3390ec]/40"
                  />
                  <div className="min-w-0">
                    <p className="text-base font-bold truncate">Prince Teli</p>
                    <p className="text-xs text-[#3390ec]">Set Emoji Status</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-2 space-y-1">
                  {[
                    { icon: User, label: 'My Profile', onClick: () => setDrawerSubView('profile') },
                    { icon: Users, label: 'New Group', onClick: () => setDrawerSubView('new-group') },
                    { icon: Megaphone, label: 'New Channel', onClick: () => setDrawerSubView('new-channel') },
                    { icon: User, label: 'Contacts', onClick: () => setDrawerSubView('contacts') },
                    { icon: Phone, label: 'Calls', onClick: () => setDrawerSubView('calls') },
                    { icon: Bookmark, label: 'Saved Messages', onClick: handleOpenSavedMessages },
                    { icon: Settings, label: 'Settings', onClick: () => setDrawerSubView('settings') },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onClick}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                        isDark ? 'hover:bg-white/5 text-gray-200' : 'hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <item.icon size={17} className="text-[#3390ec]" />
                      <span>{item.label}</span>
                    </button>
                  ))}

                  <div className={`my-2 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`} />

                  <div className="flex items-center justify-between px-3 py-2.5">
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <Moon size={17} className="text-[#3390ec]" /> Night Mode
                    </span>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className={`w-11 h-6 rounded-full p-0.5 transition cursor-pointer ${
                        isDark ? 'bg-[#3390ec]' : 'bg-slate-300'
                      }`}
                      aria-label="Toggle Night Mode"
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          isDark ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className={`p-3 text-center text-xs border-t ${isDark ? 'border-white/10 text-gray-500' : 'border-slate-200 text-slate-400'}`}>
                  <p className="font-semibold">Telegram Desktop</p>
                  <p>Version 6.8.2 — About</p>
                </div>
              </>
            )}
          </div>
        ) : (
          /* Normal Chats List */
          <>
            <div className="p-3 space-y-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className={`p-2 rounded-xl transition cursor-pointer ${
                    isDark ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}
                  aria-label="Open menu"
                >
                  <Menu size={18} />
                </button>
                <div
                  className={`flex-1 flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${
                    isDark
                      ? 'bg-[#242f3d] border-white/10 text-gray-100'
                      : 'bg-slate-100 border-transparent text-slate-900'
                  }`}
                >
                  <Search size={15} className="opacity-55 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search chats..."
                    className="w-full bg-transparent outline-none text-sm placeholder:opacity-65"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="md:hidden p-1.5 opacity-70 hover:opacity-100"
                  aria-label="Close sidebar"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'personal', label: 'Personal' },
                  { id: 'groups', label: 'Groups' },
                  { id: 'channels', label: 'Channels' },
                ].map((tab) => {
                  const active = filterTab === tab.id
                  const handleCreateChat = (type) => {
    const title = newTitle.trim()
    if (!title) return
    const id = `${type}-${Date.now()}`
    const newChat = {
      id,
      name: title,
      handle: `@${title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      type,
      status: type === 'groups' ? '1 member' : '1 subscriber',
      bio: `Created in Telegram ${type === 'groups' ? 'Group' : 'Channel'}.`,
      messages: [
        {
          id: `init-${Date.now()}`,
          fromMe: false,
          sender: 'System',
          text: `${type === 'groups' ? 'Group' : 'Channel'} "${title}" created!`,
          time: dayjs().format('hh:mm A'),
        },
      ],
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(id)
    setNewTitle('')
    setDrawerSubView(null)
    setMenuOpen(false)
    setSidebarOpen(false)
  }

  const handleOpenSavedMessages = () => {
    const existing = chats.find((c) => c.id === 'saved-messages')
    if (!existing) {
      const savedChat = {
        id: 'saved-messages',
        name: 'Saved Messages',
        handle: '@saved',
        type: 'personal',
        status: 'cloud storage',
        bio: 'Your personal cloud storage for notes and links.',
        messages: [
          {
            id: 'sm-1',
            fromMe: true,
            text: 'Saved notes & portfolio links stay here in localStorage.',
            time: dayjs().format('hh:mm A'),
          },
        ],
      }
      setChats((prev) => [savedChat, ...prev])
    }
    setActiveChatId('saved-messages')
    setDrawerSubView('saved')
  }

  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilterTab(tab.id)}
                      className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                        active
                          ? 'bg-[#3390ec] text-white'
                          : isDark
                          ? 'text-gray-400 hover:bg-white/5'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className={`border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`} />

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredChats.map((chat) => {
                const selected = chat.id === activeChat?.id
                const lastMsg = chat.messages[chat.messages.length - 1]
                const handleCreateChat = (type) => {
    const title = newTitle.trim()
    if (!title) return
    const id = `${type}-${Date.now()}`
    const newChat = {
      id,
      name: title,
      handle: `@${title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      type,
      status: type === 'groups' ? '1 member' : '1 subscriber',
      bio: `Created in Telegram ${type === 'groups' ? 'Group' : 'Channel'}.`,
      messages: [
        {
          id: `init-${Date.now()}`,
          fromMe: false,
          sender: 'System',
          text: `${type === 'groups' ? 'Group' : 'Channel'} "${title}" created!`,
          time: dayjs().format('hh:mm A'),
        },
      ],
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(id)
    setNewTitle('')
    setDrawerSubView(null)
    setMenuOpen(false)
    setSidebarOpen(false)
  }

  const handleOpenSavedMessages = () => {
    const existing = chats.find((c) => c.id === 'saved-messages')
    if (!existing) {
      const savedChat = {
        id: 'saved-messages',
        name: 'Saved Messages',
        handle: '@saved',
        type: 'personal',
        status: 'cloud storage',
        bio: 'Your personal cloud storage for notes and links.',
        messages: [
          {
            id: 'sm-1',
            fromMe: true,
            text: 'Saved notes & portfolio links stay here in localStorage.',
            time: dayjs().format('hh:mm A'),
          },
        ],
      }
      setChats((prev) => [savedChat, ...prev])
    }
    setActiveChatId('saved-messages')
    setDrawerSubView('saved')
  }

  return (
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() => {
                      setActiveChatId(chat.id)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      selected
                        ? 'bg-[#3390ec] text-white'
                        : isDark
                        ? 'hover:bg-white/5 text-gray-100'
                        : 'hover:bg-slate-100 text-slate-900'
                    }`}
                  >
                    {chat.avatar ? (
                      <img
                        src={chat.avatar}
                        alt={chat.name}
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                    ) : chat.isBot ? (
                      <div className="w-11 h-11 rounded-full bg-[#3390ec] border-2 border-white/30 text-white flex items-center justify-center shrink-0">
                        <Bot size={20} />
                      </div>
                    ) : chat.type === 'groups' ? (
                      <div className="w-11 h-11 rounded-full bg-slate-900 text-cyan-400 flex items-center justify-center font-bold text-sm shrink-0">
                        ⚛
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
                        <Megaphone size={18} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold truncate">{chat.name}</p>
                        <span
                          className={`text-[11px] shrink-0 ${
                            selected ? 'text-white/85' : isDark ? 'text-gray-400' : 'text-slate-400'
                          }`}
                        >
                          {lastMsg?.time || ''}
                        </span>
                      </div>
                      <p
                        className={`text-xs truncate mt-0.5 ${
                          selected ? 'text-white/90' : isDark ? 'text-gray-400' : 'text-slate-500'
                        }`}
                      >
                        {lastMsg?.sender && !lastMsg.fromMe ? `${lastMsg.sender}: ` : ''}
                        {lastMsg?.text || ''}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </>
        )}
      </aside>

      {/* ── Center Chat Window ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div
          className={`flex items-center justify-between px-4 py-2.5 border-b shrink-0 ${
            isDark ? 'bg-[#17212b] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className={`md:hidden p-1.5 rounded-lg cursor-pointer ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
              }`}
              aria-label="Open chats"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <h2 className="text-sm font-bold truncate">{activeChat?.name}</h2>
              <p className="text-xs text-[#3390ec] truncate">{activeChat?.status}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setInfoOpen((p) => !p)}
            title="Chat Info"
            aria-label="Toggle Chat Info"
            className={`p-2 rounded-full transition cursor-pointer ${
              infoOpen
                ? 'bg-[#3390ec]/15 text-[#3390ec]'
                : isDark
                ? 'hover:bg-white/10 text-gray-300'
                : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <Info size={18} />
          </button>
        </div>

        {/* Messages Area */}
        <div
          className={`flex-1 overflow-y-auto p-4 space-y-3 ${
            isDark ? 'bg-[#0e1621]' : 'bg-[#f4f6f9]'
          }`}
        >
          {activeChat?.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2 shadow-xs text-sm ${
                  msg.fromMe
                    ? isDark
                      ? 'bg-[#2b5278] text-white rounded-br-sm'
                      : 'bg-[#effdde] text-slate-900 rounded-br-sm'
                    : isDark
                    ? 'bg-[#182533] text-gray-100 rounded-bl-sm'
                    : 'bg-white text-slate-900 rounded-bl-sm'
                }`}
              >
                {!msg.fromMe && msg.sender && (
                  <p className="text-xs font-bold text-[#3390ec] mb-0.5">{msg.sender}</p>
                )}
                <p className="whitespace-pre-line wrap-break-word leading-relaxed">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span
                    className={`text-[10px] ${
                      isDark ? 'text-gray-400' : 'text-slate-400'
                    }`}
                  >
                    {msg.time}
                  </span>
                  {msg.fromMe && (
                    <CheckCheck size={13} className="text-[#3390ec]" />
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          className={`relative flex items-center gap-2 px-4 py-2.5 border-t shrink-0 ${
            isDark ? 'bg-[#17212b] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          {emojiOpen && (
            <div
              className={`absolute bottom-14 right-14 z-20 flex items-center gap-1.5 p-2 rounded-2xl border shadow-xl ${
                isDark ? 'bg-[#242f3d] border-white/15' : 'bg-white border-slate-200'
              }`}
            >
              {QUICK_EMOJIS.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setDraft((d) => d + em)}
                  className="text-lg hover:scale-125 transition cursor-pointer px-1"
                >
                  {em}
                </button>
              ))}
            </div>
          )}

          <div
            className={`flex-1 flex items-center gap-2 px-3.5 py-2 rounded-full border ${
              isDark
                ? 'bg-[#242f3d] border-white/10 text-gray-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <Paperclip size={18} className="opacity-55 shrink-0" />
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message..."
              className="w-full bg-transparent outline-none text-sm placeholder:opacity-60"
            />
            <button
              type="button"
              onClick={() => setEmojiOpen((p) => !p)}
              className="opacity-65 hover:opacity-100 cursor-pointer shrink-0"
              aria-label="Emoji picker"
            >
              <Smile size={18} />
            </button>
          </div>

          <button
            type="submit"
            disabled={!draft.trim()}
            className="w-10 h-10 rounded-full bg-[#3390ec] hover:bg-[#2a7fd4] disabled:opacity-45 text-white flex items-center justify-center shadow-sm transition cursor-pointer shrink-0"
            aria-label="Send message"
          >
            <Send size={17} />
          </button>
        </form>
      </div>

      {/* ── Right Info Panel (toggled by Info button) ── */}
      {infoOpen && activeChat && (
        <aside
          className={`w-64 shrink-0 border-l overflow-y-auto p-4 space-y-5 hidden sm:block ${
            isDark ? 'bg-[#17212b] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex flex-col items-center text-center gap-2 pt-2">
            {activeChat.avatar ? (
              <img
                src={activeChat.avatar}
                alt={activeChat.name}
                className="w-18 h-18 rounded-full object-cover"
              />
            ) : (
              <div className="w-18 h-18 rounded-full bg-[#3390ec] text-white flex items-center justify-center text-2xl font-bold">
                {activeChat.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="text-base font-bold">{activeChat.name}</h3>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                {activeChat.handle}
              </p>
            </div>
          </div>

          <div className={`border-t pt-4 space-y-3 text-xs ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <div>
              <p className={`font-bold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                Bio
              </p>
              <p className="leading-relaxed">{activeChat.bio}</p>
            </div>

            {activeChat.phone && (
              <div>
                <p className={`font-bold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                  Phone
                </p>
                <p>{activeChat.phone}</p>
              </div>
            )}

            <div>
              <p className={`font-bold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                Type
              </p>
              <p className="capitalize">{activeChat.type}</p>
            </div>

            {activeChat.github && (
              <div>
                <p className={`font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                  Shared Information
                </p>
                <a
                  href={activeChat.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border text-[#3390ec] font-semibold transition ${
                    isDark ? 'border-white/10 hover:bg-white/5' : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>GitHub Profile</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  )
}
