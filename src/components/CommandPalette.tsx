import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  AiChat02Icon,
  BookOpen01Icon,
  CodeIcon,
  DashboardSquare01Icon,
  MessageMultiple01Icon,
  Moon02Icon,
  Robot01Icon,
  Search01Icon,
  Settings02Icon,
} from '@hugeicons/core-free-icons'
import { useNavigate } from 'react-router-dom'
import { mockAgent } from '../features/agents/mockAgent'
import { cn } from '../lib/cn'
import { useTheme } from '../lib/theme'
import { Modal } from './Modal'

interface Command {
  id: string
  label: string
  group: 'Navigate' | 'Actions'
  icon: IconSvgElement
  keywords: string
  action: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

const agentBase = `/agents/${mockAgent.id}`

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate()
  const { toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const commands = useMemo<Command[]>(
    () => [
      {
        id: 'overview',
        label: 'Go to Overview',
        group: 'Navigate',
        icon: DashboardSquare01Icon,
        keywords: 'home dashboard',
        action: () => navigate('/'),
      },
      {
        id: 'agents',
        label: 'Go to Agents',
        group: 'Navigate',
        icon: Robot01Icon,
        keywords: 'agent list',
        action: () => navigate('/agents'),
      },
      {
        id: 'knowledge',
        label: 'Go to Knowledge base',
        group: 'Navigate',
        icon: BookOpen01Icon,
        keywords: 'documents upload files',
        action: () => navigate(`${agentBase}/documents`),
      },
      {
        id: 'playground',
        label: 'Open Playground',
        group: 'Navigate',
        icon: AiChat02Icon,
        keywords: 'test chat ask',
        action: () => navigate(`${agentBase}/playground`),
      },
      {
        id: 'conversations',
        label: 'Open Conversations',
        group: 'Navigate',
        icon: MessageMultiple01Icon,
        keywords: 'chats history inbox',
        action: () => navigate(`${agentBase}/conversations`),
      },
      {
        id: 'install',
        label: 'Open Install',
        group: 'Navigate',
        icon: CodeIcon,
        keywords: 'widget embed snippet domains',
        action: () => navigate(`${agentBase}/install`),
      },
      {
        id: 'settings',
        label: 'Open Settings',
        group: 'Navigate',
        icon: Settings02Icon,
        keywords: 'company workspace profile',
        action: () => navigate('/settings'),
      },
      {
        id: 'toggle-theme',
        label: 'Toggle light / dark theme',
        group: 'Actions',
        icon: Moon02Icon,
        keywords: 'appearance dark light mode',
        action: toggleTheme,
      },
    ],
    [navigate, toggleTheme],
  )

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = useMemo(
    () =>
      commands.filter((command) =>
        `${command.label} ${command.group} ${command.keywords}`.toLowerCase().includes(normalizedQuery),
      ),
    [commands, normalizedQuery],
  )

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [normalizedQuery])

  function runCommand(command: Command) {
    onClose()
    command.action()
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="command-palette-title">
      <div className="modal-card overflow-hidden p-0">
        <h2 id="command-palette-title" className="sr-only">
          Command palette
        </h2>
        <div className="flex items-center gap-2.5 border-b border-line px-4">
          <HugeiconsIcon
            icon={Search01Icon}
            size={18}
            strokeWidth={1.8}
            className="flex-none text-ink-3"
            aria-hidden="true"
          />
          <input
            data-autofocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={
              filtered[activeIndex] ? `command-${filtered[activeIndex].id}` : undefined
            }
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActiveIndex((index) =>
                  filtered.length ? (index - 1 + filtered.length) % filtered.length : 0,
                )
              } else if (event.key === 'Enter') {
                event.preventDefault()
                const command = filtered[activeIndex]
                if (command) runCommand(command)
              } else if (event.key === 'Escape') {
                event.preventDefault()
                onClose()
              }
            }}
            placeholder="Search pages and actions…"
            autoComplete="off"
            spellCheck={false}
            className="h-14 w-full bg-transparent text-sm text-ink placeholder:text-ink-3 focus:outline-none"
          />
        </div>

        {filtered.length > 0 ? (
          <div
            id="command-list"
            role="listbox"
            aria-label="Commands"
            className="max-h-[340px] overflow-y-auto overscroll-contain p-2"
          >
            {filtered.map((command, index) => {
              const active = index === activeIndex
              return (
                <button
                  key={command.id}
                  id={`command-${command.id}`}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => runCommand(command)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-left text-[13px] font-medium transition-colors duration-150',
                    active
                      ? 'bg-accent text-accent-contrast'
                      : 'text-ink-2 hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  <HugeiconsIcon
                    icon={command.icon}
                    size={17}
                    strokeWidth={1.8}
                    className="flex-none"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1 truncate">{command.label}</span>
                  <span
                    className={cn(
                      'flex-none text-[11px]',
                      active ? 'text-accent-contrast/75' : 'text-ink-3',
                    )}
                  >
                    {command.group}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium text-ink">No matching commands</p>
            <p className="mt-1 text-[12px] text-ink-3">
              Try “agents”, “documents”, “theme” or “playground”.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[11px] text-ink-3">
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-sans">↑↓</kbd>
            Navigate
            <kbd className="ml-2 rounded border border-line bg-surface-2 px-1.5 py-0.5 font-sans">
              ↵
            </kbd>
            Select
          </span>
          <span className="hidden sm:inline">Esc to close</span>
        </div>
      </div>
    </Modal>
  )
}
