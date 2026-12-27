import { dockApps } from '#constants'
import { Tooltip } from 'react-tooltip'

import React, { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import useWindowStore from '#store/window'
import DockCustomIcon from '#components/DockAppIcons'
import LaunchpadOverlay from '#components/LaunchpadOverlay'


//  dork bottom me icons appes show karne ki liye 
const Dock = () => {
  //   open window / clossw indow impoet kiya 
  const { openWindow, closeWindow, windows } = useWindowStore()
  const [launchpadOpen, setLaunchpadOpen] = useState(false)

  const dockRef = useRef(null)

  // usep ka use kiya hai move hover track karne ki liye
  useGSAP(() => {
    const dock = dockRef.current
    if (!dock) return

    const icons = dock.querySelectorAll(".dock-icon");



    const animateIcons = (mouseX) => {

      const { left } = dock.getBoundingClientRect();

      icons.forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();

        const center = iconLeft - left + width / 2

        const distance = Math.abs(mouseX - center)
        const intensity = Math.exp(-(distance ** 2) / 5500)

        gsap.to(icon, {
          scale: 1 + 0.42 * intensity,
          y: -18 * intensity,
          transformOrigin: 'bottom center',
          duration: 0.18,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })
    }

    const handleMouseMove = (e) => {
      const { left } = dock.getBoundingClientRect();
      animateIcons(e.clientX - left)
    }

    const resetIcons = () => icons.forEach((icon) => gsap.to(icon, {
      scale: 1,
      y: 0,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    }))
    dock.addEventListener('mousemove', handleMouseMove)
    dock.addEventListener('mouseleave', resetIcons)


    return () => {
      dock.removeEventListener('mousemove', handleMouseMove)
      dock.removeEventListener('mouseleave', resetIcons)
    }
  }, [])

  //  app icon par click karne par windows open karega
  const toggleApp = (app) => {
    if (!app.canOpen) return

    if (app.id === 'launchpad') {
      setLaunchpadOpen((prev) => !prev)
      return
    }

    const targetKey = app.windowKey || app.id
    const windowState = windows[targetKey]

    if (!windowState) {
      console.error(`window is not finr ${targetKey}`)
      return;
    }

    if (app.windowKey) {
      if (windowState.isOpen && windowState.data?.id === app.id) {
        closeWindow(targetKey)
      } else {
        openWindow(targetKey, { id: app.id, name: app.name })
      }
      return
    }

    if (windowState.isOpen) {
      closeWindow(targetKey)
    } else {
      openWindow(targetKey)
    }
  }


  return (
    <section id='dock'>

      <div ref={dockRef} className='dock-container'>

        {
          dockApps.map(({ id, name, icon, customIcon, windowKey, canOpen }) => {
            const isOpen =
              id === 'launchpad'
                ? launchpadOpen
                : windowKey
                ? Boolean(windows[windowKey]?.isOpen && windows[windowKey]?.data?.id === id)
                : Boolean(windows[id]?.isOpen)

            return (
              <React.Fragment key={id}>
                {id === 'trash' && (
                  <div className='w-px h-9 bg-white/25 mx-1 self-center shrink-0' aria-hidden="true" />
                )}
                <div className='relative flex flex-col items-center justify-center'>
                  <button
                    type='button'
                    className='dock-icon'
                    aria-label={name}
                    data-tooltip-id="dock-tooltip"
                    data-tooltip-content={name}
                    data-tooltip-delay-show={150}
                    disabled={!canOpen}
                    onClick={() => toggleApp({ id, name, windowKey, canOpen })}
                  >
                    {customIcon ? (
                      <div className='w-full h-full p-1'>
                        <DockCustomIcon id={id} />
                      </div>
                    ) : (
                      <img
                        src={`/images/${icon}`}
                        alt={name}
                        loading='lazy'
                        className={`w-full h-full object-contain scale-[1.08] ${canOpen ? "" : "opacity-60"}`}
                      />
                    )}
                  </button>
                  {isOpen && (
                    <span
                      className='w-1.5 h-1.5 rounded-full bg-gray-300/90 mt-1 shadow-xs'
                      aria-hidden="true"
                    />
                  )}
                </div>
              </React.Fragment>
            )
          })
        }

        <LaunchpadOverlay
          isOpen={launchpadOpen}
          onClose={() => setLaunchpadOpen(false)}
        />
      </div>

      <Tooltip id='dock-tooltip' place='top' offset={16} className='tooltip' />
    </section>
  )
}

export default Dock
  