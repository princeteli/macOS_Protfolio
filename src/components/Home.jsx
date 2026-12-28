import { useEffect, useMemo, useState } from "react"
import dayjs from "dayjs"
import { locations } from "#constants"
import useLocationStore from "#store/location"
import useWindowStore from "#store/window"

import { useGSAP } from "@gsap/react"
import { Draggable } from "gsap/Draggable"

const projects = locations.work?.children ?? []

const Home = () => {
  const { openWindow } = useWindowStore()
  const { setActiveLocation } = useLocationStore()
  const [now, setNow] = useState(() => dayjs())

  useEffect(() => {
    const id = setInterval(() => setNow(dayjs()), 10000)
    return () => clearInterval(id)
  }, [])

  const calendarCells = useMemo(() => {
    const startOfMonth = now.startOf("month")
    const offset = startOfMonth.day() // 0 = Sun
    const daysInMonth = now.daysInMonth()
    return Array.from({ length: offset + daysInMonth }, (_, i) =>
      i < offset ? null : i - offset + 1
    )
  }, [now.year(), now.month()])

  const hancleOpen = (project) => {
    setActiveLocation(project)
    openWindow("finder")
  }

  useGSAP(() => {
    Draggable.create(".folder")
  }, [])

  return (
    <>
      <section id="home">
        <ul>
          {projects.map((project) => (
            <li
              key={project.id}
              className="group folder"
              onClick={() => hancleOpen(project)}
            >
              <img
                className="cursor-pointer"
                src="/images/folder.png"
                alt={project.name}
                loading="lazy"
              />
              <p>{project.name}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Static Desktop Clock & Calendar Widget (non-interactive, pointer-events-none) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none select-none fixed top-1/2 -translate-y-1/2 right-8 z-0 w-72 text-white text-center max-sm:hidden"
      >
        <p className="text-xs font-semibold tracking-widest uppercase text-white/80">
          {now.format("dddd, MMMM D")}
        </p>
        <p className="text-6xl font-light tracking-tight mt-1 drop-shadow-sm">
          {now.format("HH:mm")}
        </p>
        <p className="text-xs font-bold tracking-widest uppercase text-white/80 mt-2.5 mb-3">
          {now.format("MMMM")}
        </p>

        <div className="grid grid-cols-7 gap-y-2 text-xs font-semibold text-white/65 mb-1.5">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => (
            <span key={idx}>{d}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1.5 text-sm font-medium text-white/95">
          {calendarCells.map((day, idx) => {
            const isToday = day === now.date()
            return (
              <div key={idx} className="flex items-center justify-center h-7">
                {day && (
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center ${
                      isToday ? "bg-white text-slate-900 font-bold shadow-sm" : ""
                    }`}
                  >
                    {day}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </aside>
    </>
  )
}

export default Home
