import { useCallback, useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  AiChat02Icon,
  Alert02Icon,
  ArrowLeft01Icon,
  CodeIcon,
  FilterRemoveIcon,
  MessageMultiple01Icon,
  Robot01Icon,
  Search01Icon,
  SentIcon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { Link, useParams } from 'react-router-dom'
import { FilterChips } from '../../components/FilterChips'
import { PageHeader } from '../../components/PageHeader'
import { SearchField } from '../../components/SearchField'
import { EmptyState, ErrorPanel } from '../../components/StatePanels'
import { StatStrip } from '../../components/Stats'
import { TonePill } from '../../components/TonePill'
import { cn } from '../../lib/cn'
import { formatNumber, formatRelativeTime } from '../../lib/format'
import type { ViewState } from '../../lib/mock'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { useMockResource } from '../../lib/useMockResource'
import { getAgentRecord, type AgentRecord } from '../agents/mockAgents'
import {
  ConversationDetail,
  ConversationDetailDialog,
} from './components/ConversationDetail'
import { ConversationsSkeleton } from './components/ConversationsSkeleton'
import {
  loadConversations,
  type Conversation,
  type ConversationStatus,
} from './mockConversations'

interface ConversationsData {
  agent: AgentRecord | null
  conversations: Conversation[]
}

type ConversationFilter = 'all' | ConversationStatus

const FILTERS: Array<{ value: ConversationFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'needs-review', label: 'Needs review' },
]

const WIDE_QUERY = '(min-width: 1280px)'

