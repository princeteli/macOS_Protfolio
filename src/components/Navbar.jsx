import { lazy, Suspense, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { navIcons, navLinks } from '#constants'
import useWindowStore from '#store/window'
import useLocationStore from '#store/location'
import InstallAppButton from '#components/InstallAppButton'

const NavbarMenus = lazy(() => import('#components/NavbarMenus'))

const ICON_MENU_MAP = {
  1: 'wifi',
  3: 'profile',
  4: 'control-center',
}

const Navbar = () => {
  const { openWindow } = useWindowStore()
  const { setActiveLocation } = useLocationStore()
  const [activeMenu, setActiveMenu] = useState(null)
  const [anchorRect, setAnchorRect] = useState(null)
  const [now, setNow] = useState(() => dayjs())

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
      <nav>
        <div>
          <button
            type="button"
            onClick={(e) => toggleMenu('apple', e)}
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
          >
            <img src="/images/logo.svg" alt="Apple Menu" />
            <p className="font-bold">Prince PortFolio</p>
          </button>

          <ul>
            {navLinks.map(({ id, name, type }) => (
              <li
                key={id}
                onClick={(e) => toggleMenu(type, e)}
                className={`cursor-pointer px-2 py-0.5 rounded-md transition ${
                  activeMenu === type ? 'bg-black/15 text-black' : 'hover:text-white'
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
