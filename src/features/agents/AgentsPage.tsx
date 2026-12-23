import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Add01Icon,
  ArrowRight01Icon,
  FilterRemoveIcon,
  InformationCircleIcon,
  Robot01Icon,
  Search01Icon,
} from '@hugeicons/core-free-icons'
import { Link } from 'react-router-dom'
import { FilterChips } from '../../components/FilterChips'
import { PageHeader } from '../../components/PageHeader'
import { SearchField } from '../../components/SearchField'
import { EmptyState, ErrorPanel } from '../../components/StatePanels'
import { useToast } from '../../components/Toast'
import { TonePill } from '../../components/TonePill'
import { cn } from '../../lib/cn'
import { formatNumber } from '../../lib/format'
import { useMockResource } from '../../lib/useMockResource'
import { CreateAgentDialog, type CreateAgentInput } from './components/CreateAgentDialog'
import { AgentsSkeleton } from './components/AgentsSkeleton'
import { mockAgent } from './mockAgent'
import {
  getModelOption,
  loadAgents,
  saveAgentRecord,
  type AgentRecord,
  type AgentStatus,
} from './mockAgents'

type AgentFilter = 'all' | AgentStatus

const FILTERS: Array<{ value: AgentFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'live', label: 'Live' },
  { value: 'draft', label: 'Draft' },
]

const ROW_COLUMNS =
  'grid-cols-[minmax(0,1fr)_auto_72px] gap-x-3 sm:gap-x-4 md:grid-cols-[minmax(0,1fr)_96px_112px_104px_72px] xl:grid-cols-[minmax(0,1fr)_96px_112px_104px_196px_72px]'

function createAgentRecord(input: CreateAgentInput): AgentRecord {
  const name = input.name.trim()
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'agent'
  const now = new Date().toISOString()

  return {
    id: `${slug}-${Date.now().toString(36).slice(-4)}`,
    name,
    companyName: mockAgent.companyName,
    role: input.role.trim(),
    status: 'draft',
    model: input.model,
    instructions:
      `You answer questions for ${mockAgent.companyName} using only the documents in this workspace. Lead with the answer and cite the document you used. If the documents do not cover something, say you don't know.`,
    welcomeMessage: `Hi, I'm ${name}. Ask me anything about ${mockAgent.companyName}.`,
    allowedDomains: [],
    documentCount: 0,
    readyDocumentCount: 0,
    conversationCount: 0,
    updatedAt: now,
    lastTestedAt: now,
  }
}

