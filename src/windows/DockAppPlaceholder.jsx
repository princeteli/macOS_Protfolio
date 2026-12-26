import { WindowControls } from '#components'
import WindowWrapper from '#hoc/WindowWrapper'
import useWindowStore from '#store/window'
import DockCustomIcon from '#components/DockAppIcons'

const DockAppPlaceholder = () => {
  const { windows } = useWindowStore()
  const data = windows?.dockapp?.data
  const name = data?.name || 'App'
  const id = data?.id || ''

  return (
    <div className="flex flex-col h-full">
      <div id="window-header" data-drag-handle>
        <WindowControls target="dockapp" />
        <h2 className="font-bold text-sm text-center flex-1">{name}</h2>
      </div>

      <div className="p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[260px]">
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
    </div>
  )
}

const DockAppPlaceholderWindow = WindowWrapper(DockAppPlaceholder, 'dockapp')

export default DockAppPlaceholderWindow
