import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'

/** Small dark modal. Closes on Escape or a click on the backdrop. */
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/55 p-6" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-[var(--radius-ui)] border border-line bg-panel shadow-2xl shadow-black/50 whitespace-normal"
      >
        <div className="flex items-center border-b border-line px-4 py-3">
          <h2 className="font-semibold text-ink">{title}</h2>
          <button
            onClick={onClose}
            className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-raised hover:text-ink"
            title="Close"
          >
            <X size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
