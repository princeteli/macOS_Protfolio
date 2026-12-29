import { useEffect, useRef, useState } from 'react'
import dayjs from 'dayjs'
import {
  ChevronLeft,
  ExternalLink,
  Info,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Search,
  Send,
  Smile,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { locations, socials, techStack } from '#constants'
import useThemeStore from '#store/theme'
import { notifyEmailSent } from '#components/ToastNotification'

const STORAGE_KEY = 'prince_macos_messages_v1'

const INITIAL_MESSAGES = [
  { id: 1, from: 'prince', text: 'Hey there! Welcome to my macOS portfolio.' },
  {
    id: 2,
    from: 'prince',
    text: 'Feel free to ask me anything here. I have automated some quick replies!',
  },
  {
    id: 3,
    from: 'prince',
    text: "Try asking about: 'about', 'projects', 'skills', or 'contact'.",
  },
]

const QUICK_REPLIES = ['about', 'skills', 'projects', 'contact']

function getBotReply(rawText) {
  const q = rawText.trim().toLowerCase()
  if (/^(hi|hello|hey|hii|yo|namaste)\b/.test(q)) {
    return 'Hello! How are you doing? Hope you are enjoying my macOS portfolio! Ask me about my skills, projects, about, or contact.'
  }
  if (q.includes('about') || q.includes('who') || q.includes('intro')) {
    return "I'm Prince Teli — a Full-Stack Web Developer specializing in React.js, Next.js, TypeScript, GSAP animations, and MERN stack architectures."
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack')) {
    const all = techStack.flatMap((c) => c.items).join(', ')
    return `My primary tech stack includes: ${all}. You can also open the 'Skills' Terminal app to explore interactively!`
  }
  if (q.includes('project') || q.includes('work') || q.includes('portfolio')) {
    const names = (locations.work?.children ?? []).map((p) => `'${p.name}'`).join(', ')
    return `I have built several cool projects: ${names}. Check them out in Finder or Safari!`
  }
  if (q.includes('contact') || q.includes('email') || q.includes('mail') || q.includes('hire')) {
    return 'You can reach me at princeteli240@gmail.com, or check my GitHub & LinkedIn links in the (i) info panel on the top-right!'
  }
  return "That's cool! Feel free to ask about 'about', 'skills', 'projects', or 'contact' — or explore other apps in the Dock."
}

function playRingTone(audioCtxRef) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return () => {}
    if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx()
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') ctx.resume()

    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const gain = ctx.createGain()
    osc1.frequency.value = 440
    osc2.frequency.value = 480
    gain.gain.value = 0.08
    osc1.connect(gain)
    osc2.connect(gain)
    gain.connect(ctx.destination)
    osc1.start()
    osc2.start()

    return () => {
      try {
        osc1.stop()
        osc2.stop()
        gain.disconnect()
      } catch {
        // ignore cleanup errors
      }
    }
  } catch {
    return () => {}
  }
}

