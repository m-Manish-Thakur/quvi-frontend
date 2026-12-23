import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Loading03Icon,
  RefreshIcon,
  SentIcon,
} from '@hugeicons/core-free-icons'
import { cn } from '../../lib/cn'
import { mockDelay } from '../../lib/mock'
import { ChatMessageBubble } from '../chat/ChatMessageBubble'
import {
  PLAYGROUND_SUGGESTIONS,
  createMockReply,
  type SourceChunk,
} from '../chat/mockChatData'
import type { AgentRecord } from '../agents/mockAgents'
import { getModelLabel } from '../agents/mockAgents'
import { SourceChunksPanel, type LastAnswer } from './SourceChunksPanel'

interface PlaygroundMessage {
  id: string
  sender: 'visitor' | 'agent'
  content: string
  sources?: SourceChunk[]
}

interface PlaygroundChatProps {
  agent: AgentRecord
}

export function PlaygroundChat({ agent }: PlaygroundChatProps) {
  const welcome: PlaygroundMessage = {
    id: 'welcome',
    sender: 'agent',
    content: agent.welcomeMessage || `Hi, I'm ${agent.name}. Ask me anything about your documents.`,
  }

  const [messages, setMessages] = useState<PlaygroundMessage[]>([welcome])
  const [draft, setDraft] = useState('')
  const [thinking, setThinking] = useState(false)
  const [lastAnswer, setLastAnswer] = useState<LastAnswer | null>(null)
  const messageCounter = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    container.scrollTop = container.scrollHeight
  }, [messages, thinking])

  const showSuggestions = messages.length === 1 && !thinking

  async function sendMessage(textOverride?: string) {
    const question = (textOverride ?? draft).trim()
    if (!question || thinking) return

    messageCounter.current += 1
    const visitorId = `visitor-${messageCounter.current}`
    setDraft('')
    setMessages((current) => [...current, { id: visitorId, sender: 'visitor', content: question }])
    setThinking(true)

    const reply = createMockReply(question)
    await mockDelay(900)

    messageCounter.current += 1
    setMessages((current) => [
      ...current,
      {
        id: `agent-${messageCounter.current}`,
        sender: 'agent',
        content: reply.content,
        sources: reply.sources,
      },
    ])
    setLastAnswer({ question, sources: reply.sources })
    setThinking(false)
    inputRef.current?.focus()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage()
    }
  }

  function resetChat() {
    if (thinking) return
    setMessages([welcome])
    setLastAnswer(null)
    setDraft('')
    inputRef.current?.focus()
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section
        className="solid-panel flex h-[500px] flex-col overflow-hidden rounded-panel sm:h-[560px] xl:h-[640px]"
        aria-label={`Test chat with ${agent.name}`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="brand-tile flex size-10 flex-none items-center justify-center rounded-tile pb-px text-[18px] font-bold leading-none"
              aria-hidden="true"
            >
              Q
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-[15px] font-bold tracking-[-0.02em] text-ink">
                {agent.name}
              </h2>
              <p className="mt-0.5 truncate text-xs text-ink-3">
                Test session. {getModelLabel(agent.model)}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost h-9 flex-none px-3 text-[13px]"
            onClick={resetChat}
            disabled={messages.length <= 1 || thinking}
          >
            <HugeiconsIcon icon={RefreshIcon} size={15} strokeWidth={1.8} aria-hidden="true" />
            New chat
          </button>
        </div>

        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          tabIndex={0}
          role="region"
          aria-label="Conversation"
        >
          <div className="flex flex-col gap-4 px-4 py-5 sm:px-5">
            {messages.map((message) => (
              <ChatMessageBubble
                key={message.id}
                sender={message.sender}
                content={message.content}
                sources={message.sources}
              />
            ))}

            {showSuggestions && (
              <div className="mt-1 sm:pl-10">
                <p className="text-xs font-medium text-ink-3">Try asking</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {PLAYGROUND_SUGGESTIONS.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => void sendMessage(suggestion)}
                        className="group flex w-full items-center justify-between gap-3 rounded-control border border-line bg-surface px-3 py-2.5 text-left text-[13.5px] leading-snug text-ink-2 transition-colors duration-150 hover:border-accent hover:text-ink"
                      >
                        <span>{suggestion}</span>
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={15}
                          strokeWidth={2}
                          className="flex-none text-ink-3 transition-colors duration-150 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {thinking && (
              <div className="flex items-start gap-3" role="status">
                <span
                  className="brand-tile mt-0.5 flex size-8 flex-none items-center justify-center rounded-tile pb-px text-[15px] font-bold leading-none"
                  aria-hidden="true"
                >
                  Q
                </span>
                <span className="inline-flex items-center gap-2 rounded-control border border-line bg-surface-2 px-4 py-3 text-[13.5px] text-ink-2">
                  <HugeiconsIcon
                    icon={Loading03Icon}
                    size={15}
                    strokeWidth={1.9}
                    className="animate-[spin_0.9s_linear_infinite] text-accent"
                    aria-hidden="true"
                  />
                  Searching documents…
                </span>
              </div>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-line bg-surface p-3 sm:p-4"
        >
          <div className="flex items-end gap-2">
            <label htmlFor="playground-input" className="sr-only">
              Ask a question
            </label>
            <textarea
              ref={inputRef}
              id="playground-input"
              name="question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Ask a question about your documents…"
              autoComplete="off"
              aria-describedby="playground-input-hint"
              className={cn(
                'min-h-[42px] max-h-32 flex-1 resize-none rounded-control border border-line-strong bg-surface px-3 py-2.5',
                'text-sm leading-relaxed text-ink placeholder:text-ink-3',
                'transition-colors duration-150',
                'focus:border-accent focus:outline-2 focus:outline-offset-1 focus:outline-accent',
              )}
            />
            <button
              type="submit"
              className="btn btn-primary h-[42px] flex-none px-3.5"
              disabled={draft.trim().length === 0 || thinking}
            >
              <HugeiconsIcon icon={SentIcon} size={16} strokeWidth={1.8} aria-hidden="true" />
              Send
            </button>
          </div>
          <p
            id="playground-input-hint"
            className="mt-2 px-0.5 text-[12px] leading-relaxed text-ink-3"
          >
            Enter sends, Shift+Enter adds a new line. Nothing here is shown to visitors.
          </p>
        </form>
      </section>

      <SourceChunksPanel answer={lastAnswer} />
    </div>
  )
}
