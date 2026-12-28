import { create } from 'zustand'

const DEFAULT_BARS = Array.from({ length: 64 }, () => 12)

const useMusicStore = create((set) => ({
  isPlaying: false,
  bars: DEFAULT_BARS,
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setBars: (bars) => set({ bars }),
  resetBars: () => set({ bars: DEFAULT_BARS }),
}))

export default useMusicStore
