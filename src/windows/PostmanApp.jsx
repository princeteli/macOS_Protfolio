import { useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Folder,
  Layers,
  Menu,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'
import { locations, techStack } from '#constants'

const STORAGE_COLLECTIONS_KEY = 'prince_macos_postman_collections_v1'
const STORAGE_HISTORY_KEY = 'prince_macos_postman_history_v1'

const METHODS = ['GET', 'POST', 'PUT', 'DELETE']

const METHOD_BADGE = {
  GET: 'text-emerald-600 bg-emerald-500/12 border-emerald-500/25',
  POST: 'text-amber-600 bg-amber-500/12 border-amber-500/25',
  PUT: 'text-blue-600 bg-blue-500/12 border-blue-500/25',
  DELETE: 'text-rose-600 bg-rose-500/12 border-rose-500/25',
}

const METHOD_BADGE_DARK = {
  GET: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
  POST: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
  PUT: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
  DELETE: 'text-rose-400 bg-rose-500/15 border-rose-500/30',
}

const ENVIRONMENTS = [
  { id: 'none', label: 'No Environment (localhost)', baseUrl: 'https://localhost:8080' },
  { id: 'prod', label: 'Production (princeteli.dev)', baseUrl: 'https://api.princeteli.dev' },
  { id: 'staging', label: 'Staging (staging.princeteli.dev)', baseUrl: 'https://staging.princeteli.dev' },
]

const DEFAULT_COLLECTIONS = [
  {
    id: 'user-api',
    name: 'User API',
    requests: [
      {
        id: 'get-profile',
        name: 'Get Profile',
        method: 'GET',
        url: 'https://localhost:8080/v1/profile',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Content-Type', value: 'application/json' },
          { id: 'h2', enabled: false, key: 'Authorization', value: 'Bearer eyJhbGciOiJIUzI1NiJ9...' },
        ],
        body: '',
      },
      {
        id: 'update-profile',
        name: 'Update Profile',
        method: 'PUT',
        url: 'https://localhost:8080/v1/profile',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Content-Type', value: 'application/json' },
        ],
        body: JSON.stringify(
          {
            name: 'Prince Teli',
            role: 'Full Stack Developer',
            location: 'India',
          },
          null,
          2
        ),
      },
      {
        id: 'user-login',
        name: 'User Login',
        method: 'POST',
        url: 'https://localhost:8080/v1/login',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Content-Type', value: 'application/json' },
        ],
        body: JSON.stringify(
          {
            email: 'princeteli240@gmail.com',
            password: '••••••••',
          },
          null,
          2
        ),
      },
      {
        id: 'user-logout',
        name: 'User Logout',
        method: 'DELETE',
        url: 'https://localhost:8080/v1/logout',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Authorization', value: 'Bearer eyJhbGciOiJIUzI1NiJ9...' },
        ],
        body: '',
      },
    ],
  },
  {
    id: 'portfolio-api',
    name: 'Portfolio API',
    requests: [
      {
        id: 'list-projects',
        name: 'List Projects',
        method: 'GET',
        url: 'https://localhost:8080/v1/projects',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Content-Type', value: 'application/json' },
          { id: 'h2', enabled: false, key: 'Authorization', value: 'Bearer eyJhbGciOiJIUzI1NiJ9...' },
        ],
        body: '',
      },
      {
        id: 'portfolio-stats',
        name: 'Get Portfolio Stats',
        method: 'GET',
        url: 'https://localhost:8080/v1/stats',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Content-Type', value: 'application/json' },
        ],
        body: '',
      },
      {
        id: 'send-contact',
        name: 'Send Contact Message',
        method: 'POST',
        url: 'https://localhost:8080/v1/contact',
        params: [{ id: 'p1', enabled: true, key: '', value: '' }],
        headers: [
          { id: 'h1', enabled: true, key: 'Content-Type', value: 'application/json' },
        ],
        body: JSON.stringify(
          {
            name: 'Recruiter',
            email: 'hiring@company.com',
            message: 'Loved your macOS portfolio! Let us connect.',
          },
          null,
          2
        ),
      },
    ],
  },
]

const PORTFOLIO_PROJECTS = (locations.work?.children ?? []).map((proj, index) => {
  const url = proj.children?.find((c) => c.fileType === 'url')?.href || ''
  const txt = proj.children?.find((c) => c.fileType === 'txt')?.description?.[1] || ''
  return {
    id: index + 1,
    title: proj.name,
    description: txt,
    demo_url: url,
  }
})

