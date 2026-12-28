import { lazy, Suspense } from 'react'
import { WindowControls } from '#components'
import WindowWrapper from '#hoc/WindowWrapper'
import useWindowStore from '#store/window'
import DockCustomIcon from '#components/DockAppIcons'

const CalculatorApp = lazy(() => import('./Calculator'))
const NotesApp = lazy(() => import('./NotesApp'))
const PhoneApp = lazy(() => import('./PhoneApp'))
const MessagesApp = lazy(() => import('./MessagesApp'))
const CalendarApp = lazy(() => import('./CalendarApp'))
const WeatherApp = lazy(() => import('./WeatherApp'))
const PostmanApp = lazy(() => import('./PostmanApp'))
const FontBookApp = lazy(() => import('./FontBookApp'))
const MapsApp = lazy(() => import('./MapsApp'))
const MusicApp = lazy(() => import('./MusicApp'))

const DockAppPlaceholder = () => {
  const { windows } = useWindowStore()
  const data = windows?.dockapp?.data
  const name = data?.name || 'App'
  const id = data?.id || ''

  return (
    <div className="flex flex-col h-full">
      <div id="window-header" data-drag-handle>
        <WindowControls target="dockapp" />
        <h2 className="font-bold text-sm text-center flex-1">
          {id === 'phone' ? 'FaceTime' : id === 'messages' ? 'Prince Teli' : name}
        </h2>
      </div>

      {id === 'calculator' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <div className="w-80 flex-1 min-h-0 flex flex-col">
            <CalculatorApp />
          </div>
        </Suspense>
      ) : id === 'notes' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <NotesApp />
        </Suspense>
      ) : id === 'phone' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <PhoneApp />
        </Suspense>
      ) : id === 'messages' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <MessagesApp />
        </Suspense>
      ) : id === 'calendar' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <CalendarApp fillWindow={Boolean(windows?.dockapp?.maximized || windows?.dockapp?.width)} />
        </Suspense>
      ) : id === 'weather' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <WeatherApp fillWindow={Boolean(windows?.dockapp?.maximized || windows?.dockapp?.width)} />
        </Suspense>
      ) : id === 'postman' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <PostmanApp fillWindow={Boolean(windows?.dockapp?.maximized || windows?.dockapp?.width)} />
        </Suspense>
      ) : id === 'dictionary' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <FontBookApp fillWindow={Boolean(windows?.dockapp?.maximized || windows?.dockapp?.width)} />
        </Suspense>
      ) : id === 'maps' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <MapsApp fillWindow={Boolean(windows?.dockapp?.maximized || windows?.dockapp?.width)} />
        </Suspense>
      ) : id === 'music' ? (
        <Suspense fallback={<div className="p-8 text-center text-xs opacity-60">Loading...</div>}>
          <MusicApp fillWindow={Boolean(windows?.dockapp?.maximized || windows?.dockapp?.width)} />
        </Suspense>
      ) : (
        <div className="p-8 flex flex-col items-center justify-center text-center gap-4 min-h-65">
          <div className="w-16 h-16">
            <DockCustomIcon id={id} />
          </div>
          <div>
            <h3 className="text-lg font-bold">{name}</h3>
            <p className="text-xs opacity-65 mt-1">
              Simple app window ready — customize anytime later.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

const DockAppPlaceholderWindow = WindowWrapper(DockAppPlaceholder, 'dockapp')

export default DockAppPlaceholderWindow
