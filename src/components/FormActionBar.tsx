import { HugeiconsIcon } from '@hugeicons/react'
import {
  AlertCircleIcon,
  Loading03Icon,
  RefreshIcon,
  SaveIcon,
} from '@hugeicons/core-free-icons'
import { formatRelativeTime } from '../lib/format'

interface FormActionBarProps {
  dirty: boolean
  saving: boolean
  saved: boolean
  updatedAt: string | null
  autosaved?: boolean
  onDiscard: () => void
}

export function FormActionBar({
  dirty,
  saving,
  saved,
  updatedAt,
  autosaved = false,
  onDiscard,
}: FormActionBarProps) {
  const statusText = saving
    ? 'Saving changes…'
    : dirty
      ? autosaved
        ? 'Unsaved changes, draft saved locally'
        : 'Unsaved changes'
      : saved
        ? 'All changes saved'
        : updatedAt
          ? `Last updated ${formatRelativeTime(updatedAt)}`
          : 'Not saved yet'

  return (
    <div className="sticky bottom-0 z-10 flex flex-col gap-3 border-t border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p
        className="flex items-center gap-1.5 text-[12.5px] text-ink-2"
        role="status"
        aria-live="polite"
      >
        {dirty && !saving ? (
          <HugeiconsIcon
            icon={AlertCircleIcon}
            size={14}
            strokeWidth={1.8}
            className="text-warning"
            aria-hidden="true"
          />
        ) : null}
        {statusText}
      </p>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onDiscard}
          disabled={!dirty || saving}
        >
          <HugeiconsIcon icon={RefreshIcon} size={16} strokeWidth={1.8} aria-hidden="true" />
          Discard changes
        </button>
        <button type="submit" className="btn btn-primary" disabled={!dirty || saving}>
          {saving ? (
            <>
              <HugeiconsIcon
                icon={Loading03Icon}
                size={17}
                strokeWidth={1.9}
                className="animate-[spin_0.9s_linear_infinite]"
                aria-hidden="true"
              />
              Saving…
            </>
          ) : (
            <>
              <HugeiconsIcon icon={SaveIcon} size={17} strokeWidth={1.8} aria-hidden="true" />
              Save changes
            </>
          )}
        </button>
      </div>
    </div>
  )
}
