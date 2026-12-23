import { cn } from '../lib/cn'

export interface FilterOption<T extends string> {
  value: T
  label: string
  count: number
}

interface FilterChipsProps<T extends string> {
  options: Array<FilterOption<T>>
  value: T
  onChange: (value: T) => void
  ariaLabel: string
}

export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5 lg:mx-0 lg:px-0 lg:pb-0"
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex h-9 flex-none items-center gap-2 rounded-control border px-3 text-[13px] font-medium transition-colors duration-150',
              active
                ? 'border-accent bg-accent text-accent-contrast'
                : 'border-line bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink',
            )}
          >
            {option.label}
            <span
              className={cn('text-xs tabular-nums', active ? 'text-accent-contrast' : 'text-ink-3')}
            >
              {option.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
