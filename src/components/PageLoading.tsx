import { HugeiconsIcon } from '@hugeicons/react'
import { Loading03Icon } from '@hugeicons/core-free-icons'
import { cn } from '../lib/cn'

interface PageLoadingProps {
  compact?: boolean
}

export function PageLoading({ compact = false }: PageLoadingProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center bg-canvas px-4',
        compact ? 'min-h-[50vh]' : 'min-h-dvh',
      )}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 rounded-control border border-line bg-surface px-4 py-3 text-sm font-medium text-ink-2">
        <HugeiconsIcon
          icon={Loading03Icon}
          size={17}
          strokeWidth={1.9}
          className="animate-[spin_0.9s_linear_infinite] text-ink"
          aria-hidden="true"
        />
        Loading workspace…
      </div>
    </div>
  )
}
