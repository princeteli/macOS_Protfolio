import WindowWrapper from '#hoc/WindowWrapper'
import { WindowControls } from '#components'
import useWindowStore from '#store/window'

const Text = () => {
  const { windows } = useWindowStore()
  const data = windows?.txtfile?.data

  if (!data) return null

  const {
    name,
    image,
    subtitle,
    description
  } = data

  return (
    <div className="bg-[#1c1e26] text-gray-100 h-full">

      <div id="window-header" data-drag-handle>
        <WindowControls target="txtfile" />
        <h2>{name}</h2>
      </div>

      <div className="p-5 space-y-6 bg-[#1c1e26] text-gray-100">

        {image ? (
          <div>
            <img
              src={image}
              alt={name}
              className="w-full rounded-lg"
            />
          </div>
        ) : null}

        {subtitle ? (
          <h3 className="text-lg font-semibold text-white">
            {subtitle}
          </h3>
        ) : null}

        {Array.isArray(description) && description.length > 0 ? (
          <div className="space-y-3 leading-relaxed text-base text-gray-300">
            {description.map((para, idx) => (
              <p key={idx}>
                {para}
              </p>
            ))}
          </div>
        ) : null}

      </div>
    </div>
  )
}

const TextWindow = WindowWrapper(Text, 'txtfile')

export default TextWindow
