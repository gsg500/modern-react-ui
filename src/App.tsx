import React from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { CommandPalette } from './components/layout/CommandPalette'
import { useAppStore } from './lib/store'
import { Outlet } from 'react-router-dom'

// MSW setup
if (import.meta.env.DEV) {
  import('./mocks/browser').then(({ worker }) => {
    worker.start()
  })
}

export default function App() {
  const { sidebarCollapsed, toggleSidebar, commandPaletteOpen, setCommandPaletteOpen } = useAppStore()

  return (
    <div className="min-h-screen bg-[var(--bg)] text-white">
      <div className="flex">
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
        <main className="flex-1 p-6">
          <Topbar onCommandOpen={() => setCommandPaletteOpen(true)} />
          <Outlet />
        </main>
      </div>
      <CommandPalette 
        open={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
      />
    </div>
  )
}