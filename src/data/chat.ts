// A finished AI build, as static demo data. No AI calls are made.

export const chat = {
  title: 'Build a simple leave request tracker for a small team',
  prompt: 'Build a simple leave request tracker for a small team',
  ack: 'Got it, building a leave request tracker for your team.',
  summary: {
    duration: 'about 9 minutes',
    steps: 17,
    credits: 10,
  },
  /** "What I built": each item is [bold lead, rest of sentence]. */
  built: [
    ['A Leave requests screen', ' with search, filters and three views.'],
    ['Four counts', ': needs a decision, away this week, your leave, your open requests.'],
    ['A requests table', ' with type, dates, days, status and sent date.'],
    ['8 sample requests', ' until you connect real data.'],
  ] as const,
  next: 'Want me to add a form for requesting leave, or approve and decline buttons for managers?',
  placeholder: 'Reply, ask for a change, or type @ to mention a query',
  mode: 'Auto',
}
