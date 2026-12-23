import { useCallback } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, Robot01Icon, SlidersHorizontalIcon } from '@hugeicons/core-free-icons'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader'
import { EmptyState, ErrorPanel } from '../../components/StatePanels'
import type { ViewState } from '../../lib/mock'
import { useMockResource } from '../../lib/useMockResource'
import { loadAgentSettings } from '../agents/mockAgents'
import { PlaygroundChat } from './PlaygroundChat'
import { PlaygroundSkeleton } from './PlaygroundSkeleton'

export function PlaygroundPage() {
  const { agentId = '' } = useParams()
  const load = useCallback(
    (viewState: ViewState | null) => loadAgentSettings(viewState, agentId),
    [agentId],
  )
  const { status, data, retry } = useMockResource(load)
  const agent = data?.agent ?? null

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Playground"
        description={
          agent
            ? `Ask ${agent.name} anything and inspect the document chunks behind each answer. Test chats stay here and never reach visitors.`
            : 'Ask the agent anything and inspect the document chunks behind each answer.'
        }
        actions={
          agent ? (
            <Link
              to={`/agents/${agent.id}`}
              className="btn btn-secondary w-full sm:w-auto"
            >
              <HugeiconsIcon
                icon={SlidersHorizontalIcon}
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
              />
              Edit agent settings
            </Link>
          ) : undefined
        }
      />

      {status === 'loading' && (
        <div className="mt-6">
          <PlaygroundSkeleton />
        </div>
      )}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Playground didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <div className="mt-6">
          {agent ? (
            <PlaygroundChat key={agent.id} agent={agent} />
          ) : (
            <section
              className="solid-panel overflow-hidden rounded-panel"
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
          )}
        </div>
      )}
    </div>
  )
}
