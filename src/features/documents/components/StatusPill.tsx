import { HugeiconsIcon } from '@hugeicons/react'
import {
  AlertCircleIcon,
  Clock01Icon,
  Loading03Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { TonePill, type PillTone } from '../../../components/TonePill'
import type { DocumentStatus } from '../types'

const STATUS_META: Record<DocumentStatus, { label: string; tone: PillTone }> = {
  ready: { label: 'Ready', tone: 'success' },
  processing: { label: 'Processing', tone: 'accent' },
  queued: { label: 'Queued', tone: 'neutral' },
  failed: { label: 'Failed', tone: 'danger' },
}

export function StatusPill({ status }: { status: DocumentStatus }) {
  const { label, tone } = STATUS_META[status]

  return (
    <TonePill tone={tone}>
      {status === 'ready' && (
        <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2} aria-hidden="true" />
      )}
      {status === 'processing' && (
        <HugeiconsIcon
          icon={Loading03Icon}
          size={13}
          strokeWidth={2}
          className="animate-[spin_0.9s_linear_infinite]"
          aria-hidden="true"
        />
      )}
      {status === 'queued' && (
        <HugeiconsIcon icon={Clock01Icon} size={13} strokeWidth={1.8} aria-hidden="true" />
      )}
      {status === 'failed' && (
        <HugeiconsIcon icon={AlertCircleIcon} size={13} strokeWidth={1.9} aria-hidden="true" />
      )}
      {label}
    </TonePill>
  )
}
