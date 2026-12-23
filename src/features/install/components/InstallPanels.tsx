import { HugeiconsIcon } from '@hugeicons/react'
import { Alert02Icon, ArrowRight01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { Link } from 'react-router-dom'
import type { AgentRecord } from '../../agents/mockAgents'

interface ReadinessPanelProps {
  agent: AgentRecord
}

export function InstallSteps() {
  const steps = [
    {
      title: 'Copy the snippet',
      description: 'Use the button above to copy the script tag with this agent ID.',
    },
    {
      title: 'Paste it before the closing body tag',
      description: 'Add it to your site template or tag manager so it loads on every page.',
    },
    {
      title: 'Allow your domain',
      description: 'Add each host that will show the widget. Localhost works without listing it.',
    },
  ]

  return (
    <section
      className="solid-panel overflow-hidden rounded-panel"
      aria-labelledby="install-steps-title"
    >
      <div className="border-b border-line px-5 py-4 sm:px-6 sm:py-5">
        <h2
          id="install-steps-title"
          className="text-[18px] font-bold tracking-[-0.02em] text-ink"
        >
          Install steps
        </h2>
        <p className="mt-1 text-sm text-ink-2">Three steps from snippet to a live widget.</p>
      </div>
      <ol className="divide-y divide-line">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-4 px-5 py-4 sm:px-6">
            <span
              className="brand-tile flex size-8 flex-none items-center justify-center rounded-tile text-[12.5px] font-bold"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-[14.5px] font-medium text-ink">{step.title}</p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

interface ReadinessItem {
  key: string
  done: boolean
  title: string
  description: string
  actionLabel?: string
  to?: string
}

export function ReadinessPanel({ agent }: ReadinessPanelProps) {
  const agentBase = `/agents/${agent.id}`
  const items: ReadinessItem[] = []

  if (agent.status === 'live') {
    items.push({
      key: 'status',
      done: true,
      title: `${agent.name} is live`,
      description: 'Visitors can start a chat as soon as the widget loads.',
      actionLabel: 'Settings',
      to: agentBase,
    })
  } else {
    items.push({
      key: 'status',
      done: false,
      title: `${agent.name} is still a draft`,
      description: 'Publish the agent from its settings before installing the widget.',
      actionLabel: 'Open settings',
      to: agentBase,
    })
  }

  if (agent.documentCount === 0) {
    items.push({
      key: 'documents',
      done: false,
      title: 'No documents uploaded',
      description: 'The agent will only say it does not know until it has documents to read.',
      actionLabel: 'Knowledge base',
      to: `${agentBase}/documents`,
    })
  } else if (agent.readyDocumentCount === agent.documentCount) {
    items.push({
      key: 'documents',
      done: true,
      title: `${agent.readyDocumentCount} of ${agent.documentCount} documents ready`,
      description: 'Every uploaded file is parsed and searchable.',
      actionLabel: 'Knowledge base',
      to: `${agentBase}/documents`,
    })
  } else {
    items.push({
      key: 'documents',
      done: false,
      title: `${agent.readyDocumentCount} of ${agent.documentCount} documents ready`,
      description: 'Answers skip files that are still processing, queued or failed.',
      actionLabel: 'Knowledge base',
      to: `${agentBase}/documents`,
    })
  }

  if (agent.allowedDomains.length === 0) {
    items.push({
      key: 'domains',
      done: false,
      title: 'No allowed domains yet',
      description: 'Add the domain that hosts your site before going live.',
    })
  } else {
    const count = agent.allowedDomains.length
    items.push({
      key: 'domains',
      done: true,
      title: `${count} allowed ${count === 1 ? 'domain' : 'domains'}`,
      description: 'The widget refuses to load anywhere else.',
    })
  }

  return (
    <section
      className="solid-panel overflow-hidden rounded-panel"
      aria-labelledby="readiness-title"
    >
      <div className="border-b border-line px-5 py-4 sm:px-6 sm:py-5">
        <h2
          id="readiness-title"
          className="text-[18px] font-bold tracking-[-0.02em] text-ink"
        >
          Before you install
        </h2>
        <p className="mt-1 text-sm text-ink-2">A quick check that the widget has what it needs.</p>
      </div>
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.key} className="flex items-start gap-3 px-5 py-3.5 sm:px-6">
            <span
              className={
                item.done
                  ? 'flex size-7 flex-none items-center justify-center rounded-tile bg-success-soft text-success'
                  : 'flex size-7 flex-none items-center justify-center rounded-tile bg-warning-soft text-warning'
              }
              aria-hidden="true"
            >
              <HugeiconsIcon
                icon={item.done ? Tick02Icon : Alert02Icon}
                size={15}
                strokeWidth={1.9}
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-medium leading-snug text-ink">
                {item.title}
                <span className="sr-only">{item.done ? ' (ready)' : ' (needs attention)'}</span>
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-2">{item.description}</p>
            </div>
            {item.to && item.actionLabel ? (
              <Link
                to={item.to}
                className="group inline-flex flex-none items-center gap-1 text-[12.5px] font-semibold text-accent hover:underline"
              >
                {item.actionLabel}
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={13}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
