import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { type CheckId, type DataSource, readinessChecks, timing } from '../data/readiness'

/*
 * Shared state for the fake "Ready to ship" flow. No AI, no network:
 * every action is a timer that flips a flag.
 */

export type CheckStatus = 'open' | 'working' | 'fixed'
export type Modal = null | 'forms' | 'data'

interface ReadinessState {
  status: Record<CheckId, CheckStatus>
  source: DataSource | null
  rerunning: boolean
  debuggerOpen: boolean
  modal: Modal
  live: boolean
  showLive: boolean
}

interface ReadinessApi extends ReadinessState {
  openCount: number
  allFixed: boolean
  resultFor: (id: CheckId) => string
  fixWithAi: () => void
  markErrorFixed: () => void
  connectForm: () => void
  connectSource: (s: DataSource) => void
  setDebuggerOpen: (open: boolean) => void
  setModal: (m: Modal) => void
  goLive: () => void
  closeLive: () => void
  /** Back to the starting state (the whole demo is remounted). */
  reset: () => void
  /** Short notice for controls outside the demo flow. */
  toast: string | null
  demoOnly: (what: string) => () => void
}

const Ctx = createContext<ReadinessApi | null>(null)

const initialStatus = Object.fromEntries(readinessChecks.map((c) => [c.id, 'open'])) as Record<CheckId, CheckStatus>

export function ReadinessProvider({ children, onReset }: { children: ReactNode; onReset: () => void }) {
  const [status, setStatus] = useState(initialStatus)
  const [source, setSource] = useState<DataSource | null>(null)
  const [rerunning, setRerunning] = useState(false)
  const [debuggerOpen, setDebuggerOpen] = useState(false)
  const [modal, setModal] = useState<Modal>(null)
  const [live, setLive] = useState(false)
  const [showLive, setShowLive] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  // Track timers so none fire after unmount.
  const timers = useRef<number[]>([])
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      clearTimeout(toastTimer.current)
    },
    [],
  )
  const later = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])

  /** Mark a check fixed, then show "Re-running checks…" for a moment. */
  const finish = useCallback(
    (id: CheckId) => {
      setStatus((s) => ({ ...s, [id]: 'fixed' }))
      setRerunning(true)
      later(timing.rerun, () => setRerunning(false))
    },
    [later],
  )

  const fixWithAi = useCallback(() => {
    setStatus((s) => ({ ...s, security: 'working' }))
    later(timing.aiFix, () => finish('security'))
  }, [finish, later])

  const markErrorFixed = useCallback(() => finish('errors'), [finish])

  const connectForm = useCallback(() => {
    setModal(null)
    finish('forms')
  }, [finish])

  const connectSource = useCallback(
    (s: DataSource) => {
      setSource(s)
      setModal(null)
      finish('data')
    },
    [finish],
  )

  const openCount = Object.values(status).filter((s) => s !== 'fixed').length
  const allFixed = openCount === 0

  const resultFor = useCallback(
    (id: CheckId) => {
      const c = readinessChecks.find((x) => x.id === id)!
      if (status[id] !== 'fixed') return c.result
      return id === 'data' && source ? `${c.fixedResult} ${source.name}` : c.fixedResult
    },
    [status, source],
  )

  const value: ReadinessApi = {
    status,
    source,
    rerunning,
    debuggerOpen,
    modal,
    live,
    showLive,
    openCount,
    allFixed,
    resultFor,
    fixWithAi,
    markErrorFixed,
    connectForm,
    connectSource,
    setDebuggerOpen,
    setModal,
    goLive: () => {
      setLive(true)
      setShowLive(true)
    },
    closeLive: () => setShowLive(false),
    reset: onReset,
    toast,
    demoOnly: (what: string) => () => {
      setToast(`${what} isn’t part of this demo`)
      clearTimeout(toastTimer.current)
      toastTimer.current = window.setTimeout(() => setToast(null), 1800)
    },
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useReadiness() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useReadiness must be used inside ReadinessProvider')
  return v
}
