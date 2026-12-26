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
          <div className="space-y-3 leading-relaxed text-sm text-gray-300">
            {description.map((para, idx) => {
              const isHeading = /^(1\.|2\.|3\.)\s/.test(para)
              if (isHeading) {
                const badgeColor = para.startsWith('1.')
                  ? 'text-rose-400 border-rose-400/30 bg-rose-500/10'
                  : para.startsWith('2.')
                  ? 'text-emerald-400 border-emerald-400/30 bg-emerald-500/10'
                  : 'text-sky-400 border-sky-400/30 bg-sky-500/10'
                return (
                  <h4
                    key={idx}
                    className={`inline-block px-2.5 py-1 rounded-md border text-xs font-bold tracking-wider uppercase mt-2 ${badgeColor}`}
                  >
                    {para}
                  </h4>
                )
              }
              return (
                <p key={idx} className="text-gray-300">
                  {para}
                </p>
              )
            })}
          </div>
        ) : null}

      </div>
    </div>
  )
}

const TextWindow = WindowWrapper(Text, 'txtfile')

export default TextWindow
