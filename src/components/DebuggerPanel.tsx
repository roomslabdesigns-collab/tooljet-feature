import { Check, CheckCircle2, Search, X, XCircle } from 'lucide-react'
import { errorLog } from '../data/readiness'
import { useReadiness } from '../state/readiness'

/** Bottom debugger panel with the one failing query. */
export function DebuggerPanel() {
  const r = useReadiness()
  if (!r.debuggerOpen) return null
  const fixed = r.status.errors === 'fixed'

  return (
    <section className="flex h-[200px] shrink-0 flex-col border-t border-line bg-panel" aria-label="Debugger">
      <div className="flex h-10 items-center gap-2 border-b border-line px-3">
        <label className="relative">
          <Search size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-faint" />
          <input
            disabled
            placeholder="Search logs"
            className="h-7 w-48 rounded-md border border-line bg-surface pl-7 pr-2 text-[12px] placeholder:text-faint"
          />
        </label>
        <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">All 1</span>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] ${fixed ? 'border border-line text-faint' : 'bg-red-400/12 text-red-400'}`}
        >
          Errors {fixed ? 0 : 1}
        </span>
        <button
          onClick={() => r.setDebuggerOpen(false)}
          className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-raised hover:text-ink"
          title="Close debugger"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Log list */}
        <div className="w-[260px] shrink-0 border-r border-line">
          <div className={`flex items-start gap-2 px-3 py-2.5 ${fixed ? 'bg-emerald-400/5' : 'bg-red-400/8'}`}>
            {fixed ? (
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />
            ) : (
              <XCircle size={14} className="mt-0.5 shrink-0 text-red-400" />
            )}
            <div className="min-w-0 flex-1 leading-tight">
              <p className={fixed ? 'text-emerald-400' : 'text-red-400'}>{fixed ? 'Marked fixed' : errorLog.title}</p>
              <p className="truncate text-[11.5px] text-faint">{errorLog.source}</p>
            </div>
            <span className="text-[11px] text-faint">{errorLog.age}</span>
          </div>
        </div>

        {/* Detail */}
        <div className="min-w-0 flex-1 overflow-auto px-4 py-3">
          <div className="mb-2 flex items-center gap-2">
            <span
              className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${fixed ? 'bg-emerald-400/12 text-emerald-400' : 'bg-red-400/12 text-red-400'}`}
            >
              {fixed ? 'Fixed' : 'Error'}
            </span>
            <span className="font-mono text-[12px] text-ink">save_leave_request</span>
            {fixed ? (
              <span className="ml-auto inline-flex items-center gap-1 text-[12px] text-emerald-400">
                <Check size={13} /> Fixed
              </span>
            ) : (
              <button
                onClick={r.markErrorFixed}
                className="ml-auto inline-flex h-7 items-center gap-1 rounded-md bg-accent px-2.5 text-[12px] font-medium text-white hover:bg-accent-hover"
              >
                <Check size={13} /> Mark fixed
              </button>
            )}
          </div>
          <p className={`font-mono text-[12px] leading-relaxed whitespace-normal ${fixed ? 'text-muted line-through' : 'text-red-400'}`}>
            {errorLog.message}
          </p>
          <dl className="mt-2 grid grid-cols-[60px_1fr] gap-y-0.5 text-[12px]">
            <dt className="text-faint">Time</dt>
            <dd className="text-muted">{errorLog.time}</dd>
            <dt className="text-faint">Page</dt>
            <dd className="text-muted">{errorLog.page}</dd>
          </dl>
        </div>
      </div>
    </section>
  )
}
