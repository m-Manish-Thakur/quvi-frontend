import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CodeIcon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useToast } from '../../../components/Toast'
import type { AgentRecord } from '../../agents/mockAgents'

interface EmbedSnippetPanelProps {
  agent: AgentRecord
}

export function EmbedSnippetPanel({ agent }: EmbedSnippetPanelProps) {
  const { showToast } = useToast()
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | null>(null)

  const snippet = `<script src="https://yourapp.com/widget.js" data-agent-id="${agent.id}" async></script>`

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current)
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      showToast('Embed snippet copied')
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current)
      resetTimer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      showToast('Could not copy automatically. Select the snippet and copy it manually.', 'danger')
    }
  }

  return (
    <section
      className="solid-panel overflow-hidden rounded-panel"
      aria-labelledby="embed-snippet-title"
    >
      <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div className="flex items-start gap-3">
          <span
            className="flex size-10 flex-none items-center justify-center rounded-tile bg-accent-soft text-accent"
            aria-hidden="true"
          >
            <HugeiconsIcon icon={CodeIcon} size={18} strokeWidth={1.9} />
          </span>
          <div>
            <h2
              id="embed-snippet-title"
              className="text-[18px] font-bold tracking-[-0.02em] text-ink"
            >
              Embed snippet
            </h2>
            <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-ink-2">
              Paste this before the closing body tag on every page where the widget should appear.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-primary w-full flex-none sm:w-auto"
          onClick={() => void handleCopy()}
        >
          <HugeiconsIcon
            icon={copied ? Tick02Icon : Copy01Icon}
            size={17}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          {copied ? 'Copied' : 'Copy snippet'}
        </button>
      </div>

      <div className="px-5 py-5 sm:px-6 sm:py-6">
        <pre className="code-block" tabIndex={0} aria-label={`Embed snippet for ${agent.name}`}>
          <code>{snippet}</code>
        </pre>
        <p className="mt-3.5 text-[12.5px] leading-relaxed text-ink-3">
          The snippet carries this agent&apos;s ID, so you can add more agents later without
          changing the script URL.
        </p>
      </div>
    </section>
  )
}
