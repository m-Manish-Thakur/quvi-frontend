import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

export type PillTone = 'success' | 'accent' | 'neutral' | 'warning' | 'danger'

const TONE_CLASSES: Record<PillTone, string> = {
  success: 'border-success/20 bg-success-soft text-success',
  accent: 'border-gold/40 bg-gold-soft text-gold-ink',
  neutral: 'border-line bg-surface-2 text-ink-2',
  warning: 'border-warning/25 bg-warning-soft text-warning',
  danger: 'border-danger/20 bg-danger-soft text-danger',
}

interface TonePillProps {
  tone: PillTone
  children: ReactNode
  className?: string
}

export function TonePill({ tone, children, className }: TonePillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[12.5px] font-semibold leading-none',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
