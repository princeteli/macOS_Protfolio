import { useEffect, useRef, useState } from 'react'
import { WindowControls } from '#components'
import { locations, socials, techStack } from '#constants'
import WindowWrapper from '#hoc/WindowWrapper'

const PROMPT_PREFIX = 'prince@princes-macbook-air ~ %'

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'love', 'clear']

const Terminal = () => {
  const [history, setHistory] = useState([
    {
      type: 'system',
      lines: [
        'Last login: on ttys000',
        "Type 'help' to see available commands (or click a command pill below).",
      ],
    },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)

  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase()
    if (!cmd) return

    setCmdHistory((prev) => [rawCmd.trim(), ...prev])
    setHistoryIdx(-1)

    if (cmd === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    let output = null

    if (cmd === 'help') {
      output = {
        type: 'help',
        lines: [
          'Available commands:',
          '  about      - Who is Prince Teli?',
          '  skills     - View full tech stack',
          '  projects   - List live deployed projects',
          '  contact    - Email & social profiles',
          '  love       - Sending positive vibes',
          '  clear      - Clear terminal screen',
        ],
      }
    } else if (cmd === 'about') {
      output = {
        type: 'about',
        lines: [
          'Prince Teli — Full-Stack Web Developer',
          'Specializing in React.js, Next.js, TypeScript, Tailwind CSS, GSAP, Node.js, Express, NestJS, MongoDB & PostgreSQL.',
          'Focused on sleek UI, smooth animations, and high-performance web experiences.',
        ],
      }
    } else if (cmd === 'skills' || cmd === 'techstack') {
      output = { type: 'skills', categories: techStack }
    } else if (cmd === 'projects') {
      const projects = locations.work?.children ?? []
      output = {
        type: 'projects',
        items: projects.map((p) => ({
          name: p.name,
          url: p.children?.find((c) => c.fileType === 'url')?.href ?? null,
        })),
      }
    } else if (cmd === 'contact') {
      output = {
        type: 'contact',
        email: 'princeteli240@gmail.com',
        socials,
      }
    } else if (cmd === 'love') {
      output = {
        type: 'love',
        heart: [
          '   ******       ******   ',
          ' **********   ********** ',
          '************* ***********',
          '*************************',
          ' *********************** ',
          '  *********************  ',
          '    *****************    ',
          '      *************      ',
          '        *********        ',
          '          *****          ',
          '            *            ',
        ],
      }
    } else {
      output = {
        type: 'error',
        lines: [`zsh: command not found: ${rawCmd.trim()}. Type 'help' to see available commands.`],
      }
    }

    setHistory((prev) => [
      ...prev,
      { type: 'command', command: rawCmd.trim() },
      output,
    ])
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      runCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(nextIdx)
      setInput(cmdHistory[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        const nextIdx = historyIdx - 1
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx])
      }
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div id="window-header" data-drag-handle>
        <WindowControls target="terminal" />
        <h2>prince@princes-macbook-air — zsh</h2>
      </div>

      {/* Quick Command Bar */}
      <div className="flex flex-wrap gap-1.5 px-4 py-2 bg-[#1a1c23] border-b border-white/10">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2 py-0.5 rounded bg-white/10 hover:bg-emerald-500/25 hover:text-emerald-300 text-[11px] font-roboto text-gray-300 cursor-pointer transition"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Body */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="p-4 font-roboto text-xs bg-[#14161b] text-gray-200 overflow-y-auto space-y-2.5 cursor-text"
        style={{ height: '340px' }}
      >
        {history.map((entry, idx) => {
          if (entry.type === 'command') {
            return (
              <div key={idx} className="flex items-center gap-2 text-gray-100">
                <span className="text-emerald-400 font-semibold">{PROMPT_PREFIX}</span>
                <span>{entry.command}</span>
              </div>
            )
          }

          if (entry.type === 'skills') {
            return (
              <div key={idx} className="pl-2 border-l-2 border-emerald-500/40 space-y-1.5 py-1">
                {entry.categories.map(({ category, items }) => (
                  <div key={category}>
                    <span className="text-emerald-400 font-semibold">{category}: </span>
                    <span className="text-gray-300">{items.join(', ')}</span>
                  </div>
                ))}
              </div>
            )
          }

          if (entry.type === 'projects') {
            return (
              <div key={idx} className="pl-2 space-y-1 py-1">
                {entry.items.map((proj) => (
                  <div key={proj.name} className="flex items-center gap-2">
                    <span className="text-sky-400">▸ {proj.name}</span>
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 underline hover:text-emerald-300"
                      >
                        [Live]
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )
          }

          if (entry.type === 'contact') {
            return (
              <div key={idx} className="pl-2 space-y-1 py-1">
                <div>
                  <span className="text-gray-400">Email: </span>
                  <a
                    href={`mailto:${entry.email}`}
                    className="text-sky-400 underline hover:text-sky-300"
                  >
                    {entry.email}
                  </a>
                </div>
                <div className="flex flex-wrap gap-3">
                  {entry.socials.map((s) => (
                    <a
                      key={s.id}
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 underline hover:text-emerald-300"
                    >
                      {s.text}
                    </a>
                  ))}
                </div>
              </div>
            )
          }

          if (entry.type === 'love') {
            return (
              <div key={idx} className="py-1 space-y-1">
                <pre className="text-rose-400 leading-tight text-[10px]">
                  {entry.heart.join('\n')}
                </pre>
                <p className="text-pink-300">
                  Sending Love &amp; Positive Vibes! Thanks for visiting Prince&apos;s Portfolio.
                </p>
              </div>
            )
          }

          return (
            <div
              key={idx}
              className={`space-y-0.5 whitespace-pre-wrap ${
                entry.type === 'error' ? 'text-rose-400' : 'text-gray-300'
              }`}
            >
              {entry.lines?.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )
        })}

        {/* Active Prompt Input */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400 font-semibold shrink-0">{PROMPT_PREFIX}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command..."
            className="flex-1 bg-transparent text-gray-100 outline-none border-none placeholder:text-gray-600"
            autoFocus
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  )
}

const TerminalWindow = WindowWrapper(Terminal, 'terminal')

export default TerminalWindow
