import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { CommandPalette } from '../components/CommandPalette'
import { Modal } from '../components/Modal'
import { getDocumentTitle } from '../lib/routeMeta'
import { SidebarContent } from './Sidebar'
import { TopBar } from './TopBar'

export function AppLayout() {
  const [navOpen, setNavOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setNavOpen(false)
    setPaletteOpen(false)
    window.scrollTo(0, 0)
    document.title = getDocumentTitle(location.pathname)
  }, [location.pathname])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((current) => !current)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative min-h-dvh">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <aside className="glass-chrome fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r lg:flex">
        <SidebarContent />
      </aside>

      <Modal
        open={navOpen}
        onClose={() => setNavOpen(false)}
        labelledBy="mobile-nav-title"
        className="modal-drawer"
      >
        <div className="drawer-panel glass-chrome flex h-full w-full max-w-[300px] flex-col overflow-hidden border-r">
          <h2 id="mobile-nav-title" className="sr-only">
            Navigation
          </h2>
          <SidebarContent onNavigate={() => setNavOpen(false)} />
        </div>
      </Modal>

      <div className="lg:pl-64">
        <TopBar
          onOpenNav={() => setNavOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-6 sm:px-6 lg:px-7"
        >
          <Outlet />
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
