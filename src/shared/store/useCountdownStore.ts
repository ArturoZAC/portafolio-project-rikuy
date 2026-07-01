import { create } from 'zustand'

interface CountdownState {
  /** Fecha objetivo ISO string */
  targetDate: string
  days: number
  hours: number
  minutes: number
  seconds: number
  isExpired: boolean
  setTargetDate: (date: string) => void
  tick: () => void
}

function calcDiff(target: string) {
  const now = Date.now()
  const diff = new Date(target).getTime() - now
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return { days, hours, minutes, seconds, isExpired: false }
}

// 30 días desde hoy por defecto
function defaultTarget() {
  const d = new Date()
  d.setDate(d.getDate() + 30)
  return d.toISOString()
}

export const useCountdownStore = create<CountdownState>((set) => ({
  targetDate: defaultTarget(),
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isExpired: false,
  setTargetDate: (targetDate: string) => set((s) => ({ ...s, ...calcDiff(targetDate), targetDate })),
  tick: () => set((s) => ({ ...s, ...calcDiff(s.targetDate) })),
}))