export function ConversationsPage() {
  const { agentId = '' } = useParams()
  const isWide = useMediaQuery(WIDE_QUERY)
  const load = useCallback(
    async (viewState: ViewState | null): Promise<ConversationsData> => {
      const conversations = await loadConversations(viewState)
      return { agent: getAgentRecord(agentId), conversations }
    },
    [agentId],
  )
  const { status, data, retry } = useMockResource(load)

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<ConversationFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [dialogId, setDialogId] = useState<string | null>(null)

  useEffect(() => {
    if (isWide) setDialogId(null)
  }, [isWide])

  const agent = data?.agent ?? null
  const conversations = data?.conversations ?? []
  const counts: Record<ConversationFilter, number> = {
    all: conversations.length,
    resolved: conversations.filter((conversation) => conversation.status === 'resolved').length,
    'needs-review': conversations.filter((conversation) => conversation.status === 'needs-review')
      .length,
  }
  const messageCount = conversations.reduce(
    (total, conversation) => total + conversation.messageCount,
    0,
  )

  const normalizedQuery = query.trim().toLowerCase()
  const visibleConversations = conversations.filter(
    (conversation) =>
      (filter === 'all' || conversation.status === filter) &&
      (normalizedQuery.length === 0 ||
        conversation.subject.toLowerCase().includes(normalizedQuery) ||
        conversation.visitorName.toLowerCase().includes(normalizedQuery) ||
        conversation.visitorEmail.toLowerCase().includes(normalizedQuery)),
  )

  const selectedConversation = isWide
    ? (visibleConversations.find((conversation) => conversation.id === selectedId) ??
      visibleConversations[0] ??
      null)
    : null
  const dialogConversation = dialogId
    ? (conversations.find((conversation) => conversation.id === dialogId) ?? null)
    : null

  function handleSelect(conversationId: string) {
    if (isWide) {
      setSelectedId(conversationId)
    } else {
      setDialogId(conversationId)
    }
  }

  function clearFilters() {
    setQuery('')
    setFilter('all')
  }

  const agentBase = agent ? `/agents/${agent.id}` : `/agents/${agentId}`

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Conversations"
        description={
          agent
            ? `Every chat ${agent.name} has had with visitors through the widget, with the documents it cited. Test chats from the Playground are not included.`
            : 'Every chat the agent has had with visitors through the widget, with the documents it cited.'
        }
      />

      {status === 'loading' && <ConversationsSkeleton />}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Conversations didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <>
          {!agent ? (
            <section
              className="solid-panel mt-6 overflow-hidden rounded-panel"
              aria-label="Agent not found"
            >
              <EmptyState
                icon={Robot01Icon}
                title="Agent not found"
                description={`No agent matches “${agentId}”. It may have been removed, or the link points to a different workspace.`}
              >
                <Link to="/agents" className="btn btn-secondary">
                  <HugeiconsIcon
                    icon={ArrowLeft01Icon}
                    size={16}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  Back to agents
                </Link>
              </EmptyState>
            </section>
          ) : conversations.length === 0 ? (
            <section
              className="solid-panel mt-6 overflow-hidden rounded-panel"
              aria-label="Conversations"
            >
              <EmptyState
                icon={MessageMultiple01Icon}
                title="No conversations yet"
                description="Once visitors use the widget, their chats appear here with the sources behind each answer."
              >
                <div className="flex flex-col items-center gap-2.5 sm:flex-row">
                  <Link to={`${agentBase}/install`} className="btn btn-primary">
                    <HugeiconsIcon
                      icon={CodeIcon}
                      size={17}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    Open Install
                  </Link>
                  <Link to={`${agentBase}/playground`} className="btn btn-secondary">
                    <HugeiconsIcon
                      icon={AiChat02Icon}
                      size={17}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    Test in Playground
                  </Link>
                </div>
              </EmptyState>
            </section>
          ) : (
            <div className="mt-6 space-y-5">
              <StatStrip
                label="Conversation summary"
                items={[
                  {
                    label: 'Conversations',
                    value: formatNumber(conversations.length),
                    icon: MessageMultiple01Icon,
                  },
                  { label: 'Resolved', value: formatNumber(counts.resolved), icon: Tick02Icon },
                  {
                    label: 'Needs review',
                    value: formatNumber(counts['needs-review']),
                    icon: Alert02Icon,
                  },
                  { label: 'Messages', value: formatNumber(messageCount), icon: SentIcon },
                ]}
              />

              <section
                className="solid-panel overflow-hidden rounded-panel"
                aria-label="Conversation list"
              >
                <div className="grid xl:h-[680px] xl:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
                  <div className="flex min-h-0 min-w-0 flex-col border-line xl:border-r">
                    <div className="border-b border-line p-4 sm:p-5">
                      <SearchField
                        value={query}
                        onChange={setQuery}
                        placeholder="Search conversations…"
                        ariaLabel="Search conversations"
                      />
                      <div className="mt-3">
                        <FilterChips
                          ariaLabel="Filter conversations by status"
                          value={filter}
                          onChange={setFilter}
                          options={FILTERS.map((option) => ({
                            ...option,
                            count: counts[option.value],
                          }))}
                        />
                      </div>
                    </div>

                    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                      {visibleConversations.length > 0 ? (
                        <ul className="divide-y divide-line">
                          {visibleConversations.map((conversation) => {
                            const selectedRow = selectedConversation?.id === conversation.id
                            const resolved = conversation.status === 'resolved'
                            return (
                              <li key={conversation.id}>
                                <button
                                  type="button"
                                  onClick={() => handleSelect(conversation.id)}
                                  aria-current={selectedRow ? 'true' : undefined}
                                  aria-haspopup={isWide ? undefined : 'dialog'}
                                  className={cn(
                                    'block w-full px-4 py-3.5 text-left transition-colors duration-150 sm:px-5',
                                    selectedRow ? 'bg-accent-soft' : 'hover:bg-surface-2',
                                  )}
                                >
                                  <div className="flex items-baseline justify-between gap-3">
                                    <p className="min-w-0 truncate text-[13.5px] font-medium text-ink">
                                      {conversation.subject}
                                    </p>
                                    <span className="flex-none text-[11.5px] tabular-nums text-ink-3">
                                      {formatRelativeTime(conversation.updatedAt)}
                                    </span>
                                  </div>
                                  <div className="mt-1.5 flex items-center justify-between gap-3">
                                    <p className="min-w-0 truncate text-xs text-ink-3">
                                      <span className="text-ink-2">
                                        {conversation.visitorName}
                                      </span>
                                      <span aria-hidden="true">, </span>
                                      <span>{conversation.messageCount} messages</span>
                                    </p>
                                    <TonePill tone={resolved ? 'success' : 'warning'}>
                                      <HugeiconsIcon
                                        icon={resolved ? Tick02Icon : Alert02Icon}
                                        size={13}
                                        strokeWidth={2}
                                        aria-hidden="true"
                                      />
                                      {resolved ? 'Resolved' : 'Needs review'}
                                    </TonePill>
                                  </div>
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      ) : (
                        <div className="px-5 py-12 text-center">
                          <span className="mx-auto flex size-11 items-center justify-center rounded-tile border border-accent/20 bg-accent-soft text-accent">
                            <HugeiconsIcon
                              icon={Search01Icon}
                              size={19}
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </span>
                          <p className="mt-3.5 text-sm font-medium text-ink">
                            {normalizedQuery
                              ? `No conversations match “${query.trim()}”`
                              : 'No conversations in this view'}
                          </p>
                          <p className="mx-auto mt-1.5 max-w-[36ch] text-[13px] leading-relaxed text-ink-2">
                            {normalizedQuery
                              ? 'Try a visitor name, an email address or a shorter subject.'
                              : 'Choose another status, or clear the filters to see every conversation.'}
                          </p>
                          <button
                            type="button"
                            className="btn btn-secondary mt-4 h-9 px-3.5 text-[13px]"
                            onClick={clearFilters}
                          >
                            <HugeiconsIcon
                              icon={FilterRemoveIcon}
                              size={15}
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                            Clear filters
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="hidden min-h-0 min-w-0 flex-col xl:flex">
                    {selectedConversation ? (
                      <ConversationDetail conversation={selectedConversation} />
                    ) : (
                      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                        <span className="flex size-11 items-center justify-center rounded-tile border border-line bg-surface-2 text-ink-3">
                          <HugeiconsIcon
                            icon={MessageMultiple01Icon}
                            size={20}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </span>
                        <p className="mt-4 text-sm font-medium text-ink">
                          Select a conversation
                        </p>
                        <p className="mt-1 max-w-[32ch] text-[13px] leading-relaxed text-ink-2">
                          Its messages and the sources behind each answer will appear here.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              <p className="flex items-start gap-2 px-1 text-[12.5px] leading-relaxed text-ink-3">
                <HugeiconsIcon
                  icon={Alert02Icon}
                  size={15}
                  strokeWidth={1.7}
                  className="mt-0.5 flex-none"
                  aria-hidden="true"
                />
                <span>
                  Chats flagged for review are ones where the agent could not find a complete
                  answer in the documents.
                </span>
              </p>
            </div>
          )}
        </>
      )}

      {dialogConversation && (
        <ConversationDetailDialog
          conversation={dialogConversation}
          onClose={() => setDialogId(null)}
        />
      )}
    </div>
  )
}
