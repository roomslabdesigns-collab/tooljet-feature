import { LeaveRequestsScreen } from '../generated/LeaveRequestsScreen'

/** Canvas: the built app, framed with a blue selection outline like the reference. */
export function Canvas() {
  return (
    <main className="flex min-h-0 min-w-0 flex-1 bg-app p-3">
      <div className="min-w-0 flex-1 overflow-auto rounded-[var(--radius-ui)] ring-2 ring-accent/70">
        <LeaveRequestsScreen />
      </div>
    </main>
  )
}
