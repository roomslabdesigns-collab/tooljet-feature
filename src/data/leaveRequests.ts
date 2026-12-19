// Demo data for the generated "Team Leave" app. Static; no backend.

export type LeaveType = 'Vacation' | 'Sick' | 'Personal'
export type LeaveStatus = 'Waiting' | 'Approved' | 'Declined'

export interface LeaveRequest {
  id: string
  person: string
  initials: string
  team: string
  type: LeaveType
  start: string // ISO date
  end: string // ISO date
  days: number // working days
  status: LeaveStatus
  sent: string // ISO date
}

/** The signed-in demo user. */
export const me = { name: 'Thamada Ashish', initials: 'TA' }

/** Fixed "today" so the counts never drift: Saturday 19 Dec 2026. */
export const today = '2026-12-19'
export const weekStart = '2026-12-14' // Monday
export const weekEnd = '2026-12-20' // Sunday

export const leaveRequests: LeaveRequest[] = [
  { id: 'r1', person: 'Daniel Okafor', initials: 'DO', team: 'Engineering', type: 'Vacation', start: '2027-01-05', end: '2027-01-09', days: 5, status: 'Waiting', sent: '2026-12-17' },
  { id: 'r2', person: 'Sofia Marchetti', initials: 'SM', team: 'Design', type: 'Sick', start: '2026-12-21', end: '2026-12-22', days: 2, status: 'Waiting', sent: '2026-12-18' },
  { id: 'r3', person: 'Amara Diallo', initials: 'AD', team: 'Marketing', type: 'Vacation', start: '2026-12-28', end: '2027-01-01', days: 5, status: 'Waiting', sent: '2026-12-12' },
  { id: 'r4', person: 'Thamada Ashish', initials: 'TA', team: 'Product', type: 'Vacation', start: '2027-02-08', end: '2027-02-12', days: 5, status: 'Waiting', sent: '2026-12-15' },
  { id: 'r5', person: 'Priya Raman', initials: 'PR', team: 'Product', type: 'Vacation', start: '2026-12-14', end: '2026-12-18', days: 5, status: 'Approved', sent: '2026-12-02' },
  { id: 'r6', person: 'Lucas Ferreira', initials: 'LF', team: 'Support', type: 'Sick', start: '2026-12-17', end: '2026-12-18', days: 2, status: 'Approved', sent: '2026-12-17' },
  { id: 'r7', person: 'Jonah Weiss', initials: 'JW', team: 'Engineering', type: 'Personal', start: '2027-01-14', end: '2027-01-15', days: 2, status: 'Declined', sent: '2026-12-10' },
  { id: 'r8', person: 'Thamada Ashish', initials: 'TA', team: 'Product', type: 'Vacation', start: '2026-08-10', end: '2026-08-14', days: 5, status: 'Approved', sent: '2026-07-20' },
]

/** The four counts at the top of the screen, derived from the rows so they always agree. */
export function leaveCounts(rows: LeaveRequest[] = leaveRequests) {
  const isMine = (r: LeaveRequest) => r.person === me.name
  return {
    needsDecision: rows.filter((r) => r.status === 'Waiting' && !isMine(r)).length,
    awayThisWeek: rows.filter((r) => r.status === 'Approved' && r.start <= weekEnd && r.end >= weekStart).length,
    myDaysThisYear: rows
      .filter((r) => isMine(r) && r.status === 'Approved' && r.start.startsWith('2026'))
      .reduce((sum, r) => sum + r.days, 0),
    myOpen: rows.filter((r) => isMine(r) && r.status === 'Waiting').length,
  }
}

const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
export const shortDate = (iso: string) => fmt.format(new Date(iso + 'T00:00:00Z'))
export const dateRange = (r: LeaveRequest) =>
  r.start === r.end ? shortDate(r.start) : `${shortDate(r.start)} – ${shortDate(r.end)}`
