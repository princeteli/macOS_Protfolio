export const FEATURED_SHOWS = [
  {
    id: 'ted-lasso',
    title: 'Ted Lasso',
    tag: 'COMEDY • APPLE TV+',
    desc: 'Small-time American football coach Ted Lasso is hired to coach a professional soccer team in England, despite having no experience coaching soccer.',
    ytId: '3u7EIiohs6U',
    gradient: 'from-[#0f291e] via-[#134e3a] to-[#0b192c]',
  },
  {
    id: 'severance',
    title: 'Severance',
    tag: 'THRILLER • APPLE TV+',
    desc: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.',
    ytId: 'xEQP4VVuyrY',
    gradient: 'from-[#0f172a] via-[#1e293b] to-[#312e81]',
  },
  {
    id: 'silo',
    title: 'Silo',
    tag: 'SCI-FI • APPLE TV+',
    desc: 'Men and women live in a giant silo underground with several regulations which they believe are in place to protect them from the toxic world on the surface.',
    ytId: '8hP9D6kZseM',
    gradient: 'from-[#1c1917] via-[#44403c] to-[#0f172a]',
  },
]

export const APPLE_ORIGINALS = [
  { id: 'morning-show', title: 'The Morning Show', subtitle: 'Drama • Apple TV+', ytId: 'eA7D4_qU9jo' },
  { id: 'slow-horses', title: 'Slow Horses', subtitle: 'Spy Thriller • Apple TV+', ytId: 'O9ZJChzGr0U' },
  { id: 'shrinking', title: 'Shrinking', subtitle: 'Comedy • Apple TV+', ytId: 'YjHfjQDWl1A' },
  { id: 'black-bird', title: 'Black Bird', subtitle: 'Crime Drama • Apple TV+', ytId: 'aH1FOkJys3Y' },
]

export const MORE_SHOWS = [
  { id: 'emergence', title: 'Emergence', rating: '6.9', ytId: 'sE6P2rY3fJ0' },
  { id: 'mr-mercedes', title: 'Mr. Mercedes', rating: '7.2', ytId: 'rWSJ-1hT0nE' },
  { id: 'the-capture', title: 'The Capture', rating: '7.6', ytId: 'I8s3Y3r3t0M' },
  { id: 'rabbit-hole', title: 'Rabbit Hole', rating: '7.1', ytId: 'n3B0rM3Y2xY' },
  { id: 'the-institute', title: 'The Institute', rating: '7.5', ytId: '2LqzF5WauAw' },
  { id: 'ghost-wars', title: 'Ghost Wars', rating: '6.0', ytId: '4K2k0zY8m1E' },
  { id: 'behind-her-eyes', title: 'Behind Her Eyes', rating: '7.3', ytId: 'c4LHs7J8k0E' },
  { id: 'blood-drive', title: 'Blood Drive', rating: '6.4', ytId: '9fR5k3K8j2A' },
]

export const STORE_MOVIES = [
  { id: 'dune-2', title: 'Dune: Part Two', genre: 'Sci-Fi', ytId: 'Way9Dexny3w', color: 'from-amber-700 to-stone-900' },
  { id: 'oppenheimer', title: 'Oppenheimer', genre: 'Drama', ytId: 'uYPbbksJxIg', color: 'from-orange-700 to-zinc-950' },
  { id: 'spider-verse', title: 'Spider-Man: Across the Spider-Verse', genre: 'Animation', ytId: 'cqGjhVJWtEg', color: 'from-rose-600 to-indigo-950' },
  { id: 'interstellar', title: 'Interstellar', genre: 'Sci-Fi', ytId: 'zSWdZVtXT7E', color: 'from-sky-800 to-slate-950' },
]

