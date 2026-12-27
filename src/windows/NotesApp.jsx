import { useEffect, useMemo, useRef, useState } from 'react'
import dayjs from 'dayjs'
import {
  Folder,
  FolderPlus,
  List,
  ListOrdered,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import useThemeStore from '#store/theme'

const STORAGE_FOLDERS = 'prince_macos_notes_folders'
const STORAGE_NOTES = 'prince_macos_notes_items'

const DEFAULT_FOLDERS = [
  { id: 'notes', name: 'Notes', system: true },
  { id: 'quick', name: 'Quick Notes', system: true },
]

const DEFAULT_NOTES = [
  {
    id: 'note-1',
    folderId: 'notes',
    title: 'New Note',
    html: 'Start writing...',
    updatedAt: dayjs().format('h:mm A'),
  },
]

const stripHtml = (html = '') =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const countWords = (text) => {
  const clean = text.trim()
  return clean ? clean.split(/\s+/).length : 0
}

export default function NotesApp() {
  const [folders, setFolders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FOLDERS)
      return saved ? JSON.parse(saved) : DEFAULT_FOLDERS
    } catch {
      return DEFAULT_FOLDERS
    }
  })

  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTES)
      return saved ? JSON.parse(saved) : DEFAULT_NOTES
    } catch {
      return DEFAULT_NOTES
    }
  })

  const [activeFolderId, setActiveFolderId] = useState('all')
  const [activeNoteId, setActiveNoteId] = useState(() => notes[0]?.id ?? null)
  const [search, setSearch] = useState('')
  const [showFolderInput, setShowFolderInput] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const editorRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FOLDERS, JSON.stringify(folders))
    } catch {
      // ignore storage errors
    }
  }, [folders])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes))
    } catch {
      // ignore storage errors
    }
  }, [notes])

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase()
    return notes.filter((n) => {
      const matchesFolder = activeFolderId === 'all' || n.folderId === activeFolderId
      if (!matchesFolder) return false
      if (!q) return true
      return (
        n.title.toLowerCase().includes(q) ||
        stripHtml(n.html).toLowerCase().includes(q)
      )
    })
  }, [notes, activeFolderId, search])

  const activeNote = notes.find((n) => n.id === activeNoteId) ?? filteredNotes[0] ?? null

  // Sync editor DOM when switching active note
  useEffect(() => {
    if (editorRef.current && activeNote) {
      if (editorRef.current.innerHTML !== activeNote.html) {
        editorRef.current.innerHTML = activeNote.html
      }
    }
  }, [activeNote?.id])

  const handleAddFolder = (e) => {
    e.preventDefault()
    const name = newFolderName.trim()
    if (!name) return
    const id = `folder-${Date.now()}`
    setFolders((prev) => [...prev, { id, name, system: false }])
    setActiveFolderId(id)
    setNewFolderName('')
    setShowFolderInput(false)
  }

  const handleDeleteFolder = (folderId, e) => {
    e.stopPropagation()
    setFolders((prev) => prev.filter((f) => f.id !== folderId))
    setNotes((prev) => prev.filter((n) => n.folderId !== folderId))
    if (activeFolderId === folderId) setActiveFolderId('all')
  }

  const handleCreateNote = () => {
    const targetFolder = activeFolderId === 'all' ? 'notes' : activeFolderId
    const newNote = {
      id: `note-${Date.now()}`,
      folderId: targetFolder,
      title: 'New Note',
      html: 'Start writing...',
      updatedAt: dayjs().format('h:mm A'),
    }
    setNotes((prev) => [newNote, ...prev])
    setActiveNoteId(newNote.id)
  }

  const handleDeleteNote = () => {
    if (!activeNote) return
    const remaining = notes.filter((n) => n.id !== activeNote.id)
    setNotes(remaining)
    setActiveNoteId(remaining[0]?.id ?? null)
  }

  const updateActiveNote = (patch) => {
    if (!activeNote) return
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNote.id
          ? { ...n, ...patch, updatedAt: dayjs().format('h:mm A') }
          : n
      )
    )
  }

  const execFormat = (cmd) => {
    editorRef.current?.focus()
    document.execCommand(cmd, false, null)
    if (editorRef.current) {
      updateActiveNote({ html: editorRef.current.innerHTML })
    }
  }

  const wordCount = activeNote
    ? countWords(`${activeNote.title} ${stripHtml(activeNote.html)}`)
    : 0

  return (
    <div
      className={`flex w-[760px] max-w-[92vw] h-[470px] max-h-[75vh] select-none transition-colors ${
        isDark ? 'bg-[#1c1e26] text-gray-100' : 'bg-[#fcfbf7] text-slate-900'
      }`}
    >
      {/* ── Left Sidebar (Folders + Search + Notes List) ── */}
      <aside
        className={`w-64 border-r flex flex-col shrink-0 ${
          isDark ? 'bg-[#16181e] border-white/10' : 'bg-[#f5f3ec] border-stone-200'
        }`}
      >
        {/* Folders Header */}
        <div className="flex items-center justify-between px-3.5 pt-3 pb-2">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-stone-400'}`}>
            Folders
          </span>
          <button
            type="button"
            onClick={() => setShowFolderInput((v) => !v)}
            className={`p-1 rounded cursor-pointer transition ${
              isDark ? 'hover:bg-white/10 text-amber-400' : 'hover:bg-stone-200/70 text-amber-600'
            }`}
            title="New Folder"
          >
            <FolderPlus size={15} />
          </button>
        </div>

        {/* Inline New Folder Form */}
        {showFolderInput && (
          <form onSubmit={handleAddFolder} className="px-3 pb-2 flex gap-1.5">
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Folder Name"
              autoFocus
              className={`flex-1 min-w-0 px-2.5 py-1 rounded-md border border-amber-400 text-xs outline-none ${
                isDark ? 'bg-[#23252d] text-white placeholder:text-gray-400' : 'bg-white text-stone-900'
              }`}
            />
            <button
              type="submit"
              className="px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
            >
              Add
            </button>
          </form>
        )}

        {/* Folders List */}
        <div className="px-2 space-y-0.5">
          <button
            type="button"
            onClick={() => setActiveFolderId('all')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition ${
              activeFolderId === 'all'
                ? isDark
                  ? 'bg-amber-400/20 font-semibold text-white'
                  : 'bg-amber-400/35 font-semibold text-stone-900'
                : isDark
                ? 'text-gray-300 hover:bg-white/10'
                : 'text-stone-700 hover:bg-stone-200/60'
            }`}
          >
            <span className="flex items-center gap-2">
              <Folder size={14} className="text-amber-500" />
              All Notes
            </span>
            <span className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-stone-500'}`}>{notes.length}</span>
          </button>

          {folders.map((folder) => {
            const count = notes.filter((n) => n.folderId === folder.id).length
            const active = activeFolderId === folder.id
            return (
              <div
                key={folder.id}
                onClick={() => setActiveFolderId(folder.id)}
                className={`group w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition ${
                  active
                    ? isDark
                      ? 'bg-amber-400/20 font-semibold text-white'
                      : 'bg-amber-400/35 font-semibold text-stone-900'
                    : isDark
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-stone-700 hover:bg-stone-200/60'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Folder size={14} className="text-amber-500 shrink-0" />
                  <span className="truncate">{folder.name}</span>
                </span>
                <div className="flex items-center gap-1">
                  {!folder.system && (
                    <button
                      type="button"
                      onClick={(e) => handleDeleteFolder(folder.id, e)}
                      className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-rose-500 cursor-pointer"
                      title="Delete Folder"
                    >
                      <X size={12} />
                    </button>
                  )}
                  <span className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-stone-500'}`}>{count}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Search */}
        <div className={`px-3 py-2.5 border-y mt-2 ${isDark ? 'border-white/10' : 'border-stone-200/80'}`}>
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs ${
              isDark ? 'bg-[#23252d] border-white/10' : 'bg-white border-stone-200'
            }`}
          >
            <Search size={13} className="text-gray-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className={`w-full bg-transparent outline-none ${
                isDark ? 'text-gray-100 placeholder:text-gray-500' : 'text-stone-800 placeholder:text-stone-400'
              }`}
            />
          </div>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredNotes.length === 0 ? (
            <p className="text-center text-xs text-gray-400 py-8">No Notes</p>
          ) : (
            filteredNotes.map((note) => {
              const selected = activeNote?.id === note.id
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setActiveNoteId(note.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition cursor-pointer ${
                    selected
                      ? isDark
                        ? 'bg-amber-400/20'
                        : 'bg-amber-400/30'
                      : isDark
                      ? 'hover:bg-white/5'
                      : 'hover:bg-stone-200/50'
                  }`}
                >
                  <p className={`text-xs font-bold truncate ${isDark ? 'text-gray-100' : 'text-stone-900'}`}>
                    {note.title || 'New Note'}
                  </p>
                  <p className={`text-[11px] truncate mt-0.5 ${isDark ? 'text-gray-400' : 'text-stone-500'}`}>
                    <span className="text-amber-500 font-medium mr-1.5">{note.updatedAt}</span>
                    {stripHtml(note.html) || 'No additional text'}
                  </p>
                </button>
              )
            })
          )}
        </div>
      </aside>

      {/* ── Right Editor Pane ── */}
      <section className={`flex-1 flex flex-col min-w-0 ${isDark ? 'bg-[#1c1e26]' : 'bg-[#fcfbf7]'}`}>
        {/* Formatting Toolbar */}
        <div
          className={`flex items-center justify-between px-4 py-2 border-b ${
            isDark ? 'border-white/10 text-gray-300' : 'border-stone-200/80 text-stone-600'
          }`}
        >
          <div className="flex items-center gap-1">
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); execFormat('bold') }}
              className={`px-2 py-1 rounded text-xs font-bold cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-stone-200/70'}`}
              title="Bold"
            >
              B
            </button>
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); execFormat('italic') }}
              className={`px-2 py-1 rounded text-xs italic font-serif cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-stone-200/70'}`}
              title="Italic"
            >
              I
            </button>
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); execFormat('underline') }}
              className={`px-2 py-1 rounded text-xs underline cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-stone-200/70'}`}
              title="Underline"
            >
              U
            </button>
            <div className={`w-px h-4 mx-1 ${isDark ? 'bg-white/15' : 'bg-stone-300'}`} />
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); execFormat('insertUnorderedList') }}
              className={`p-1.5 rounded cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-stone-200/70'}`}
              title="Bulleted List"
            >
              <List size={14} />
            </button>
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); execFormat('insertOrderedList') }}
              className={`p-1.5 rounded cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-stone-200/70'}`}
              title="Numbered List"
            >
              <ListOrdered size={14} />
            </button>
            <span className="ml-2 text-[11px] text-gray-400">{wordCount} words</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCreateNote}
              className={`p-1.5 rounded text-amber-500 cursor-pointer ${isDark ? 'hover:bg-white/10' : 'hover:bg-stone-200/70'}`}
              title="New Note"
            >
              <Plus size={16} />
            </button>
            <button
              type="button"
              onClick={handleDeleteNote}
              disabled={!activeNote}
              className={`p-1.5 rounded hover:text-rose-500 disabled:opacity-30 cursor-pointer ${
                isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-stone-200/70 text-stone-500'
              }`}
              title="Delete Note"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        {/* Note Content */}
        {activeNote ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-2 select-text">
            <input
              type="text"
              value={activeNote.title}
              onChange={(e) => updateActiveNote({ title: e.target.value })}
              placeholder="Note Title"
              className={`w-full bg-transparent text-xl font-bold outline-none ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            />
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={(e) => updateActiveNote({ html: e.currentTarget.innerHTML })}
              className={`w-full min-h-65 text-sm leading-relaxed outline-none [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 ${
                isDark ? 'text-gray-300' : 'text-stone-700'
              }`}
            />
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 text-xs gap-2">
            <p>No note selected</p>
            <button
              type="button"
              onClick={handleCreateNote}
              className="px-3 py-1.5 rounded-lg bg-amber-500 text-white font-semibold cursor-pointer"
            >
              Create Note
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
