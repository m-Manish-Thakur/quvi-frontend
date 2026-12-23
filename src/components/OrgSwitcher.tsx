import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowDown01Icon,
  Building06Icon,
  Settings02Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'
import { usePopover } from '../lib/usePopover'
import { useToast } from './Toast'

const WORKSPACES = [
  { id: 'northwind', name: 'Northwind Labs', plan: 'Company workspace' },
  { id: 'sandbox', name: 'Northwind Sandbox', plan: 'Test workspace' },
]

export function OrgSwitcher() {
  const { open, setOpen, containerRef, handleMenuKeyDown } = usePopover()
  const { showToast } = useToast()
  const [selectedId, setSelectedId] = useState(WORKSPACES[0].id)
  const selected = WORKSPACES.find((workspace) => workspace.id === selectedId) ?? WORKSPACES[0]

  function selectWorkspace(id: string) {
    setSelectedId(id)
    setOpen(false)
    const workspace = WORKSPACES.find((item) => item.id === id)
    if (workspace) showToast(`Switched to ${workspace.name}`)
  }

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleMenuKeyDown}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Workspace: ${selected.name}. Switch workspace`}
        className="flex w-full items-center gap-2.5 rounded-control border border-line bg-surface px-2.5 py-2 text-left transition-colors duration-150 hover:bg-surface-2"
      >
        <span className="flex size-8 flex-none items-center justify-center rounded-tile bg-gold-soft text-gold-ink">
          <HugeiconsIcon icon={Building06Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold leading-tight text-ink">
            {selected.name}
          </span>
          <span className="mt-0.5 block truncate text-[11px] leading-none text-ink-3">
            {selected.plan}
          </span>
        </span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          size={15}
          strokeWidth={1.8}
          className={cn(
            'flex-none text-ink-3 transition-colors duration-150',
            open && 'text-ink',
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Switch workspace"
          className="popover-panel absolute inset-x-0 top-full z-50 mt-1.5 rounded-panel p-1.5"
        >
          <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-medium text-ink-3">Workspaces</p>
          <div role="group" className="space-y-0.5">
            {WORKSPACES.map((workspace) => {
              const active = workspace.id === selectedId
              return (
                <button
                  key={workspace.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => selectWorkspace(workspace.id)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-control px-2.5 py-2 text-left text-[13px] transition-colors duration-150',
                    active
                      ? 'bg-accent-soft text-ink'
                      : 'text-ink-2 hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  <span className="min-w-0 flex-1 truncate font-medium">{workspace.name}</span>
                  {active ? (
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={15}
                      strokeWidth={2}
                      className="flex-none text-ink"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              )
            })}
          </div>
          <div className="mt-1.5 border-t border-line pt-1.5">
            <Link
              to="/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-control px-2.5 py-2 text-[13px] font-medium text-ink-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
            >
              <HugeiconsIcon
                icon={Settings02Icon}
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Workspace settings
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}
