import { HugeiconsIcon } from '@hugeicons/react'
import {
  ChevronRightIcon,
  Menu01Icon,
  Moon02Icon,
  Search01Icon,
  Sun03Icon,
} from '@hugeicons/core-free-icons'
import { useLocation } from 'react-router-dom'
import { mockAgent } from '../features/agents/mockAgent'
import { getAgentRecord } from '../features/agents/mockAgents'
import { cn } from '../lib/cn'
import { getSectionLabel } from '../lib/routeMeta'
import { useTheme } from '../lib/theme'
import { AccountMenu } from '../components/AccountMenu'
import { NotificationsMenu } from '../components/NotificationsMenu'

function getRouteAgentId(pathname: string): string | null {
  const match = /^\/agents\/([^/]+)/.exec(pathname)
  return match ? decodeURIComponent(match[1]) : null
}

interface TopBarProps {
  onOpenNav: () => void
  onOpenPalette: () => void
}

export function TopBar({ onOpenNav, onOpenPalette }: TopBarProps) {
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()
  const sectionLabel = getSectionLabel(pathname)
  const routeAgentId = getRouteAgentId(pathname)
  const isAgentScoped = routeAgentId !== null
  const scopedAgent = routeAgentId ? getAgentRecord(routeAgentId) : null
  const agentName = scopedAgent?.name ?? mockAgent.name
  const agentIsLive = scopedAgent ? scopedAgent.status === 'live' : true
  const nextThemeLabel = theme === 'dark' ? 'light' : 'dark'

  return (
    <div className="glass-chrome sticky top-0 z-30 border-b">
      <header className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
        <div className="flex min-w-0 items-center gap-1.5">
          <button
            type="button"
            className="icon-btn lg:hidden"
            onClick={onOpenNav}
            aria-label="Open navigation"
          >
            <HugeiconsIcon icon={Menu01Icon} size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2">
            {isAgentScoped && (
              <>
                <span className="hidden truncate text-[13px] font-medium text-ink-3 sm:inline">
                  {agentName}
                </span>
                <HugeiconsIcon
                  icon={ChevronRightIcon}
                  size={14}
                  strokeWidth={2}
                  className="hidden shrink-0 text-ink-3 sm:block"
                  aria-hidden="true"
                />
              </>
            )}
            <span
              className="inline-flex min-w-0 items-center text-[13px] font-semibold text-ink"
              aria-current="page"
            >
              <span className="truncate">{sectionLabel}</span>
            </span>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {isAgentScoped && (
            <span
              className={cn(
                'hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium lg:inline-flex',
                agentIsLive
                  ? 'border-success/20 bg-success-soft text-success'
                  : 'border-warning/25 bg-warning-soft text-warning',
              )}
            >
              <span
                className={cn('size-1.5 rounded-full', agentIsLive ? 'bg-success' : 'bg-warning')}
                aria-hidden="true"
              />
              {agentIsLive ? 'Agent live' : 'Agent draft'}
            </span>
          )}

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Search or run a command"
            title="Search or run a command (Ctrl+K)"
            className="flex size-10 flex-none items-center justify-center gap-2 rounded-control border border-line bg-surface text-ink-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink md:w-auto md:px-3"
          >
            <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.8} aria-hidden="true" />
            <span className="hidden text-[13px] font-medium text-ink-3 md:inline">Search…</span>
            <kbd className="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[10px] font-medium text-ink-3 md:inline">
              Ctrl K
            </kbd>
          </button>

          <NotificationsMenu />

          <button
            type="button"
            className="flex size-10 flex-none items-center justify-center rounded-control border border-line bg-surface text-ink-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextThemeLabel} theme`}
            title={`Switch to ${nextThemeLabel} theme`}
          >
            <HugeiconsIcon
              icon={theme === 'dark' ? Sun03Icon : Moon02Icon}
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>

          <AccountMenu />
        </div>
      </header>
    </div>
  )
}