export function AgentsPage() {
  const { showToast } = useToast()
  const { status, data, retry, updateData } = useMockResource(loadAgents)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<AgentFilter>('all')
  const [createOpen, setCreateOpen] = useState(false)

  const agents = data ?? []
  const counts: Record<AgentFilter, number> = {
    all: agents.length,
    live: agents.filter((agent) => agent.status === 'live').length,
    draft: agents.filter((agent) => agent.status === 'draft').length,
  }

  const normalizedQuery = query.trim().toLowerCase()
  const visibleAgents = agents.filter(
    (agent) =>
      (filter === 'all' || agent.status === filter) &&
      (normalizedQuery.length === 0 ||
        agent.name.toLowerCase().includes(normalizedQuery) ||
        agent.role.toLowerCase().includes(normalizedQuery)),
  )

  function handleCreate(input: CreateAgentInput) {
    const newAgent = createAgentRecord(input)
    saveAgentRecord(newAgent)
    updateData((current) => [newAgent, ...current])
    setCreateOpen(false)
    setQuery('')
    setFilter('all')
    showToast(`${newAgent.name} created as a draft`)
  }

  function clearFilters() {
    setQuery('')
    setFilter('all')
  }

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Agents"
        description="Each agent has its own documents, instructions and widget. Open an agent to edit its knowledge and behaviour."
        actions={
          <button
            type="button"
            className="btn btn-primary w-full sm:w-auto"
            onClick={() => setCreateOpen(true)}
            disabled={status !== 'ready'}
          >
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
            Create agent
          </button>
        }
      />

      {status === 'loading' && <AgentsSkeleton />}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Agents didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <>
          {agents.length === 0 ? (
            <section className="solid-panel mt-6 overflow-hidden rounded-panel" aria-label="Agents">
              <EmptyState
                icon={Robot01Icon}
                title="No agents yet"
                description="Create your first agent, then upload the documents it should answer from."
              >
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setCreateOpen(true)}
                >
                  <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.8} aria-hidden="true" />
                  Create agent
                </button>
              </EmptyState>
            </section>
          ) : (
            <div className="mt-6 space-y-5">
              <section className="solid-panel rounded-panel" aria-label="Agents">
                <div className="flex flex-col gap-4 border-b border-line p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                  <SearchField
                    value={query}
                    onChange={setQuery}
                    placeholder="Search agents…"
                    ariaLabel="Search agents"
                    className="lg:max-w-xs"
                  />
                  <FilterChips
                    ariaLabel="Filter by status"
                    value={filter}
                    onChange={setFilter}
                    options={FILTERS.map((option) => ({ ...option, count: counts[option.value] }))}
                  />
                </div>

                <div
                  className={cn(
                    'hidden items-center border-b border-line bg-surface-2 px-4 py-2.5 text-[12px] font-semibold text-ink-3 sm:px-5 md:sticky md:top-14 md:z-20 md:grid',
                    ROW_COLUMNS,
                  )}
                  aria-hidden="true"
                >
                  <span>Agent</span>
                  <span>Status</span>
                  <span>Documents</span>
                  <span>Conversations</span>
                  <span className="hidden xl:block">Model</span>
                  <span />
                </div>

                {visibleAgents.length > 0 ? (
                  <ul className="divide-y divide-line">
                    {visibleAgents.map((agent) => {
                      const model = getModelOption(agent.model)
                      return (
                        <li
                          key={agent.id}
                          className={cn(
                            'grid items-center px-4 py-3.5 transition-colors duration-150 hover:bg-surface-2 sm:px-5',
                            ROW_COLUMNS,
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={cn(
                                'flex size-9 flex-none items-center justify-center rounded-tile border sm:size-10',
                                agent.status === 'live'
                                  ? 'brand-tile border-transparent'
                                  : 'border-line bg-surface-2 text-ink-2',
                              )}
                              aria-hidden="true"
                            >
                              <HugeiconsIcon icon={Robot01Icon} size={19} strokeWidth={1.6} />
                            </span>
                            <div className="min-w-0">
                              <p
                                className="truncate text-[14.5px] font-medium leading-snug text-ink"
                                title={agent.name}
                              >
                                {agent.name}
                              </p>
                              <p
                                className="mt-0.5 truncate text-xs leading-snug text-ink-3"
                                title={agent.role}
                              >
                                {agent.role}
                              </p>
                            </div>
                          </div>

                          <div className="max-w-[120px] sm:max-w-none">
                            <TonePill tone={agent.status === 'live' ? 'success' : 'neutral'}>
                              <span
                                className="size-1.5 rounded-full bg-current"
                                aria-hidden="true"
                              />
                              {agent.status === 'live' ? 'Live' : 'Draft'}
                            </TonePill>
                          </div>

                          <div className="hidden text-[13.5px] tabular-nums text-ink-2 md:block">
                            {agent.documentCount === 0 ? (
                              <>
                                <span aria-hidden="true" className="text-ink-3">
                                  —
                                </span>
                                <span className="sr-only">No documents</span>
                              </>
                            ) : (
                              <>
                                {agent.readyDocumentCount} of {agent.documentCount} ready
                              </>
                            )}
                          </div>

                          <div className="hidden text-[13.5px] tabular-nums text-ink-2 md:block">
                            <span className="sr-only">Conversations: </span>
                            {formatNumber(agent.conversationCount)}
                          </div>

                          <div className="hidden xl:block">
                            {model ? (
                              <>
                                <p className="truncate text-[13.5px] leading-snug text-ink">
                                  {model.label}
                                </p>
                                <p className="mt-0.5 text-xs leading-snug text-ink-3">
                                  {model.provider}
                                </p>
                              </>
                            ) : (
                              <p className="truncate text-[13.5px] text-ink-2">{agent.model}</p>
                            )}
                          </div>

                          <div className="flex justify-end">
                            <Link
                              to={`/agents/${agent.id}`}
                              className="btn btn-secondary h-9 gap-1 px-3 text-[13px]"
                              aria-label={`Open ${agent.name} settings`}
                            >
                              Open
                              <HugeiconsIcon
                                icon={ArrowRight01Icon}
                                size={14}
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <div className="px-6 py-14 text-center sm:py-16">
                    <span className="mx-auto flex size-12 items-center justify-center rounded-tile border border-accent/20 bg-accent-soft text-accent">
                      <HugeiconsIcon
                        icon={Search01Icon}
                        size={21}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                    <p className="mt-4 text-[15px] font-medium text-ink">
                      {normalizedQuery
                        ? `No agents match “${query.trim()}”`
                        : 'No agents in this view'}
                    </p>
                    <p className="mx-auto mt-1.5 max-w-[42ch] text-[13.5px] leading-relaxed text-ink-2">
                      {normalizedQuery
                        ? 'Try a shorter name or clear the status filter.'
                        : 'Choose another status, or clear the filters to see every agent.'}
                    </p>
                    <button type="button" className="btn btn-secondary mt-5" onClick={clearFilters}>
                      <HugeiconsIcon
                        icon={FilterRemoveIcon}
                        size={16}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      Clear filters
                    </button>
                  </div>
                )}
              </section>

              <p className="flex items-start gap-2 px-1 text-[12.5px] leading-relaxed text-ink-3">
                <HugeiconsIcon
                  icon={InformationCircleIcon}
                  size={15}
                  strokeWidth={1.7}
                  className="mt-0.5 flex-none"
                  aria-hidden="true"
                />
                <span>
                  New agents start as drafts. Open one to edit its instructions, model and welcome
                  message.
                </span>
              </p>
            </div>
          )}
        </>
      )}

      {createOpen && (
        <CreateAgentDialog onClose={() => setCreateOpen(false)} onCreate={handleCreate} />
      )}
    </div>
  )
}
