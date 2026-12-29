import dayjs from 'dayjs'

const CUSTOM_ICON_IMAGES = {
  settings: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Settings_%28iOS%29.png/500px-Settings_%28iOS%29.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
    scale: 'scale-[1.12]',
  },
  calculator: {
    src: '/images/icons/calculator.png',
    scale: 'scale-[1.08]',
  },
  notes: {
    src: '/images/icons/notes.png',
    scale: 'scale-[1.08]',
  },
  phone: {
    src: '/images/icons/phone.png',
    scale: 'scale-[1.08]',
  },
  tv: {
    src: '/images/icons/tv.png',
    scale: 'scale-[1.08]',
  },
  appstore: {
    src: '/images/icons/appstore.png',
    scale: 'scale-[1.08]',
  },
  vscode: {
    src: '/images/icons/vscode.png',
    scale: 'scale-[1.08]',
  },
  postman: {
    src: '/images/icons/postman.png',
    scale: 'scale-[1.08]',
  },
  maps: {
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZdPJw_jCvIWZQ8ZRlCwkDOT5bGTpJdJb5k-ypLiHblg&s=10',
    scale: 'scale-[1.16]',
  },
  dictionary: {
    src: '/images/icons/dictionary.png',
    scale: 'scale-[1.08]',
  },
  music: {
    src: '/images/icons/music.png',
    scale: 'scale-[1.08]',
  },
}

