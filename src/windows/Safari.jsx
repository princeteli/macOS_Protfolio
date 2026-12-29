import { useEffect, useState } from 'react'
import { WindowControls } from '#components'
import { blogPosts, locations, techStack, youtubeVideos } from '#constants'
import WindowWrapper from '#hoc/WindowWrapper'
import useWindowStore from '#store/window'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Home,
  LayoutGrid,
  Newspaper,
  PanelLeft,
  Play,
  Plus,
  RotateCw,
  Search,
  Share,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'

const START_TAB = { id: 'start', title: 'Start Page', type: 'start', url: 'safari://start' }

const Safari = ({ compact = false }) => {
  const [tabs, setTabs] = useState([START_TAB])
  const [activeTabId, setActiveTabId] = useState('start')
  const [addressInput, setAddressInput] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [ytCategory, setYtCategory] = useState('All')
  const [ytQuery, setYtQuery] = useState('')

  const safariData = useWindowStore((s) => s.windows.safari?.data)
  const projects = locations.work?.children ?? []
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? START_TAB

  const openTab = (tab) => {
    setTabs((prev) => {
      const existing = prev.find((t) => t.id === tab.id)
      if (existing) return prev
      return [...prev, tab]
    })
    setActiveTabId(tab.id)
    setAddressInput(tab.url || '')
  }

  useEffect(() => {
    if (!safariData?.url) return
    const tabId = safariData.id || `url-${safariData.url}`
    const title =
      safariData.title || safariData.url.replace(/^https?:\/\//, '').split('/')[0]
    openTab({ id: tabId, title, type: 'iframe', url: safariData.url })
  }, [safariData?.ts, safariData?.url])

  const closeTab = (id, e) => {
    e.stopPropagation()
    setTabs((prev) => {
      const filtered = prev.filter((t) => t.id !== id)
      const nextTabs = filtered.length > 0 ? filtered : [START_TAB]
      if (activeTabId === id) {
        const last = nextTabs[nextTabs.length - 1]
        setActiveTabId(last.id)
        setAddressInput(last.url || '')
      }
      return nextTabs
    })
  }

  const handleNewTab = () => {
    const id = `start-${Date.now()}`
    openTab({ id, title: 'Start Page', type: 'start', url: 'safari://start' })
  }

  const handleNavigate = (rawQuery) => {
    const q = rawQuery.trim()
    if (!q) return
    const isUrl = /^https?:\/\//i.test(q) || (q.includes('.') && !q.includes(' '))
    const url = isUrl
      ? /^https?:\/\//i.test(q)
        ? q
        : `https://${q}`
      : `https://www.google.com/search?igu=1&q=${encodeURIComponent(q)}`
    const title = isUrl ? url.replace(/^https?:\/\//, '').split('/')[0] : `Google: ${q}`
    openTab({ id: `web-${Date.now()}`, title, type: 'iframe', url })
  }

  const FAVORITES = [
    {
      id: 'fav-portfolio',
      title: 'Portfolio',
      badge: 'PT',
      bg: 'bg-slate-900 text-white',
      onClick: () =>
        openTab({
          id: 'web-portfolio',
          title: 'Prince Portfolio',
          type: 'iframe',
          url: 'https://mac-os-protfolio-jade.vercel.app/',
        }),
    },
    {
      id: 'fav-youtube',
      title: 'YouTube',
      badge: '▶',
      bg: 'bg-red-600 text-white',
      onClick: () =>
        openTab({
          id: 'youtube-section',
          title: 'YouTube',
          type: 'youtube',
          url: 'https://www.youtube.com',
        }),
    },
    {
      id: 'fav-medium',
      title: 'Medium Blogs',
      badge: 'M',
      bg: 'bg-emerald-600 text-white',
      onClick: () =>
        openTab({
          id: 'medium-blogs',
          title: 'Medium Blogs',
          type: 'blogs',
          url: 'https://medium.com/@princeteli',
        }),
    },
    {
      id: 'fav-wikipedia',
      title: 'Wikipedia',
      badge: 'W',
      bg: 'bg-stone-100 text-stone-900 border border-stone-300',
      onClick: () =>
        openTab({
          id: 'wikipedia-prince',
          title: 'Wikipedia',
          type: 'wikipedia',
          url: 'https://en.wikipedia.org/wiki/Prince_Teli',
        }),
    },
    ...projects.slice(0, 2).map((proj, idx) => {
      const href = proj.children?.find((c) => c.fileType === 'url')?.href
      const colors = [
        'bg-rose-600 text-white',
        'bg-indigo-600 text-white',
        'bg-amber-500 text-slate-900',
      ]
      return {
        id: `fav-proj-${proj.id}`,
        title: proj.name.split(' ')[0],
        badge: proj.name.slice(0, 2).toUpperCase(),
        bg: colors[idx % colors.length],
        onClick: () =>
          href &&
          openTab({
            id: `proj-${proj.id}`,
            title: proj.name,
            type: 'iframe',
            url: href,
          }),
      }
    }),
  ]

  return (
    <div className="flex flex-col h-full">
      {/* ── Safari Toolbar ── */}
      <div id="window-header" data-drag-handle={!compact || undefined} className="gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-2 sm:gap-3">
          {!compact && <WindowControls target="safari" />}
          <button type="button" className="icon cursor-pointer opacity-75 hover:opacity-100" title="Toggle Sidebar">
            <PanelLeft size={16} />
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setActiveTabId(tabs[0]?.id || 'start')
                setAddressInput('')
              }}
              className="icon cursor-pointer"
              title="Back to Start Page"
            >
              <ChevronLeft size={16} />
            </button>
            <button type="button" className="icon opacity-40" disabled>
              <ChevronRight size={16} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTabId('start')
              setAddressInput('')
            }}
            className="icon cursor-pointer opacity-80 hover:opacity-100"
            title="Start Page"
          >
            <Home size={15} />
          </button>
        </div>

        {/* Center Address / Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleNavigate(addressInput)
          }}
          className="search flex-1 max-w-lg mx-auto py-1.5! px-3! gap-2!"
        >
          <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
          <Search size={13} className="opacity-55 shrink-0" />
          <input
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            placeholder="Search or enter website name"
            className="flex-1 text-xs text-center focus:text-left"
          />
          <button
            type="button"
            onClick={handleNewTab}
            className="opacity-60 hover:opacity-100 cursor-pointer shrink-0"
            title="Bookmark"
          >
            <Star size={13} />
          </button>
          <button
            type="button"
            onClick={() => activeTab.url && activeTab.type === 'iframe' && handleNavigate(activeTab.url)}
            className="opacity-60 hover:opacity-100 cursor-pointer shrink-0"
            title="Reload"
          >
            <RotateCw size={13} />
          </button>
        </form>

        {/* Right Toolbar Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (activeTab.url && activeTab.type === 'iframe') {
                navigator.clipboard?.writeText(activeTab.url)
              }
            }}
            className="icon cursor-pointer opacity-80 hover:opacity-100"
            title="Share / Copy URL"
          >
            <Share size={15} />
          </button>
          <a
            href="/files/My_Resume.pdf"
            download
            className="icon cursor-pointer opacity-80 hover:opacity-100"
            title="Downloads"
          >
            <Download size={15} />
          </a>
          <button
            type="button"
            onClick={handleNewTab}
            className="icon cursor-pointer opacity-80 hover:opacity-100"
            title="New Tab"
          >
            <Plus size={16} />
          </button>
          <button
            type="button"
            onClick={() => setActiveTabId('start')}
            className="icon cursor-pointer opacity-80 hover:opacity-100"
            title="Show All Tabs"
          >
            <LayoutGrid size={15} />
          </button>
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div className="flex items-end gap-1 px-3 pt-1.5 border-b border-white/10 bg-black/10 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id
          return (
            <div
              key={tab.id}
              onClick={() => {
                setActiveTabId(tab.id)
                setAddressInput(tab.url || '')
              }}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs cursor-pointer max-w-44 transition border-t border-x ${
                isActive
                  ? 'bg-white/15 border-white/15 font-semibold'
                  : 'border-transparent opacity-65 hover:opacity-100 hover:bg-white/5'
              }`}
            >
              <Globe size={12} className="shrink-0 opacity-75" />
              <span className="truncate">{tab.title}</span>
              {tabs.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => closeTab(tab.id, e)}
                  className="opacity-60 hover:opacity-100 cursor-pointer"
                  aria-label="Close tab"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          )
        })}
        <button
          type="button"
          onClick={handleNewTab}
          className="p-1.5 mb-0.5 rounded-md opacity-60 hover:opacity-100 hover:bg-white/10 cursor-pointer transition"
          title="New Tab"
        >
          <Plus size={13} />
        </button>
      </div>

      {/* ── Tab Content Area ── */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {/* 1. START PAGE */}
        {activeTab.type === 'start' && (
          <div className="p-8 max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold tracking-tight">Safari</h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleNavigate(searchInput)
                }}
                className="search max-w-md mx-auto"
              >
                <Search size={15} className="opacity-60 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search with Google"
                  className="flex-1 text-sm"
                />
              </form>
            </div>

            {/* Favorites */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Favorites</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                {FAVORITES.map((fav) => (
                  <button
                    key={fav.id}
                    type="button"
                    onClick={fav.onClick}
                    className="flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <div
                      className={`w-13 h-13 rounded-2xl shadow-md flex items-center justify-center font-bold text-base group-hover:scale-105 transition ${fav.bg}`}
                    >
                      {fav.badge}
                    </div>
                    <span className="text-[11px] font-medium opacity-85 truncate max-w-full">
                      {fav.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Privacy Report */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs font-bold">Privacy Report</p>
                <p className="text-[11px] opacity-70">
                  Safari has prevented trackers from profiling you across your portfolio visit.
                </p>
              </div>
            </div>

            {/* Medium Blog Posts Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider opacity-60 flex items-center gap-1.5">
                  <Newspaper size={14} /> Blog Posts
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    openTab({
                      id: 'medium-blogs',
                      title: 'Medium Blogs',
                      type: 'blogs',
                      url: 'https://medium.com/@princeteli',
                    })
                  }
                  className="text-xs text-blue-400 hover:underline cursor-pointer"
                >
                  Open Medium Blogs
                </button>
              </div>

              {blogPosts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 p-4 text-xs opacity-65">
                  No blog posts yet — add posts to <code className="font-mono">blogPosts</code> in{' '}
                  <code className="font-mono">src/constants/index.js</code> to display them here.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {blogPosts.map(({ id, date, title, image, link }) => (
                    <a
                      key={id}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 p-3 flex gap-3 transition"
                    >
                      {image && (
                        <img
                          src={image}
                          alt={title}
                          loading="lazy"
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                      )}
                      <div className="min-w-0 space-y-1">
                        <p className="text-[10px] opacity-60">{date}</p>
                        <p className="text-xs font-semibold line-clamp-2">{title}</p>
                        <span className="text-[11px] text-blue-400 inline-flex items-center gap-1">
                          Read on Medium <ExternalLink size={11} />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Featured Projects */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider opacity-60 flex items-center gap-1.5">
                <FolderGit2 size={14} /> Featured Projects
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projects.map((proj) => {
                  const href = proj.children?.find((c) => c.fileType === 'url')?.href
                  const desc = proj.children?.find((c) => c.fileType === 'txt')?.description?.[1] || ''
                  const previewImg =
                    proj.image ||
                    proj.children?.find((c) => c.fileType === 'img')?.imageUrl ||
                    (href ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(href)}?w=600` : null)
                  return (
                    <div
                      key={proj.id}
                      className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden flex flex-col justify-between"
                    >
                      {previewImg && (
                        <div className="h-32 w-full bg-linear-to-br from-slate-800 via-indigo-950 to-slate-900 overflow-hidden">
                          <img
                            src={previewImg}
                            alt={proj.name}
                            loading="lazy"
                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      )}
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold">{proj.name}</h4>
                          <p className="text-xs opacity-70 line-clamp-2 mt-1">{desc}</p>
                        </div>
                        {href && (
                          <div className="flex items-center gap-3 text-xs">
                            <button
                              type="button"
                              onClick={() =>
                                openTab({
                                  id: `proj-${proj.id}`,
                                  title: proj.name,
                                  type: 'iframe',
                                  url: href,
                                })
                              }
                              className="text-blue-400 hover:underline font-medium cursor-pointer"
                            >
                              Open in Safari
                            </button>
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="opacity-75 hover:opacity-100 inline-flex items-center gap-1"
                            >
                              New Tab <ExternalLink size={11} />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* 2. MEDIUM BLOGS TAB */}
        {activeTab.type === 'blogs' && (
          <div className="p-8 max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-2xl font-bold">Medium Blogs</h2>
                <p className="text-xs opacity-65 mt-0.5">Articles &amp; engineering notes by Prince Teli</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                {blogPosts.length} Posts
              </span>
            </div>

            {blogPosts.length === 0 ? (
              <p className="text-sm opacity-70">
                Add your Medium articles to <code className="font-mono">blogPosts</code> in{' '}
                <code className="font-mono">src/constants/index.js</code> and they will appear here.
              </p>
            ) : (
              <div className="space-y-4">
                {blogPosts.map(({ id, date, title, image, link }) => (
                  <a
                    key={id}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 p-4 flex gap-4 transition"
                  >
                    {image && (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="w-24 h-20 rounded-xl object-cover shrink-0"
                      />
                    )}
                    <div className="space-y-1.5">
                      <p className="text-xs opacity-60">{date}</p>
                      <h3 className="text-base font-bold">{title}</h3>
                      <span className="text-xs text-blue-400 inline-flex items-center gap-1">
                        Read Article <ExternalLink size={12} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. WIKIPEDIA TAB (Prince's Bio + Blog Posts) */}
        {activeTab.type === 'wikipedia' && (
          <div className="p-8 max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-3 border-b border-white/15 pb-3">
              <BookOpen size={22} className="opacity-80" />
              <div>
                <h2 className="text-2xl font-serif font-bold">Prince Teli — Developer Encyclopedia</h2>
                <p className="text-[11px] opacity-60">From Wikipedia, the free portfolio encyclopedia</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4 text-sm leading-relaxed">
                <p>
                  <strong>Prince Teli</strong> is a Full-Stack Web Developer specializing in{' '}
                  <strong>React.js</strong>, <strong>Next.js</strong>, <strong>TypeScript</strong>,{' '}
                  <strong>Node.js</strong>, and <strong>GSAP</strong> motion design.
                </p>

                <h3 className="text-lg font-serif font-bold border-b border-white/10 pb-1 pt-2">
                  Published Blog Posts
                </h3>
                {blogPosts.length === 0 ? (
                  <p className="text-xs opacity-70">
                    No blog posts published yet. Entries added to <code className="font-mono">blogPosts</code> in{' '}
                    <code className="font-mono">src/constants/index.js</code> will automatically appear in this Wikipedia article.
                  </p>
                ) : (
                  <ul className="space-y-2.5 list-disc pl-5">
                    {blogPosts.map(({ id, date, title, link }) => (
                      <li key={id}>
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:underline font-medium"
                        >
                          {title}
                        </a>{' '}
                        <span className="text-xs opacity-60">({date})</span>
                      </li>
                    ))}
                  </ul>
                )}

                <h3 className="text-lg font-serif font-bold border-b border-white/10 pb-1 pt-2">
                  Core Projects
                </h3>
                <ul className="space-y-1.5 list-disc pl-5 text-xs">
                  {projects.map((p) => {
                    const url = p.children?.find((c) => c.fileType === 'url')?.href
                    return (
                      <li key={p.id}>
                        <strong>{p.name}</strong>
                        {url && (
                          <>
                            {' — '}
                            <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                              {url}
                            </a>
                          </>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>

              {/* Wikipedia Infobox */}
              <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-3 h-fit text-xs">
                <p className="font-bold text-center text-sm">Prince Teli</p>
                <img
                  src="/images/myImg.png"
                  alt="Prince Teli"
                  className="w-24 h-24 rounded-lg object-cover mx-auto"
                />
                <div className="space-y-1.5 pt-1">
                  <div><strong>Role:</strong> Full-Stack Developer</div>
                  <div>
                    <strong>Stack:</strong>{' '}
                    {techStack.flatMap((c) => c.items).slice(0, 6).join(', ')}
                  </div>
                  <div><strong>Email:</strong> princeteli240@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. YOUTUBE TAB */}
        {activeTab.type === 'youtube' && (
          <div className="p-6 max-w-4xl mx-auto space-y-5">
            {/* YouTube Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-6 rounded-md bg-red-600 text-white flex items-center justify-center">
                  <Play size={13} fill="currentColor" />
                </span>
                <span className="text-base font-bold tracking-tight">YouTube</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 w-64">
                <Search size={13} className="opacity-60" />
                <input
                  type="text"
                  value={ytQuery}
                  onChange={(e) => setYtQuery(e.target.value)}
                  placeholder="Search videos..."
                  className="bg-transparent text-xs outline-none flex-1"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {['All', 'React & Next.js', 'GSAP Motion', 'Backend & APIs'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setYtCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition ${
                    ytCategory === cat
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 hover:bg-white/15 opacity-85'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {youtubeVideos
                .filter(
                  (v) =>
                    (ytCategory === 'All' || v.category === ytCategory) &&
                    v.title.toLowerCase().includes(ytQuery.trim().toLowerCase())
                )
                .map((vid) => (
                  <a
                    key={vid.id}
                    href={vid.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 overflow-hidden group transition flex flex-col"
                  >
                    <div className="relative h-36 bg-linear-to-br from-slate-800 via-indigo-950 to-slate-900 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                        <Play size={20} fill="currentColor" className="ml-0.5" />
                      </div>
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-[10px] font-mono">
                        {vid.duration}
                      </span>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <h4 className="text-xs font-bold line-clamp-2">{vid.title}</h4>
                      <p className="text-[11px] opacity-65">{vid.channel}</p>
                      <p className="text-[10px] opacity-55">{vid.views}</p>
                    </div>
                  </a>
                ))}
            </div>
          </div>
        )}

        {/* 5. EMBEDDED IFRAME TAB */}
        {activeTab.type === 'iframe' && (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-4 py-1.5 text-[11px] border-b border-white/10 bg-black/15">
              <span className="truncate opacity-75">{activeTab.url}</span>
              <a
                href={activeTab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline inline-flex items-center gap-1 shrink-0 ml-3"
              >
                Open in New Tab <ExternalLink size={11} />
              </a>
            </div>
            <iframe
              src={activeTab.url}
              title={activeTab.title}
              className="w-full flex-1 bg-white border-0"
            />
          </div>
        )}
      </div>
    </div>
  )
}

const SafariWindow = WindowWrapper(Safari, 'safari')

export { Safari as SafariContent }
export default SafariWindow