// Simulated local API handler that validates URL + HTTP method + JSON body
function handleLocalApiRequest(method, pathname, bodyStr) {
  let parsedBody = null
  if ((method === 'POST' || method === 'PUT') && bodyStr.trim()) {
    try {
      parsedBody = JSON.parse(bodyStr)
    } catch {
      return {
        status: 400,
        statusText: 'Bad Request',
        data: {
          error: 'Bad Request',
          statusCode: 400,
          message: 'Invalid JSON payload in Request Body.',
        },
      }
    }
  }

  const routes = {
    '/v1/profile': {
      GET: () => ({
        status: 200,
        statusText: 'OK',
        data: {
          id: 'usr_001',
          name: 'Prince Teli',
          dob: '22/09/2006',
          role: 'Full Stack Developer',
          email: 'princeteli240@gmail.com',
          github: 'https://github.com/princeteli',
          skills: techStack.flatMap((t) => t.items),
        },
      }),
      PUT: () => ({
        status: 200,
        statusText: 'OK',
        data: {
          updated: true,
          message: 'Profile updated successfully.',
          profile: parsedBody || { name: 'Prince Teli', role: 'Full Stack Developer' },
          updatedAt: new Date().toISOString(),
        },
      }),
    },
    '/v1/login': {
      POST: () => ({
        status: 200,
        statusText: 'OK',
        data: {
          authenticated: true,
          token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.prince_portfolio',
          user: parsedBody?.email || 'princeteli240@gmail.com',
        },
      }),
    },
    '/v1/logout': {
      DELETE: () => ({
        status: 200,
        statusText: 'OK',
        data: {
          loggedOut: true,
          message: 'Session terminated successfully.',
        },
      }),
    },
    '/v1/projects': {
      GET: () => ({
        status: 200,
        statusText: 'OK',
        data: {
          count: PORTFOLIO_PROJECTS.length,
          results: PORTFOLIO_PROJECTS,
        },
      }),
    },
    '/v1/stats': {
      GET: () => ({
        status: 200,
        statusText: 'OK',
        data: {
          projectsCompleted: PORTFOLIO_PROJECTS.length,
          technologies: techStack.reduce((acc, g) => acc + g.items.length, 0),
          experience: 'Full Stack & Interactive Motion UI',
          availability: 'Open to Opportunities',
        },
      }),
    },
    '/v1/contact': {
      POST: () => ({
        status: 201,
        statusText: 'Created',
        data: {
          sent: true,
          id: `msg_${Date.now()}`,
          payload: parsedBody || { message: 'Empty payload' },
          timestamp: new Date().toISOString(),
        },
      }),
    },
  }

  const route = routes[pathname]
  if (!route) {
    return {
      status: 404,
      statusText: 'Not Found',
      data: {
        error: 'Not Found',
        statusCode: 404,
        message: `Cannot ${method} ${pathname}. Endpoint does not exist.`,
      },
    }
  }

  const handler = route[method]
  if (!handler) {
    const allowed = Object.keys(route).join(', ')
    return {
      status: 405,
      statusText: 'Method Not Allowed',
      data: {
        error: 'Method Not Allowed',
        statusCode: 405,
        message: `HTTP ${method} is not allowed on ${pathname}. Allowed methods: ${allowed}.`,
      },
    }
  }

  return handler()
}