export default function DockCustomIcon({ id }) {
  const dayName = dayjs().format('ddd').toUpperCase()
  const dayNum = dayjs().format('D')

  if (CUSTOM_ICON_IMAGES[id]) {
    const { src, scale } = CUSTOM_ICON_IMAGES[id]
    return (
      <div className='w-full h-full rounded-[22%] overflow-hidden shadow-sm'>
        <img
          src={src}
          alt={id}
          className={`w-full h-full object-cover ${scale}`}
          draggable={false}
        />
      </div>
    )
  }

  switch (id) {
    case 'launchpad':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='lpBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#a3acb8' stopOpacity='0.92' />
              <stop offset='100%' stopColor='#5e6773' stopOpacity='0.95' />
            </linearGradient>
          </defs>
          <rect
            x='2'
            y='2'
            width='96'
            height='96'
            rx='22'
            fill='url(#lpBg)'
            stroke='rgba(255,255,255,0.35)'
            strokeWidth='1.5'
          />
          <rect x='19' y='19' width='16' height='16' rx='3.5' fill='#38bdf8' />
          <rect x='42' y='19' width='16' height='16' rx='3.5' fill='#4ade80' />
          <rect x='65' y='19' width='16' height='16' rx='3.5' fill='#facc15' />
          <rect x='19' y='42' width='16' height='16' rx='3.5' fill='#60a5fa' />
          <rect x='42' y='42' width='16' height='16' rx='3.5' fill='#fb7185' />
          <rect x='65' y='42' width='16' height='16' rx='3.5' fill='#fb923c' />
          <rect x='19' y='65' width='16' height='16' rx='3.5' fill='#a78bfa' />
          <rect x='42' y='65' width='16' height='16' rx='3.5' fill='#f472b6' />
          <rect x='65' y='65' width='16' height='16' rx='3.5' fill='#ef4444' />
        </svg>
      )

    case 'settings':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='setBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#d4d7dc' />
              <stop offset='100%' stopColor='#8b919a' />
            </linearGradient>
            <linearGradient id='setRing' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#3b4048' />
              <stop offset='100%' stopColor='#1f2328' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#setBg)' />
          <circle cx='50' cy='50' r='36' fill='#4b5563' stroke='#e5e7eb' strokeWidth='2' />
          <circle cx='50' cy='50' r='30' fill='none' stroke='url(#setRing)' strokeWidth='5' />
          <circle cx='50' cy='50' r='20' fill='none' stroke='#d1d5db' strokeWidth='3' />
          <circle cx='50' cy='50' r='9' fill='#9ca3af' stroke='#374151' strokeWidth='2' />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1='50'
              y1='50'
              x2={50 + 30 * Math.cos((deg * Math.PI) / 180)}
              y2={50 + 30 * Math.sin((deg * Math.PI) / 180)}
              stroke='#1f2937'
              strokeWidth='3'
              strokeLinecap='round'
            />
          ))}
          <circle cx='50' cy='50' r='7' fill='#e5e7eb' />
        </svg>
      )

    case 'calculator':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='calcOuter' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#f3f4f6' />
              <stop offset='100%' stopColor='#d1d5db' />
            </linearGradient>
            <linearGradient id='calcBody' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#374151' />
              <stop offset='100%' stopColor='#111827' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#calcOuter)' />
          <rect x='17' y='12' width='66' height='76' rx='12' fill='url(#calcBody)' />
          <rect x='23' y='18' width='54' height='16' rx='4' fill='#4b5563' />
          {/* Row 1 */}
          <rect x='23' y='40' width='11' height='11' rx='2.5' fill='#9ca3af' />
          <rect x='37' y='40' width='11' height='11' rx='2.5' fill='#9ca3af' />
          <rect x='51' y='40' width='11' height='11' rx='2.5' fill='#9ca3af' />
          <rect x='66' y='40' width='11' height='11' rx='2.5' fill='#f59e0b' />
          {/* Row 2 */}
          <rect x='23' y='55' width='11' height='11' rx='2.5' fill='#6b7280' />
          <rect x='37' y='55' width='11' height='11' rx='2.5' fill='#6b7280' />
          <rect x='51' y='55' width='11' height='11' rx='2.5' fill='#6b7280' />
          <rect x='66' y='55' width='11' height='11' rx='2.5' fill='#f59e0b' />
          {/* Row 3 */}
          <rect x='23' y='70' width='25' height='11' rx='2.5' fill='#6b7280' />
          <rect x='51' y='70' width='11' height='11' rx='2.5' fill='#6b7280' />
          <rect x='66' y='70' width='11' height='11' rx='2.5' fill='#f59e0b' />
        </svg>
      )

    case 'notes':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='notesTop' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#fde047' />
              <stop offset='100%' stopColor='#f59e0b' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='#ffffff' />
          <path d='M2 24 C2 11 11 2 24 2 L76 2 C89 2 98 11 98 24 L98 29 L2 29 Z' fill='url(#notesTop)' />
          <line x1='2' y1='32' x2='98' y2='32' stroke='#d1d5db' strokeWidth='1.5' strokeDasharray='3 3' />
          <line x1='2' y1='52' x2='98' y2='52' stroke='#e5e7eb' strokeWidth='1.8' />
          <line x1='2' y1='70' x2='98' y2='70' stroke='#e5e7eb' strokeWidth='1.8' />
          <line x1='2' y1='86' x2='98' y2='86' stroke='#e5e7eb' strokeWidth='1.8' />
        </svg>
      )

    case 'phone':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='phoneBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#6ee7b7' />
              <stop offset='30%' stopColor='#4ade80' />
              <stop offset='100%' stopColor='#16a34a' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#phoneBg)' />
          <path
            d='M35 24 C32 24 26 29 25 35 C23 46 31 61 42 71 C53 81 67 84 74 79 C78 76 80 71 78 67 L70 59 C68 57 65 57 63 59 L58 63 C52 60 44 53 41 47 L45 42 C47 40 47 37 45 35 L38 26 C37 25 36 24 35 24 Z'
            fill='#ffffff'
          />
        </svg>
      )

    case 'messages':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='msgBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#6ee7b7' />
              <stop offset='35%' stopColor='#4ade80' />
              <stop offset='100%' stopColor='#16a34a' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#msgBg)' />
          <path
            d='M50 22 C31 22 17 34 17 49 C17 57 21 64 28 69 L24 80 L38 74 C42 75 46 76 50 76 C69 76 83 64 83 49 C83 34 69 22 50 22 Z'
            fill='#ffffff'
          />
        </svg>
      )

    case 'tv':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='tvBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#2d3138' />
              <stop offset='100%' stopColor='#09090b' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#tvBg)' />
          <path
            d='M35 39 C34 39 32 40 31 41 C30 40 28 39 27 39 C23 39 20 43 20 48 C20 55 24 62 28 62 C29 62 30 61 31 61 C32 61 33 62 35 62 C38 62 42 56 42 51 C39 50 38 46 41 44 C40 41 37 39 35 39 Z M31 38 C33 38 35 35 34 33 C32 33 30 36 31 38 Z'
            fill='#ffffff'
          />
          <text
            x='45'
            y='61'
            fill='#ffffff'
            fontSize='32'
            fontWeight='700'
            fontFamily='-apple-system, BlinkMacSystemFont, sans-serif'
          >
            tv
          </text>
        </svg>
      )

    case 'appstore':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='appBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#38bdf8' />
              <stop offset='100%' stopColor='#1d4ed8' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#appBg)' />
          <path
            d='M50 23 L29 68 M50 23 L71 68 M24 58 L76 58'
            stroke='#ffffff'
            strokeWidth='7.5'
            strokeLinecap='round'
            strokeLinejoin='round'
            fill='none'
          />
        </svg>
      )

    case 'calendar':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='#ffffff' />
          <path d='M2 24 C2 11 11 2 24 2 L76 2 C89 2 98 11 98 24 L98 31 L2 31 Z' fill='#ef4444' />
          <text
            x='50'
            y='23'
            textAnchor='middle'
            fill='#ffffff'
            fontSize='17'
            fontWeight='700'
            fontFamily='-apple-system, BlinkMacSystemFont, sans-serif'
            letterSpacing='1'
          >
            {dayName}
          </text>
          <text
            x='50'
            y='81'
            textAnchor='middle'
            fill='#111827'
            fontSize='48'
            fontWeight='700'
            fontFamily='-apple-system, BlinkMacSystemFont, sans-serif'
          >
            {dayNum}
          </text>
        </svg>
      )

    case 'weather':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='wxBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#1d4ed8' />
              <stop offset='100%' stopColor='#38bdf8' />
            </linearGradient>
            <linearGradient id='wxSun' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#fde047' />
              <stop offset='100%' stopColor='#f59e0b' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#wxBg)' />
          <circle cx='61' cy='38' r='17' fill='url(#wxSun)' />
          <path
            d='M33 70 C24 70 18 64 18 56 C18 49 23 43 30 42 C33 34 41 29 50 30 C60 31 67 39 67 49 C74 50 79 55 79 61 C79 66 74 70 68 70 Z'
            fill='#ffffff'
            fillOpacity='0.96'
          />
        </svg>
      )

    case 'vscode':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='#ffffff' />
          <path d='M68 20 L80 26 L80 74 L68 80 L38 52 L24 63 L18 58 L30 50 L18 42 L24 37 L38 48 Z' fill='#007acc' />
          <path d='M68 20 L68 80 L80 74 L80 26 Z' fill='#1f9cf0' />
        </svg>
      )

    case 'postman':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='pmBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#fb923c' />
              <stop offset='100%' stopColor='#ea580c' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#pmBg)' />
          <circle cx='53' cy='46' r='22' fill='#ffffff' fillOpacity='0.18' />
          <circle cx='57' cy='38' r='8' fill='#ffffff' />
          <path d='M33 68 L52 44 L61 52 L40 73 Z' fill='#ffffff' />
          <path d='M52 44 L68 35 L62 50 Z' fill='#fed7aa' />
        </svg>
      )

    case 'maps':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='#86efac' />
          <path d='M2 24 C2 11 11 2 24 2 L54 2 L38 98 L24 98 C11 98 2 89 2 76 Z' fill='#fef08a' />
          <path d='M48 2 L98 2 L98 52 L54 52 Z' fill='#bfdbfe' />
          <path d='M16 12 L84 88' stroke='#ffffff' strokeWidth='11' strokeLinecap='round' />
          <path d='M2 62 L98 34' stroke='#f472b6' strokeWidth='9' strokeLinecap='round' />
          <circle cx='46' cy='58' r='16' fill='#2563eb' stroke='#ffffff' strokeWidth='3.5' />
          <path d='M46 47 L53 66 L46 62 L39 66 Z' fill='#ffffff' />
        </svg>
      )

    case 'dictionary':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='fbBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#e5e7eb' />
              <stop offset='100%' stopColor='#9ca3af' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#fbBg)' />
          <rect x='84' y='14' width='8' height='14' rx='2' fill='#4b5563' />
          <rect x='84' y='32' width='8' height='14' rx='2' fill='#6b7280' />
          <rect x='84' y='50' width='8' height='14' rx='2' fill='#4b5563' />
          <rect x='84' y='68' width='8' height='14' rx='2' fill='#6b7280' />
          <text x='32' y='44' textAnchor='middle' fill='#4b5563' fontSize='24' fontWeight='700' fontFamily='Georgia, serif'>
            A
          </text>
          <text x='62' y='44' textAnchor='middle' fill='#111827' fontSize='24' fontWeight='700' fontFamily='sans-serif'>
            A
          </text>
          <text x='32' y='74' textAnchor='middle' fill='#111827' fontSize='24' fontWeight='700' fontFamily='sans-serif'>
            A
          </text>
          <text x='62' y='74' textAnchor='middle' fill='#4b5563' fontSize='24' fontStyle='italic' fontFamily='Georgia, serif'>
            a
          </text>
        </svg>
      )

    case 'camera':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='camBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#e5e7eb' />
              <stop offset='100%' stopColor='#9ca3af' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#camBg)' />
          <path
            d='M20 35 C20 31 23 28 27 28 L35 28 L39 22 L61 22 L65 28 L73 28 C77 28 80 31 80 35 L80 71 C80 75 77 78 73 78 L27 78 C23 78 20 75 20 71 Z'
            fill='#1f2937'
          />
          <circle cx='50' cy='53' r='15' fill='#374151' stroke='#d1d5db' strokeWidth='3' />
          <circle cx='50' cy='53' r='7' fill='#111827' />
          <circle cx='69' cy='36' r='3' fill='#facc15' />
        </svg>
      )

    case 'about':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='aboutBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#6366f1' />
              <stop offset='100%' stopColor='#3b82f6' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#aboutBg)' />
          <circle cx='50' cy='36' r='15' fill='#ffffff' />
          <path
            d='M24 77 C24 62 36 55 50 55 C64 55 76 62 76 77'
            fill='#ffffff'
          />
        </svg>
      )

    case 'telegram':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='tgBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#38bdf8' />
              <stop offset='100%' stopColor='#0284c7' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#tgBg)' />
          <path d='M76 26 L21 48 L39 55 L68 34 L45 59 L66 74 Z' fill='#ffffff' />
          <path d='M39 55 L44 72 L51 63 L45 59 Z' fill='#bae6fd' />
        </svg>
      )

    case 'music':
      return (
        <svg viewBox='0 0 100 100' className='w-full h-full drop-shadow-sm'>
          <defs>
            <linearGradient id='musBg' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#fb5c74' />
              <stop offset='100%' stopColor='#fa243c' />
            </linearGradient>
          </defs>
          <rect x='2' y='2' width='96' height='96' rx='22' fill='url(#musBg)' />
          <path
            d='M41 66 L41 31 L71 24 L71 59 M41 39 L71 32'
            stroke='#ffffff'
            strokeWidth='6.5'
            strokeLinecap='round'
            strokeLinejoin='round'
            fill='none'
          />
          <circle cx='33' cy='67' r='9' fill='#ffffff' />
          <circle cx='63' cy='60' r='9' fill='#ffffff' />
        </svg>
      )

    default:
      return null
  }
}
