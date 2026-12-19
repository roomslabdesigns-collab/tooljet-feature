import { ArrowUp, Bell, Check, ChevronDown, Gauge, Menu, Paperclip, Sparkles, X } from 'lucide-react'
import { chat } from '../data/chat'
import { ReadyToShipCard } from './ReadyToShipCard'

/** AI chat panel showing a finished build. Static: nothing is sent. */
export function ChatPanel() {
  const { summary } = chat
  return (
    <aside className="flex w-[360px] shrink-0 flex-col border-r border-line bg-panel">
      <div className="flex h-11 items-center gap-2 border-b border-line px-3">
        <Menu size={15} className="shrink-0 text-muted" />
        <span className="flex-1 truncate font-medium" title={chat.title}>
          {chat.title}
        </span>
        <Bell size={15} className="shrink-0 text-faint" />
        <X size={15} className="shrink-0 text-faint" />
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 leading-relaxed">
        {/* User prompt */}
        <div className="flex justify-end">
          <p className="max-w-[85%] rounded-[var(--radius-ui)] bg-surface px-3 py-2 text-ink">{chat.prompt}</p>
        </div>

        {/* Assistant reply */}
        <div className="space-y-3 text-ink/90">
          <p>{chat.ack}</p>

          <div className="flex items-center gap-2 rounded-[var(--radius-ui)] border border-line bg-surface/50 px-3 py-2 text-[12px]">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <Check size={11} strokeWidth={3} />
            </span>
            <span className="text-muted">
              Built in {summary.duration} · {summary.steps} steps · {summary.credits} AI credits
            </span>
          </div>

          <div>
            <p className="mb-1.5 font-semibold text-ink">What I built</p>
            <ul className="space-y-1.5 pl-4 marker:text-faint list-disc">
              {chat.built.map(([lead, rest]) => (
                <li key={lead}>
                  <strong className="font-semibold text-ink">{lead}</strong>
                  {rest}
                </li>
              ))}
            </ul>
          </div>

          <ReadyToShipCard />

          <p>{chat.next}</p>
        </div>
      </div>

      <div className="p-3">
        <div className="rounded-[var(--radius-ui)] border border-line bg-surface p-2.5 focus-within:border-accent">
          <textarea
            rows={2}
            disabled
            placeholder={chat.placeholder}
            className="w-full resize-none bg-transparent text-[13px] text-ink placeholder:text-faint outline-none"
          />
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-[12px] text-muted">
              <Sparkles size={12} className="text-accent" />
              {chat.mode}
              <ChevronDown size={12} />
            </span>
            <Paperclip size={14} className="text-faint" />
            <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-faint">
              <Gauge size={12} />≈{summary.credits} credits
            </span>
            <button
              disabled
              className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-ui)] bg-accent/50 text-white"
              title="Send"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
