import { Info } from 'lucide-react'
import { useReadiness } from '../state/readiness'

export function Toast() {
  const { toast } = useReadiness()
  if (!toast) return null
  return (
    <div
      role="status"
      className="fixed bottom-12 left-1/2 z-[60] -translate-x-1/2 inline-flex items-center gap-2 rounded-[var(--radius-ui)] border border-line bg-surface px-3 py-2 text-[12.5px] text-ink shadow-xl shadow-black/40"
    >
      <Info size={14} className="text-accent" />
      {toast}
    </div>
  )
}
