import { lazy, Suspense, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { navIcons, navLinks } from '#constants'
import useWindowStore from '#store/window'
import useLocationStore from '#store/location'
import InstallAppButton from '#components/InstallAppButton'
import DynamicIsland from '#components/DynamicIsland'

const NavbarMenus = lazy(() => import('#components/NavbarMenus'))

const ICON_MENU_MAP = {
  1: 'wifi',
  3: 'profile',
  4: 'control-center',
}

const APP_DISPLAY_NAMES = {
  finder: 'Finder',
  contact: 'Contacts',
  resume: 'Resume',
  about: 'About Me',
  safari: 'Safari',
  photos: 'Photos',
  terminal: 'Terminal',
  txtfile: 'TextEdit',
  imgfile: 'Preview',
  trash: 'Trash',
  settings: 'Settings',
  calculator: 'Calculator',
  notes: 'Notes',
  phone: 'FaceCall',
  messages: 'Messages',
  tv: 'Apple TV',
  appstore: 'App Store',
  calendar: 'Calendar',
  weather: 'Weather',
  vscode: 'VS Code',
  postman: 'Postman',
  maps: 'Maps',
  dictionary: 'Font Book',
  telegram: 'Telegram',
  music: 'Music',
}

const Navbar = () => {
  const { windows, openWindow } = useWindowStore()
  const { setActiveLocation } = useLocationStore()
  const [activeMenu, setActiveMenu] = useState(null)
  const [anchorRect, setAnchorRect] = useState(null)
  const [now, setNow] = useState(() => dayjs())

  const activeWindowEntry = Object.entries(windows)
    .filter(([, win]) => win?.isOpen && !win?.minimized)
    .sort((a, b) => (b[1].zIndex ?? 0) - (a[1].zIndex ?? 0))[0]

  const activeAppTitle = activeWindowEntry
    ? APP_DISPLAY_NAMES[activeWindowEntry[0]] ||
      activeWindowEntry[1]?.data?.name ||
      'Prince PortFolio'
    : 'Prince PortFolio'

  useEffect(() => {
    const id = setInterval(() => setNow(dayjs()), 15000)
    return () => clearInterval(id)
  }, [])

  const toggleMenu = (menuKey, e) => {
    if (activeMenu === menuKey) {
      setActiveMenu(null)
      setAnchorRect(null)
      return
    }
    setAnchorRect(e.currentTarget.getBoundingClientRect())
    setActiveMenu(menuKey)
  }

  const handleIconClick = (id, e) => {
    if (id === 2) {
      setActiveMenu(null)
      openWindow('finder')
      return
    }
    const menuKey = ICON_MENU_MAP[id]
    if (menuKey) toggleMenu(menuKey, e)
  }

  return (
    <>
      <nav className="relative z-[1200]">
        <div>
          <button
            type="button"
            onClick={(e) => toggleMenu('apple', e)}
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
          >
            <img src="/images/logo.svg" alt="Apple Menu" />
            <p className="font-bold">{activeAppTitle}</p>
          </button>

          <ul>
            {navLinks.map(({ id, name, type }) => (
              <li
                key={id}
                onClick={(e) => toggleMenu(type, e)}
                className={`cursor-pointer text-sm font-bold px-2 py-0.5 rounded-md transition ${
                  activeMenu === type ? 'bg-black/15 text-black' : 'hover:text-white/50'
                }`}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <InstallAppButton variant="navbar" />

          <ul>
            {navIcons.map(({ id, img }) => (
              <li
                key={id}
                onClick={(e) => handleIconClick(id, e)}
                className={`cursor-pointer p-1 rounded-md transition ${
                  activeMenu === ICON_MENU_MAP[id] ? 'bg-black/15' : ''
                }`}
              >
                <img src={img} className="icon-hover" alt={`icon-${id}`} />
              </li>
            ))}
          </ul>

          <time dateTime={now.toISOString()}>
            {now.format('ddd MMM D h:mm A')}
          </time>
        </div>
      </nav>

      <DynamicIsland />

      {activeMenu && (
        <Suspense fallback={null}>
          <NavbarMenus
            activeMenu={activeMenu}
            anchorRect={anchorRect}
            onClose={() => setActiveMenu(null)}
            openWindow={openWindow}
            setActiveLocation={setActiveLocation}
          />
        </Suspense>
      )}
    </>
  )
}

export default Navbar
