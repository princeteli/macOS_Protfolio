import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import useDeviceType from './hooks/useDeviceType'

// ── Eagerly loaded (always visible on mount) ──────────────────────────────────
import Navbar  from '#components/Navbar'
import Welcome from '#components/Welcome'
import Dock    from '#components/Dock'
import Home    from '#components/Home'
import ToastNotification from '#components/ToastNotification'

// ── Lazy-loaded mobile & tablet themes ────────────────────────────────────────
const IPhoneLayout = lazy(() => import('./mobile/IPhoneLayout'))
const IPadLayout   = lazy(() => import('./tablet/IPadLayout'))

// ── Lazy-loaded windows (split into separate chunks) ─────────────────────────
const Terminal  = lazy(() => import('#windows/Terminal'))
const Safari    = lazy(() => import('#windows/Safari'))
const Resume    = lazy(() => import('#windows/Resume'))
const Finder    = lazy(() => import('#windows/Finder'))
const Text      = lazy(() => import('#windows/Text'))
const ImageShow = lazy(() => import('#windows/ImageShow'))
const Contact   = lazy(() => import('#windows/Contact'))
const Photos    = lazy(() => import('#windows/Photos'))
const About     = lazy(() => import('#windows/About'))
const Archive   = lazy(() => import('#windows/Archive'))

const videos = [
  '/videos/video1.mp4',
  '/videos/video2.mp4',
  '/videos/video3.mp4',
  '/videos/video4.mp4',
  '/videos/video5.mp4',

]

const App = () => {

  gsap.registerPlugin(Draggable)

  const device = useDeviceType()
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    if (device === 'mobile') {
      videoRefs.current.forEach((v) => {
        if (v) v.pause();
      });
      return;
    }

    const current = videoRefs.current[currentVideo];

    if (current) {
      current.currentTime = 0;
      const p = current.play();
      if (p && p.catch) p.catch(() => {});
    }

    videoRefs.current.forEach((v, i) => {
      if (v && i !== currentVideo) v.pause();
    });
  }, [currentVideo, device]);

  return (
    <main className="relative min-h-screen">
       <div
        className="fixed inset-0 z-0 grid overflow-hidden pointer-events-none bg-black"
        aria-hidden="true"
      >
        {device === 'mobile' && (
          <img
            src="/images/mobile-bg.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {videos.map((src, index) => {
          const nextIndex = (currentVideo + 1) % videos.length;
          const shouldLoad = device !== 'mobile' && (index === currentVideo || index === nextIndex);

          return (
            <video
              key={src}
              ref={(el) => (videoRefs.current[index] = el)}
              src={src}
              muted
              playsInline
              preload={shouldLoad ? "auto" : "metadata"}
              onEnded={() => setCurrentVideo((index + 1) % videos.length)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                device !== 'mobile' && index === currentVideo ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}
      </div>

   
      {device === 'mobile' && (
        <Suspense fallback={null}>
          <IPhoneLayout />
        </Suspense>
      )}

      {device === 'tablet' && (
        <Suspense fallback={null}>
          <IPadLayout />
        </Suspense>
      )}

      {device === 'desktop' && (
        <>
          <Navbar />
          <Welcome />
          <Dock />

          {/* Lazy-loaded windows — loaded only when first rendered */}
          <Suspense fallback={null}>
            <Terminal />
            <Safari />
            <Resume />
            <Finder />
            <Text />
            <ImageShow />
            <Contact />
            <Photos />
            <About />
            <Archive />
          </Suspense>

          <Home />
        </>
      )}
      <ToastNotification />
    </main>
  )
}

export default App