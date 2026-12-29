import { create } from 'zustand'

const useSoundStore = create((set, get) => ({
  volume: 0,
  lastNonZeroVolume: 60,
  setVolume: (val) => {
    const clamped = Math.max(0, Math.min(100, Number(val) || 0))
    set((state) => ({
      volume: clamped,
      lastNonZeroVolume: clamped > 0 ? clamped : state.lastNonZeroVolume,
    }))
  },
  toggleSound: () => {
    const { volume, lastNonZeroVolume } = get()
    set({ volume: volume > 0 ? 0 : lastNonZeroVolume || 60 })
  },
}))

export default useSoundStore