export default function MessagesApp({ compact = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : INITIAL_MESSAGES
    } catch {
      return INITIAL_MESSAGES
    }
  })
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [showInfo, setShowInfo] = useState(false)
  const [mobileChatOpen, setMobileChatOpen] = useState(false)
  const [hideAlerts, setHideAlerts] = useState(false)

  // Full-window call state: null | { mode: 'audio'|'video', status: 'ringing'|'connected' }
  const [callState, setCallState] = useState(null)
  const [seconds, setSeconds] = useState(0)
  const [muted, setMuted] = useState(false)
  const [speakerOn, setSpeakerOn] = useState(true)
  const [videoMissing, setVideoMissing] = useState(false)

  const bottomRef = useRef(null)
  const audioCtxRef = useRef(null)
  const stopRingRef = useRef(null)
  const callAudioRef = useRef(null)
  const videoCallRef = useRef(null)
  const callTimerRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // ignore storage errors
    }
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const vol = muted ? 0 : speakerOn ? 1 : 0.25
    if (callAudioRef.current) {
      callAudioRef.current.muted = muted
      callAudioRef.current.volume = vol
    }
    if (videoCallRef.current) {
      videoCallRef.current.muted = muted
      videoCallRef.current.volume = vol
    }
  }, [muted, speakerOn, callState?.status, callState?.mode])

  useEffect(() => {
    if (callState?.status !== 'connected') {
      setSeconds(0)
      return
    }
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [callState?.status])

  const cleanupCall = () => {
    if (callTimerRef.current) clearTimeout(callTimerRef.current)
    if (stopRingRef.current) {
      stopRingRef.current()
      stopRingRef.current = null
    }
    if (callAudioRef.current) {
      callAudioRef.current.pause()
      callAudioRef.current.currentTime = 0
    }
  }

  useEffect(() => () => cleanupCall(), [])

  const startCall = (mode) => {
    cleanupCall()
    setVideoMissing(false)
    setCallState({ mode, status: 'ringing' })
    stopRingRef.current = playRingTone(audioCtxRef)

    callTimerRef.current = setTimeout(() => {
      if (stopRingRef.current) {
        stopRingRef.current()
        stopRingRef.current = null
      }
      setCallState({ mode, status: 'connected' })
      if (mode === 'audio' && callAudioRef.current) {
        callAudioRef.current.volume = muted ? 0 : speakerOn ? 1 : 0.25
        const p = callAudioRef.current.play()
        if (p && p.catch) p.catch(() => {})
      }
    }, 1600)
  }

  const endCall = () => {
    cleanupCall()
    setCallState(null)
  }

  const sendMessage = (textToSend) => {
    const clean = (textToSend ?? input).trim()
    if (!clean) return
    const userMsg = { id: Date.now(), from: 'user', text: clean }
    const replyMsg = { id: Date.now() + 1, from: 'prince', text: getBotReply(clean) }
    setMessages((prev) => [...prev, userMsg, replyMsg])
    if (textToSend === undefined) setInput('')
  }

  const formatDuration = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const lastMessage = messages[messages.length - 1]?.text || 'Welcome!'
  const showContact = 'prince teli'.includes(search.trim().toLowerCase())

  return (
    <div
      className={`relative flex select-none transition-colors ${
        compact
          ? 'w-full h-full min-h-0'
          : 'w-230 max-w-[94vw] h-140 max-h-[82vh]'
      } ${isDark ? 'bg-[#1c1e26] text-gray-100' : 'bg-white text-slate-900'}`}
    >
      <audio ref={callAudioRef} src="/audio/prince-call.mp3" loop preload="none" />

      {/* ── Left Sidebar (Only Prince Teli) ── */}
      <aside
        className={`${
          compact && mobileChatOpen ? 'hidden sm:flex' : 'flex'
        } w-full sm:w-68 border-r flex-col shrink-0 p-3 gap-3 ${
          isDark ? 'bg-[#16181e] border-white/10' : 'bg-[#f8fafc] border-slate-200'
        }`}
      >
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs ${
            isDark ? 'bg-[#23252d] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          <Search size={13} className="opacity-50 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full bg-transparent outline-none"
          />
        </div>

        {showContact && (
          <button
            type="button"
            onClick={() => setMobileChatOpen(true)}
            className="w-full text-left rounded-xl bg-[#007aff] text-white p-2.5 flex items-center gap-2.5 shadow-sm cursor-pointer"
          >
            <img
              src="/images/myImg.png"
              alt="Prince Teli"
              className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-white/25"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-bold truncate">Prince Teli</p>
                <span className="text-[10px] text-white/80 shrink-0">
                  {dayjs().format('hh:mm A')}
                </span>
              </div>
              <p className="text-[11px] text-white/85 truncate mt-0.5">{lastMessage}</p>
            </div>
          </button>
        )}
      </aside>

      {/* ── Center Chat Pane ── */}
      <section
        className={`${
          compact && !mobileChatOpen ? 'hidden sm:flex' : 'flex'
        } flex-1 flex-col min-w-0`}
      >
        {/* Chat Header */}
        <div
          className={`flex items-center justify-between px-4 py-2.5 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {compact && (
              <button
                type="button"
                onClick={() => setMobileChatOpen(false)}
                className="sm:hidden p-1 -ml-1 rounded-lg text-blue-500 hover:bg-blue-500/10"
                aria-label="Back to chats"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            <div>
              <h3 className="text-sm font-bold leading-tight">Prince Teli</h3>
              <p className="text-[11px] font-semibold text-emerald-500">iMessage</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-blue-500">
            <button
              type="button"
              onClick={() => startCall('audio')}
              className={`p-2 rounded-lg cursor-pointer transition ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
              }`}
              title="Audio Call"
            >
              <Phone size={16} />
            </button>
            <button
              type="button"
              onClick={() => startCall('video')}
              className={`p-2 rounded-lg cursor-pointer transition ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
              }`}
              title="Video Call"
            >
              <Video size={16} />
            </button>
            <button
              type="button"
              onClick={() => setShowInfo((v) => !v)}
              className={`p-2 rounded-lg cursor-pointer transition ${
                showInfo
                  ? 'bg-blue-500/15 text-blue-500'
                  : isDark
                  ? 'hover:bg-white/10'
                  : 'hover:bg-slate-100'
              }`}
              title="Contact Details"
            >
              <Info size={16} />
            </button>
          </div>
        </div>

        {/* Messages Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 select-text">
          {messages.map((msg) => {
            const isUser = msg.from === 'user'
            return (
              <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                    isUser
                      ? 'bg-[#007aff] text-white rounded-br-sm'
                      : isDark
                      ? 'bg-[#2a2d37] text-gray-100 rounded-bl-sm'
                      : 'bg-[#e9e9eb] text-slate-900 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            )
          })}
          <div ref={bottomRef} />
        </div>

        {/* Quick Reply Pills */}
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {QUICK_REPLIES.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer transition ${
                isDark
                  ? 'bg-white/10 hover:bg-white/15 text-gray-200'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage()
          }}
          className={`px-4 py-2.5 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}
        >
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
              isDark ? 'bg-[#23252d] border-white/10' : 'bg-white border-slate-300'
            }`}
          >
            <Smile size={16} className="opacity-50 shrink-0" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="iMessage"
              className="flex-1 bg-transparent text-xs outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-7 h-7 rounded-full bg-[#007aff] disabled:opacity-40 text-white flex items-center justify-center cursor-pointer transition"
              aria-label="Send message"
            >
              <Send size={13} />
            </button>
          </div>
        </form>
      </section>

      {/* ── Right Contact Info Drawer ── */}
      {showInfo && (
        <aside
          className={`absolute inset-0 z-20 sm:static sm:w-64 border-l p-4 flex flex-col gap-4 shrink-0 overflow-y-auto ${
            isDark ? 'bg-[#16181e] border-white/10' : 'bg-[#f8fafc] border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowInfo(false)}
            className="sm:hidden inline-flex items-center gap-1 text-xs font-semibold text-blue-500 self-start"
          >
            <ChevronLeft size={16} /> Back to Chat
          </button>
          <div className="text-center space-y-2 pt-2">
            <img
              src="/images/myImg.png"
              alt="Prince Teli"
              className="w-16 h-16 rounded-full object-cover mx-auto ring-2 ring-blue-500/30"
            />
            <div>
              <h4 className="text-sm font-bold">Prince Teli</h4>
              <a
                href="mailto:princeteli240@gmail.com"
                onClick={() => notifyEmailSent('princeteli240@gmail.com')}
                className="text-[11px] text-blue-500 hover:underline break-all"
              >
                princeteli240@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => startCall('audio')}
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center text-blue-500 ${
                  isDark ? 'bg-white/10 hover:bg-white/15' : 'bg-slate-200/80 hover:bg-slate-300'
                }`}
              >
                <Phone size={15} />
              </span>
              <span className="text-[10px] opacity-75">call</span>
            </button>
            <button
              type="button"
              onClick={() => startCall('video')}
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center text-blue-500 ${
                  isDark ? 'bg-white/10 hover:bg-white/15' : 'bg-slate-200/80 hover:bg-slate-300'
                }`}
              >
                <Video size={15} />
              </span>
              <span className="text-[10px] opacity-75">video</span>
            </button>
          </div>

          <div
            className={`flex items-center justify-between py-2.5 border-y text-xs ${
              isDark ? 'border-white/10' : 'border-slate-200'
            }`}
          >
            <span>Hide Alerts</span>
            <button
              type="button"
              onClick={() => setHideAlerts((v) => !v)}
              className={`w-10 h-5 rounded-full p-0.5 cursor-pointer transition ${
                hideAlerts ? 'bg-blue-500' : isDark ? 'bg-white/20' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  hideAlerts ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-55">Links</p>
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[11px] text-blue-500 hover:underline ${
                  isDark ? 'bg-white/5' : 'bg-white border border-slate-200'
                }`}
              >
                <span className="truncate">{s.text}</span>
                <ExternalLink size={12} className="shrink-0" />
              </a>
            ))}
          </div>
        </aside>
      )}

      {/* ── Full-Window Audio / Video Call Overlay ── */}
      {callState && (
        <div className="absolute inset-0 z-30 bg-[#111318] text-white flex flex-col items-center justify-center">
          {callState.mode === 'video' && callState.status === 'connected' ? (
            <div className="relative w-full h-full bg-black flex items-center justify-center">
              {!videoMissing ? (
                <video
                  ref={videoCallRef}
                  src="/videos/facetime-video.mp4"
                  autoPlay
                  loop
                  playsInline
                  muted={muted}
                  onError={() => setVideoMissing(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <img
                    src="/images/myImg.png"
                    alt="Prince Teli"
                    className="w-28 h-28 rounded-full object-cover ring-4 ring-emerald-400/50"
                  />
                  <p className="text-lg font-bold">Prince Teli</p>
                  <p className="text-xs text-gray-400">{formatDuration(seconds)}</p>
                </div>
              )}

              <div className="absolute bottom-6 flex items-center gap-4 px-5 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition ${
                    muted ? 'bg-white text-slate-900' : 'bg-white/20 text-white'
                  }`}
                >
                  {muted ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => setSpeakerOn((s) => !s)}
                  className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition ${
                    speakerOn ? 'bg-white/20 text-white' : 'bg-white text-slate-900'
                  }`}
                >
                  {speakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <button
                  type="button"
                  onClick={endCall}
                  className="w-12 h-11 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition"
                >
                  <PhoneOff size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-between py-10 px-6">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold tracking-wider uppercase text-amber-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  {callState.mode === 'video' ? 'FaceTime Video' : 'FaceTime Audio'}
                </span>
                <h3 className="text-2xl font-bold">Prince Teli</h3>
                <p className="text-sm text-gray-400">
                  {callState.status === 'ringing' ? 'Ringing...' : formatDuration(seconds)}
                </p>
              </div>

              <img
                src="/images/myImg.png"
                alt="Prince Teli"
                className="w-28 h-28 rounded-full object-cover ring-4 ring-white/15"
              />

              <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition ${
                    muted ? 'bg-white text-slate-900' : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  {muted ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => setSpeakerOn((s) => !s)}
                  className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition ${
                    speakerOn ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-white text-slate-900'
                  }`}
                >
                  {speakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <button
                  type="button"
                  onClick={endCall}
                  className="w-12 h-11 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition"
                >
                  <PhoneOff size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
