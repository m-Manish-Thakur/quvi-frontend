import type { ReactNode } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { AlertCircleIcon, RefreshIcon } from '@hugeicons/core-free-icons'
import { cn } from '../lib/cn'

interface EmptyStateProps {
  icon: IconSvgElement
  title: string
  description: string
  children?: ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, children, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center px-6 py-12 text-center sm:py-16', className)}>
      <span className="flex size-12 items-center justify-center rounded-tile border border-accent/20 bg-accent-soft text-accent">
        <HugeiconsIcon icon={icon} size={24} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-xl font-semibold leading-tight tracking-[-0.01em] text-ink">
        {title}
      </h2>
      <p className="mt-2 max-w-[46ch] text-pretty text-sm leading-relaxed text-ink-2">
        {description}
      </p>
      {children ? <div className="mt-5 flex flex-col items-center gap-3">{children}</div> : null}
    </div>
  )
}

interface ErrorPanelProps {
  title?: string
  description?: string
  retryLabel?: string
  onRetry: () => void
  className?: string
}

export function ErrorPanel({
  title = "Something didn't load",
  description = 'The request timed out before it reached your workspace. Nothing was changed.',
  retryLabel = 'Try again',
  onRetry,
  className,
}: ErrorPanelProps) {
  return (
    <div
      className={cn(
        'solid-panel rounded-panel px-6 py-12 text-center sm:py-16',
        className,
      )}
    >
      <span className="mx-auto flex size-12 items-center justify-center rounded-tile border border-danger/20 bg-danger-soft text-danger">
        <HugeiconsIcon icon={AlertCircleIcon} size={24} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-xl font-semibold leading-tight tracking-[-0.01em] text-ink">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-[44ch] text-pretty text-sm leading-relaxed text-ink-2">
        {description}
      </p>
      <button type="button" className="btn btn-primary mt-5" onClick={onRetry}>
        <HugeiconsIcon icon={RefreshIcon} size={16} strokeWidth={1.9} aria-hidden="true" />
        {retryLabel}
      </button>
    </div>
  )
}

interface FormSkeletonProps {
  fields?: number
  className?: string
}

export function FormSkeleton({ fields = 4, className }: FormSkeletonProps) {
  return (
    <div className={cn('solid-panel rounded-panel p-5 sm:p-7', className)} aria-busy="true">
      <p role="status" className="sr-only">
        Loading form
      </p>
      <div className="skeleton h-5 w-40" />
      <div className="skeleton mt-2.5 h-3.5 w-72 max-w-full" />
      <div className="mt-7 space-y-5">
        {Array.from({ length: fields }, (_, index) => (
          <div key={index}>
            <div className="skeleton h-3.5 w-24" />
            <div className="skeleton mt-2.5 h-10 w-full rounded-control" />
          </div>
        ))}
      </div>
      <div className="mt-7 flex gap-2">
        <div className="skeleton h-10 w-28 rounded-control" />
        <div className="skeleton h-10 w-24 rounded-control" />
      </div>
    </div>
  )
}
