import { Bug, PanelBottom, RotateCcw, ScanSearch } from 'lucide-react'
import { credit } from '../data/app'
import { useReadiness } from '../state/readiness'

export function BottomBar() {
  const r = useReadiness()
  const errors = r.status.errors === 'fixed' ? 0 : 1

  return (
    <footer className="flex h-8 shrink-0 items-center gap-4 border-t border-line bg-bar px-3 text-[12px]">
      <span className="inline-flex items-center gap-1.5 text-muted">
        <ScanSearch size={13} /> Inspector
      </span>
      <button
        onClick={() => r.setDebuggerOpen(!r.debuggerOpen)}
        className={`inline-flex items-center gap-1.5 hover:text-ink ${r.debuggerOpen ? 'text-ink' : 'text-muted'}`}
      >
        <Bug size={13} /> Debugger
        {errors > 0 && (
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
            {errors}
          </span>
        )}
      </button>
      <span className="ml-auto text-[11px] text-faint">{credit}</span>
      <button
        onClick={r.reset}
        className="inline-flex h-6 items-center gap-1 rounded-md border border-line px-2 text-[11px] text-muted hover:bg-raised hover:text-ink"
        title="Restore the starting state"
      >
        <RotateCcw size={11} /> Reset demo
      </button>
      <PanelBottom size={14} className="text-faint" />
    </footer>
  )
}
