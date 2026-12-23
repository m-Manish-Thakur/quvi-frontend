import { useEffect } from 'react'
import { useBlocker } from 'react-router-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import { Alert02Icon } from '@hugeicons/core-free-icons'
import { Modal } from './Modal'

interface UnsavedChangesGuardProps {
  when: boolean
  onDiscardDraft?: () => void
}

export function UnsavedChangesGuard({ when, onDiscardDraft }: UnsavedChangesGuardProps) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      when && currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (!when) return

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = ''
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [when])

  if (blocker.state !== 'blocked') return null

  return (
    <Modal
      open
      onClose={() => blocker.reset()}
      labelledBy="unsaved-changes-title"
      className="modal"
    >
      <div className="modal-card p-1.5">
        <div className="px-5 pb-5 pt-5 sm:px-6 sm:pt-6">
          <span className="flex size-11 items-center justify-center rounded-tile bg-warning-soft text-warning">
            <HugeiconsIcon icon={Alert02Icon} size={21} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h2
            id="unsaved-changes-title"
            className="mt-4 text-lg font-semibold tracking-[-0.01em] text-ink"
          >
            Leave with unsaved changes?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            Your edits on this form have not been saved. You can stay and save them, or discard
            them and continue.
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-line bg-surface-2 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => blocker.reset()}
          >
            Keep editing
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              onDiscardDraft?.()
              blocker.proceed()
            }}
          >
            Discard changes
          </button>
        </div>
      </div>
    </Modal>
  )
}
