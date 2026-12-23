import { HugeiconsIcon } from '@hugeicons/react'
import {
  AiChat02Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  File02Icon,
  MessageMultiple01Icon,
  SparklesIcon,
} from '@hugeicons/core-free-icons'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader'
import { ErrorPanel } from '../../components/StatePanels'
import { StatStrip } from '../../components/Stats'
import { UserAvatar } from '../../components/UserAvatar'
import { cn } from '../../lib/cn'
import { formatNumber, formatRelativeTime } from '../../lib/format'
import { useMockResource } from '../../lib/useMockResource'
import { mockAgent } from '../agents/mockAgent'
import { StatusPill } from '../documents/components/StatusPill'
import type { DocumentStatus } from '../documents/types'
import { loadOverview } from './mockOverview'
import { OverviewSkeleton } from './OverviewSkeleton'

const agentBase = `/agents/${mockAgent.id}`
const documentsPath = `${agentBase}/documents`
const playgroundPath = `${agentBase}/playground`
const conversationsPath = `${agentBase}/conversations`
const installPath = `${agentBase}/install`

const ATTENTION_ORDER: Record<DocumentStatus, number> = {
  failed: 0,
  processing: 1,
  queued: 2,
  ready: 3,
}

export function OverviewPage() {
  const { status, data, retry } = useMockResource(loadOverview)

  const documents = data?.documents ?? []
  const conversations = data?.conversations ?? []
  const readyCount = documents.filter((document) => document.status === 'ready').length
  const attentionDocuments = documents
    .filter((document) => document.status !== 'ready')
    .sort((a, b) => ATTENTION_ORDER[a.status] - ATTENTION_ORDER[b.status])
  const hasDocuments = documents.length > 0
  const hasConversations = (data?.totalConversations ?? 0) > 0

  const checklist = [
    {
      title: 'Create your agent',
      description: `${mockAgent.name} is live for ${mockAgent.companyName}.`,
      done: true,
      actionLabel: 'Agent settings',
      to: agentBase,
    },
    {
      title: 'Upload documents',
      description:
        readyCount > 0
          ? `${readyCount} of ${documents.length} documents are ready to answer.`
          : 'Upload your first policy, guide or FAQ.',
      done: readyCount > 0,
      actionLabel: 'Knowledge base',
      to: documentsPath,
    },
    {
      title: 'Test an answer in the Playground',
      description: hasConversations
        ? 'Answers come back with the source chunks attached.'
        : 'Ask a question and check the cited sources.',
      done: hasConversations,
      actionLabel: 'Open Playground',
      to: playgroundPath,
    },
    {
      title: 'Install the widget on your site',
      description: 'Paste the embed snippet and allow the domains that can host it.',
      done: false,
      actionLabel: 'Open Install',
      to: installPath,
    },
  ]
  const completedCount = checklist.filter((step) => step.done).length
  const progressPercent = Math.round((completedCount / checklist.length) * 100)
  const nextStepIndex = checklist.findIndex((step) => !step.done)

  return (
    <div className="page-enter">
      <PageHeader
        title="Overview"
        description={`What ${mockAgent.name} knows, how it answers and what is left to set up.`}
        actions={
          <Link to={playgroundPath} className="btn btn-secondary w-full sm:w-auto">
            <HugeiconsIcon icon={AiChat02Icon} size={17} strokeWidth={1.7} aria-hidden="true" />
            Open Playground
          </Link>
        }
      />

      {status === 'loading' && <OverviewSkeleton />}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Overview didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <div className="mt-6 space-y-6">
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
            <section
              className="solid-panel overflow-hidden rounded-panel"
              aria-labelledby="setup-checklist-title"
            >
              <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div>
                  <h2
                    id="setup-checklist-title"
                    className="text-base font-semibold tracking-[-0.01em] text-ink"
                  >
                    Set up your agent
                  </h2>
                  <p className="mt-1 text-sm text-ink-2">
                    {completedCount} of {checklist.length} steps complete
                  </p>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-line sm:w-32"
                  role="progressbar"
                  aria-label="Setup progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressPercent}
                >
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <ol className="divide-y divide-line">
                {checklist.map((step, index) => {
                  const isNext = index === nextStepIndex
                  return (
                    <li
                      key={step.title}
                      className={cn(
                        'flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:px-5',
                        isNext && 'bg-gold-soft',
                      )}
                    >
                      {step.done ? (
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          size={20}
                          strokeWidth={1.8}
                          className="flex-none text-success"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="flex size-5 flex-none items-center justify-center rounded-full border border-line-strong text-[11px] font-medium text-ink-3"
                          aria-hidden="true"
                        >
                          {index + 1}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-ink">
                          {step.title}
                          {step.done ? <span className="sr-only"> (complete)</span> : null}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">
                          {step.description}
                        </p>
                      </div>
                      <Link
                        to={step.to}
                        className={cn(
                          'btn h-9 w-fit flex-none px-3 text-[13px]',
                          isNext ? 'btn-primary' : 'btn-secondary',
                        )}
                      >
                        {step.actionLabel}
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={15}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </section>

            <StatStrip
              label="Workspace summary"
              layout="stacked"
              items={[
                { label: 'Documents', value: formatNumber(documents.length), icon: File02Icon },
                { label: 'Ready', value: formatNumber(readyCount), icon: CheckmarkCircle02Icon },
                {
                  label: 'Conversations',
                  value: formatNumber(data.totalConversations),
                  icon: MessageMultiple01Icon,
                },
                {
                  label: 'Answered from docs',
                  value: `${data.answeredFromDocsPercent}%`,
                  icon: SparklesIcon,
                },
              ]}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <section
              className="solid-panel overflow-hidden rounded-panel"
              aria-labelledby="recent-conversations-title"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
                <h2
                  id="recent-conversations-title"
                  className="text-base font-semibold tracking-[-0.01em] text-ink"
                >
                  Recent conversations
                </h2>
                <Link
                  to={conversationsPath}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
                >
                  View all
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>

              {conversations.length > 0 ? (
                <ul className="divide-y divide-line">
                  {conversations.slice(0, 4).map((conversation) => (
                    <li
                      key={conversation.id}
                      className="flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-surface-2 sm:px-5"
                    >
                      <UserAvatar
                        seed={conversation.visitorEmail}
                        name={conversation.visitorName}
                        className="size-8"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-medium text-ink">
                          {conversation.subject}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-ink-3">
                          {conversation.visitorName}, {conversation.messageCount} messages
                        </p>
                      </div>
                      <span className="flex-none text-xs tabular-nums text-ink-3">
                        {formatRelativeTime(conversation.updatedAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-8 text-center sm:px-5">
                  <p className="text-sm font-medium text-ink">No conversations yet</p>
                  <p className="mx-auto mt-1 max-w-[40ch] text-[13px] leading-relaxed text-ink-2">
                    Test the agent in the Playground or install the widget to start collecting
                    chats.
                  </p>
                  <Link to={playgroundPath} className="btn btn-secondary mt-4 h-9 px-3 text-[13px]">
                    Open Playground
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </section>

            <section
              className="solid-panel overflow-hidden rounded-panel"
              aria-labelledby="needs-attention-title"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
                <h2
                  id="needs-attention-title"
                  className="text-base font-semibold tracking-[-0.01em] text-ink"
                >
                  Needs attention
                </h2>
                <Link
                  to={documentsPath}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
                >
                  Knowledge base
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>

              {attentionDocuments.length > 0 ? (
                <ul className="divide-y divide-line">
                  {attentionDocuments.slice(0, 4).map((document) => (
                    <li key={document.id} className="px-4 py-3 sm:px-5">
                      <div className="flex items-start justify-between gap-3">
                        <p
                          className="min-w-0 truncate text-[13.5px] font-medium text-ink"
                          title={document.filename}
                        >
                          {document.filename}
                        </p>
                        <StatusPill status={document.status} />
                      </div>
                      <p className="mt-1 text-xs leading-snug text-ink-3">
                        {document.status === 'failed'
                          ? (document.failureReason ?? 'Parsing failed.')
                          : document.status === 'processing'
                            ? 'Parsing and embedding chunks now.'
                            : 'Waiting in the processing queue.'}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-8 text-center sm:px-5">
                  <p className="text-sm font-medium text-ink">
                    {hasDocuments ? 'Nothing needs attention' : 'No documents yet'}
                  </p>
                  <p className="mx-auto mt-1 max-w-[38ch] text-[13px] leading-relaxed text-ink-2">
                    {hasDocuments
                      ? 'Every document is parsed and ready to answer.'
                      : 'Upload a policy, guide or FAQ so the agent has something to cite.'}
                  </p>
                  {!hasDocuments && (
                    <Link to={documentsPath} className="btn btn-secondary mt-4 h-9 px-3 text-[13px]">
                      Upload documents
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={15}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  )
}
