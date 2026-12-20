# ToolJet feature concept: "Ready to ship"

A front-end-only prototype of a feature idea for an AI app builder in the style of ToolJet's React builder: after the AI builds an app, the chat shows a **Ready to ship** checklist that walks you from "it works on sample data" to "it's live in Production", fixing each problem in one click.

### ▶ [Try the live demo](https://roomslabdesigns-collab.github.io/tooljet-feature/)

Best viewed on a desktop browser at 1280×720 or larger. Click **Reset demo** in the footer to start over.

> **Concept by Thamada Ashish · not affiliated with ToolJet.**
> The logo is a placeholder, all data is hard-coded demo data, and there is no backend and no AI. Every "AI" action is a timer.

![Overview](docs/screenshots/01-overview.png)

---

## Contents

- [The idea](#the-idea)
- [Walkthrough with screenshots](#walkthrough-with-screenshots)
- [What every control does](#what-every-control-does)
- [Demo data](#demo-data)
- [Run it locally](#run-it-locally)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Design notes](#design-notes)
- [How it differs from the real ToolJet UI](#how-it-differs-from-the-real-tooljet-ui)

---

## The idea

AI builders are good at getting an app to *look* finished. What's usually left is the boring part between a demo and a release: security rules, failing queries, forms that don't save, and sample data that was never swapped for the real thing.

This concept puts all of that in one card, right where the AI just finished talking:

| Check | Starting state | One-click fix | Fixed state |
| --- | --- | --- | --- |
| Security issues | 1 found (amber) | **Fix with AI** | Access rules added to 11 queries |
| Errors in the last run | 1 (red) | **Show me** → debugger → **Mark fixed** | No errors |
| Forms connected to data | 1 of 2 not saving (amber) | **Connect it** → field mapping | Connected |
| Data | Sample data only (grey) | **Connect real data** → pick a source | Connected to *source* |

"Ready for Production" stays locked until all four are green. Then one click takes v1 live.

---

## Walkthrough with screenshots

All screenshots are taken at 1280×720, the size the demo is tuned for.

### 1. The finished AI build

The left panel shows the conversation: the prompt *"Build a simple leave request tracker for a small team"*, a build summary (**Built in about 9 minutes · 17 steps · 10 AI credits**) and a short "What I built" list. The canvas on the right shows the generated **Team Leave** app: counts, tabs, search, filters and a table of 8 requests.

![Finished build](docs/screenshots/01-overview.png)

### 2. The Ready to ship card

Under the summary, four checks, each with a status icon, a coloured result and an action button. The **Ready for Production** button is disabled with the hint *"Fix 4 items to go live"*.

![Ready to ship card](docs/screenshots/02-ready-to-ship.png)

### 3. Fix with AI

The button switches to a spinner (**Fixing…**) and the result reads *"Adding access rules…"* for 2 seconds.

![Fix with AI loading](docs/screenshots/03-fix-with-ai-loading.png)

### 4. Re-running checks

After every fix, the card header shows **Re-running checks…** for 1 second while the counter updates. The fixed row is now green: *"Access rules added to 11 queries"*.

![Re-running checks](docs/screenshots/04-rerunning-checks.png)

### 5. Show me → debugger

Opens a debugger panel under the canvas (the chat stays visible so you can watch the card). It shows one failed query, `save_leave_request`, with the error in red and a **Mark fixed** button. The bottom bar's Debugger tab carries a red **1** badge.

![Debugger with error](docs/screenshots/05-debugger-error.png)

### 6. Mark fixed

The log entry turns green, the error text is struck through, the badge disappears and the check becomes *"No errors"*.

![Debugger fixed](docs/screenshots/06-debugger-fixed.png)

### 7. Connect it → form to table mapping

A modal shows how each field of the **Request leave form** maps to a column in the `leave_requests` table (Leave type → `type`, Start date → `start_date`, End date → `end_date`, Note → `note`, Approver → `approver`). **Connect** closes it and the check turns green: *"Connected"*.

![Form mapping modal](docs/screenshots/07-connect-form-modal.png)

### 8. Connect real data → choose a source

A modal lists three demo sources: **HR database** (PostgreSQL), **Team leave sheet** (Google Sheets) and **People API** (REST API). Picking one turns the check green with *"Connected to …"*.

![Data sources modal](docs/screenshots/08-data-sources-modal.png)

### 9. All checks passed

The header badge reads **All passed** and **Ready for Production** turns blue. (It stays locked during the final 1-second re-run so you can't ship mid-check.)

![All checks passed](docs/screenshots/09-all-checks-passed.png)

### 10. Going live

A success screen: **Team Leave is live · v1 · Production**, with a recap of all four fixes, plus **Back to editor**, **Open app** and **Reset demo**.

![Live success screen](docs/screenshots/10-live-success.png)

### 11. Back in the editor

The top-bar badge is now green **v1 · Production** and the card's button is replaced by **Live in Production**.

![Live in production](docs/screenshots/11-live-in-production.png)

### 12. The generated app works too

The tabs (**Everyone / Needs a decision / Yours**), name search, status filter and type filter all filter the demo rows. The counts are derived from the same rows, so they always agree with the table.

![Needs a decision tab](docs/screenshots/12-needs-a-decision-tab.png)

### 13. Controls outside the demo

Buttons that aren't part of the story (Share, Preview, Code, version menu, the icon rail, Request leave…) show a short notice instead of doing nothing, so a stray click during a recording never looks broken.

![Demo-only notice](docs/screenshots/13-demo-only-notice.png)

---

## What every control does

| Control | Behaviour |
| --- | --- |
| **Fix with AI** | 2 s loading state → green "Access rules added to 11 queries" → 1 s re-run |
| **Show me** | Opens the debugger panel with one red error log line |
| **Mark fixed** (debugger) | Error turns green and is struck through → "No errors" → 1 s re-run |
| **Connect it** | Opens the form → table mapping modal; **Connect** → "Connected" → 1 s re-run |
| **Connect real data** | Opens a modal with 3 sources; choosing one → "Connected to …" → 1 s re-run |
| **Ready for Production** | Enabled only when all 4 checks are green and no re-run is in progress; opens the success screen and switches the badge to Production |
| **Back to editor / Open app** | Close the success screen |
| **Reset demo** (footer and success screen) | Restores the exact starting state: checks, timers, modals, debugger, live badge, table tab/search/filters and scroll |
| **Debugger** (bottom bar) | Toggles the debugger panel; shows a red count while the error is open |
| Modal close | ✕ button, **Cancel**, `Esc` or a click on the backdrop |
| Table tabs, search, filters | Filter the 8 demo rows; an empty state appears when nothing matches |
| Everything else | Shows "*X* isn't part of this demo" for 1.8 s |

All timings live in one place: `timing` in [`src/data/readiness.ts`](src/data/readiness.ts).

---

## Demo data

Everything lives in [`src/data`](src/data):

| File | What's in it |
| --- | --- |
| [`app.ts`](src/data/app.ts) | App name, version, environment, current user, footer credit |
| [`chat.ts`](src/data/chat.ts) | The prompt, build summary and "What I built" list |
| [`leaveRequests.ts`](src/data/leaveRequests.ts) | The 8 leave requests, a fixed "today" (19 Dec 2026), and the functions that derive the four counts |
| [`readiness.ts`](src/data/readiness.ts) | The four checks, their fixed texts, the error log, the form mapping, the three data sources and the timings |

The counts on the Leave requests screen are calculated from the rows, not typed in:

- **Needs a decision: 3**: waiting requests from teammates
- **Away this week: 2**: approved leave overlapping 14–20 Dec 2026
- **Your leave in 2026: 5 days**: your approved days this year
- **Your open requests: 1**: your own waiting requests

---

## Run it locally

Requires Node 20 or newer.

```bash
git clone https://github.com/roomslabdesigns-collab/tooljet-feature.git
cd tooljet-feature
npm install
npm run dev
```

Open **http://localhost:5173**. For recordings, use a 1280×720 window and click **Reset demo** between takes.

Other scripts:

```bash
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build at http://localhost:4173/tooljet-feature/
```

### Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to **GitHub Pages** at https://roomslabdesigns-collab.github.io/tooljet-feature/. Production builds use the base path `/tooljet-feature/` (set in `vite.config.ts`); the dev server still runs at `/`.

---

## Tech stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite`), with theme tokens in `src/index.css`
- **lucide-react** for icons
- **Inter** (variable) via `@fontsource-variable/inter`, bundled locally so there are no network requests

No router, no state library, no backend. Shared state is one React context.

---

## Project structure

```
src/
├── App.tsx                     # Layout: top bar, icon rail, chat, canvas, debugger, footer
├── index.css                   # Tailwind + dark theme tokens (colours, 8px radius, Inter)
├── data/                       # All hard-coded demo data (see above)
├── state/
│   └── readiness.tsx           # Context: check status, timers, modals, debugger, live, reset, notices
├── components/
│   ├── TopBar.tsx              # Logo, app name, zoom, Preview, version badge, Security, Share
│   ├── IconRail.tsx            # Left icon strip (AI, Queries, Security, Access, History, Settings)
│   ├── ChatPanel.tsx           # Prompt, build summary, "What I built", message box
│   ├── ReadyToShipCard.tsx     # The four checks and the Ready for Production button
│   ├── DebuggerPanel.tsx       # Error log with Mark fixed
│   ├── ReadinessModals.tsx     # Form mapping and data source modals
│   ├── Modal.tsx               # Shared dark modal (Esc / backdrop / ✕ to close)
│   ├── LiveScreen.tsx          # "Team Leave is live · v1 · Production"
│   ├── Canvas.tsx              # Frames the generated app with a blue selection outline
│   ├── BottomBar.tsx           # Inspector, Debugger, credit, Reset demo
│   ├── Toast.tsx               # "isn't part of this demo" notice
│   └── Logo.tsx                # Placeholder logo (not ToolJet's)
└── generated/
    └── LeaveRequestsScreen.tsx # The "AI-built" Team Leave app shown in the canvas
```

**Reset** works by changing a `key` on the context provider, which remounts the whole demo. Every timer is cleared on unmount, so a fix that's still loading can't land in the fresh state.

---

## Design notes

- **Builder chrome:** dark charcoal (`#121316` → `#2c2e35`) with a single blue accent (`#3e7bfa`), Inter, 8px corners.
- **Status colours:** amber = warning, red = error, grey = informational, green = fixed. Every status has an icon as well as a colour.
- **The generated app** keeps its own light theme with a plum accent, so it reads as *your* app inside the builder rather than part of the builder.
- **Desktop only:** below 1180px wide the builder scrolls sideways instead of squashing. Tuned for 1280×720.
- **The debugger opens under the canvas only**, so the chat and its checklist stay visible while you fix the error.

---

## How it differs from the real ToolJet UI

This is a concept, not a copy. Compared with ToolJet's React builder:

1. The real builder is shown in a light theme; this prototype is dark.
2. ToolJet's top bar shows a security *status* ("Not checked" / "1 to review") and an outlined Share button; here there's a **Security** button and a solid blue Share.
3. The real version badge opens a Development / Staging / Production menu with "Save version"; here it only shows a notice, and going live jumps straight to Production.
4. The real chat has a "Work on this app in your editor" card and a "Built in 9:08 · 17 steps" summary with credits on the right.
5. The real debugger has filters (Errors / Warnings / Info / Success), page scoping and "Open query"; this one has a single error and a **Mark fixed** action.
6. ToolJet's security check opens a full panel with "Check again", "Limit queries" and "Fix with AI"; here the fix is inline in the card.
7. **New in this concept:** the Ready to ship card, the form mapping and data source modals, the Ready for Production gate, the go-live screen and Reset demo.

---

*Concept by Thamada Ashish · not affiliated with ToolJet. ToolJet is a trademark of its owner.*
