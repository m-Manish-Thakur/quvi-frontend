import { HugeiconsIcon } from '@hugeicons/react'
import { FileSearchIcon } from '@hugeicons/core-free-icons'
import { TonePill } from '../../components/TonePill'
import type { SourceChunk } from '../chat/mockChatData'

export interface LastAnswer {
  question: string
  sources: SourceChunk[]
}

interface SourceChunksPanelProps {
  answer: LastAnswer | null
}

export function SourceChunksPanel({ answer }: SourceChunksPanelProps) {
  const chunkCount = answer?.sources.length ?? 0

  return (
    <section
      className="solid-panel overflow-hidden rounded-panel xl:self-start"
      aria-labelledby="source-chunks-title"
    >
      <div className="border-b border-line px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex size-9 flex-none items-center justify-center rounded-tile bg-accent-soft text-accent"
              aria-hidden="true"
            >
              <HugeiconsIcon icon={FileSearchIcon} size={18} strokeWidth={1.8} />
            </span>
            <h2
              id="source-chunks-title"
              className="text-[16px] font-bold tracking-[-0.02em] text-ink"
            >
              Source chunks
            </h2>
          </div>
          {answer ? (
            <TonePill tone={chunkCount > 0 ? 'accent' : 'neutral'}>
              {chunkCount} {chunkCount === 1 ? 'chunk' : 'chunks'}
            </TonePill>
          ) : null}
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">
          {answer
            ? `Retrieved for “${answer.question}”`
            : 'The passages the agent used to write its latest answer.'}
        </p>
      </div>

      {!answer ? (
        <div className="flex flex-col items-center px-6 py-10 text-center">
              <span className="flex size-12 items-center justify-center rounded-tile border border-accent/20 bg-accent-soft text-accent">
            <HugeiconsIcon icon={FileSearchIcon} size={21} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <p className="mt-4 text-sm font-medium text-ink">No retrieval yet</p>
          <p className="mt-1 max-w-[32ch] text-[13px] leading-relaxed text-ink-2">
            Ask a question in the chat. Each chunk that shaped the answer is listed here with its
            source and match score.
          </p>
        </div>
      ) : chunkCount === 0 ? (
        <div className="px-5 py-8">
          <p className="text-sm font-medium text-ink">No chunks cleared the threshold</p>
          <p className="mt-1.5 max-w-[40ch] text-[13px] leading-relaxed text-ink-2">
            Nothing in the knowledge base matched “{answer.question}”, so the agent said it does not
            know instead of guessing.
          </p>
        </div>
      ) : (
        <>
          <ol className="divide-y divide-line">
            {answer.sources.map((source, index) => (
              <li key={source.id} className="px-5 py-4">
                <div className="flex items-start gap-3">
                  <span
                    className="brand-tile mt-px flex size-6 flex-none items-center justify-center rounded-lg text-[11.5px] font-bold tabular-nums"
                    aria-label={`Source ${index + 1}`}
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate text-[13.5px] font-medium leading-snug text-ink"
                      title={source.filename}
                    >
                      {source.filename}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-3">
                      <span>Page {source.page}</span>
                      <span className="size-1 rounded-full bg-line-strong" aria-hidden="true" />
                      <span>Match {Math.round(source.score * 100)}%</span>
                    </p>
                    <blockquote className="mt-2.5 border-l-2 border-accent/40 pl-3 text-[13px] leading-relaxed text-ink-2">
                      {source.excerpt}
                    </blockquote>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="border-t border-line px-5 py-3 text-[12px] leading-relaxed text-ink-3">
            Citations in the answer map to the numbers above.
          </p>
        </>
      )}
    </section>
  )
}
