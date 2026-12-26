import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import useDeviceType from './hooks/useDeviceType'

// ── Eagerly loaded (always visible on mount) ──────────────────────────────────
import Navbar  from '#components/Navbar'
import Welcome from '#components/Welcome'
import Dock    from '#components/Dock'
import Home    from '#components/Home'
import ToastNotification from '#components/ToastNotification'
import BootLoader from '#components/BootLoader'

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
const DockAppPlaceholder = lazy(() => import('#windows/DockAppPlaceholder'))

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
  const [soundOn, setSoundOn] = useState(false);
  const videoRefs = useRef([]);
  const audioRef = useRef(null);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    const audio = audioRef.current;
    if (!audio) return;
    if (next) {
      audio.volume = 0.6;
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      audio.pause();
    }
  };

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
      <BootLoader />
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
              className={`absolute inset-0 h-full w-full object-cover scale-[1.12] origin-top-left transition-opacity duration-300 ${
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
            <DockAppPlaceholder />
          </Suspense>

          <Home />
        </>
      )}
      <audio ref={audioRef} id="portfolio-bg-music" src="/music/bg-music.mp3" loop preload="none" />

      {device !== 'mobile' && (
        <button
          type="button"
          onClick={toggleSound}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-xl border border-white/15 text-white/90 text-xs font-medium shadow-xl cursor-pointer transition select-none"
          aria-label={soundOn ? 'Mute background sound' : 'Play background sound'}
        >
          {soundOn ? <Volume2 size={14} className="text-emerald-400" /> : <VolumeX size={14} />}
          <span>{soundOn ? 'Sound On' : 'Click for sound'}</span>
        </button>
      )}

      <ToastNotification />
    </main>
  )
}

export default App