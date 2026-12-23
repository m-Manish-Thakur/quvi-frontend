import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  AiChat02Icon,
  BookOpen01Icon,
  CodeIcon,
  DashboardSquare01Icon,
  MessageMultiple01Icon,
  Robot01Icon,
  Settings02Icon,
} from '@hugeicons/core-free-icons'
import { Link, NavLink, useMatch } from 'react-router-dom'
import { currentUser, mockAgent } from '../features/agents/mockAgent'
import { getAgentRecord } from '../features/agents/mockAgents'
import { BrandLogo } from '../components/BrandLogo'
import { OrgSwitcher } from '../components/OrgSwitcher'
import { UserAvatar } from '../components/UserAvatar'
import { cn } from '../lib/cn'

interface SidebarContentProps {
  onNavigate?: () => void
}

interface SidebarLinkProps {
  to: string
  label: string
  icon: IconSvgElement
  end?: boolean
  onNavigate?: () => void
}

function SidebarLink({ to, label, icon, end, onNavigate }: SidebarLinkProps) {
  return (
    <li>
      <NavLink
        to={to}
        end={end}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            'flex items-center gap-2.5 rounded-control px-3 py-2 text-sm font-medium transition-colors duration-150',
            isActive
              ? 'bg-accent text-accent-contrast'
              : 'text-ink-2 hover:bg-surface-2 hover:text-ink',
          )
        }
      >
        {({ isActive }) => (
          <>
            <HugeiconsIcon
              icon={icon}
              size={18}
              strokeWidth={1.8}
              className={isActive ? 'text-accent-contrast' : 'text-ink-3'}
              aria-hidden="true"
            />
            <span className="truncate">{label}</span>
          </>
        )}
      </NavLink>
    </li>
  )
}

function SectionLabel({ children }: { children: string }) {
  return <p className="px-3 pb-1.5 pt-5 text-xs font-medium text-ink-3 first:pt-1">{children}</p>
}

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const agentMatch = useMatch('/agents/:agentId/*')
  const agentId = agentMatch?.params.agentId ?? mockAgent.id
  const agentBase = `/agents/${agentId}`
  const activeAgent = getAgentRecord(agentId) ?? mockAgent
  const isLive = 'status' in activeAgent ? activeAgent.status === 'live' : true

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-5 pb-3 pt-5">
        <Link
          to={`${agentBase}/documents`}
          onClick={onNavigate}
          className="inline-flex items-center rounded-control"
          aria-label="Quvi — open Knowledge base"
        >
          <BrandLogo />
        </Link>
      </div>

      <div className="px-3 pb-2">
        <OrgSwitcher />
      </div>

      <nav
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4 pt-1"
        aria-label="Main"
      >
        <SectionLabel>Workspace</SectionLabel>
        <ul className="flex flex-col gap-0.5">
          <SidebarLink
            to="/"
            label="Overview"
            icon={DashboardSquare01Icon}
            end
            onNavigate={onNavigate}
          />
          <SidebarLink to="/agents" label="Agents" icon={Robot01Icon} end onNavigate={onNavigate} />
        </ul>

        <SectionLabel>Agent</SectionLabel>
        <ul className="flex flex-col gap-0.5">
          <SidebarLink
            to={`${agentBase}/documents`}
            label="Knowledge base"
            icon={BookOpen01Icon}
            end
            onNavigate={onNavigate}
          />
          <SidebarLink
            to={`${agentBase}/playground`}
            label="Playground"
            icon={AiChat02Icon}
            end
            onNavigate={onNavigate}
          />
          <SidebarLink
            to={`${agentBase}/conversations`}
            label="Conversations"
            icon={MessageMultiple01Icon}
            end
            onNavigate={onNavigate}
          />
          <SidebarLink
            to={`${agentBase}/install`}
            label="Install"
            icon={CodeIcon}
            end
            onNavigate={onNavigate}
          />
        </ul>
      </nav>

      <div className="border-t border-line px-3 py-3">
        <div className="flex items-center gap-2.5 rounded-control border border-gold/40 bg-gold-soft px-2.5 py-2.5">
          <HugeiconsIcon
            icon={Robot01Icon}
            size={16}
            strokeWidth={1.8}
            className="flex-none text-gold-ink"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] leading-none text-ink-3">Active agent</p>
            <p className="mt-0.5 truncate text-[13px] font-semibold leading-tight text-ink">
              {activeAgent.name}
            </p>
          </div>
          <span className="flex flex-none items-center gap-1.5">
            <span
              className={cn('size-1.5 rounded-full', isLive ? 'bg-success' : 'bg-warning')}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium text-ink-2">
              {isLive ? 'Live' : 'Draft'}
            </span>
          </span>
        </div>
        <ul className="mt-2 border-t border-line pt-2">
          <SidebarLink
            to="/settings"
            label="Settings"
            icon={Settings02Icon}
            end
            onNavigate={onNavigate}
          />
        </ul>
        <div className="mt-2 flex items-center gap-2.5 border-t border-line px-2 py-2">
          <UserAvatar
            seed={currentUser.email}
            name={currentUser.name}
            loading="eager"
            className="size-8"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold leading-tight text-ink">
              {currentUser.name}
            </p>
            <p className="mt-1 truncate text-[11px] leading-none text-ink-3">{currentUser.email}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
