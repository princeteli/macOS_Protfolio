const SPOKES = Array.from({ length: 12 }, (_, i) => i)

export default function AppleLoadingScreen({ variant = 'inline' }) {
  const containerClass =
    variant === 'overlay'
      ? 'fixed inset-0 z-1400 bg-black/85 backdrop-blur-sm flex items-center justify-center'
      : 'w-full h-full min-h-65 bg-black flex items-center justify-center rounded-b-xl'

  return (
    <div className={containerClass} role="status" aria-label="Loading">
      <div className="relative w-10 h-10">
        {SPOKES.map((i) => (
          <span
            key={i}
            className="absolute left-1/2 top-0 w-0.75 h-2.5 -ml-[1.5px] rounded-full bg-white origin-[1.5px_20px] animate-[ios-spinner_1s_linear_infinite]"
            style={{
              transform: `rotate(${i * 30}deg)`,
              animationDelay: `${-((11 - i) / 12).toFixed(3)}s`,
              opacity: 0.18,
            }}
          />
        ))}
      </div>
    </div>
  )
}
