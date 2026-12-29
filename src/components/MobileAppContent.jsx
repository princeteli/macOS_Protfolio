import { useState, useEffect, useRef } from 'react'
import { locations, techStack, socials, gallery } from '#constants'
import { Check, ChevronLeft, Download, ExternalLink, FileText, Folder, Globe, Mail } from 'lucide-react'
import { notifyEmailSent } from '#components/ToastNotification'
import useThemeStore from '#store/theme'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

const projects = locations.work?.children ?? []

const ProjectsView = ({ isTablet, onOpenInSafari, isDark }) => {
  const [selectedProject, setSelectedProject] = useState(isTablet ? projects[0] ?? null : null)

  const renderProjectDetail = (project) => {
    if (!project) return null
    const txtFile = project.children?.find((c) => c.fileType === 'txt')
    const urlFile = project.children?.find((c) => c.fileType === 'url')

    return (
      <div className="space-y-4">
        {!isTablet && (
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 active:opacity-70"
          >
            <ChevronLeft size={18} /> All Projects
          </button>
        )}

        <div className="flex items-center gap-3">
          <img src="/images/folder.png" alt={project.name} className="w-12 h-12 object-contain" />
          <div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.name}</h3>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{project.children?.length ?? 0} items</p>
          </div>
        </div>

        {urlFile?.href &&
          (onOpenInSafari ? (
            <button
              type="button"
              onClick={() => onOpenInSafari(urlFile.href, urlFile.name)}
              className="flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-blue-600 text-white font-medium text-sm shadow-sm active:scale-[0.99] transition cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Globe size={16} />
                {urlFile.name}
              </span>
              <ExternalLink size={16} className="shrink-0" />
            </button>
          ) : (
            <a
              href={urlFile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-blue-600 text-white font-medium text-sm shadow-sm active:scale-[0.99] transition"
            >
              <span className="flex items-center gap-2 truncate">
                <Globe size={16} />
                {urlFile.name}
              </span>
              <ExternalLink size={16} className="shrink-0" />
            </a>
          ))}

        {txtFile && (
          <div className={`rounded-2xl border p-4 space-y-2.5 ${isDark ? 'bg-white/6 border-white/10' : 'bg-gray-50 border-gray-200/80'}`}>
            <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <FileText size={14} />
              {txtFile.name}
            </div>
            <div className={`space-y-2.5 text-sm leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {txtFile.description?.map((para, idx) => {
                const isHeading = /^(1\.|2\.|3\.)\s/.test(para)
                if (isHeading) {
                  const badgeColor = para.startsWith('1.')
                    ? 'text-rose-700 bg-rose-100 border-rose-200'
                    : para.startsWith('2.')
                    ? 'text-emerald-700 bg-emerald-100 border-emerald-200'
                    : 'text-blue-700 bg-blue-100 border-blue-200'
                  return (
                    <h4
                      key={idx}
                      className={`inline-block px-2.5 py-1 rounded-md border text-[11px] font-bold tracking-wider uppercase mt-1 ${badgeColor}`}
                    >
                      {para}
                    </h4>
                  )
                }
                return <p key={idx}>{para}</p>
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (isTablet) {
    return (
      <div className="grid grid-cols-12 gap-4 h-full">
        <div className="col-span-5 border-r border-gray-200 pr-3 space-y-1.5 overflow-y-auto">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-2 pb-1">
            My Projects
          </p>
          {projects.map((project) => {
            const active = selectedProject?.id === project.id
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${
                  active ? 'bg-blue-500 text-white' : 'hover:bg-gray-100 text-gray-800'
                }`}
              >
                <Folder size={18} className={active ? 'text-white' : 'text-blue-500'} />
                <span className="text-sm font-medium truncate">{project.name}</span>
              </button>
            )
          })}
        </div>
        <div className="col-span-7 overflow-y-auto pl-1">
          {renderProjectDetail(selectedProject)}
        </div>
      </div>
    )
  }

  if (selectedProject) {
    return renderProjectDetail(selectedProject)
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {projects.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => setSelectedProject(project)}
          className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border active:scale-95 transition text-center ${
            isDark ? 'bg-white/8 border-white/10' : 'bg-white border-gray-200/80 shadow-xs'
          }`}
        >
          <img src="/images/folder.png" alt={project.name} className="w-14 h-14 object-contain" />
          <span className={`text-xs font-semibold line-clamp-2 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>{project.name}</span>
        </button>
      ))}
    </div>
  )
}

