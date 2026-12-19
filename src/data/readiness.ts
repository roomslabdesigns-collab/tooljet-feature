// "Ready to ship" checks shown after the AI build. Static demo data; all behaviour is faked.

export type CheckId = 'security' | 'errors' | 'forms' | 'data'
export type CheckLevel = 'warning' | 'error' | 'info'

export interface ReadinessCheck {
  id: CheckId
  label: string
  result: string
  level: CheckLevel
  action: string
  /** Result text once fixed. For "data" the chosen source is appended at runtime. */
  fixedResult: string
}

export const readinessChecks: ReadinessCheck[] = [
  { id: 'security', label: 'Security issues', result: '1 found', level: 'warning', action: 'Fix with AI', fixedResult: 'Access rules added to 11 queries' },
  { id: 'errors', label: 'Errors in the last run', result: '1', level: 'error', action: 'Show me', fixedResult: 'No errors' },
  { id: 'forms', label: 'Forms connected to data', result: '1 of 2 not saving', level: 'warning', action: 'Connect it', fixedResult: 'Connected' },
  { id: 'data', label: 'Data', result: 'Sample data only', level: 'info', action: 'Connect real data', fixedResult: 'Connected to' },
]

/** Timings for the fake behaviour, in milliseconds. */
export const timing = { aiFix: 2000, rerun: 1000 }

/** The single error shown in the debugger. */
export const errorLog = {
  title: 'Query failed',
  source: 'Queries · save_leave_request',
  age: '12s',
  time: 'Dec 19, 21:44:31',
  page: 'Home',
  message: 'relation "leave_requests" has no column "approver_id". The Request leave form tried to save a field the table does not have.',
}

/** Form → table mapping for "Connect it". */
export const formMapping = {
  form: 'Request leave form',
  table: 'leave_requests',
  fields: [
    { field: 'Leave type', column: 'type' },
    { field: 'Start date', column: 'start_date' },
    { field: 'End date', column: 'end_date' },
    { field: 'Note', column: 'note' },
    { field: 'Approver', column: 'approver' },
  ],
}

export interface DataSource {
  id: string
  name: string
  kind: string
  detail: string
}

/** Demo data sources for "Connect real data". */
export const dataSources: DataSource[] = [
  { id: 'pg', name: 'HR database', kind: 'PostgreSQL', detail: 'hr-prod · 4 tables' },
  { id: 'sheets', name: 'Team leave sheet', kind: 'Google Sheets', detail: 'Leave 2026 · 1 sheet' },
  { id: 'rest', name: 'People API', kind: 'REST API', detail: 'api.example.com/people' },
]
