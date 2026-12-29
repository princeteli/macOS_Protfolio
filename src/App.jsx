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
import AppleLoadingScreen from '#components/AppleLoadingScreen'
import useWindowStore from '#store/window'
import useSoundStore from '#store/sound'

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

const BG_VIDEO_SRC = '/videos/bg-video.mp4'

const App = () => {

  gsap.registerPlugin(Draggable)

  const device = useDeviceType()
  const windows = useWindowStore((s) => s.windows)
  const volume = useSoundStore((s) => s.volume)
  const toggleSoundStore = useSoundStore((s) => s.toggleSound)
  const soundOn = volume > 0
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  const toggleSound = () => {
    const audio = audioRef.current
    if (!soundOn && audio) {
      audio.volume = (useSoundStore.getState().lastNonZeroVolume || 60) / 100
      const p = audio.play()
      if (p && p.catch) p.catch(() => {})
    }
    toggleSoundStore()
  };

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume / 100
    if (volume > 0) {
      const p = audio.play()
      if (p && p.catch) p.catch(() => {})
    } else {
      audio.pause()
    }
  }, [volume])

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (device === 'mobile') {
      video.pause();
      return;
    }

    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  }, [device]);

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

        {device !== 'mobile' && (
          <video
            ref={videoRef}
            src={BG_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover scale-[1.14] origin-top-left"
          />
        )}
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

          {/* Lazy-loaded windows — loaded only when opened */}
          <Suspense fallback={<AppleLoadingScreen variant="overlay" />}>
            {windows.terminal?.isOpen && <Terminal />}
            {windows.safari?.isOpen && <Safari />}
            {windows.resume?.isOpen && <Resume />}
            {windows.finder?.isOpen && <Finder />}
            {windows.txtfile?.isOpen && <Text />}
            {windows.imgfile?.isOpen && <ImageShow />}
            {windows.contact?.isOpen && <Contact />}
            {windows.photos?.isOpen && <Photos />}
            {windows.about?.isOpen && <About />}
            {windows.trash?.isOpen && <Archive />}
            {Object.entries(windows).some(
              ([k, w]) =>
                w?.isOpen &&
                ![
                  'terminal',
                  'safari',
                  'resume',
                  'finder',
                  'txtfile',
                  'imgfile',
                  'contact',
                  'photos',
                  'about',
                  'trash',
                ].includes(k)
            ) && <DockAppPlaceholder />}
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
        </button>
      )}

      <ToastNotification />
    </main>
  )
}

export default App