const SkillsView = () => (
  <div className="rounded-2xl bg-[#111318] text-gray-100 p-4 font-roboto text-xs space-y-4">
    <p className="text-gray-300">
      <span className="text-emerald-400 font-bold">@Prince %</span> show tech stack
    </p>
    <div className="space-y-3 border-t border-b border-dashed border-gray-700 py-3">
      {techStack.map(({ category, items }) => (
        <div key={category} className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <Check size={14} />
            <span>{category}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pl-5">
            {items.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 rounded-md bg-white/10 text-gray-200 text-[11px]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
    <p className="text-emerald-400 flex items-center gap-1.5">
      <Check size={14} /> 5 of 5 stack loaded successfully (100%)
    </p>
  </div>
)

const AboutView = ({ isDark }) => (
  <div className="space-y-5">
    <div className="flex items-center gap-4">
      <img
        src="/images/myImg.png"
        alt="Prince Teli"
        className="w-16 h-16 rounded-full object-cover ring-2 ring-blue-500/30"
      />
      <div>
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Prince Teli</h3>
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Full-Stack Web Developer</p>
      </div>
    </div>

    <div className={`space-y-2.5 text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      <p>
        Hey! I&apos;m Prince 👋, a web developer who enjoys building sleek, interactive websites that actually work well.
      </p>
      <p>
        I specialize in <strong>JavaScript</strong>, <strong>React</strong>, and <strong>Next.js</strong> — and I love making things feel smooth, fast, and delightful.
      </p>
      <p>
        Outside of dev work, you&apos;ll find me tweaking layouts at 2AM, sipping coffee, or exploring new tech gadgets 😅
      </p>
    </div>

    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Tech Stack</h4>
      <div className="flex flex-wrap gap-1.5">
        {techStack.flatMap(({ items }) => items).map((tech, i) => (
          <span
            key={i}
            className={`px-2.5 py-1 rounded-full text-xs font-medium ${
              isDark ? 'bg-white/10 text-gray-200' : 'bg-gray-200/80 text-gray-700'
            }`}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
)

const ContactView = ({ isDark }) => (
  <div className="space-y-5">
    <div className="flex items-center gap-4">
      <img src="/images/myImg.png" alt="Prince" className="w-16 h-16 rounded-full object-cover" />
      <div>
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Let&apos;s Connect</h3>
        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Got an idea or wanna talk tech? I&apos;m in.</p>
      </div>
    </div>

    <a
      href="mailto:princeteli240@gmail.com"
      onClick={() => notifyEmailSent('princeteli240@gmail.com')}
      className={`flex items-center gap-3 p-3.5 rounded-2xl text-sm font-medium ${
        isDark ? 'bg-white/10 text-gray-100' : 'bg-white text-gray-800 shadow-xs'
      }`}
    >
      <Mail size={18} className="text-blue-500" />
      <span className="truncate">princeteli240@gmail.com</span>
    </a>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {socials.map(({ id, text, icon, bg, link }) => (
        <a
          key={id}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ background: bg }}
          className="flex items-center gap-3 p-3.5 rounded-2xl text-white font-semibold text-sm shadow-sm active:scale-95 transition"
        >
          <img src={icon} alt={text} className="w-5 h-5" />
          <span>{text}</span>
        </a>
      ))}
    </div>
  </div>
)

const PhotosView = () => {
  const [preview, setPreview] = useState(null)

  if (gallery.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-gray-500">
        No photos in gallery yet.
      </div>
    )
  }

  if (preview) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setPreview(null)}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600"
        >
          <ChevronLeft size={18} /> Back to Gallery
        </button>
        <img src={preview} alt="Preview" className="w-full rounded-2xl object-contain max-h-[60dvh] bg-black/5" />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {gallery.map(({ id, img }) => (
        <button
          key={id}
          type="button"
          onClick={() => setPreview(img)}
          className="aspect-square rounded-xl overflow-hidden bg-gray-100 active:scale-95 transition"
        >
          <img src={img} alt={`Gallery ${id}`} className="w-full h-full object-cover" />
        </button>
      ))}
    </div>
  )
}

const ResumeView = () => {
  const containerRef = useRef(null)
  const [width, setWidth] = useState(320)

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(Math.max(260, containerRef.current.clientWidth - 8))
      }
    }
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  return (
    <div ref={containerRef} className="space-y-3">
      <a
        href="files/My_Resume.pdf"
        download
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium shadow-sm"
      >
        <Download size={16} />
        Download Resume PDF
      </a>
      <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 flex justify-center">
        <Document
          file="files/My_Resume.pdf"
          externalLinkTarget="_blank"
          externalLinkRel="noopener noreferrer"
        >
          <Page pageNumber={1} width={width} renderAnnotationLayer renderTextLayer />
        </Document>
      </div>
    </div>
  )
}

const ArchiveView = ({ isDark }) => {
  const trashItems = locations.trash?.children ?? []
  return (
    <div className="grid grid-cols-2 gap-3">
      {trashItems.map((item) => (
        <div
          key={item.id}
          className={`rounded-2xl border p-3 space-y-2 text-center ${
            isDark ? 'bg-white/8 border-white/10' : 'bg-white border-gray-200 shadow-xs'
          }`}
        >
          <img src={item.imageUrl} alt={item.name} className="w-full h-28 object-cover rounded-xl" />
          <p className={`text-xs font-medium truncate ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{item.name}</p>
        </div>
      ))}
    </div>
  )
}

export default function MobileAppContent({ appId, variant = 'iphone', onOpenInSafari }) {
  const isTablet = variant === 'ipad'
  const isDark = useThemeStore((s) => s.theme) === 'dark'

  switch (appId) {
    case 'finder':
      return <ProjectsView isTablet={isTablet} onOpenInSafari={onOpenInSafari} isDark={isDark} />
    case 'terminal':
      return <SkillsView />
    case 'about':
      return <AboutView isDark={isDark} />
    case 'contact':
      return <ContactView isDark={isDark} />
    case 'photos':
      return <PhotosView />
    case 'resume':
      return <ResumeView />
    case 'trash':
      return <ArchiveView isDark={isDark} />
    default:
      return null
  }
}
