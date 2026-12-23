import { HugeiconsIcon } from '@hugeicons/react'
import { File02Icon } from '@hugeicons/core-free-icons'
import type { SourceChunk } from './mockChatData'

interface ChatMessageBubbleProps {
  sender: 'visitor' | 'agent'
  content: string
  sources?: SourceChunk[]
  showSources?: boolean
}

export function ChatMessageBubble({
  sender,
  content,
  sources,
  showSources = true,
}: ChatMessageBubbleProps) {
  if (sender === 'visitor') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] rounded-control bg-accent px-4 py-3 text-sm font-medium leading-relaxed text-accent-contrast sm:max-w-[75%]">
          <p className="whitespace-pre-line break-words">{content}</p>
        </div>
      </div>
    )
  }

  const visibleSources = showSources ? (sources ?? []) : []

  return (
    <div className="flex items-start gap-3">
      <span
        className="brand-tile mt-0.5 flex size-8 flex-none items-center justify-center rounded-tile pb-px text-[15px] font-bold leading-none"
        aria-hidden="true"
      >
        Q
      </span>
      <div className="min-w-0 max-w-[92%] sm:max-w-[84%]">
        <div className="rounded-control border border-line bg-surface-2 px-4 py-3 text-sm leading-relaxed text-ink">
          <p className="whitespace-pre-line break-words">{content}</p>
        </div>
        {visibleSources.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Sources used for this answer">
            {visibleSources.map((source) => (
              <li
                key={source.id}
                className="inline-flex max-w-full items-center gap-1.5 rounded-control border border-accent/20 bg-accent-soft px-2 py-1 text-xs font-medium text-accent"
              >
                <HugeiconsIcon
                  icon={File02Icon}
                  size={13}
                  strokeWidth={1.7}
                  className="flex-none"
                  aria-hidden="true"
                />
                <span className="truncate">{source.filename}</span>
                <span className="flex-none opacity-70">p. {source.page}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