export default function PostmanApp({ compact = false, fillWindow = false }) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const [collections, setCollections] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COLLECTIONS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_COLLECTIONS
  })

  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore storage errors
    }
    return []
  })

  const [sidebarTab, setSidebarTab] = useState('collections')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedFolders, setExpandedFolders] = useState({ 'user-api': true, 'portfolio-api': true })
  const [activeRequestId, setActiveRequestId] = useState('list-projects')
  const [envId, setEnvId] = useState('none')

  const [reqTab, setReqTab] = useState('params')
  const [resTab, setResTab] = useState('pretty')
  const [sending, setSending] = useState(false)
  const [response, setResponse] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COLLECTIONS_KEY, JSON.stringify(collections))
    } catch {
      // ignore storage errors
    }
  }, [collections])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history))
    } catch {
      // ignore storage errors
    }
  }, [history])

  const activeRequest = useMemo(() => {
    for (const col of collections) {
      const found = col.requests.find((r) => r.id === activeRequestId)
      if (found) return found
    }
    return collections[0]?.requests[0] || null
  }, [collections, activeRequestId])

  const updateActiveRequest = (patch) => {
    if (!activeRequest) return
    setCollections((prev) =>
      prev.map((col) => ({
        ...col,
        requests: col.requests.map((r) =>
          r.id === activeRequest.id ? { ...r, ...patch } : r
        ),
      }))
    )
  }

  const handleAddRequest = () => {
    const targetColId = collections[0]?.id || 'user-api'
    const newId = `req-${Date.now()}`
    const newReq = {
      id: newId,
      name: 'New Request',
      method: 'GET',
      url: 'https://localhost:8080/v1/projects',
      params: [{ id: `p-${Date.now()}`, enabled: true, key: '', value: '' }],
      headers: [{ id: `h-${Date.now()}`, enabled: true, key: 'Content-Type', value: 'application/json' }],
      body: '',
    }
    setCollections((prev) =>
      prev.map((col) =>
        col.id === targetColId ? { ...col, requests: [...col.requests, newReq] } : col
      )
    )
    setExpandedFolders((prev) => ({ ...prev, [targetColId]: true }))
    setActiveRequestId(newId)
    setSidebarOpen(false)
  }

  const handleSend = async () => {
    if (!activeRequest) return
    setSending(true)
    const started = performance.now()

    // Build URL with enabled query params
    let finalUrl = activeRequest.url.trim()
    const enabledParams = (activeRequest.params || []).filter((p) => p.enabled && p.key.trim())
    if (enabledParams.length > 0) {
      const qs = new URLSearchParams(enabledParams.map((p) => [p.key.trim(), p.value])).toString()
      finalUrl += (finalUrl.includes('?') ? '&' : '?') + qs
    }

    let resultPayload
    let resHeaders = { 'content-type': 'application/json', server: 'Portfolio-Mock/1.0' }
    let pathnameForHistory = finalUrl

    try {
      const parsedUrl = new URL(finalUrl)
      pathnameForHistory = parsedUrl.pathname + parsedUrl.search
      const isLocalPortfolioHost =
        parsedUrl.hostname === 'localhost' ||
        parsedUrl.hostname.endsWith('princeteli.dev')

      if (isLocalPortfolioHost) {
        await new Promise((r) => setTimeout(r, 45))
        resultPayload = handleLocalApiRequest(
          activeRequest.method,
          parsedUrl.pathname,
          activeRequest.body || ''
        )
      } else {
        // Real external fetch
        const reqHeaders = {}
        ;(activeRequest.headers || []).forEach((h) => {
          if (h.enabled && h.key.trim()) reqHeaders[h.key.trim()] = h.value
        })
        const fetchOpts = { method: activeRequest.method, headers: reqHeaders }
        if (activeRequest.method !== 'GET' && activeRequest.body?.trim()) {
          fetchOpts.body = activeRequest.body
        }
        const res = await fetch(finalUrl, fetchOpts)
        const text = await res.text()
        let data = text
        try {
          data = JSON.parse(text)
        } catch {
          // keep plain text
        }
        resHeaders = Object.fromEntries(res.headers.entries())
        resultPayload = {
          status: res.status,
          statusText: res.statusText || (res.ok ? 'OK' : 'Error'),
          data,
        }
      }
    } catch (err) {
      resultPayload = {
        status: 0,
        statusText: 'Request Error',
        data: {
          error: 'Network / URL Error',
          message: err?.message || 'Could not reach the specified URL.',
        },
      }
    }

    const elapsed = Math.max(8, Math.round(performance.now() - started))
    const prettyText =
      typeof resultPayload.data === 'string'
        ? resultPayload.data
        : JSON.stringify(resultPayload.data, null, 2)
    const sizeKb = (new Blob([prettyText]).size / 1024).toFixed(2)

    setResponse({
      status: resultPayload.status,
      statusText: resultPayload.statusText,
      timeMs: elapsed,
      sizeKb,
      prettyText,
      headers: resHeaders,
    })

    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        method: activeRequest.method,
        url: finalUrl,
        path: pathnameForHistory,
        time: dayjs().format('hh:mm:ss A'),
        requestId: activeRequest.id,
      },
      ...prev.slice(0, 29),
    ])

    setSending(false)
  }

  // Trigger initial send on first load
  useEffect(() => {
    if (!response && activeRequest) {
      handleSend()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const updateKeyValueRow = (field, rowId, patch) => {
    if (!activeRequest) return
    const list = activeRequest[field] || []
    updateActiveRequest({
      [field]: list.map((row) => (row.id === rowId ? { ...row, ...patch } : row)),
    })
  }

  const addKeyValueRow = (field) => {
    if (!activeRequest) return
    const list = activeRequest[field] || []
    updateActiveRequest({
      [field]: [...list, { id: `${field}-${Date.now()}`, enabled: true, key: '', value: '' }],
    })
  }

  const removeKeyValueRow = (field, rowId) => {
    if (!activeRequest) return
    const list = activeRequest[field] || []
    const next = list.filter((row) => row.id !== rowId)
    updateActiveRequest({
      [field]: next.length > 0 ? next : [{ id: `${field}-${Date.now()}`, enabled: true, key: '', value: '' }],
    })
  }

  const statusOk = response && response.status >= 200 && response.status < 300

  return (
    <div
      className={`relative flex flex-col select-none overflow-hidden transition-colors ${
        compact
          ? 'w-full h-full min-h-135 rounded-2xl'
          : fillWindow
          ? 'w-full flex-1 min-h-0'
          : 'w-245 max-w-[95vw] h-150 max-h-[82vh]'
      } ${isDark ? 'bg-[#181a22] text-gray-100' : 'bg-[#f8fafc] text-slate-900'}`}
    >
      {/* ── Top Postman Workspace Bar ── */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b shrink-0 ${
          isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            className={`md:hidden p-1.5 rounded-lg transition cursor-pointer ${
              isDark ? 'hover:bg-white/10 text-gray-200' : 'hover:bg-slate-100 text-slate-700'
            }`}
            aria-label="Toggle Collections Sidebar"
          >
            <Menu size={18} />
          </button>
          <span className="text-sm font-semibold">Postman Agent (Desktop client)</span>
        </div>

        <span className={`hidden sm:inline text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
          API Request Workspace
        </span>

        <span className="px-2.5 py-0.5 rounded-md bg-[#ff6c37] text-white text-xs font-extrabold tracking-wider">
          POSTMAN
        </span>
      </div>

      {/* ── Main Split: Sidebar + Workspace ── */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/45 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          } absolute md:static inset-y-0 left-0 z-30 w-68 shrink-0 flex flex-col border-r transition-transform duration-200 ${
            isDark ? 'bg-[#15171e] border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          {/* Collections / History Tabs */}
          <div className={`grid grid-cols-2 border-b shrink-0 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <button
              type="button"
              onClick={() => setSidebarTab('collections')}
              className={`flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${
                sidebarTab === 'collections'
                  ? 'border-[#ff6c37] text-[#ff6c37]'
                  : `border-transparent ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-slate-500 hover:text-slate-800'}`
              }`}
            >
              <Layers size={15} /> Collections
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('history')}
              className={`flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${
                sidebarTab === 'history'
                  ? 'border-[#ff6c37] text-[#ff6c37]'
                  : `border-transparent ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-slate-500 hover:text-slate-800'}`
              }`}
            >
              <Clock size={15} /> History
            </button>
          </div>

          {/* Sidebar Body */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {sidebarTab === 'collections' ? (
              <>
                <div className="flex items-center justify-between px-1">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Collections List
                  </span>
                  <button
                    type="button"
                    onClick={handleAddRequest}
                    title="Add new request"
                    className={`p-1 rounded-md transition cursor-pointer ${
                      isDark ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="space-y-2">
                  {collections.map((col) => {
                    const isOpen = Boolean(expandedFolders[col.id])
                    return (
                      <div key={col.id} className="space-y-1">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedFolders((p) => ({ ...p, [col.id]: !p[col.id] }))
                          }
                          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
                            isDark ? 'hover:bg-white/5 text-gray-200' : 'hover:bg-slate-100 text-slate-800'
                          }`}
                        >
                          {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                          <Folder size={15} className="text-amber-400 shrink-0" />
                          <span className="truncate">{col.name}</span>
                        </button>

                        {isOpen && (
                          <div className={`ml-3 pl-2 border-l space-y-1 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                            {col.requests.map((req) => {
                              const active = req.id === activeRequest?.id
                              const badgeStyle = isDark
                                ? METHOD_BADGE_DARK[req.method]
                                : METHOD_BADGE[req.method]
                              return (
                                <button
                                  key={req.id}
                                  type="button"
                                  onClick={() => {
                                    setActiveRequestId(req.id)
                                    setSidebarOpen(false)
                                  }}
                                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-sm transition cursor-pointer ${
                                    active
                                      ? isDark
                                        ? 'bg-white/10 border-r-2 border-[#ff6c37] font-semibold'
                                        : 'bg-slate-100 border-r-2 border-[#ff6c37] font-semibold'
                                      : isDark
                                      ? 'hover:bg-white/5 text-gray-300'
                                      : 'hover:bg-slate-50 text-slate-700'
                                  }`}
                                >
                                  <span
                                    className={`px-1.5 py-0.5 rounded border text-[10px] font-bold shrink-0 ${badgeStyle}`}
                                  >
                                    {req.method}
                                  </span>
                                  <span className="truncate">{req.name}</span>
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between px-1">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    Recent Requests
                  </span>
                  {history.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setHistory([])}
                      className="text-xs text-rose-500 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {history.length === 0 ? (
                  <p className={`text-xs px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                    No requests sent yet.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {history.map((item) => {
                      const badgeStyle = isDark
                        ? METHOD_BADGE_DARK[item.method]
                        : METHOD_BADGE[item.method]
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (item.requestId) setActiveRequestId(item.requestId)
                            setSidebarOpen(false)
                          }}
                          className={`w-full flex items-start gap-2 p-2 rounded-lg text-left transition cursor-pointer ${
                            isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className={`px-1.5 py-0.5 rounded border text-[10px] font-bold shrink-0 mt-0.5 ${badgeStyle}`}
                          >
                            {item.method}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-medium truncate">{item.path}</p>
                            <p className={`text-[11px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                              {item.time}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </aside>

        {/* Right Request + Response Panel */}
        <div className="flex-1 flex flex-col min-w-0 p-3 sm:p-4 gap-3 overflow-y-auto">
          {/* URL Bar */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <select
              value={activeRequest?.method || 'GET'}
              onChange={(e) => updateActiveRequest({ method: e.target.value })}
              className={`px-3 py-2 rounded-xl border text-sm font-bold outline-none cursor-pointer ${
                isDark
                  ? 'bg-[#222532] border-white/15 text-gray-100'
                  : 'bg-white border-slate-300 text-slate-800 shadow-xs'
              }`}
            >
              {METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={activeRequest?.url || ''}
              onChange={(e) => updateActiveRequest({ url: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend()
              }}
              placeholder="https://localhost:8080/v1/projects"
              className={`flex-1 min-w-45 px-3.5 py-2 rounded-xl border text-sm font-mono outline-none ${
                isDark
                  ? 'bg-[#222532] border-white/15 text-gray-100 focus:border-[#ff6c37]'
                  : 'bg-white border-slate-300 text-slate-900 shadow-xs focus:border-[#ff6c37]'
              }`}
            />

            <select
              value={envId}
              onChange={(e) => {
                const nextEnv = ENVIRONMENTS.find((env) => env.id === e.target.value)
                setEnvId(e.target.value)
                if (nextEnv && activeRequest?.url) {
                  try {
                    const parsed = new URL(activeRequest.url)
                    updateActiveRequest({ url: `${nextEnv.baseUrl}${parsed.pathname}` })
                  } catch {
                    // ignore invalid url
                  }
                }
              }}
              className={`hidden lg:block px-3 py-2 rounded-xl border text-sm outline-none cursor-pointer ${
                isDark
                  ? 'bg-[#222532] border-white/15 text-gray-200'
                  : 'bg-white border-slate-300 text-slate-700 shadow-xs'
              }`}
            >
              {ENVIRONMENTS.map((env) => (
                <option key={env.id} value={env.id}>
                  {env.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSend}
              disabled={sending}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ff6c37] hover:bg-[#e85b28] disabled:opacity-60 text-white text-sm font-bold shadow-sm transition cursor-pointer shrink-0"
            >
              <span>{sending ? 'Sending...' : 'Send'}</span>
              <Send size={15} />
            </button>
          </div>

          {/* Request Config Card (Params | Headers | Body) */}
          <div
            className={`rounded-xl border overflow-hidden shrink-0 ${
              isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className={`flex items-center justify-between px-3 border-b ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <div className="flex items-center gap-1">
                {[
                  { id: 'params', label: 'Params' },
                  { id: 'headers', label: 'Headers' },
                  { id: 'body', label: 'Body (JSON)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReqTab(tab.id)}
                    className={`px-3 py-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${
                      reqTab === tab.id
                        ? 'border-[#ff6c37] text-[#ff6c37]'
                        : `border-transparent ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-slate-500 hover:text-slate-800'}`
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {(reqTab === 'params' || reqTab === 'headers') && (
                <button
                  type="button"
                  onClick={() => addKeyValueRow(reqTab)}
                  className="text-xs font-semibold text-[#ff6c37] hover:underline cursor-pointer"
                >
                  + Add Row
                </button>
              )}
            </div>

            <div className="p-3 max-h-44 overflow-y-auto">
              {(reqTab === 'params' || reqTab === 'headers') && (
                <div className="space-y-2">
                  <div className={`grid grid-cols-12 gap-2 text-xs font-semibold px-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    <span className="col-span-1">Use</span>
                    <span className="col-span-5">Key</span>
                    <span className="col-span-5">Value</span>
                    <span className="col-span-1" />
                  </div>
                  {(activeRequest?.[reqTab] || []).map((row) => (
                    <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-1 flex justify-center">
                        <input
                          type="checkbox"
                          checked={row.enabled}
                          onChange={(e) =>
                            updateKeyValueRow(reqTab, row.id, { enabled: e.target.checked })
                          }
                          className="w-4 h-4 accent-blue-600 cursor-pointer"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Key"
                        value={row.key}
                        onChange={(e) =>
                          updateKeyValueRow(reqTab, row.id, { key: e.target.value })
                        }
                        className={`col-span-5 px-2.5 py-1.5 rounded-lg border text-sm font-mono outline-none ${
                          isDark
                            ? 'bg-[#171922] border-white/10 text-gray-100'
                            : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={row.value}
                        onChange={(e) =>
                          updateKeyValueRow(reqTab, row.id, { value: e.target.value })
                        }
                        className={`col-span-5 px-2.5 py-1.5 rounded-lg border text-sm font-mono outline-none ${
                          isDark
                            ? 'bg-[#171922] border-white/10 text-gray-100'
                            : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => removeKeyValueRow(reqTab, row.id)}
                        className="col-span-1 flex justify-center text-rose-500 hover:opacity-75 cursor-pointer"
                        aria-label="Remove row"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {reqTab === 'body' && (
                <textarea
                  rows={5}
                  value={activeRequest?.body || ''}
                  onChange={(e) => updateActiveRequest({ body: e.target.value })}
                  placeholder="Enter JSON Request Body payload here..."
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-mono outline-none resize-none ${
                    isDark
                      ? 'bg-[#171922] border-white/10 text-gray-100 placeholder:text-gray-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                  }`}
                />
              )}
            </div>
          </div>

          {/* Response Card */}
          <div
            className={`flex-1 min-h-52 flex flex-col rounded-xl border overflow-hidden ${
              isDark ? 'bg-[#20232e] border-white/10' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b shrink-0 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold">Response</span>
                <div className={`inline-flex rounded-lg border overflow-hidden text-xs font-semibold ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                  {['pretty', 'raw', 'headers'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setResTab(tab)}
                      className={`px-3 py-1 capitalize transition cursor-pointer ${
                        resTab === tab
                          ? 'bg-[#ff6c37] text-white'
                          : isDark
                          ? 'text-gray-300 hover:bg-white/5'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {response && (
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span
                    className={`px-2 py-0.5 rounded-md text-white ${
                      statusOk ? 'bg-emerald-500' : 'bg-rose-500'
                    }`}
                  >
                    {response.status ? `${response.status} ${response.statusText}` : response.statusText}
                  </span>
                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>
                    Time: <strong className={isDark ? 'text-gray-200' : 'text-slate-800'}>{response.timeMs} ms</strong>
                  </span>
                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>
                    Size: <strong className={isDark ? 'text-gray-200' : 'text-slate-800'}>{response.sizeKb} KB</strong>
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-auto p-3.5 font-mono text-sm">
              {!response ? (
                <p className="text-xs opacity-60">Click Send to inspect the response.</p>
              ) : resTab === 'headers' ? (
                <div className="space-y-1.5">
                  {Object.entries(response.headers || {}).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-12 gap-2 text-xs">
                      <span className="col-span-4 font-bold text-[#ff6c37] truncate">{k}</span>
                      <span className="col-span-8 break-all">{String(v)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <pre
                  className={`whitespace-pre-wrap wrap-break-word leading-relaxed ${
                    statusOk
                      ? isDark
                        ? 'text-emerald-300'
                        : 'text-emerald-700'
                      : isDark
                      ? 'text-rose-300'
                      : 'text-rose-600'
                  }`}
                >
                  {response.prettyText}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
