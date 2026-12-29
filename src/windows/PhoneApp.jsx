import { useEffect, useRef, useState } from 'react'
import {
  Delete,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Search,
  User,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const CONTACTS = [
  {
    id: 'prince',
    name: 'Prince Teli',
    role: 'Full-Stack Web Developer',
    avatar: '/images/myImg.png',
  },
]

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

function playRingTone(audioCtxRef) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return () => {}
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx()
    }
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

function speakMessage(text) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.rate = 0.95
      window.speechSynthesis.speak(utter)
    }
  } catch {
    // ignore speech errors
  }
}

export default function PhoneApp({ compact = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [tab, setTab] = useState('contacts')
  const [search, setSearch] = useState('')
  const [dialNumber, setDialNumber] = useState('')
  const [callState, setCallState] = useState(null) // null | { mode: 'audio'|'video', name, avatar, status: 'ringing'|'connected'|'invalid', message? }
  const [seconds, setSeconds] = useState(0)
  const [muted, setMuted] = useState(false)
  const [speakerOn, setSpeakerOn] = useState(true)
  const [videoMissing, setVideoMissing] = useState(false)

  const audioCtxRef = useRef(null)
  const stopRingRef = useRef(null)
  const callAudioRef = useRef(null)
  const videoCallRef = useRef(null)
  const keypadAudioRef = useRef(null)
  const timersRef = useRef([])

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t))
    timersRef.current = []
    if (stopRingRef.current) {
      stopRingRef.current()
      stopRingRef.current = null
    }
    if (callAudioRef.current) {
      callAudioRef.current.pause()
      callAudioRef.current.currentTime = 0
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  // Sync Mute & Speaker state to both audio and video call elements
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

  // Call duration counter when connected
  useEffect(() => {
    if (callState?.status !== 'connected') {
      setSeconds(0)
      return
    }
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [callState?.status])

  const formatDuration = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const endCall = () => {
    clearTimers()
    setCallState(null)
  }

  const playKeypadSound = () => {
    try {
      if (!keypadAudioRef.current) {
        keypadAudioRef.current = new Audio('/sounds/telephonenumber.mp3')
      }
      const sound = keypadAudioRef.current
      sound.currentTime = 0
      sound.volume = 0.7
      const p = sound.play()
      if (p && p.catch) p.catch(() => {})
    } catch {
      // ignore audio errors
    }
  }

  const startContactCall = (contact, mode) => {
    clearTimers()
    setVideoMissing(false)
    setCallState({
      mode,
      name: contact.name,
      avatar: contact.avatar,
      status: 'ringing',
    })
    stopRingRef.current = playRingTone(audioCtxRef)

    const t = setTimeout(() => {
      if (stopRingRef.current) {
        stopRingRef.current()
        stopRingRef.current = null
      }
      setCallState((prev) => (prev ? { ...prev, status: 'connected' } : null))
      if (mode === 'audio' && callAudioRef.current) {
        callAudioRef.current.volume = speakerOn ? 0.8 : 0.3
        const p = callAudioRef.current.play()
        if (p && p.catch) p.catch(() => {})
      }
    }, 1600)
    timersRef.current.push(t)
  }

  const startKeypadCall = (mode) => {
    const digitsOnly = dialNumber.replace(/\D/g, '')
    if (digitsOnly.length !== 10) {
      clearTimers()
      setCallState({
        mode,
        name: dialNumber || 'Unknown',
        avatar: '/images/myImg.png',
        status: 'invalid',
        message: 'Please enter a valid 10-digit number.',
      })
      speakMessage('Please enter a valid 10 digit number.')
      return
    }

    clearTimers()
    setCallState({
      mode,
      name: dialNumber,
      avatar: '/images/myImg.png',
      status: 'ringing',
    })
    stopRingRef.current = playRingTone(audioCtxRef)

    const t = setTimeout(() => {
      if (stopRingRef.current) {
        stopRingRef.current()
        stopRingRef.current = null
      }
      setCallState((prev) =>
        prev
          ? {
              ...prev,
              status: 'invalid',
              message: 'Number is invalid. Please check the number.',
            }
          : null
      )
      speakMessage('The number is invalid. Please check the number.')
    }, 2000)
    timersRef.current.push(t)
  }

  const filteredContacts = CONTACTS.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <div
      className={`flex flex-col sm:flex-row select-none transition-colors ${
        compact
          ? 'w-full h-full min-h-0'
          : 'w-230 max-w-[94vw] h-145 max-h-[82vh]'
      } ${isDark ? 'bg-[#1c1e26] text-gray-100' : 'bg-white text-slate-900'}`}
    >
      <audio ref={callAudioRef} src="/audio/prince-call.mp3" loop preload="none" />

      {/* ── Left Sidebar (Contacts / Keypad) ── */}
      <aside
        className={`${
          compact && callState ? 'hidden sm:flex' : 'flex flex-1 sm:flex-none'
        } w-full sm:w-80 border-b sm:border-b-0 sm:border-r flex-col shrink-0 p-4 gap-4 overflow-y-auto ${
          isDark ? 'bg-[#16181e] border-white/10' : 'bg-[#f8fafc] border-slate-200'
        }`}
      >
        {/* Tabs */}
        <div
          className={`grid grid-cols-2 p-1 rounded-xl border text-sm font-semibold ${
            isDark ? 'bg-[#23252d] border-white/10' : 'bg-slate-200/70 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => setTab('contacts')}
            className={`py-1.5 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition ${
              tab === 'contacts'
                ? isDark
                  ? 'bg-[#323642] text-white shadow-xs'
                  : 'bg-white text-slate-900 shadow-xs'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <User size={13} />
            Contacts
          </button>
          <button
            type="button"
            onClick={() => setTab('keypad')}
            className={`py-1.5 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition ${
              tab === 'keypad'
                ? isDark
                  ? 'bg-[#323642] text-white shadow-xs'
                  : 'bg-white text-slate-900 shadow-xs'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            Keypad
          </button>
        </div>

        {/* CONTACTS TAB */}
        {tab === 'contacts' && (
          <>
            <div
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm ${
                isDark ? 'bg-[#23252d] border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <Search size={15} className="opacity-50 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search contacts"
                className="w-full bg-transparent outline-none"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              {filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  className={`flex items-center justify-between gap-2.5 p-3 rounded-xl transition ${
                    isDark ? 'hover:bg-white/5' : 'hover:bg-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={contact.avatar}
                      alt={contact.name}
                      className="w-11 h-11 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{contact.name}</p>
                      <p className="text-xs opacity-65 truncate">{contact.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startContactCall(contact, 'audio')}
                      className={`p-2 rounded-lg cursor-pointer transition ${
                        isDark
                          ? 'bg-white/10 hover:bg-white/20 text-gray-200'
                          : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'
                      }`}
                      title="Audio Call"
                    >
                      <Phone size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => startContactCall(contact, 'video')}
                      className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-500 cursor-pointer transition"
                      title="Video Call"
                    >
                      <Video size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* KEYPAD TAB */}
        {tab === 'keypad' && (
          <div className="flex-1 flex flex-col justify-between gap-3">
            <div
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl border ${
                isDark ? 'bg-[#23252d] border-white/10' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <input
                type="text"
                value={dialNumber}
                onChange={(e) => setDialNumber(e.target.value)}
                placeholder="Enter number"
                className="w-full bg-transparent text-center text-base font-semibold outline-none"
              />
              {dialNumber && (
                <button
                  type="button"
                  onClick={() => setDialNumber((n) => n.slice(0, -1))}
                  className="opacity-60 hover:opacity-100 cursor-pointer ml-1"
                  aria-label="Backspace"
                >
                  <Delete size={15} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5 place-items-center">
              {KEYPAD_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    playKeypadSound()
                    setDialNumber((n) => (n.length < 15 ? n + k : n))
                  }}
                  className={`w-14 h-14 rounded-full text-lg font-semibold cursor-pointer transition shadow-xs ${
                    isDark
                      ? 'bg-[#252832] hover:bg-[#323642] text-white'
                      : 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-200'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => startKeypadCall('audio')}
                className="w-11 h-11 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-md cursor-pointer transition"
                title="Audio Call"
              >
                <Phone size={16} />
              </button>
              <button
                type="button"
                onClick={() => startKeypadCall('video')}
                className={`w-11 h-11 rounded-full flex items-center justify-center shadow-md cursor-pointer transition ${
                  isDark
                    ? 'bg-white/15 hover:bg-white/25 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                }`}
                title="Video Call"
              >
                <Video size={16} />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* ── Right Stage Area ── */}
      <section
        className={`${
          compact && !callState ? 'hidden sm:flex' : 'flex'
        } flex-1 flex-col items-center justify-center relative overflow-hidden`}
      >
        {/* IDLE / STANDBY */}
        {!callState && (
          <div className="p-8 text-center space-y-5 max-w-md">
            <div className="relative w-80 h-52 mx-auto rounded-2xl overflow-hidden shadow-xl bg-linear-to-br from-slate-800 via-indigo-950 to-slate-900 flex flex-col items-center justify-center">
              <span className="absolute top-3 w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <div className="w-13 h-13 rounded-full bg-black/45 border border-white/20 text-white flex items-center justify-center mb-2.5">
                <Video size={24} />
              </div>
              <span className="px-3 py-1 rounded-full bg-black/55 text-[11px] font-bold tracking-wider text-white uppercase">
                Camera Standby
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold">FaceTime</h3>
              <p className="text-base opacity-70 mt-2 leading-relaxed">
                Call Prince Teli or dial a 10-digit number using audio or video directly from your browser.
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium ${
                isDark ? 'bg-white/10 text-gray-300' : 'bg-slate-100 text-slate-600'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              System ready for calls
            </span>
          </div>
        )}

        {/* AUDIO CALL / RINGING / INVALID */}
        {callState && (callState.mode === 'audio' || callState.status !== 'connected') && (
          <div className="w-full h-full bg-[#111318] text-white flex flex-col items-center justify-between py-8 px-6">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold tracking-wider uppercase text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {callState.mode === 'video' ? 'FaceTime Video' : 'FaceTime Audio'}
              </span>
              <h3 className="text-2xl font-bold">{callState.name}</h3>
              <p className="text-sm text-gray-400">
                {callState.status === 'ringing' && 'Ringing...'}
                {callState.status === 'connected' && formatDuration(seconds)}
                {callState.status === 'invalid' && (
                  <span className="text-rose-400 font-medium">{callState.message}</span>
                )}
              </p>
            </div>

            <div className="relative">
              <img
                src={callState.avatar}
                alt={callState.name}
                className={`w-24 h-24 rounded-full object-cover ring-4 ${
                  callState.status === 'invalid' ? 'ring-rose-500/50' : 'ring-emerald-500/40'
                }`}
              />
            </div>

            <div className="flex items-center gap-4 px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition ${
                  muted ? 'bg-white text-slate-900' : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
                title={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
              <button
                type="button"
                onClick={() => setSpeakerOn((s) => !s)}
                className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition ${
                  speakerOn ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-white text-slate-900'
                }`}
                title={speakerOn ? 'Speaker On (Low Volume Off)' : 'Speaker Low'}
              >
                {speakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button
                type="button"
                onClick={endCall}
                className="w-12 h-11 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition"
                title="End Call"
              >
                <PhoneOff size={18} />
              </button>
            </div>
          </div>
        )}

        {/* VIDEO CALL CONNECTED */}
        {callState && callState.mode === 'video' && callState.status === 'connected' && (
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
              <div className="flex flex-col items-center gap-3 text-white">
                <img
                  src={callState.avatar}
                  alt={callState.name}
                  className="w-28 h-28 rounded-full object-cover ring-4 ring-emerald-400/50"
                />
                <p className="text-sm font-bold">{callState.name}</p>
                <p className="text-xs text-gray-400">{formatDuration(seconds)}</p>
              </div>
            )}

            <div className="absolute bottom-5 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition ${
                  muted ? 'bg-white text-slate-900' : 'bg-white/20 text-white'
                }`}
                title={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
              <button
                type="button"
                onClick={() => setSpeakerOn((s) => !s)}
                className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition ${
                  speakerOn ? 'bg-white/20 text-white' : 'bg-white text-slate-900'
                }`}
                title={speakerOn ? 'Speaker On' : 'Speaker Low'}
              >
                {speakerOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              <button
                type="button"
                onClick={endCall}
                className="w-12 h-10 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition"
                title="End Call"
              >
                <PhoneOff size={16} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
