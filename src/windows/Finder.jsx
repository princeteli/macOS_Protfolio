import { WindowControls } from '#components'
import { locations } from '#constants'
import WindowWrapper from '#hoc/WindowWrapper'
import useWindowStore from '#store/window'
import useLocationStore from '#store/location'
import clsx from 'clsx'
import { Search } from 'lucide-react'
import React, { useState } from 'react'

const Finder = () => {


  const { openWindow } = useWindowStore()

  const { activeLocation, setActiveLocation } = useLocationStore()
  const [confirmLink, setConfirmLink] = useState(null)


  const renderList = (name, items, keyPrefix) => (
    <div>
      <h3>{name}</h3>

      <ul>
        {items.map((item) => (
          <li
            key={`${keyPrefix}-${item.id}`}
            onClick={() => setActiveLocation(item)}
            className={clsx(
              "cursor-pointer",
              item.id === activeLocation?.id ? "active" : "not-active"
            )}
          >
            <img
              src={item.icon}
              className="w-4"
              alt={item.name}
            />

            <p className="text-sm font-medium truncate">
              {item.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )

  const openItem = (item) => {
    if (item.fileType === 'pdf') return openWindow('resume')
    if (item.kind === 'folder') return setActiveLocation(item)
    if (item.fileType === 'github' && item.href) {
      setConfirmLink(item)
      return
    }
    if (item.fileType === 'url' && item.href) {
      openWindow('safari', {
        id: `project-${item.href}`,
        title: item.name,
        url: item.href,
        ts: Date.now(),
      })
      return
    }
    if (item.fileType === 'fig' && item.href) return window.open(item.href, "_blank", "noopener,noreferrer")

    openWindow(`${item.fileType}${item.kind}`, item)
  }

  return (
    <div className='relative flex flex-col h-full w-full select-none'>
      <div id='window-header' data-drag-handle className='shrink-0'>
        <WindowControls target="finder" />
        <Search className='icon' />
      </div>

      <div className='flex flex-1 min-h-0 overflow-hidden'>
        <div className="sidebar">
          {renderList("Favorites", Object.values(locations), "favorite")}
          {renderList("My Projects", locations.work.children, "project")}
        </div>

        <ul className='content'>
          {activeLocation?.children?.map((item) => (
            <li
              key={item.id}
              className="cursor-pointer group"
              onClick={() => openItem(item)}
              title={item.name}
            >
              <img
                src={item.icon}
                alt={item.name}
              />
              <p className='text-xs font-medium text-center truncate w-full'>
                {item.name}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {confirmLink && (
        <div
          className='absolute inset-0 z-30 flex items-center justify-center bg-black/25 backdrop-blur-md p-4'
          onClick={() => setConfirmLink(null)}
        >
          <div
            className='w-full max-w-90 rounded-2xl bg-white/95 dark:bg-zinc-900/95 shadow-2xl border border-black/10 dark:border-white/15 p-6 text-center'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='mx-auto mb-3.5 w-11 h-11 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-black/5 dark:border-white/10 flex items-center justify-center'>
              <img
                src='/images/github-icon.svg'
                alt='GitHub'
                className='w-6 h-6 dark:invert'
              />
            </div>

            <h3 className='text-sm font-semibold text-zinc-900 dark:text-zinc-100'>
              Open in New Tab
            </h3>
            <p className='mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed'>
              Do you want to open the GitHub repository for{' '}
              <span className='font-semibold text-zinc-800 dark:text-zinc-200'>
                {confirmLink.name}
              </span>{' '}
              in a new tab?
            </p>

            <div className='mt-5 grid grid-cols-2 gap-2.5'>
              <button
                type='button'
                onClick={() => setConfirmLink(null)}
                className='rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-medium py-2.5 transition-colors cursor-pointer'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={() => {
                  window.open(confirmLink.href, '_blank', 'noopener,noreferrer')
                  setConfirmLink(null)
                }}
                className='rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-medium py-2.5 transition-colors cursor-pointer'
              >
                Open Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const FinderWindow = WindowWrapper(Finder, "finder")

export default FinderWindow
