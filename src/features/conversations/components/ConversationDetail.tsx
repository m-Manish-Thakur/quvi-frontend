import { HugeiconsIcon } from '@hugeicons/react'
import { Alert02Icon, Cancel01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { Modal } from '../../../components/Modal'
import { TonePill } from '../../../components/TonePill'
import { UserAvatar } from '../../../components/UserAvatar'
import { formatRelativeTime } from '../../../lib/format'
import { ChatMessageBubble } from '../../chat/ChatMessageBubble'
import type { Conversation, ConversationStatus } from '../mockConversations'

function StatusBadge({ status }: { status: ConversationStatus }) {
  const resolved = status === 'resolved'
  return (
    <TonePill tone={resolved ? 'success' : 'warning'} className="flex-none">
      <HugeiconsIcon
        icon={resolved ? Tick02Icon : Alert02Icon}
        size={13}
        strokeWidth={2}
        aria-hidden="true"
      />
      {resolved ? 'Resolved' : 'Needs review'}
    </TonePill>
  )
}

function VisitorSummary({ conversation }: { conversation: Conversation }) {
  return (
    <div className="mt-3.5 flex items-center gap-2.5">
      <UserAvatar
        seed={conversation.visitorEmail}
        name={conversation.visitorName}
        className="size-9"
      />
      <div className="min-w-0">
        <p className="truncate text-[13px] font-medium leading-snug text-ink">
          {conversation.visitorName}
        </p>
        <p className="truncate text-xs leading-snug text-ink-3">{conversation.visitorEmail}</p>
      </div>
    </div>
  )
}

function MetaLine({ conversation }: { conversation: Conversation }) {
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
      <span>Widget chat</span>
      <span className="size-1 rounded-full bg-line-strong" aria-hidden="true" />
      <span>{conversation.messageCount} messages</span>
      <span className="size-1 rounded-full bg-line-strong" aria-hidden="true" />
      <span>{formatRelativeTime(conversation.updatedAt)}</span>
    </p>
  )
}

function ReviewCallout() {
  return (
    <div className="flex items-start gap-2.5 rounded-control border border-warning/25 bg-warning-soft px-3.5 py-3 text-[13px] leading-relaxed text-ink-2">
      <HugeiconsIcon
        icon={Alert02Icon}
        size={16}
        strokeWidth={1.8}
        className="mt-0.5 flex-none text-warning"
        aria-hidden="true"
      />
      <p>
        <span className="font-medium text-ink">Flagged for review.</span> The agent could not
        ground every part of this answer in the documents.
      </p>
    </div>
  )
}

function ConversationThread({ conversation }: { conversation: Conversation }) {
  return (
    <div className="flex flex-col gap-4 px-5 py-5 sm:px-6">
      {conversation.status === 'needs-review' ? <ReviewCallout /> : null}
      {conversation.messages.map((message) => (
        <ChatMessageBubble
          key={message.id}
          sender={message.sender}
          content={message.content}
          sources={message.sources}
        />
      ))}
    </div>
  )
}

export function ConversationDetail({ conversation }: { conversation: Conversation }) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="border-b border-line px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">
            {conversation.subject}
          </h2>
          <StatusBadge status={conversation.status} />
        </div>
        <VisitorSummary conversation={conversation} />
        <MetaLine conversation={conversation} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <ConversationThread conversation={conversation} />
      </div>
    </div>
  )
}

interface ConversationDetailDialogProps {
  conversation: Conversation
  onClose: () => void
}

export function ConversationDetailDialog({ conversation, onClose }: ConversationDetailDialogProps) {
  return (
    <Modal open onClose={onClose} labelledBy="conversation-dialog-title">
      <div className="modal-card">
        <div className="border-b border-line px-5 pb-4 pt-5 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <h2
              id="conversation-dialog-title"
              className="min-w-0 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink"
            >
              {conversation.subject}
            </h2>
            <button
              type="button"
              className="icon-btn -mr-1.5 -mt-1.5 flex-none"
              onClick={onClose}
              aria-label="Close conversation"
            >
              <HugeiconsIcon
                icon={Cancel01Icon}
                size={20}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
            <StatusBadge status={conversation.status} />
            <span className="text-xs text-ink-3">
              Widget chat, {conversation.messageCount} messages,{' '}
              {formatRelativeTime(conversation.updatedAt)}
            </span>
          </div>
          <VisitorSummary conversation={conversation} />
        </div>
        <div className="max-h-[55vh] overflow-y-auto overscroll-contain">
          <ConversationThread conversation={conversation} />
        </div>
      </div>
    </Modal>
  )
}
