import { useState } from 'react'
import { BottomBar } from './components/BottomBar'
import { Canvas } from './components/Canvas'
import { ChatPanel } from './components/ChatPanel'
import { DebuggerPanel } from './components/DebuggerPanel'
import { IconRail } from './components/IconRail'
import { LiveScreen } from './components/LiveScreen'
import { ReadinessModals } from './components/ReadinessModals'
import { Toast } from './components/Toast'
import { TopBar } from './components/TopBar'
import { ReadinessProvider } from './state/readiness'

export default function App() {
  // Bumping the key remounts everything: timers are cleared, and all state
  // (checks, modals, debugger, table tabs and filters, scroll) starts over.
  const [demoKey, setDemoKey] = useState(0)
  return (
    <ReadinessProvider key={demoKey} onReset={() => setDemoKey((k) => k + 1)}>
      {/* The builder is desktop-only: below 1180px the page scrolls sideways instead of squashing. */}
      <div className="flex h-full min-w-[1180px] flex-col whitespace-nowrap [&_p]:whitespace-normal [&_li]:whitespace-normal">
        <TopBar />
        <div className="flex min-h-0 flex-1">
          <IconRail />
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1">
              <ChatPanel />
              {/* Debugger sits under the canvas only, so the chat (and its checks) stays in view. */}
              <div className="flex min-w-0 flex-1 flex-col">
                <Canvas />
                <DebuggerPanel />
              </div>
            </div>
            <BottomBar />
          </div>
        </div>
        <ReadinessModals />
        <LiveScreen />
        <Toast />
      </div>
    </ReadinessProvider>
  )
}
