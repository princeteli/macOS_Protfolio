import { lazy, Suspense } from 'react'
import { WindowControls } from '#components'
import WindowWrapper from '#hoc/WindowWrapper'
import useWindowStore from '#store/window'
import DockCustomIcon from '#components/DockAppIcons'
import AppleLoadingScreen from '#components/AppleLoadingScreen'
import { dockApps } from '#constants'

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
const TelegramApp = lazy(() => import('./TelegramApp'))
const VSCodeApp = lazy(() => import('./VSCodeApp'))
const AppStoreApp = lazy(() => import('./AppStoreApp'))
const AppleTVApp = lazy(() => import('./AppleTVApp'))
const SettingsApp = lazy(() => import('./SettingsApp'))

const createDockAppWindow = (windowKey, defaultName) => {
  const DockAppInner = () => {
    const { windows } = useWindowStore()
    const winState = windows?.[windowKey]
    const data = winState?.data
    const id = data?.id || windowKey
    const name = data?.name || defaultName || 'App'
    const fillWindow = Boolean(winState?.maximized || winState?.width)

    return (
      <div className="flex flex-col h-full">
        <div id="window-header" data-drag-handle>
          <WindowControls target={windowKey} />
          <h2 className="font-bold text-sm text-center flex-1">
            {id === 'phone' ? 'FaceTime' : id === 'messages' ? 'Prince Teli' : id === 'dictionary' ? 'Font Book' : name}
          </h2>
        </div>

        {id === 'calculator' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <div className="w-80 flex-1 min-h-0 flex flex-col">
              <CalculatorApp />
            </div>
          </Suspense>
        ) : id === 'notes' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <NotesApp />
          </Suspense>
        ) : id === 'phone' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <PhoneApp />
          </Suspense>
        ) : id === 'messages' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <MessagesApp />
          </Suspense>
        ) : id === 'calendar' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <CalendarApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'weather' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <WeatherApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'postman' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <PostmanApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'dictionary' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <FontBookApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'maps' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <MapsApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'music' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <MusicApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'telegram' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <TelegramApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'vscode' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <VSCodeApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'appstore' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <AppStoreApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'tv' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <AppleTVApp fillWindow={fillWindow} />
          </Suspense>
        ) : id === 'settings' ? (
          <Suspense fallback={<AppleLoadingScreen />}>
            <SettingsApp fillWindow={fillWindow} />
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

  return WindowWrapper(DockAppInner, windowKey)
}

const MULTI_DOCK_WINDOWS = [
  ...dockApps
    .filter((a) => a.customIcon && a.id !== 'launchpad')
    .map((a) => ({ key: a.id, Component: createDockAppWindow(a.id, a.name) })),
  { key: 'dockapp', Component: createDockAppWindow('dockapp', 'App') },
]

export default function DockAppPlaceholderWindow() {
  return (
    <>
      {MULTI_DOCK_WINDOWS.map(({ key, Component }) => (
        <Component key={key} />
      ))}
    </>
  )
}
