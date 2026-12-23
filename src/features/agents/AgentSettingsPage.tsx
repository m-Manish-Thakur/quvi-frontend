import { useCallback } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AiChat02Icon, ArrowLeft01Icon, Robot01Icon } from '@hugeicons/core-free-icons'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader'
import { EmptyState, ErrorPanel, FormSkeleton } from '../../components/StatePanels'
import { useToast } from '../../components/Toast'
import type { ViewState } from '../../lib/mock'
import { useMockResource } from '../../lib/useMockResource'
import { AgentSettingsForm } from './components/AgentSettingsForm'
import { loadAgentSettings, saveAgentRecord, type AgentRecord } from './mockAgents'

export function AgentSettingsPage() {
  const { agentId = '' } = useParams()
  const { showToast } = useToast()
  const load = useCallback(
    (viewState: ViewState | null) => loadAgentSettings(viewState, agentId),
    [agentId],
  )
  const { status, data, retry, updateData } = useMockResource(load)

  const agent = data?.agent ?? null
  const models = data?.models ?? []

  function handleSave(nextAgent: AgentRecord) {
    saveAgentRecord(nextAgent)
    updateData((current) => (current ? { ...current, agent: nextAgent } : current))
    showToast('Agent settings saved')
  }

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Agent settings"
        description={
          agent
            ? `How ${agent.name} introduces itself, which model writes its replies and the rules it follows when answering.`
            : 'How this agent introduces itself, which model writes its replies and the rules it follows when answering.'
        }
        actions={
          agent ? (
            <Link
              to={`/agents/${agent.id}/playground`}
              className="btn btn-secondary w-full sm:w-auto"
            >
              <HugeiconsIcon icon={AiChat02Icon} size={17} strokeWidth={1.7} aria-hidden="true" />
              Open Playground
            </Link>
          ) : undefined
        }
      />

      {status === 'loading' && <FormSkeleton fields={5} className="mt-6" />}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Agent settings didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <>
          {agent ? (
            <div className="mt-6">
              <AgentSettingsForm agent={agent} models={models} onSave={handleSave} />
            </div>
          ) : (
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
          )}
        </>
      )}
    </div>
  )
}
