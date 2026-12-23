import { useCallback } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, Robot01Icon } from '@hugeicons/core-free-icons'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader'
import { EmptyState, ErrorPanel } from '../../components/StatePanels'
import { useToast } from '../../components/Toast'
import type { ViewState } from '../../lib/mock'
import { useMockResource } from '../../lib/useMockResource'
import { loadAgentSettings, saveAgentRecord } from '../agents/mockAgents'
import { AllowedDomainsPanel } from './components/AllowedDomainsPanel'
import { EmbedSnippetPanel } from './components/EmbedSnippetPanel'
import { InstallSteps, ReadinessPanel } from './components/InstallPanels'
import { InstallSkeleton } from './InstallSkeleton'

export function InstallPage() {
  const { agentId = '' } = useParams()
  const { showToast } = useToast()
  const load = useCallback(
    (viewState: ViewState | null) => loadAgentSettings(viewState, agentId),
    [agentId],
  )
  const { status, data, retry, updateData } = useMockResource(load)
  const agent = data?.agent ?? null

  function handleAddDomain(domain: string) {
    if (!agent) return
    const nextAgent = {
      ...agent,
      allowedDomains: [...agent.allowedDomains, domain],
    }
    saveAgentRecord(nextAgent)
    updateData((current) => (current ? { ...current, agent: nextAgent } : current))
    showToast(`${domain} added to allowed domains`)
  }

  function handleRemoveDomain(domain: string) {
    if (!agent) return
    const nextAgent = {
      ...agent,
      allowedDomains: agent.allowedDomains.filter((item) => item !== domain),
    }
    saveAgentRecord(nextAgent)
    updateData((current) => (current ? { ...current, agent: nextAgent } : current))
    showToast(`${domain} removed from allowed domains`)
  }

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Install"
        description={
          agent
            ? `Add ${agent.name} to your website with one script tag, then choose which domains are allowed to load it.`
            : 'Add the agent to your website with one script tag and choose which domains may load it.'
        }
      />

      {status === 'loading' && <InstallSkeleton />}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Install settings didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <>
          {agent ? (
            <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
              <div className="space-y-5">
                <EmbedSnippetPanel agent={agent} />
                <InstallSteps />
              </div>
              <div className="space-y-5">
                <AllowedDomainsPanel
                  domains={agent.allowedDomains}
                  onAdd={handleAddDomain}
                  onRemove={handleRemoveDomain}
                />
                <ReadinessPanel agent={agent} />
              </div>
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
