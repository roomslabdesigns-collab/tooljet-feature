import { AlertTriangle, Check, CheckCircle2, Database, Loader2, Lock, Rocket, Sparkles, XCircle } from 'lucide-react'
import { type CheckId, type CheckLevel, readinessChecks } from '../data/readiness'
import { useReadiness } from '../state/readiness'

const levelStyle: Record<CheckLevel, { icon: typeof AlertTriangle; badge: string; text: string }> = {
  warning: { icon: AlertTriangle, badge: 'bg-amber-400/12 text-amber-400', text: 'text-amber-400' },
  error: { icon: XCircle, badge: 'bg-red-400/12 text-red-400', text: 'text-red-400' },
  info: { icon: Database, badge: 'bg-white/6 text-muted', text: 'text-muted' },
}
const fixedStyle = { icon: CheckCircle2, badge: 'bg-emerald-400/12 text-emerald-400', text: 'text-emerald-400' }

/** Pre-release checklist shown in the chat after a build. All behaviour is faked with timers. */
export function ReadyToShipCard() {
  const r = useReadiness()
  const canShip = r.allFixed && !r.rerunning && !r.live

  const actions: Record<CheckId, () => void> = {
    security: r.fixWithAi,
    errors: () => r.setDebuggerOpen(true),
    forms: () => r.setModal('forms'),
    data: () => r.setModal('data'),
  }

  return (
    <section className="overflow-hidden rounded-[var(--radius-ui)] border border-line bg-surface/40">
      <header className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <Rocket size={14} className="text-accent" />
        <h3 className="font-semibold text-ink">Ready to ship</h3>
        {r.rerunning ? (
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-muted" role="status">
            <Loader2 size={12} className="animate-spin" /> Re-running checks…
          </span>
        ) : r.allFixed ? (
          <span className="ml-auto rounded-full bg-emerald-400/12 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
            All passed
          </span>
        ) : (
          <span className="ml-auto rounded-full bg-amber-400/12 px-2 py-0.5 text-[11px] font-medium text-amber-400">
            {r.openCount} to fix
          </span>
        )}
      </header>

      <ul className="divide-y divide-line">
        {readinessChecks.map((c) => {
          const st = r.status[c.id]
          const s = st === 'fixed' ? fixedStyle : levelStyle[c.level]
          const Icon = s.icon
          const isAi = c.id === 'security'
          return (
            <li key={c.id} className="flex items-center gap-2.5 px-3 py-2.5">
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${s.badge}`}>
                <Icon size={13} />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-[12.5px] text-ink">{c.label}</p>
                <p className={`truncate text-[11.5px] ${st === 'working' ? 'text-muted' : s.text}`} title={r.resultFor(c.id)}>
                  {st === 'working' ? 'Adding access rules…' : r.resultFor(c.id)}
                </p>
              </div>

              {st === 'fixed' ? (
                <span className="inline-flex h-7 shrink-0 items-center gap-1 px-1 text-[12px] text-emerald-400">
                  <Check size={13} /> Fixed
                </span>
              ) : st === 'working' ? (
                <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-accent/40 bg-accent-soft px-2.5 text-[12px] text-accent">
                  <Loader2 size={12} className="animate-spin" /> Fixing…
                </span>
              ) : (
                <button
                  onClick={actions[c.id]}
                  disabled={r.rerunning}
                  className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-md border px-2.5 text-[12px] transition-colors disabled:opacity-50 ${
                    isAi
                      ? 'border-accent/40 bg-accent-soft text-accent hover:bg-accent/25'
                      : 'border-line text-ink hover:bg-raised'
                  }`}
                >
                  {isAi && <Sparkles size={11} />}
                  {c.action}
                </button>
              )}
            </li>
          )
        })}
      </ul>

      <footer className="border-t border-line p-3">
        {r.live ? (
          <div className="flex h-8 w-full items-center justify-center gap-1.5 rounded-[var(--radius-ui)] bg-emerald-500/15 text-[13px] font-medium text-emerald-400">
            <CheckCircle2 size={14} /> Live in Production
          </div>
        ) : (
          <button
            disabled={!canShip}
            onClick={r.goLive}
            className="flex h-8 w-full items-center justify-center gap-1.5 rounded-[var(--radius-ui)] bg-accent text-[13px] font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-raised disabled:text-faint"
          >
            {canShip ? <Rocket size={13} /> : <Lock size={13} />}
            Ready for Production
          </button>
        )}
        <p className="mt-1.5 text-center text-[11.5px] text-faint">
          {r.live
            ? 'v1 is running in Production'
            : r.allFixed
              ? r.rerunning
                ? 'Checking everything once more…'
                : 'All checks passed. You can go live.'
              : `Fix ${r.openCount} item${r.openCount === 1 ? '' : 's'} to go live`}
        </p>
      </footer>
    </section>
  )
}
