import { locations } from "#constants"
import useLocationStore from "#store/location"
import useWindowStore from "#store/window"


import { useGSAP } from "@gsap/react"
import clsx from "clsx"
import { Draggable } from "gsap/Draggable"

const projects = locations.work?.children ?? []

const Home = () => {
  const { openWindow } = useWindowStore()
  const { setActiveLocation } = useLocationStore()

  const hancleOpen = (project) => {
    setActiveLocation(project)
    openWindow("finder")
  }

  useGSAP(() => {
    Draggable.create(".folder")
  }, [])

  return (
    <section id="home">
      <ul>
        {projects.map((project) => (
          <li
            key={project.id}
            className={clsx(
              "group folder",
              project.windowPosition
            )}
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
  )
}

export default Home