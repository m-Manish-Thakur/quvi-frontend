import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { cn } from '../lib/cn'

export interface StatItem {
  label: string
  value: string
  icon?: IconSvgElement
}

interface StatStripProps {
  items: StatItem[]
  label?: string
  className?: string
  layout?: 'grid' | 'stacked'
}

export function StatStrip({
  items,
  label = 'Summary',
  className,
  layout = 'grid',
}: StatStripProps) {
  return (
    <section
      className={cn(
        'self-start overflow-hidden rounded-panel border border-[var(--stats-border)] bg-[var(--stats-bg)] shadow-[var(--panel-shadow)]',
        className,
      )}
      aria-label={label}
    >
      <dl
        className={cn(
          'grid gap-px bg-[var(--stats-divider)]',
          layout === 'stacked'
            ? 'grid-cols-1'
            : items.length === 3
              ? 'grid-cols-2 sm:grid-cols-3'
              : 'grid-cols-2 lg:grid-cols-4',
        )}
      >
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 bg-[var(--stats-bg)] px-4 py-3.5 sm:px-5 sm:py-4"
          >
            <div className="min-w-0">
              <dt className="truncate text-xs font-medium text-white/70">{item.label}</dt>
              <dd className="mt-1.5 text-lg font-semibold leading-none tracking-[-0.01em] text-white tabular-nums">
                {item.value}
              </dd>
            </div>
            {item.icon ? (
              <span className="flex size-9 flex-none items-center justify-center rounded-tile bg-[var(--stats-icon-bg)] text-[var(--stats-icon-fg)]">
                <HugeiconsIcon icon={item.icon} size={17} strokeWidth={1.8} aria-hidden="true" />
              </span>
            ) : null}
          </div>
        ))}
      </dl>
    </section>
  )
}
