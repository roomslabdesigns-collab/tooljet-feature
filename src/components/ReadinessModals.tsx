import { ArrowRight, ChevronRight, Database, FileSpreadsheet, FileText, Globe, Table2 } from 'lucide-react'
import { dataSources, formMapping } from '../data/readiness'
import { useReadiness } from '../state/readiness'
import { Modal } from './Modal'

const sourceIcon = { pg: Database, sheets: FileSpreadsheet, rest: Globe } as Record<string, typeof Database>

/** The "Connect it" and "Connect real data" modals. */
export function ReadinessModals() {
  const r = useReadiness()
  const close = () => r.setModal(null)

  if (r.modal === 'forms') {
    return (
      <Modal title="Connect form to table" onClose={close}>
        <div className="px-4 py-4">
          <p className="mb-3 text-muted">
            The <span className="text-ink">{formMapping.form}</span> isn’t saving yet. Each field will be written to a column in{' '}
            <span className="font-mono text-ink">{formMapping.table}</span>.
          </p>

          <div className="overflow-hidden rounded-[var(--radius-ui)] border border-line">
            <div className="grid grid-cols-[1fr_24px_1fr] items-center gap-2 border-b border-line bg-surface/60 px-3 py-2 text-[12px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <FileText size={13} /> {formMapping.form}
              </span>
              <span />
              <span className="inline-flex items-center gap-1.5">
                <Table2 size={13} /> <span className="font-mono">{formMapping.table}</span>
              </span>
            </div>
            {formMapping.fields.map((f) => (
              <div key={f.field} className="grid grid-cols-[1fr_24px_1fr] items-center gap-2 border-b border-line px-3 py-2 last:border-0">
                <span className="text-ink">{f.field}</span>
                <ArrowRight size={13} className="text-faint" />
                <span className="font-mono text-[12px] text-accent">{f.column}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-line px-4 py-3">
          <button onClick={close} className="h-8 rounded-[var(--radius-ui)] border border-line px-3 text-ink hover:bg-raised">
            Cancel
          </button>
          <button
            onClick={r.connectForm}
            className="h-8 rounded-[var(--radius-ui)] bg-accent px-3 font-medium text-white hover:bg-accent-hover"
          >
            Connect
          </button>
        </div>
      </Modal>
    )
  }

  if (r.modal === 'data') {
    return (
      <Modal title="Connect real data" onClose={close}>
        <div className="px-4 py-4">
          <p className="mb-3 text-muted">The app uses sample data. Choose where the real leave requests live.</p>
          <ul className="space-y-2">
            {dataSources.map((s) => {
              const Icon = sourceIcon[s.id] ?? Database
              return (
                <li key={s.id}>
                  <button
                    onClick={() => r.connectSource(s)}
                    className="group flex w-full items-center gap-3 rounded-[var(--radius-ui)] border border-line bg-surface/40 px-3 py-2.5 text-left transition-colors hover:border-accent/60 hover:bg-accent-soft"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-raised text-muted group-hover:text-accent">
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-ink">{s.name}</span>
                      <span className="block text-[12px] text-faint">
                        {s.kind} · {s.detail}
                      </span>
                    </span>
                    <ChevronRight size={15} className="text-faint group-hover:text-accent" />
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="mt-3 text-[11.5px] text-faint">Demo only: nothing is actually connected.</p>
        </div>
      </Modal>
    )
  }

  return null
}
