import { CheckCircle2, ExternalLink } from 'lucide-react'
import { appMeta } from '../data/app'
import { readinessChecks } from '../data/readiness'
import { useReadiness } from '../state/readiness'

/** Success screen shown after "Ready for Production". */
export function LiveScreen() {
  const r = useReadiness()
  if (!r.showLive) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-app/90 p-6 backdrop-blur-sm whitespace-normal">
      <div role="dialog" aria-modal="true" aria-label="App is live" className="w-full max-w-[460px] text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-8 ring-emerald-500/5">
          <CheckCircle2 size={28} />
        </div>
        <h2 className="text-[22px] font-semibold tracking-tight text-ink">
          {appMeta.name} is live · {appMeta.version} · Production
        </h2>
        <p className="mt-2 text-muted">Everyone with access can now use it. All {readinessChecks.length} checks passed before release.</p>

        <ul className="mx-auto mt-5 max-w-[400px] space-y-1.5 rounded-[var(--radius-ui)] border border-line bg-panel p-3 text-left">
          {readinessChecks.map((c) => (
            <li key={c.id} className="flex items-center gap-2 text-[12.5px]">
              <CheckCircle2 size={13} className="shrink-0 text-emerald-400" />
              <span className="shrink-0 whitespace-nowrap text-ink">{c.label}</span>
              <span className="ml-auto min-w-0 truncate text-faint">{r.resultFor(c.id)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={r.closeLive}
            className="h-9 rounded-[var(--radius-ui)] border border-line px-4 text-ink hover:bg-raised"
          >
            Back to editor
          </button>
          <button
            onClick={r.closeLive}
            className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-ui)] bg-accent px-4 font-medium text-white hover:bg-accent-hover"
          >
            Open app <ExternalLink size={13} />
          </button>
        </div>
        <button onClick={r.reset} className="mt-4 text-[12px] text-faint underline-offset-2 hover:text-muted hover:underline">
          Reset demo
        </button>
      </div>
    </div>
  )
}
