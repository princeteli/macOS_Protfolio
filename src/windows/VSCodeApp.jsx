import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Blocks,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileCode2,
  FileJson,
  FileText,
  FilePlus2,
  Folder,
  FolderOpen,
  GitBranch,
  Globe,
  Info,
  Menu,
  Pencil,
  Play,
  RefreshCw,
  Search,
  Settings,
  TerminalSquare,
  Trash2,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const STORAGE_FILES_KEY = 'prince_macos_vscode_files_v1'
const STORAGE_EXT_KEY = 'prince_macos_vscode_extensions_v1'
const CHAT_APP_URL = 'https://real-time-chat-app-a8xf.onrender.com'

const INITIAL_FILES = {
  'src/App.jsx': {
    name: 'App.jsx',
    path: 'src/App.jsx',
    lang: 'JavaScript React',
    content: `import { useEffect, useState } from 'react';
import { socket } from './socket';
import Sidebar from './components/Sidebar';
import ChatRoom from './components/ChatRoom';

export default function App() {
  const [user, setUser] = useState({ name: 'Prince Teli', room: 'General' });
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.connect();
    socket.on('connect', () => setConnected(true));
    socket.on('receive_message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => socket.disconnect();
  }, []);

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar user={user} connected={connected} />
      <ChatRoom user={user} messages={messages} />
    </div>
  );
}`,
  },
  'src/components/ChatRoom.jsx': {
    name: 'ChatRoom.jsx',
    path: 'src/components/ChatRoom.jsx',
    lang: 'JavaScript React',
    content: `import MessageInput from './MessageInput';

export default function ChatRoom({ user, messages }) {
  return (
    <main className="flex-1 flex flex-col">
      <header className="px-6 py-4 border-b border-white/10">
        <h2 className="font-bold text-lg">#{user.room}</h2>
      </header>
      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className="p-3 rounded-xl bg-white/10">
            <span className="text-xs font-bold text-sky-400">{m.sender}</span>
            <p className="text-sm mt-1">{m.text}</p>
          </div>
        ))}
      </div>
      <MessageInput user={user} />
    </main>
  );
}`,
  },
  'src/components/Sidebar.jsx': {
    name: 'Sidebar.jsx',
    path: 'src/components/Sidebar.jsx',
    lang: 'JavaScript React',
    content: `export default function Sidebar({ user, connected }) {
  return (
    <aside className="w-64 border-r border-white/10 p-4 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold">Real-Time Chat</h1>
        <p className="text-xs text-emerald-400 mt-1">
          {connected ? '● Socket.IO Connected' : '○ Connecting...'}
        </p>
      </div>
      <div className="text-xs opacity-70">Signed in as {user.name}</div>
    </aside>
  );
}`,
  },
  'src/components/MessageInput.jsx': {
    name: 'MessageInput.jsx',
    path: 'src/components/MessageInput.jsx',
    lang: 'JavaScript React',
    content: `import { useState } from 'react';
import { socket } from '../socket';

export default function MessageInput({ user }) {
  const [text, setText] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit('send_message', { sender: user.name, text, room: user.room });
    setText('');
  };

  return (
    <form onSubmit={send} className="p-4 border-t border-white/10 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 px-4 py-2 rounded-xl bg-white/10 outline-none"
      />
      <button className="px-5 py-2 rounded-xl bg-blue-600 font-semibold">Send</button>
    </form>
  );
}`,
  },
  'src/socket.js': {
    name: 'socket.js',
    path: 'src/socket.js',
    lang: 'JavaScript',
    content: `import { io } from 'socket.io-client';

const SERVER_URL = 'https://real-time-chat-app-a8xf.onrender.com';

export const socket = io(SERVER_URL, {
  autoConnect: false,
  transports: ['websocket'],
});`,
  },
  'src/index.css': {
    name: 'index.css',
    path: 'src/index.css',
    lang: 'CSS',
    content: `@import "tailwindcss";

body {
  font-family: 'Inter', system-ui, sans-serif;
  background-color: #020617;
  color: #f8fafc;
}`,
  },
  'server/index.js': {
    name: 'index.js',
    path: 'server/index.js',
    lang: 'JavaScript',
    content: `import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  socket.on('send_message', (payload) => {
    io.emit('receive_message', payload);
  });
});

httpServer.listen(3000, () => console.log('Chat server running on :3000'));`,
  },
  'package.json': {
    name: 'package.json',
    path: 'package.json',
    lang: 'JSON',
    content: `{
  "name": "real-time-chat-app",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "server": "node server/index.js"
  },
  "dependencies": {
    "react": "^19.0.0",
    "socket.io-client": "^4.8.1",
    "express": "^4.21.0"
  }
}`,
  },
  '.env': {
    name: '.env',
    path: '.env',
    lang: 'Environment',
    content: `VITE_SOCKET_URL=https://real-time-chat-app-a8xf.onrender.com
PORT=3000`,
  },
  'README.md': {
    name: 'README.md',
    path: 'README.md',
    lang: 'Markdown',
    content: `# Real-Time Chat App

Full-stack real-time chat application built with **React**, **Node.js**, **Express**, and **Socket.IO**.

Live URL: https://real-time-chat-app-a8xf.onrender.com`,
  },
}

