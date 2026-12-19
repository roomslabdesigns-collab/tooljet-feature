import { Database, Headphones, History, Lock, Moon, ScanSearch, Settings, Sparkles } from 'lucide-react'
import { currentUser } from '../data/app'
import { useReadiness } from '../state/readiness'

const items = [
  { icon: Sparkles, label: 'AI', active: true },
  { icon: Database, label: 'Queries' },
  { icon: ScanSearch, label: 'Security' },
  { icon: Lock, label: 'Access' },
  { icon: History, label: 'History' },
  { icon: Settings, label: 'Settings' },
]

export function IconRail() {
  const { demoOnly } = useReadiness()
  return (
    <nav className="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-line bg-bar py-2">
      {items.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          title={label}
          onClick={active ? undefined : demoOnly(`The ${label} panel`)}
          aria-current={active ? 'page' : undefined}
          className={`flex w-9 flex-col items-center gap-0.5 rounded-[var(--radius-ui)] py-1.5 transition-colors ${
            active ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-raised hover:text-ink'
          }`}
        >
          <Icon size={16} />
          {active && <span className="text-[9px] font-medium">{label}</span>}
        </button>
      ))}

      <div className="mt-auto flex flex-col items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-[10px] font-semibold text-muted">
          {currentUser.initials}
        </span>
        <button title="Theme" onClick={demoOnly('Theme switching')} className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-ui)] text-muted hover:bg-raised hover:text-ink">
          <Moon size={15} />
        </button>
        <button title="Help" onClick={demoOnly('Help')} className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-ui)] text-muted hover:bg-raised hover:text-ink">
          <Headphones size={15} />
        </button>
      </div>
    </nav>
  )
}
