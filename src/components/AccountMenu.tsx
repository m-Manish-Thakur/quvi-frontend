import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowDown01Icon,
  Logout01Icon,
  Robot01Icon,
  Settings02Icon,
} from '@hugeicons/core-free-icons'
import { Link, useNavigate } from 'react-router-dom'
import { currentUser } from '../features/agents/mockAgent'
import { cn } from '../lib/cn'
import { usePopover } from '../lib/usePopover'
import { UserAvatar } from './UserAvatar'

const ITEM_CLASS =
  'flex w-full items-center gap-2.5 rounded-control px-2.5 py-2 text-left text-[13px] font-medium text-ink-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink'

export function AccountMenu() {
  const navigate = useNavigate()
  const { open, setOpen, containerRef, handleMenuKeyDown } = usePopover()

  function handleSignOut() {
    setOpen(false)
    navigate('/login')
  }

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleMenuKeyDown}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${currentUser.name}`}
        className="flex size-10 items-center justify-center gap-2 rounded-control border border-transparent transition-colors duration-150 hover:bg-surface-2 sm:w-auto sm:justify-start sm:border-line sm:bg-surface sm:px-2"
      >
        <UserAvatar
          seed={currentUser.email}
          name={currentUser.name}
          loading="eager"
          className="size-8"
        />
        <span className="hidden text-[13px] font-semibold text-ink md:block">
          {currentUser.name.split(' ')[0]}
        </span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          size={15}
          strokeWidth={1.8}
          className={cn(
            'hidden flex-none text-ink-3 transition-colors duration-150 sm:block',
            open && 'text-ink',
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Account"
          className="popover-panel absolute right-0 top-full z-50 mt-2 w-64 rounded-panel p-1.5"
        >
          <div className="flex items-center gap-3 border-b border-line px-2.5 pb-3 pt-2">
            <UserAvatar
              seed={currentUser.email}
              name={currentUser.name}
              loading="eager"
              className="size-9"
            />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-ink">{currentUser.name}</p>
              <p className="mt-0.5 truncate text-[11px] text-ink-3">{currentUser.email}</p>
            </div>
          </div>

          <div className="py-1.5">
            <Link
              to="/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className={ITEM_CLASS}
            >
              <HugeiconsIcon
                icon={Settings02Icon}
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Workspace settings
            </Link>
            <Link
              to="/agents"
              role="menuitem"
              onClick={() => setOpen(false)}
              className={ITEM_CLASS}
            >
              <HugeiconsIcon icon={Robot01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
              Your agents
            </Link>
          </div>

          <div className="border-t border-line pt-1.5">
            <button type="button" role="menuitem" onClick={handleSignOut} className={ITEM_CLASS}>
              <HugeiconsIcon icon={Logout01Icon} size={16} strokeWidth={1.8} aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