const DEFAULT_EXTENSIONS = [
  { id: 'copilot', name: 'GitHub Copilot', ver: 'v1.254', desc: 'Your AI pair programmer', author: 'GitHub', enabled: true },
  { id: 'prettier', name: 'Prettier', ver: 'v10.2', desc: 'Opinionated code formatter', author: 'Prettier', enabled: true },
  { id: 'tailwind', name: 'Tailwind CSS IntelliSense', ver: 'v0.11', desc: 'Intelligent Tailwind CSS tooling', author: 'Tailwind Labs', enabled: false },
  { id: 'gitlens', name: 'GitLens', ver: 'v15.0', desc: 'Supercharge Git within VS Code', author: 'GitKraken', enabled: false },
  { id: 'eslint', name: 'ESLint', ver: 'v2.4', desc: 'Integrates ESLint into VS Code', author: 'Microsoft', enabled: false },
]

const KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'function', 'return', 'const', 'let',
  'var', 'if', 'else', 'for', 'while', 'true', 'false', 'null', 'undefined',
  'new', 'async', 'await', 'try', 'catch',
])

const TOKEN_RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|<\/?[A-Za-z][\w.]*|\/>|>)/g

function renderHighlightedCode(code, isDark) {
  const parts = []
  let lastIndex = 0
  let match

  TOKEN_RE.lastIndex = 0
  while ((match = TOKEN_RE.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index))
    }
    const token = match[0]
    let cls = ''
    if (token.startsWith('//') || token.startsWith('/*')) {
      cls = isDark ? 'text-emerald-400/75 italic' : 'text-emerald-700/75 italic'
    } else if (token.startsWith("'") || token.startsWith('"') || token.startsWith('`')) {
      cls = isDark ? 'text-amber-300' : 'text-amber-700'
    } else if (/^\d/.test(token)) {
      cls = isDark ? 'text-orange-300' : 'text-orange-600'
    } else if (token.startsWith('<') || token === '/>' || token === '>') {
      cls = isDark ? 'text-sky-400' : 'text-sky-600'
    } else if (KEYWORDS.has(token)) {
      cls = isDark ? 'text-purple-400 font-medium' : 'text-blue-700 font-medium'
    } else if (/^[A-Z]/.test(token)) {
      cls = isDark ? 'text-teal-300' : 'text-teal-700'
    }

    parts.push(
      cls ? (
        <span key={match.index} className={cls}>
          {token}
        </span>
      ) : (
        token
      )
    )
    lastIndex = TOKEN_RE.lastIndex
  }

  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex))
  }
  return parts
}