// Seed pool of real YouTube video IDs expanded into 104 curated Movies & Videos
const YT_SEED = [
  { ytId: 'Way9Dexny3w', title: 'Dune: Part Two — Official Trailer', cat: 'Trailers', dur: '3:02' },
  { ytId: 'uYPbbksJxIg', title: 'Oppenheimer — Official Trailer', cat: 'Trailers', dur: '3:06' },
  { ytId: 'cqGjhVJWtEg', title: 'Spider-Man: Across the Spider-Verse', cat: 'Trailers', dur: '2:48' },
  { ytId: 'zSWdZVtXT7E', title: 'Interstellar — Official Trailer', cat: 'Sci-Fi & Action', dur: '2:33' },
  { ytId: 'EXeTwQWrcwY', title: 'The Dark Knight — Official Trailer', cat: 'Sci-Fi & Action', dur: '2:32' },
  { ytId: 'YoHD9XEInc0', title: 'Inception — Official Trailer', cat: 'Sci-Fi & Action', dur: '2:28' },
  { ytId: 'TcMBFSGVi1c', title: 'Avengers: Endgame — Official Trailer', cat: 'Trailers', dur: '2:26' },
  { ytId: 'mqqft2x_Aa4', title: 'The Batman — Main Trailer', cat: 'Sci-Fi & Action', dur: '2:39' },
  { ytId: 'qSqVVswa420', title: 'Top Gun: Maverick — Official Trailer', cat: 'Sci-Fi & Action', dur: '2:18' },
  { ytId: '8g18jFHCLXk', title: 'Dune — Official Main Trailer', cat: 'Sci-Fi & Action', dur: '3:28' },
  { ytId: '3u7EIiohs6U', title: 'Ted Lasso — Official Trailer', cat: 'Trailers', dur: '2:15' },
  { ytId: 'xEQP4VVuyrY', title: 'Severance — Official Trailer', cat: 'Trailers', dur: '2:40' },
  { ytId: '5PSNL1qE6VY', title: 'Avatar — Official Trailer', cat: 'Sci-Fi & Action', dur: '3:31' },
  { ytId: 'd9MyW72ELq0', title: 'Avatar: The Way of Water', cat: 'Sci-Fi & Action', dur: '2:28' },
  { ytId: 'JfVOs4VSpmA', title: 'Spider-Man: No Way Home', cat: 'Trailers', dur: '3:04' },
  { ytId: 'hA6hldpSTF8', title: 'Avengers: Infinity War', cat: 'Sci-Fi & Action', dur: '2:25' },
  { ytId: '6ZfuNTqbHE8', title: 'Infinity War — Official Trailer', cat: 'Trailers', dur: '2:24' },
  { ytId: 'vKQi3bBA1y8', title: 'The Matrix — Official Trailer', cat: 'Sci-Fi & Action', dur: '2:30' },
  { ytId: 'gCcx85zbxz4', title: 'Blade Runner 2049 — Trailer', cat: 'Sci-Fi & Action', dur: '2:22' },
  { ytId: 'tFMo3UJ4B4g', title: 'Arrival — Official Trailer', cat: 'Sci-Fi & Action', dur: '2:05' },
  { ytId: 'ej3ioOneTy8', title: 'The Martian — Official Trailer', cat: 'Sci-Fi & Action', dur: '3:15' },
  { ytId: 'sY1S34973zA', title: 'The Godfather — 50th Anniversary', cat: 'Documentaries', dur: '2:10' },
  { ytId: '6hB3S9bIaco', title: 'The Shawshank Redemption', cat: 'Documentaries', dur: '2:19' },
  { ytId: 'zAGVQLHvwOY', title: 'Joker — Final Trailer', cat: 'Trailers', dur: '2:25' },
  { ytId: 'bK6ldnjE3Y0', title: 'Oppenheimer — New Look', cat: 'Documentaries', dur: '5:06' },
  { ytId: 'TnGl01FkMMo', title: 'React 19 Full Course & Architecture', cat: 'Tech & Dev', dur: '18:40' },
  { ytId: 'SqcY0GlETPk', title: 'React TypeScript Crash Course', cat: 'Tech & Dev', dur: '24:15' },
  { ytId: 'Oe421EPjeBE', title: 'Node.js & Express API Mastery', cat: 'Tech & Dev', dur: '32:10' },
  { ytId: 'fis26HvvDII', title: 'Full Stack System Design', cat: 'Tech & Dev', dur: '21:05' },
  { ytId: 'rfscVS0vtbw', title: 'Python for Software Engineers', cat: 'Tech & Dev', dur: '15:22' },
  { ytId: '5qap5aO4i9A', title: 'Lofi Hip Hop Radio — Beats to Code', cat: 'Music & Lo-Fi', dur: 'LIVE' },
  { ytId: 'jfKfPfyJRdk', title: 'Lofi Girl — Study & Focus Beats', cat: 'Music & Lo-Fi', dur: 'LIVE' },
  { ytId: '4xDzrJKXOOY', title: 'Synthwave Radio — Chill Coding', cat: 'Music & Lo-Fi', dur: 'LIVE' },
  { ytId: 'DWcJFNfaw9c', title: 'Midnight Ambient Coding Mix', cat: 'Music & Lo-Fi', dur: '45:12' },
  { ytId: '7NOSDKb0HlU', title: 'Chillhop Essentials — Focus', cat: 'Music & Lo-Fi', dur: '38:40' },
]

// Generate 105 YouTube movie/video entries for scroll-based lazy loading
export const MOVIES_YT_CATALOG = Array.from({ length: 105 }, (_, idx) => {
  const base = YT_SEED[idx % YT_SEED.length]
  const part = Math.floor(idx / YT_SEED.length)
  return {
    id: `yt-movie-${idx + 1}`,
    ytId: base.ytId,
    title: part === 0 ? base.title : `${base.title} (Part ${part + 1})`,
    category: base.cat,
    duration: base.dur,
    views: `${((idx * 17 + 12) % 95) + 5}.${(idx * 3) % 9}M views`,
  }
})
