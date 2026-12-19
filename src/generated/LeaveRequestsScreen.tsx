import { CalendarDays, ChevronDown, ChevronRight, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  type LeaveStatus,
  type LeaveType,
  dateRange,
  leaveCounts,
  leaveRequests,
  me,
  shortDate,
} from '../data/leaveRequests'
import { useReadiness } from '../state/readiness'

/*
 * The "generated" Team Leave app shown inside the canvas.
 * It has its own light theme with a plum accent, like the reference,
 * so it reads as the user's app rather than part of the dark builder.
 */

const plum = '#6e2a5c'

type View = 'Everyone' | 'Needs a decision' | 'Yours'

const typeDot: Record<LeaveType, string> = {
  Vacation: 'bg-[#6e2a5c]',
  Sick: 'bg-amber-500',
  Personal: 'bg-violet-500',
}

const statusPill: Record<LeaveStatus, string> = {
  Waiting: 'bg-amber-100 text-amber-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Declined: 'bg-rose-100 text-rose-700',
}

export function LeaveRequestsScreen() {
  const [view, setView] = useState<View>('Everyone')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'' | LeaveStatus>('')
  const [type, setType] = useState<'' | LeaveType>('')

  const counts = leaveCounts()
  const { demoOnly } = useReadiness()

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return leaveRequests
      .filter((r) => {
        if (view === 'Needs a decision') return r.status === 'Waiting' && r.person !== me.name
        if (view === 'Yours') return r.person === me.name
        return true
      })
      .filter((r) => !q || r.person.toLowerCase().includes(q))
      .filter((r) => !status || r.status === status)
      .filter((r) => !type || r.type === type)
      .sort((a, b) => b.sent.localeCompare(a.sent))
  }, [view, query, status, type])

  const stats = [
    { label: 'Needs a decision', value: counts.needsDecision, note: 'requests from the team' },
    { label: 'Away this week', value: counts.awayThisWeek, note: 'Week of Dec 14' },
    { label: 'Your leave in 2026', value: `${counts.myDaysThisYear} days`, note: 'approved this year' },
    { label: 'Your open requests', value: counts.myOpen, note: 'waiting on a teammate' },
  ]

  const select =
    'h-9 appearance-none rounded-lg border border-stone-200 bg-white pl-3 pr-8 text-[13px] text-stone-700 outline-none focus:border-[#6e2a5c]'

  return (
    <div className="min-h-full bg-[#faf7f9] font-sans text-[13px] text-stone-800">
      {/* App header */}
      <header className="flex h-14 items-center gap-3 border-b border-stone-200 bg-white px-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: plum }}>
          <CalendarDays size={16} />
        </span>
        <span className="font-medium">Team Leave</span>
        <span className="rounded-md bg-[#f1e6ee] px-2.5 py-1 text-[#6e2a5c]">Requests</span>
        <span className="ml-auto text-stone-500">{me.name}</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1e6ee] text-[11px] font-semibold text-[#6e2a5c]">
          {me.initials}
        </span>
      </header>

      <div className="mx-auto max-w-[1100px] px-6 py-6">
        {/* Title */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-semibold tracking-tight text-stone-900">Leave requests</h1>
            <p className="mt-0.5 text-stone-500">Who is away, what is waiting, and what has been decided.</p>
          </div>
          <button
            onClick={demoOnly('The Request leave form')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-4 font-medium text-white hover:opacity-90"
            style={{ background: plum }}
          >
            <Plus size={15} /> Request leave
          </button>
        </div>

        {/* Counts */}
        <div className="mb-5 grid grid-cols-2 overflow-hidden rounded-xl border border-stone-200 bg-white lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 py-3.5 ${i > 0 ? 'lg:border-l' : ''} ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} border-stone-200`}
            >
              <p className="text-[11px] font-medium uppercase tracking-wide text-stone-500">{s.label}</p>
              <p className="mt-1 text-[22px] font-semibold text-[#6e2a5c]">{s.value}</p>
              <p className="text-[12px] text-stone-500">{s.note}</p>
            </div>
          ))}
        </div>

        {/* Tabs, search, filters */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-stone-200 bg-white p-1">
            {(['Everyone', 'Needs a decision', 'Yours'] as View[]).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  view === v ? 'text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
                style={view === v ? { background: plum } : undefined}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <label className="relative">
              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name"
                className="h-9 w-44 rounded-lg border border-stone-200 bg-white pl-8 pr-3 text-[13px] outline-none placeholder:text-stone-400 focus:border-[#6e2a5c]"
              />
            </label>
            <label className="relative">
              <select value={status} onChange={(e) => setStatus(e.target.value as '' | LeaveStatus)} className={select}>
                <option value="">All statuses</option>
                <option>Waiting</option>
                <option>Approved</option>
                <option>Declined</option>
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
            </label>
            <label className="relative">
              <select value={type} onChange={(e) => setType(e.target.value as '' | LeaveType)} className={select}>
                <option value="">All types</option>
                <option>Vacation</option>
                <option>Sick</option>
                <option>Personal</option>
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400" />
            </label>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-stone-200 text-[12px] text-stone-500">
                <th className="px-4 py-3 font-medium">Person</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Dates</th>
                <th className="px-4 py-3 text-right font-medium">Days</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Sent</th>
                <th className="w-8" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-stone-100 last:border-0 hover:bg-stone-50">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-100 text-[11px] font-semibold text-stone-600">
                        {r.initials}
                      </span>
                      <div>
                        <p className="font-medium text-stone-900">
                          {r.person}
                          {r.person === me.name && <span className="ml-1.5 text-[11px] font-normal text-stone-400">(you)</span>}
                        </p>
                        <p className="text-[12px] text-stone-500">{r.team}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${typeDot[r.type]}`} />
                      {r.type}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5">{dateRange(r)}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{r.days}</td>
                  <td className="px-4 py-2.5">
                    <span className={`rounded-md px-2 py-0.5 text-[12px] font-medium ${statusPill[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-stone-500">{shortDate(r.sent)}</td>
                  <td className="pr-3 text-stone-400">
                    <ChevronRight size={15} />
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-stone-500">
                    No requests match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <p className="border-t border-stone-100 px-4 py-2.5 text-[12px] text-stone-500">
            Showing {rows.length} of {leaveRequests.length} requests
          </p>
        </div>
      </div>
    </div>
  )
}