export default function VSCodeApp({ compact = false, fillWindow = false }) {
  const { theme, toggleTheme } = useThemeStore()
  const isDark = theme === 'dark'

  const [files, setFiles] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FILES_KEY)
      if (raw) return { ...INITIAL_FILES, ...JSON.parse(raw) }
    } catch {
      // ignore storage errors
    }
    return INITIAL_FILES
  })

  const [extensions, setExtensions] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_EXT_KEY)
      if (raw) return JSON.parse(raw)
    } catch {
      // ignore storage errors
    }
    return DEFAULT_EXTENSIONS
  })

  const [activity, setActivity] = useState('explorer') // explorer | search | git | extensions
  const [sidebarVisible, setSidebarVisible] = useState(true)
  const [openTabs, setOpenTabs] = useState(['src/App.jsx'])
  const [activePath, setActivePath] = useState('src/App.jsx')
  const [modifiedPaths, setModifiedPaths] = useState([])
  const [commitMsg, setCommitMsg] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const [showTerminal, setShowTerminal] = useState(true)
  const [bottomTab, setBottomTab] = useState('terminal')
  const [termInput, setTermInput] = useState('')
  const [termLines, setTermLines] = useState([
    'Microsoft Windows / macOS Terminal Simulator',
    "VS Code Integrated Terminal -- type 'help' for commands.",
  ])

  const [showPreview, setShowPreview] = useState(true)
  const [previewKey, setPreviewKey] = useState(0)
  const [foldersOpen, setFoldersOpen] = useState({ src: true, 'src/components': true, server: true })

  // File CRUD & VS Code Notification state
  const [creatingFile, setCreatingFile] = useState(false)
  const [newFileName, setNewFileName] = useState('')
  const [renamingPath, setRenamingPath] = useState(null)
  const [renameValue, setRenameValue] = useState('')
  const [notification, setNotification] = useState(null) // { type: 'info'|'error', message: string }

  const notify = (message, type = 'info') => {
    setNotification({ message, type })
  }

  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(() => setNotification(null), 4500)
    return () => clearTimeout(timer)
  }, [notification])

  const termEndRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FILES_KEY, JSON.stringify(files))
    } catch {
      // ignore storage errors
    }
  }, [files])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EXT_KEY, JSON.stringify(extensions))
    } catch {
      // ignore storage errors
    }
  }, [extensions])

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [termLines])

  const activeFile = files[activePath] || files['src/App.jsx']

  const openFile = (path) => {
    setOpenTabs((prev) => (prev.includes(path) ? prev : [...prev, path]))
    setActivePath(path)
  }

  const closeTab = (path, e) => {
    e.stopPropagation()
    setOpenTabs((prev) => {
      const next = prev.filter((p) => p !== path)
      if (activePath === path) {
        setActivePath(next[next.length - 1] || '')
      }
      return next
    })
  }

  const handleEditContent = (value) => {
    if (!activeFile) return
    setFiles((prev) => ({
      ...prev,
      [activeFile.path]: { ...prev[activeFile.path], content: value },
    }))
    setModifiedPaths((prev) =>
      prev.includes(activeFile.path) ? prev : [...prev, activeFile.path]
    )
  }

  const handleCreateFile = (e) => {
    e.preventDefault()
    const raw = newFileName.trim()
    if (!raw) return
    const path = raw.includes('/') ? raw : `src/${raw}`
    const name = path.split('/').pop()
    if (files[path]) {
      notify(`File "${path}" already exists!`, 'error')
      return
    }
    const newFile = {
      name,
      path,
      lang: name.endsWith('.css') ? 'CSS' : name.endsWith('.json') ? 'JSON' : 'JavaScript React',
      content: `// ${name}\n`,
    }
    setFiles((prev) => ({ ...prev, [path]: newFile }))
    setOpenTabs((prev) => [...prev, path])
    setActivePath(path)
    setModifiedPaths((prev) => (prev.includes(path) ? prev : [...prev, path]))
    setCreatingFile(false)
    setNewFileName('')
    notify(`Created file "${path}"`)
  }

  const handleRenameFile = (oldPath) => {
    const nextName = renameValue.trim()
    if (!nextName || !files[oldPath]) {
      setRenamingPath(null)
      return
    }
    const dir = oldPath.includes('/') ? oldPath.slice(0, oldPath.lastIndexOf('/') + 1) : ''
    const newPath = `${dir}${nextName}`
    if (newPath !== oldPath && files[newPath]) {
      notify(`File "${newPath}" already exists!`, 'error')
      setRenamingPath(null)
      return
    }
    if (newPath !== oldPath) {
      setFiles((prev) => {
        const copy = { ...prev }
        const oldObj = copy[oldPath]
        delete copy[oldPath]
        copy[newPath] = { ...oldObj, name: nextName, path: newPath }
        return copy
      })
      setOpenTabs((prev) => prev.map((p) => (p === oldPath ? newPath : p)))
      if (activePath === oldPath) setActivePath(newPath)
      setModifiedPaths((prev) =>
        prev.map((p) => (p === oldPath ? newPath : p)).concat(modifiedPaths.includes(oldPath) ? [] : [newPath])
      )
      notify(`Renamed "${oldPath}" to "${newPath}"`)
    }
    setRenamingPath(null)
  }

  const handleDeleteFile = (path, e) => {
    e.stopPropagation()
    if (Object.keys(files).length <= 1) {
      notify('Cannot delete the last file in workspace.', 'error')
      return
    }
    setFiles((prev) => {
      const copy = { ...prev }
      delete copy[path]
      return copy
    })
    setOpenTabs((prev) => {
      const next = prev.filter((p) => p !== path)
      if (activePath === path) setActivePath(next[0] || '')
      return next
    })
    setModifiedPaths((prev) => prev.filter((p) => p !== path))
    notify(`Deleted "${path}"`)
  }

  const handleCommit = (e) => {
    e.preventDefault()
    if (!commitMsg.trim()) {
      notify('Please type a commit message first!', 'error')
      return
    }
    if (modifiedPaths.length === 0) {
      notify('No modified files to commit.', 'error')
      return
    }
    const msg = commitMsg.trim()
    setTermLines((prev) => [
      ...prev,
      `$ git commit -m "${msg}"`,
      `[main] ${modifiedPaths.length} file(s) committed.`,
    ])
    setModifiedPaths([])
    setCommitMsg('')
    notify(`Successfully committed changes to main: "${msg}"`)
  }

  const searchMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    if (!q) return []
    const hits = []
    Object.values(files).forEach((f) => {
      f.content.split('\n').forEach((line, idx) => {
        if (line.toLowerCase().includes(q)) {
          hits.push({ path: f.path, name: f.name, lineNum: idx + 1, line: line.trim() })
        }
      })
    })
    return hits.slice(0, 30)
  }, [files, searchTerm])

  const handleTerminalSubmit = (e) => {
    e.preventDefault()
    const cmd = termInput.trim()
    if (!cmd) return
    const out = [`/workspace $ ${cmd}`]
    const lower = cmd.toLowerCase()

    if (lower === 'help') {
      out.push('Available commands: help, ls, pwd, whoami, git status, npm run dev, clear')
    } else if (lower === 'clear') {
      setTermLines([])
      setTermInput('')
      return
    } else if (lower === 'ls') {
      out.push('src/  server/  package.json  .env  README.md')
    } else if (lower === 'pwd') {
      out.push('/Users/prince/real-time-chat-app')
    } else if (lower === 'whoami') {
      out.push('Prince Teli (Full Stack Developer)')
    } else if (lower === 'git status') {
      out.push(
        modifiedPaths.length > 0
          ? `Modified: ${modifiedPaths.join(', ')}`
          : 'On branch main — working tree clean'
      )
    } else if (lower === 'npm run dev') {
      out.push('VITE v8.2.1 ready — Live Preview at ' + CHAT_APP_URL)
      setShowPreview(true)
    } else {
      out.push(`zsh: command executed: ${cmd}`)
    }

    setTermLines((prev) => [...prev, ...out])
    setTermInput('')
  }

  const toggleExtension = (id) => {
    setExtensions((prev) =>
      prev.map((ext) => (ext.id === id ? { ...ext, enabled: !ext.enabled } : ext))
    )
  }

  const fileIcon = (name) => {
    if (name.endsWith('.jsx') || name.endsWith('.js')) return <FileCode2 size={14} className="text-sky-400 shrink-0" />
    if (name.endsWith('.css')) return <FileCode2 size={14} className="text-blue-400 shrink-0" />
    if (name.endsWith('.json')) return <FileJson size={14} className="text-amber-400 shrink-0" />
    return <FileText size={14} className="text-slate-400 shrink-0" />
  }

  const lineCount = activeFile ? activeFile.content.split('\n').length : 1

  return (
    <div
      className={`relative flex flex-col select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-255 max-w-[95vw] h-150 max-h-[82vh]'
      } ${isDark ? 'bg-[#1e1e1e] text-gray-200' : 'bg-white text-slate-800'}`}
    >
      {/* ── Top Menu Bar ── */}
      <div
        className={`flex items-center justify-between px-3 py-1.5 border-b text-xs shrink-0 ${
          isDark ? 'bg-[#252526] border-white/10 text-gray-300' : 'bg-[#f3f3f3] border-slate-200 text-slate-700'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarVisible((v) => !v)}
            className="md:hidden p-1 rounded hover:bg-black/10 cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            <Menu size={15} />
          </button>
          <div className="hidden sm:flex items-center gap-3 font-medium">
            <span>File</span>
            <span>Edit</span>
            <span>Selection</span>
            <span>View</span>
            <span>Go</span>
          </div>
        </div>

        <span className="font-medium truncate px-2">
          {activeFile ? `${activeFile.path} — real-time-chat-app` : 'real-time-chat-app (Workspace)'}
        </span>

        <div className="flex items-center gap-2">
          <span
            className={`hidden sm:inline px-2 py-0.5 rounded border text-[11px] font-semibold ${
              isDark ? 'border-white/15 bg-white/5' : 'border-slate-300 bg-white'
            }`}
          >
            Local
          </span>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
              showPreview
                ? 'bg-[#007acc] text-white'
                : isDark
                ? 'bg-white/10 text-gray-200 hover:bg-white/15'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showPreview ? <EyeOff size={13} /> : <Eye size={13} />}
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {/* ── Main IDE Body ── */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Activity Bar */}
        <div
          className={`w-11 shrink-0 flex flex-col items-center justify-between py-2 border-r ${
            isDark ? 'bg-[#333333] border-white/10 text-gray-400' : 'bg-[#f3f3f3] border-slate-200 text-slate-500'
          }`}
        >
          <div className="flex flex-col items-center gap-2 w-full">
            {[
              { id: 'explorer', icon: FileText, label: 'Explorer' },
              { id: 'search', icon: Search, label: 'Search' },
              { id: 'git', icon: GitBranch, label: 'Source Control' },
              { id: 'extensions', icon: Blocks, label: 'Extensions' },
            ].map((item) => {
              const active = activity === item.id && sidebarVisible
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (activity === item.id) {
                      setSidebarVisible((v) => !v)
                    } else {
                      setActivity(item.id)
                      setSidebarVisible(true)
                    }
                  }}
                  title={item.label}
                  className={`relative w-full py-2.5 flex justify-center border-l-2 transition cursor-pointer ${
                    active
                      ? 'border-[#007acc] text-[#007acc] bg-black/5'
                      : 'border-transparent hover:text-[#007acc]'
                  }`}
                >
                  <item.icon size={20} />
                  {item.id === 'git' && modifiedPaths.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#007acc] text-white text-[10px] font-bold flex items-center justify-center">
                      {modifiedPaths.length}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex flex-col items-center gap-2 w-full">
            <button
              type="button"
              onClick={() => setShowTerminal((t) => !t)}
              title="Toggle Terminal"
              className={`w-full py-2 flex justify-center transition cursor-pointer ${
                showTerminal ? 'text-[#007acc]' : 'hover:text-[#007acc]'
              }`}
            >
              <TerminalSquare size={19} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              title="Toggle Light / Dark Theme"
              className="w-full py-2 flex justify-center hover:text-[#007acc] transition cursor-pointer"
            >
              <Settings size={19} />
            </button>
          </div>
        </div>

        {/* Left Side Panel */}
        {sidebarVisible && (
          <aside
            className={`w-56 shrink-0 border-r flex flex-col overflow-y-auto text-xs ${
              isDark ? 'bg-[#252526] border-white/10' : 'bg-[#f8f8f8] border-slate-200'
            }`}
          >
            {activity === 'explorer' && (
              <div className="p-2.5 space-y-1">
                <div className="flex items-center justify-between px-1 pb-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">
                    Explorer
                  </p>
                  <button
                    type="button"
                    onClick={() => setCreatingFile((p) => !p)}
                    title="New File"
                    aria-label="Create new file"
                    className="p-1 rounded hover:bg-black/10 cursor-pointer"
                  >
                    <FilePlus2 size={14} />
                  </button>
                </div>

                {creatingFile && (
                  <form onSubmit={handleCreateFile} className="px-1 pb-1.5">
                    <input
                      type="text"
                      autoFocus
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      placeholder="e.g. src/Utils.jsx"
                      className={`w-full px-2 py-1 rounded border text-xs outline-none ${
                        isDark ? 'bg-[#1e1e1e] border-[#007acc] text-white' : 'bg-white border-[#007acc] text-slate-900'
                      }`}
                    />
                  </form>
                )}

                <p className="text-[11px] font-bold uppercase tracking-wider px-1 py-1">
                  Real-Time-Chat-App
                </p>

                <div className="space-y-0.5">
                  {Object.values(files).map((f) => {
                    const active = activePath === f.path
                    const isMod = modifiedPaths.includes(f.path)
                    const isRenaming = renamingPath === f.path
                    return (
                      <div
                        key={f.path}
                        onClick={() => !isRenaming && openFile(f.path)}
                        className={`group flex items-center justify-between gap-1 px-2 py-1 rounded cursor-pointer ${
                          active ? 'bg-[#007acc]/15 text-[#007acc] font-semibold' : 'hover:bg-black/5'
                        }`}
                      >
                        {isRenaming ? (
                          <input
                            type="text"
                            autoFocus
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onBlur={() => handleRenameFile(f.path)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleRenameFile(f.path)
                              if (e.key === 'Escape') setRenamingPath(null)
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className={`w-full px-1 py-0.5 rounded border text-xs outline-none ${
                              isDark ? 'bg-[#1e1e1e] border-[#007acc] text-white' : 'bg-white border-[#007acc]'
                            }`}
                          />
                        ) : (
                          <>
                            <div className="flex items-center gap-1.5 min-w-0">
                              {fileIcon(f.name)}
                              <span className="truncate">{f.path}</span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {isMod && <span className="text-[10px] font-bold text-amber-500">M</span>}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setRenamingPath(f.path)
                                  setRenameValue(f.name)
                                }}
                                title="Rename"
                                className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-[#007acc]"
                              >
                                <Pencil size={11} />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => handleDeleteFile(f.path, e)}
                                title="Delete"
                                className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-rose-500"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {activity === 'search' && (
              <div className="p-3 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">Search</p>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search text in workspace"
                  className={`w-full px-2.5 py-1.5 rounded-md border text-xs outline-none ${
                    isDark ? 'bg-[#1e1e1e] border-white/15 text-white' : 'bg-white border-slate-300'
                  }`}
                />
                <div className="space-y-1.5">
                  {searchMatches.map((m, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => openFile(m.path)}
                      className="w-full text-left p-1.5 rounded hover:bg-black/10 cursor-pointer"
                    >
                      <p className="font-semibold text-[#007acc] truncate">
                        {m.name}:{m.lineNum}
                      </p>
                      <p className="opacity-75 truncate font-mono text-[11px]">{m.line}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activity === 'git' && (
              <form onSubmit={handleCommit} className="p-3 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">
                  Source Control: Git
                </p>
                <input
                  type="text"
                  value={commitMsg}
                  onChange={(e) => setCommitMsg(e.target.value)}
                  placeholder="Commit message..."
                  className={`w-full px-2.5 py-1.5 rounded-md border text-xs outline-none ${
                    isDark ? 'bg-[#1e1e1e] border-white/15 text-white' : 'bg-white border-slate-300'
                  }`}
                />
                <button
                  type="submit"
                  className="w-full py-1.5 rounded-md bg-[#007acc] hover:bg-[#0062a3] text-white font-semibold cursor-pointer"
                >
                  Commit to main
                </button>
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-60 pt-2">
                  Changes ({modifiedPaths.length})
                </p>
                {modifiedPaths.length === 0 ? (
                  <p className="opacity-55 text-center py-4">No modified files.</p>
                ) : (
                  modifiedPaths.map((p) => (
                    <div key={p} className="flex items-center justify-between px-1 py-0.5 text-amber-500">
                      <span className="truncate">{p}</span>
                      <span className="font-bold">M</span>
                    </div>
                  ))
                )}
              </form>
            )}

            {activity === 'extensions' && (
              <div className="p-2.5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-60 px-1">
                  Extensions Marketplace
                </p>
                {extensions.map((ext) => (
                  <div
                    key={ext.id}
                    className={`p-2.5 rounded-lg border space-y-1.5 ${
                      isDark ? 'bg-[#1e1e1e] border-white/10' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold truncate">{ext.name}</span>
                      <span className="text-[10px] opacity-55">{ext.ver}</span>
                    </div>
                    <p className="text-[11px] opacity-70">{ext.desc}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] opacity-55">by {ext.author}</span>
                      <button
                        type="button"
                        onClick={() => toggleExtension(ext.id)}
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                          ext.enabled
                            ? isDark
                              ? 'bg-white/10 text-gray-200'
                              : 'bg-slate-200 text-slate-700'
                            : 'bg-[#007acc] text-white'
                        }`}
                      >
                        {ext.enabled ? 'Disable' : 'Install'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        )}

        {/* Center Editor + Terminal */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Open Tabs */}
          <div
            className={`flex items-center overflow-x-auto border-b shrink-0 ${
              isDark ? 'bg-[#252526] border-white/10' : 'bg-[#f3f3f3] border-slate-200'
            }`}
          >
            {openTabs.map((path) => {
              const f = files[path]
              if (!f) return null
              const active = path === activePath
              const isMod = modifiedPaths.includes(path)
              return (
                <div
                  key={path}
                  onClick={() => setActivePath(path)}
                  className={`flex items-center gap-2 px-3 py-2 text-xs border-r cursor-pointer shrink-0 ${
                    active
                      ? isDark
                        ? 'bg-[#1e1e1e] text-white border-t-2 border-t-[#007acc] border-r-white/10'
                        : 'bg-white text-slate-900 border-t-2 border-t-[#007acc] border-r-slate-200'
                      : isDark
                      ? 'border-r-white/10 text-gray-400 hover:bg-white/5'
                      : 'border-r-slate-200 text-slate-600 hover:bg-white/60'
                  }`}
                >
                  {fileIcon(f.name)}
                  <span>{f.name}</span>
                  {isMod && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                  <button
                    type="button"
                    onClick={(e) => closeTab(path, e)}
                    className="opacity-60 hover:opacity-100"
                    aria-label={`Close ${f.name}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              )
            })}
          </div>

          {/* Breadcrumb */}
          {activeFile && (
            <div className={`px-3 py-1 text-[11px] opacity-65 border-b shrink-0 ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
              {activeFile.path.replace(/\//g, ' › ')}
            </div>
          )}

          {/* Code Editor with Syntax Highlighting */}
          <div className="flex-1 flex min-h-0 overflow-auto font-mono text-xs sm:text-[13px]">
            {activeFile ? (
              <div className="flex min-w-full min-h-full">
                <div
                  className={`py-3 px-3 text-right select-none opacity-45 shrink-0 ${
                    isDark ? 'bg-[#1e1e1e]' : 'bg-white'
                  }`}
                >
                  {Array.from({ length: lineCount }, (_, i) => (
                    <div key={i} className="leading-6">
                      {i + 1}
                    </div>
                  ))}
                </div>
                <div className="relative flex-1 min-w-0">
                  <pre
                    aria-hidden="true"
                    className={`pointer-events-none py-3 pr-4 whitespace-pre-wrap wrap-break-word leading-6 m-0 min-h-full ${
                      isDark ? 'text-gray-200' : 'text-slate-800'
                    }`}
                  >
                    {renderHighlightedCode(activeFile.content, isDark)}
                    {'\n'}
                  </pre>
                  <textarea
                    value={activeFile.content}
                    onChange={(e) => handleEditContent(e.target.value)}
                    spellCheck={false}
                    className={`absolute inset-0 w-full h-full py-3 pr-4 bg-transparent text-transparent outline-none resize-none leading-6 overflow-hidden ${
                      isDark ? 'caret-white selection:bg-blue-500/35' : 'caret-slate-900 selection:bg-blue-500/25'
                    }`}
                  />
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center opacity-50 text-xs">
                Select a file from Explorer
              </div>
            )}
          </div>

          {/* Bottom Integrated Terminal */}
          {showTerminal && (
            <div
              className={`h-40 shrink-0 border-t flex flex-col ${
                isDark ? 'bg-[#181818] border-white/10' : 'bg-[#fafafa] border-slate-200'
              }`}
            >
              <div className={`flex items-center justify-between px-3 border-b text-[11px] font-semibold ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                <div className="flex items-center gap-4">
                  {['problems', 'output', 'debug', 'terminal'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setBottomTab(t)}
                      className={`py-1.5 capitalize border-b-2 cursor-pointer ${
                        bottomTab === t
                          ? 'border-[#007acc] text-[#007acc]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      {t === 'debug' ? 'Debug Console' : t}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Play size={12} className="text-emerald-500" />
                  <button type="button" onClick={() => setShowTerminal(false)} className="opacity-65 hover:opacity-100 cursor-pointer">
                    <X size={13} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2.5 font-mono text-xs space-y-1">
                {bottomTab === 'terminal' ? (
                  <>
                    {termLines.map((line, i) => (
                      <div key={i} className="opacity-85">
                        {line}
                      </div>
                    ))}
                    <form onSubmit={handleTerminalSubmit} className="flex items-center gap-1.5 pt-0.5">
                      <span className="text-[#007acc] font-bold">➜ /workspace $</span>
                      <input
                        type="text"
                        value={termInput}
                        onChange={(e) => setTermInput(e.target.value)}
                        placeholder="type 'help' for commands..."
                        className="flex-1 bg-transparent outline-none"
                      />
                    </form>
                    <div ref={termEndRef} />
                  </>
                ) : (
                  <p className="opacity-60">No {bottomTab} reported in workspace.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Live Preview Pane (Real-Time Chat App) */}
        {showPreview && (
          <div
            className={`w-72 lg:w-96 shrink-0 border-l flex flex-col overflow-hidden hidden sm:flex ${
              isDark ? 'bg-[#1e1e1e] border-white/10' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`flex items-center justify-between px-3 py-1.5 border-b text-xs ${
                isDark ? 'bg-[#252526] border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Globe size={13} className="text-[#007acc] shrink-0" />
                <span className="font-semibold truncate">Live Preview: Chat App</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-500 text-[10px] font-bold shrink-0">
                  ● LIVE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewKey((k) => k + 1)}
                className="p-1 rounded hover:bg-black/10 cursor-pointer"
                title="Reload Preview"
              >
                <RefreshCw size={13} />
              </button>
            </div>

            <div
              className={`flex items-center justify-between gap-2 px-2.5 py-1 border-b text-[11px] ${
                isDark ? 'bg-[#1e1e1e] border-white/10 text-gray-400' : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              <span className="truncate">{CHAT_APP_URL}</span>
              <a
                href={CHAT_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#007acc] font-semibold shrink-0 hover:underline"
              >
                Open <ExternalLink size={11} />
              </a>
            </div>

            <iframe
              key={previewKey}
              title="Real-Time Chat App Live Preview"
              src={CHAT_APP_URL}
              className="flex-1 w-full h-full border-0 bg-slate-950"
            />
          </div>
        )}
      </div>

      {/* ── VS Code Toast Notification (bottom-right) ── */}
      {notification && (
        <div
          className={`absolute bottom-9 right-4 z-40 w-80 max-w-[90vw] rounded-lg border shadow-2xl p-3.5 space-y-3 ${
            isDark
              ? 'bg-[#252526] border-white/15 text-gray-100'
              : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 text-xs">
              <Info
                size={16}
                className={`mt-0.5 shrink-0 ${
                  notification.type === 'error' ? 'text-rose-500' : 'text-[#007acc]'
                }`}
              />
              <span className="leading-relaxed">{notification.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotification(null)}
              className="opacity-60 hover:opacity-100 cursor-pointer shrink-0"
              aria-label="Close notification"
            >
              <X size={14} />
            </button>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setNotification(null)}
              className="px-3 py-1 rounded bg-[#007acc] hover:bg-[#0062a3] text-white text-xs font-semibold cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* ── VS Code Status Bar ── */}
      <div className="flex items-center justify-between px-3 py-1 bg-[#007acc] text-white text-[11px] font-medium shrink-0">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Check size={12} /> main
          </span>
          <span>0 Problems</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Ln {lineCount}, Col 1</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span>{activeFile?.lang || 'JavaScript React'}</span>
        </div>
      </div>
    </div>
  )
}
