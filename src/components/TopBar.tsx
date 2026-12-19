import { ChevronDown, Code2, ExternalLink, GitBranch, Maximize2, Share2, ShieldCheck } from 'lucide-react'
import { appMeta } from '../data/app'
import { useReadiness } from '../state/readiness'
import { Logo } from './Logo'

const btn =
  'inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-ui)] border border-line px-3 text-[13px] text-ink hover:bg-raised transition-colors'

export function TopBar() {
  const { live, demoOnly } = useReadiness()
  return (
    <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-bar px-3">
      {/* Left: logo + app name */}
      <div className="flex min-w-0 items-center gap-2.5">
        <Logo />
        <span className="truncate font-medium">{appMeta.name}</span>
        <span className="rounded-md bg-surface px-2 py-0.5 text-[11px] text-muted">{appMeta.builder}</span>
      </div>

      {/* Center: zoom, code, preview */}
      <div className="ml-auto flex items-center gap-1">
        <button onClick={demoOnly('Zoom')} className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-ui)] px-2 text-muted hover:bg-raised hover:text-ink">
          <Maximize2 size={13} />
          {appMeta.zoom}
        </button>
        <button onClick={demoOnly('Code')} className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-ui)] text-muted hover:bg-raised hover:text-ink" title="Code">
          <Code2 size={15} />
        </button>
        <button onClick={demoOnly('Preview')} className={btn}>
          Preview
          <ExternalLink size={13} className="text-muted" />
        </button>
      </div>

      {/* Right: version, security, branch, share */}
      <div className="ml-auto flex items-center gap-2">
        <button onClick={demoOnly('Switching versions')} className={btn} title="Version and environment">
          <span className={`h-2 w-2 rounded-full ${live ? 'bg-emerald-400' : 'bg-dev'}`} />
          <span>{appMeta.version}</span>
          <span className="text-faint">·</span>
          <span className="text-muted">{live ? 'Production' : appMeta.environment}</span>
          <ChevronDown size={13} className="text-faint" />
        </button>
        <button onClick={demoOnly('The Security panel')} className={btn}>
          <ShieldCheck size={14} className="text-muted" />
          Security
        </button>
        <button onClick={demoOnly('Branches')} className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-ui)] border border-line text-muted hover:bg-raised hover:text-ink" title="Branches">
          <GitBranch size={14} />
        </button>
        <div className="mx-1 h-5 w-px bg-line" />
        <button onClick={demoOnly('Sharing')} className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-ui)] bg-accent px-3 text-[13px] font-medium text-white hover:bg-accent-hover transition-colors">
          <Share2 size={13} />
          Share
        </button>
      </div>
    </header>
  )
}
